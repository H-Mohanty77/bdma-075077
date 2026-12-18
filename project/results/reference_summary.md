# Reference results

Computed independently from the canonical cleaned JSONL, not claimed as exported MongoDB output. Use `queries/verify_submission.js` to reconcile the live database with all full reference results.

## PS04 – Content format and duration

| Metric | Value |
|---|---:|
| Total titles | 8,807 |
| Movies | 6,131 (69.61%) |
| TV Shows | 2,676 (30.39%) |
| Median movie runtime | 98 minutes |
| Median TV show length | 1 season |

## PS05 – Titles associated with top five countries

| Country | Movies | TV shows | Total associations |
|---|---:|---:|---:|
| United States | 2,752 | 938 | 3,690 |
| India | 962 | 84 | 1,046 |
| United Kingdom | 534 | 272 | 806 |
| Canada | 319 | 126 | 445 |
| France | 303 | 90 | 393 |

## PS05 – Movie genre associations, titles added 2018–2021

Top five genres are selected by combined country–genre counts across the five countries above.

| Country | Dramas | International Movies | Comedies | Action & Adventure | Independent Movies |
|---|---:|---:|---:|---:|---:|
| United States | 703 | 125 | 580 | 373 | 297 |
| India | 557 | 715 | 291 | 107 | 138 |
| United Kingdom | 174 | 118 | 80 | 78 | 63 |
| Canada | 70 | 36 | 67 | 36 | 39 |
| France | 126 | 149 | 35 | 30 | 58 |

Country and genre associations are multi-valued, so cross-country/genre totals may exceed distinct titles. Missing countries are excluded. The incomplete 2021 snapshot is not an annual growth comparison.
