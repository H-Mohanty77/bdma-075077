# Data dictionary and relationships

## Analysis collection: `netflix_project.netflix_titles`

One document is one unique Netflix title in the historical source snapshot. The 14 fields below are present in the regenerated CSV and JSONL; JSONL preserves numeric and null types. A MongoDB-generated `_id` is additional storage metadata; `show_id` is the business key.

| Field | Type | Meaning / unit | Valid values / missing rule |
|---|---|---|---|
| show_id | string | Original title identifier | `s` + digits; unique, required |
| type | string | Content format | Movie or TV Show; required |
| title | string | Source title | Required; original source text retained |
| director | string or null | Comma-separated director names | Missing where unknown; not invented |
| cast | string or null | Comma-separated actor names | Missing where unknown; not invented |
| countries | string or null | Comma-separated country associations | Trimmed, unique per title; null if unknown |
| genres | string | Comma-separated category associations | Trimmed, unique per title; required in this snapshot |
| date_added | string or null | Catalogue addition date | ISO YYYY-MM-DD; null when source date unavailable |
| added_year | integer or null | Calendar year derived from date_added | 2008–2021 observed; null if date_added missing |
| release_year | integer | Original release calendar year | Valid year in source snapshot; required |
| rating | string or null | Content maturity rating as supplied | Missing where unknown; three misplaced durations repaired |
| duration_minutes | integer or null | Movie runtime in minutes | Positive integer for Movie; null for TV Show (not applicable) |
| season_count | integer or null | Number of TV seasons | Positive integer for TV Show; null for Movie (not applicable) |
| description | string | Source synopsis | Required in this snapshot |

## Normalized source model

The supplied workbook is retained unchanged in `dataset/normalized_data.xlsx`. It represents many-to-many relationships with bridge tables. The analysis JSONL joins the source dimensions into comma-separated title attributes for direct aggregation; every association is checked against the raw dataset.

| Parent | Bridge | Dimension | Relationship |
|---|---|---|---|
| Titles.show_id | Title_Genre(show_id, genre_id) | Genres.genre_id | Many-to-many |
| Titles.show_id | Title_Country(show_id, country_id) | Countries.country_id | Many-to-many |
| Titles.show_id | Title_Cast(show_id, actor_id) | Actors.actor_id | Many-to-many |
| Titles.show_id | Title_Director(show_id, director_id) | Directors.director_id | Many-to-many |

Each bridge pair is unique; both foreign keys must exist. Independent workbook audit found zero duplicate dimension IDs, duplicate bridge pairs, or orphan links across all four dimensions. The workbook's Data_Dictionary and Cleaning_Log sheets provide additional design documentation. The regenerated JSONL is the canonical input for the submitted analysis queries.
