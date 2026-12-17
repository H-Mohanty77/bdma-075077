# Data preparation and validation

## Source and scope

Shivam Bansal, **Netflix Movies and TV Shows**, Kaggle: https://www.kaggle.com/datasets/shivamb/netflix-shows. The Kaggle data card lists CC0: Public Domain. The supplied CSV is a historical catalogue snapshot (latest observed addition year 2021), not a current live Netflix inventory. One row represents one unique title, not a view, subscriber, or current country-level availability.

`dataset/raw_data.csv` is the original CSV supplied by the group, unchanged. `dataset/normalized_data.xlsx` is the group's unchanged normalized workbook. `scripts/clean_data.py` regenerates the 14-field analysis CSV / JSONL from the original source and independently compares normalized workbook keys, title values and relationship tables.

## Reproduce the work

From the project directory:

```bash
python3 -m pip install -r requirements.txt
python3 scripts/clean_data.py --workbook dataset/normalized_data.xlsx
```

Outputs: `dataset/cleaned_data.csv`, `dataset/netflix_titles.jsonl` and `documentation/cleaning_results.json`. The JSONL is recommended for MongoDB import because integers and nulls are retained. No connection credentials are needed for cleaning.

## Verified cleaning decisions

| Check / operation | Before | After / decision |
|---|---:|---|
| Records | 8,807 | 8,807; none removed |
| Unique title IDs | 8,807 | 8,807 |
| Exact duplicate source rows | 0 | 0 |
| Duplicate title IDs | 0 | 0 |
| Missing date_added | 10 | 10; retained null, derived added_year also null |
| Missing country | 831 | 831; retained null, excluded from country association counts |
| Missing director | 2,634 | 2,634; retained null |
| Missing cast | 825 | 825; retained null |
| Missing rating | 4 | 7; three misplaced durations transferred to duration_minutes, rating becomes unknown |
| Missing raw duration | 3 | 0 missing runtime on Movies and 0 missing season count on TV Shows after repair |
| Non-applicable fields | One combined duration field | duration_minutes null on 2,676 TV Shows; season_count null on 6,131 Movies |
| Date conversion failures | — | 0 among non-empty dates |
| Duration conversion failures | — | 0 |
| Negative release-to-addition gaps | 14 | 14; retained source dates and acknowledged as anomalies; do not infer causality |
| Category text | Comma-separated strings | Trim labels, remove empty and duplicate labels within title |

The three duration repairs are s5542 (74 minutes), s5795 (84 minutes), and s5814 (66 minutes).

## Normalized workbook reconciliation

All 8,807 original title IDs exist in the normalized workbook, with no extras. Eight literal title strings differ from the original (four internal non-breaking-space differences, four spreadsheet-style formatting differences). The canonical cleaned output uses the original title text. The supplied workbook is preserved for traceability; its embedded cleaning log described earlier title corrections and should not override the current audit.

| Dimension | Unique dimension entries | Bridge rows | Orphan links | Duplicate bridge pairs | Association differences vs raw source |
|---|---:|---:|---:|---:|---:|
| Genre | 42 | 19,323 | 0 | 0 | 0 |
| Country | 122 | 10,012 | 0 | 0 | 0 |
| Actor | 36,439 | 64,124 | 0 | 0 | 0 |
| Director | 4,993 | 6,977 | 0 | 0 | 0 |

## Validation controls

- 6,131 Movies + 2,676 TV Shows = 8,807 unique titles.
- 8,797 titles have an addition year; 10 are missing.
- 7,976 titles have country metadata; 831 are unknown.
- All 8,807 titles have genre metadata.
- Multi-valued country and genre associations are not distinct title counts; a title can contribute to several categories.
- The machine-generated JSON log records source/output checksums, the field-level missing counts and full workbook key checks.

These results are computed from the local source and workbook. Live MongoDB outputs must still be captured separately and compared against the derived reference results.
