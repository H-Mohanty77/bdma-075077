#!/usr/bin/env python3
"""Reproduce the Online Retail II 2009–2010 data preparation for Assignment 2.

Source: Chen, D. (2012). Online Retail II. UCI Machine Learning Repository.
https://doi.org/10.24432/C5CG6D — CC BY 4.0.

Input: the original UCI .xlsx workbook, or its downloaded .zip archive.
Output: a new cleaned CSV and a machine-readable cleaning/validation log.
The raw source and existing submitted CSV are never modified.
"""
import argparse
import hashlib
import io
import json
from pathlib import Path
import zipfile

import pandas as pd

SHEET = 'Year 2009-2010'
FIELDS = ['Invoice', 'StockCode', 'Description', 'Quantity', 'InvoiceDate',
          'Price', 'Customer ID', 'Country']
TEXT = ['Invoice', 'StockCode', 'Description', 'Country']
EXPECTED = {'raw_rows': 525461, 'exact_duplicate_rows_removed': 6865,
            'cancellation_rows_removed': 10182, 'invalid_rows_removed': 3684,
            'cleaned_rows': 504730, 'cleaned_missing_customer_id': 103814}


def read_raw(path):
    if path.suffix.lower() == '.zip':
        with zipfile.ZipFile(path) as archive:
            name = next(n for n in archive.namelist()
                        if Path(n).name.lower() == 'online_retail_ii.xlsx')
            return pd.read_excel(io.BytesIO(archive.read(name)), sheet_name=SHEET,
                                 engine='openpyxl')
    return pd.read_excel(path, sheet_name=SHEET, engine='openpyxl')


def missing_counts(frame):
    return {str(k): int(v) for k, v in frame.isna().sum().items()}


