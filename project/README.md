# Netflix Content Catalogue Analysis – Group 7

## Submission scope
Individual repository: bdma-075077. This folder contains the PS04 contribution and the shared PS05 analysis. PS01–PS03 are separate teammates' contributions and are not represented as completed here.

| Problem | Ownership | Stakeholder | Decision and metric |
|---|---|---|---|
| PS04: How is Netflix's catalogue distributed across content formats and lengths? | Himanshu Mohanty (075077) | Content portfolio team | Assess movies vs TV shows and typical lengths: title counts, format shares, movie runtime in minutes and TV season counts. |
| PS05: How do country, genre, format and addition period combine in the catalogue? | Shared group question | Content acquisition / portfolio team | Assess portfolio concentration and identify categories for further investigation: counts of title-country or title-country-genre associations. |

## Team members (from the submitted group presentation)
- Khushi Nagpal (075112)
- Shreyash Mishra (075104)
- Kannu Priya (075081)
- Himanshu Mohanty (075077), PS04
- PS05 is the shared group question. This individual repository does not assign or verify the other members' PS01–PS03 ownership.

## Dataset and preparation
Historical snapshot from [Netflix Movies and TV Shows – Shivam Bansal, Kaggle](https://www.kaggle.com/datasets/shivamb/netflix-shows), listed as CC0. One record represents one title. The latest observed addition year is 2021, so this does not describe Netflix's current catalogue or customer demand. See [data dictionary and relationships](documentation/data_dictionary.md) and [cleaning log](documentation/cleaning_log.md) for source, validation rules, repairs and reconciliation, including the normalized workbook.

Canonical MongoDB input: `dataset/netflix_titles.jsonl` (8,807 documents). Raw CSV, workbook, cleaned CSV and the reproducible Python cleaning script are retained. From the project directory:

```bash
python3 -m pip install -r requirements.txt
python3 scripts/clean_data.py --workbook dataset/normalized_data.xlsx
```

To import with Compass, create a new empty database `netflix_project` and collection `netflix_titles`. Convert the JSONL to a JSON array (preserves numbers and nulls):

```bash
python3 -c 'import json; print(json.dumps([json.loads(line) for line in open("dataset/netflix_titles.jsonl")]))' > /tmp/netflix_titles_import.json
```

In Compass use Add Data → Import JSON or CSV file, select that JSON file and import once. Verify by running `db.getSiblingDB("netflix_project").netflix_titles.countDocuments({})`; expected 8807. Use an already authenticated connection or private local environment credentials. Never publish a connection string.

## Run the MongoDB queries
From an authenticated mongosh session, use the following relative paths when the shell working directory is the project folder (or paste each script into the Compass embedded shell).

```javascript
load("queries/validation.js")
load("queries/PS04.js")
load("queries/PS05.js")
load("queries/verify_submission.js")
```

The scripts are read-only. The verifier compares every full query result to the independently calculated reference data and prints pass/fail checks. [Reference results](results/reference_summary.md) and [complete reference JSON](results/reference_results.json) explicitly distinguish independent calculation from live MongoDB evidence.

## Dashboard
[Open Netflix Dashboard](https://charts.mongodb.com/charts-project-0-ufzhvbm/public/dashboards/5d62ef3c-613a-467e-b757-b25a98ee59b1)

The original PS04 dashboard uses the normalized Titles collection; the submitted queries use the canonical analysis collection, which contains the same title IDs, formats, durations and season counts. Both new PS05 charts use `netflix_project.netflix_titles`.

| Chart | Runnable query or pipeline | Population and interpretation |
|---|---|---|
| Total titles, Movies, TV Shows, format composition | [PS04_format](queries/pipelines/PS04_format.json) | All 8,807 titles; count and count / total × 100. |
| Movie runtime histogram and median runtime | [PS04_runtime_histogram_15min](queries/pipelines/PS04_runtime_histogram_15min.json), [PS04_movie_runtime_frequency](queries/pipelines/PS04_movie_runtime_frequency.json), PS04.js | Movies only; numeric minutes; frequency and exact median. Histogram bins start at multiples of 15 minutes. |
| TV show season distribution and median seasons | [PS04_tv_seasons](queries/pipelines/PS04_tv_seasons.json), PS04.js | TV Shows only; numeric seasons; exact median from frequencies. |
| Movies vs TV Shows Across Top 5 Countries | [PS05_top5_country_format](queries/pipelines/PS05_top5_country_format.json) | Known country associations, all years; five countries ranked by total associations. Split, trim, unwind, group by country, rank then project format counts; stack SUM(totalTitles). |
| Top Movie Genres by Country (Added 2018–2021) | [PS05_top5_movie_genres_2018_2021](queries/pipelines/PS05_top5_movie_genres_2018_2021.json) | Movies added in 2018–2021 with known countries and genres; restrict to the five leading countries from chart 1, rank genres by combined associations and show the leading five. Grouped columns SUM(totalTitles). |

## Findings and recommendations

### PS04
- Movies form 6,131 of 8,807 titles (69.6%); TV shows form 2,676 (30.4%). The movie median is 98 minutes and the TV show median is one season.
- The historical portfolio is more movie-oriented; a substantial part of the television portfolio has one season. Use this mix as a baseline when evaluating catalogue balance and acquisition requirements.
- Runtime and seasons are different units and must not be combined. Catalogue composition does not establish viewership, profitability, retention or the optimal format mix.

### PS05
- The United States has 3,690 title-country associations (2,752 movies and 938 TV shows); India has 1,046 (962 movies and 84 TV shows). The UK, Canada and France follow.
- Among movies added in 2018–2021, the leading genres across the selected countries are Dramas, International Movies, Comedies, Action & Adventure and Independent Movies. The US has 703 Drama and 580 Comedy associations; India has 715 International Movie and 557 Drama associations.
- Use the observed concentration to investigate alternative content formats and markets. Validate any acquisition decision using audience demand, licensing costs, local market data and current catalogue information.
- A movie may be associated with several countries and genres, and 831 titles have unknown country metadata. Association counts therefore do not equal mutually exclusive country market shares. 2021 is only partly observed; this window is a descriptive scope, not a year-on-year growth comparison. Genre labels are source categories, not exclusive classifications.

## Submission evidence
- [Live MongoDB result export](results/mongodb_live_results.json): all eight checks passed against the reference results on 18 December 2026.
- [Dashboard screenshot](dashboard/Netflix_Dashboard.webp): complete PS04/PS05 chart backup.
- [Group presentation](presentation/Group7_DBMS_Presentation.pdf) and [detailed group report](presentation/Netflix_DBMS_Detailed_Analytical_Report.docx): retained as provided by the group.
- [Submission reconciliation note](documentation/submission_reconciliation.md) distinguishes the original group materials from the final implemented analysis, including schema and cleaning clarifications.

The dashboard link, source data, runnable scripts, independent results, actual MongoDB output and dashboard screenshot are included for the PS04/PS05 contribution. Other teammates' sections and ownership should be checked in the final team submission.

## AI usage
ChatGPT assisted with cleaning-script preparation, construction and validation of aggregation pipelines, documentation and interpretation suggestions. The student imported the dataset, created the Atlas dashboard charts, and should review and explain the submitted analyses. The reference results were calculated from the cleaned dataset, not invented.
