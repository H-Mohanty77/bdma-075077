# Assignment 2 – Data Preparation and Validation Log

**Author:** Himanshu Mohanty (075077)  
**Dataset:** Online Retail II, Year 2009–2010  
**Database:** OnlineRetailDB | **Collection:** retail_transactions

## 1. Source and scope

Chen, D. (2012). *Online Retail II* [Dataset]. UCI Machine Learning Repository. DOI: [10.24432/C5CG6D](https://doi.org/10.24432/C5CG6D).

- [Original dataset and download](https://archive.ics.uci.edu/dataset/502/online+retail+ii): `online_retail_II.xlsx` (sheet `Year 2009-2010`). The UCI source is licensed under CC BY 4.0; attribution is given above.
- One record represents **one product line on an invoice**, not one unique order or customer.
- Observed dates: 1 December 2009 to 9 December 2010. Monetary values are in British pounds (GBP).
- The original workbook is available from UCI. The existing repository ZIP contains the cleaned CSV. Do not use that ZIP as the raw input to the cleaning script.
- An invoice can contain multiple product lines; repeated invoice numbers, stock codes and customer IDs are expected. Exact full-row repetition is the duplicate rule. All fields are stored in one transaction collection; there are no separate lookup collections, so broken foreign-key checks do not apply.

## 2. Reproduce the cleaning

1. Download the original workbook or UCI ZIP from the source page above.
2. From this assignment folder, install dependencies and run the following commands. Replace the example source path with the location of the downloaded raw file.

```bash
python3 -m pip install -r requirements.txt
python3 clean_retail.py /path/to/online_retail_II.xlsx \
  --output online_retail_2009_2010_cleaned.csv \
  --log cleaning_results.json \
  --compare online_retail_2009_2010.zip
```

The original UCI ZIP can also be passed as the first argument. The script does not overwrite the raw source or the existing submitted ZIP. It writes a new CSV and JSON audit log. Import the regenerated CSV into MongoDB and execute the five submitted `.js` scripts without preview sampling. Avoid importing both cleaned versions into the same collection.

## 3. Sequential cleaning log (verified on the original workbook)

| Step | Before | Removed | After | Action and reason |
|---|---:|---:|---:|---|
| Raw transaction lines | 525,461 | 0 | 525,461 | Select only the 2009–2010 worksheet. |
| Exact duplicates | 525,461 | 6,865 | 518,596 | Drop full-row duplicates across the eight original fields, keeping the first occurrence. |
| Cancellation records | 518,596 | 10,182 | 508,414 | Exclude invoices beginning with C; cancellations are outside the positive-sales analysis. |
| Invalid values | 508,414 | 3,684 | 504,730 | Remove invalid dates, nonnumeric/zero/negative quantities or nonnumeric/zero/negative prices. |
| Standardisation and revenue | 504,730 | 0 | 504,730 | Trim text, standardise dates and ID types, retain missing customer IDs, calculate line revenue. |

The reconciliation is **525,461 − 6,865 − 10,182 − 3,684 = 504,730**. The invalid-value check found 0 invalid dates, 2,121 nonpositive/invalid quantities and 3,684 nonpositive/invalid prices. These tests overlap; the 3,684 figure is the union, not the sum.

The text standardisation trimmed 96,583 Description values and 1 StockCode value. It preserved punctuation and case. Customer identifiers were retained as identifiers, rather than replaced with invented names or numbers.

## 4. Final validation results

| Check | Before | After | Interpretation |
|---|---:|---:|---|
| Total rows | 525,461 | 504,730 | Reconciles with the sequential removals |
| Exact duplicates | 6,865 | 0 | No full-row duplicates remain |
| Missing Customer ID | 107,927 | 103,814 | Retained for sales analysis; exclude from customer-level analysis |
| Missing Description | 2,928 | 0 | Removed as part of the documented invalid-transaction cleanup |
| Cancellation rows remaining | 10,182 after deduplication | 0 | Excluded from positive revenue analysis |
| Invalid dates | 0 before validity filtering | 0 | No invalid dates detected |
| Invalid quantities | 2,121 before validity filtering | 0 | All final quantities are positive |
| Invalid prices | 3,684 before validity filtering | 0 | All final unit prices are positive |
| Formula mismatches | Not applicable | 0 | Revenue = Quantity × Price, rounded to two decimals |
| Other required-field nulls | See JSON log | 0 | All fields except Customer ID are populated |

Data type rules: Invoice, StockCode, Description, Customer ID and Country are text/identifiers; Quantity is integer; Price and Revenue are numeric GBP; InvoiceDate is a date/time in `YYYY-MM-DD HH:MM:SS` format. If MongoDB imports the date as text, the monthly aggregation converts it into a date. Missing Customer ID is legitimate for the sales analysis and is not an identified individual customer.

Fourteen positive-price rows round to £0.00 for line revenue; these are retained rather than classified as cancellations. Large positive transactions are not deleted merely for being large. The largest observed quantity is 19,152 and the largest unit price and line revenue are both £25,111.09; these may warrant business review but do not violate the stated cleaning rules.

## 5. Reconciliation of cleaned dataset

| Metric | Verified from the full cleaned dataset |
|---|---:|
| Transaction lines | 504,730 |
| Revenue (GBP, sum of rounded line revenue) | £10,271,762.65 |
| Total units | 5,812,947 |
| Identified unique customers | 4,312 |
| Countries | 40 |

The regenerated CSV was compared row-by-row against the existing repository ZIP. All nine columns match except for 46 product descriptions in the existing ZIP with a character-encoding artefact (`Â£` instead of `£`). The source workbook uses `£`, which the reproducible script preserves. Correcting this artefact makes all descriptions match; it has no impact on the five analysis queries. The existing ZIP was not changed by this audit.

The full CSV totals above are independent reconciliation values, not fabricated MongoDB results. Rerun the MongoDB queries on all 504,730 documents rather than the 100,000-document preview before interpreting final figures. Customer analysis excludes the missing-ID rows. Results describe sales within this historical data period, not lifetime customer retention or current market performance.

The machine-generated audit evidence, including source and output checksums, is stored in `cleaning_results.json`.