def compare_submitted(cleaned, path):
    # Compare values, not differences in numerical or CSV text formatting.
    submitted = pd.read_csv(path, dtype={k: 'string' for k in
                            ['Invoice', 'StockCode', 'Description', 'InvoiceDate',
                             'Customer ID', 'Country']})
    result = {'submitted_rows': len(submitted), 'row_count_matches': len(submitted) == len(cleaned)}
    if len(submitted) != len(cleaned):
        return result
    mismatches = {}
    for col in cleaned.columns:
        if col in ('Quantity', 'Price', 'Revenue'):
            different = ~(pd.to_numeric(submitted[col], errors='coerce') - cleaned[col]).abs().le(1e-8)
        else:
            different = submitted[col].astype('string').fillna('<NULL>').ne(
                cleaned[col].astype('string').fillna('<NULL>'))
        mismatches[col] = int(different.sum())
    fixed_text = submitted['Description'].str.replace('Â£', '£', regex=False)
    result['mismatches_by_column'] = mismatches
    result['description_mismatches_after_correcting_pound_symbol_encoding'] = int(
        fixed_text.fillna('<NULL>').ne(cleaned['Description'].astype('string').fillna('<NULL>')).sum())
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('raw_file', type=Path, help='UCI online_retail_II.xlsx or original UCI zip')
    parser.add_argument('--output', type=Path, default=Path('online_retail_2009_2010_cleaned.csv'))
    parser.add_argument('--log', type=Path, default=Path('cleaning_results.json'))
    parser.add_argument('--compare', type=Path, help='Optional submitted cleaned CSV or ZIP to compare')
    args = parser.parse_args()
    protected = [args.raw_file.resolve()]
    if args.compare:
        protected.append(args.compare.resolve())
    if args.output.resolve() in protected or args.log.resolve() in protected:
        parser.error('Output/log must not overwrite raw or comparison files.')
    if args.output.resolve() == args.log.resolve():
        parser.error('Output and log must have different paths.')

    raw = read_raw(args.raw_file)
    if list(raw.columns) != FIELDS:
        raise ValueError(f'Unexpected source fields: {list(raw.columns)}')
    before = {'rows': len(raw), 'missing_by_field': missing_counts(raw),
              'exact_duplicate_rows': int(raw.duplicated().sum())}

    # 1. Remove exact duplicate transaction lines across all eight raw fields.
    data = raw.drop_duplicates(keep='first').copy()
    after_duplicates = len(data)
    # 2. Exclude cancelled invoice lines; cancelled sales are outside the scope.
    cancellation = data['Invoice'].astype('string').str.strip().str.upper().str.startswith('C', na=False)
    data = data.loc[~cancellation].copy()
    after_cancellations = len(data)
    # 3. Convert dates/numerics; remove rows with invalid dates or nonpositive quantity/price.
    data['InvoiceDate'] = pd.to_datetime(data['InvoiceDate'], errors='coerce')
    data['Quantity'] = pd.to_numeric(data['Quantity'], errors='coerce')
    data['Price'] = pd.to_numeric(data['Price'], errors='coerce')
    bad_date = data['InvoiceDate'].isna()
    bad_qty = data['Quantity'].isna() | data['Quantity'].le(0)
    bad_price = data['Price'].isna() | data['Price'].le(0)
    invalid = bad_date | bad_qty | bad_price
    invalid_reasons = {'invalid_dates': int(bad_date.sum()),
                       'nonpositive_or_invalid_quantities': int(bad_qty.sum()),
                       'nonpositive_or_invalid_prices': int(bad_price.sum()),
                       'any_invalid_row': int(invalid.sum())}
    data = data.loc[~invalid].copy().reset_index(drop=True)
    # 4. Trim surrounding whitespace in categorical/text fields; retain original case
    # and correct workbook Unicode (including £). Never invent a customer ID.
    trim_counts = {}
    for col in TEXT:
        original = data[col].astype('string')
        data[col] = original.str.strip()
        trim_counts[col] = int(original.ne(data[col]).sum())
    data['Customer ID'] = pd.to_numeric(data['Customer ID'], errors='raise').astype('Int64').astype('string')
    data['Quantity'] = data['Quantity'].astype('int64')
    data['InvoiceDate'] = data['InvoiceDate'].dt.strftime('%Y-%m-%d %H:%M:%S')
    # 5. Line revenue in GBP, rounded to two decimal places (matches submitted data).
    data['Revenue'] = (data['Quantity'] * data['Price']).round(2)

    actual = {'raw_rows': len(raw), 'exact_duplicate_rows_removed': len(raw)-after_duplicates,
              'cancellation_rows_removed': after_duplicates-after_cancellations,
              'invalid_rows_removed': after_cancellations-len(data), 'cleaned_rows': len(data),
              'cleaned_missing_customer_id': int(data['Customer ID'].isna().sum())}
    checks = {
        'remaining_exact_duplicates': int(data.duplicated().sum()),
        'remaining_cancellation_rows': int(data['Invoice'].str.upper().str.startswith('C', na=False).sum()),
        'invalid_invoice_dates': int(pd.to_datetime(data['InvoiceDate'], errors='coerce').isna().sum()),
        'invalid_quantity': int((data['Quantity'].isna() | data['Quantity'].le(0)).sum()),
        'invalid_price': int((data['Price'].isna() | data['Price'].le(0)).sum()),
        'revenue_formula_mismatches_to_2_decimals': int(data['Revenue'].ne((data['Quantity']*data['Price']).round(2)).sum()),
        'missing_required_fields': int(data.drop(columns='Customer ID').isna().sum().sum()),
        'nonempty_required_text_failures': sum(int(data[k].eq('').sum()) for k in TEXT),
        'row_count_reconciles': len(raw)-actual['exact_duplicate_rows_removed']-actual['cancellation_rows_removed']-actual['invalid_rows_removed'] == len(data),
        'reported_counts_match': actual == EXPECTED,
        'zero_revenue_due_to_rounding': int(data['Revenue'].eq(0).sum())
    }
    log = {'source': {'title': 'Online Retail II', 'author': 'Daqing Chen', 'year': 2012,
                      'url': 'https://archive.ics.uci.edu/dataset/502/online+retail+ii',
                      'doi': '10.24432/C5CG6D', 'licence': 'CC BY 4.0', 'sheet': SHEET},
           'raw_file_sha256': hashlib.sha256(args.raw_file.read_bytes()).hexdigest(),
           'before': before, 'actual_counts': actual, 'reported_counts': EXPECTED,
           'invalid_reasons_overlapping': invalid_reasons,
           'rows_after_each_step': {'raw': len(raw), 'deduplicated': after_duplicates,
                                    'cancellations_removed': after_cancellations, 'cleaned': len(data)},
           'text_cells_trimmed': trim_counts, 'after_missing_by_field': missing_counts(data),
           'validation': checks,
           'cleaned_totals': {'revenue_gbp': round(float(data['Revenue'].sum()), 2),
                              'units_sold': int(data['Quantity'].sum()),
                              'identified_customers': int(data['Customer ID'].nunique()),
                              'countries': int(data['Country'].nunique()),
                              'first_date': data['InvoiceDate'].min(), 'last_date': data['InvoiceDate'].max(),
                              'max_quantity': int(data['Quantity'].max()),
                              'min_unit_price_gbp': float(data['Price'].min()),
                              'max_unit_price_gbp': float(data['Price'].max()),
                              'max_line_revenue_gbp': float(data['Revenue'].max())}}
    if args.compare:
        log['comparison_with_submitted_file'] = compare_submitted(data, args.compare)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.log.parent.mkdir(parents=True, exist_ok=True)
    data.to_csv(args.output, index=False, encoding='utf-8')
    log['cleaned_csv_sha256'] = hashlib.sha256(args.output.read_bytes()).hexdigest()
    args.log.write_text(json.dumps(log, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    print(json.dumps(log, indent=2, ensure_ascii=False))


if __name__ == '__main__':
    main()
