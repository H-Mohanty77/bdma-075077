# Business Data Management & Analytics (BDMA)

**Student:** Himanshu Mohanty  
**Roll Number:** 075077  
**Section:** L

This repository contains coursework, practical assignments, MongoDB analysis, data preparation scripts, and a group-project contribution completed as part of the Business Data Management & Analytics course.

## Repository Overview

| Folder | Description |
|---|---|
| [assignment1/](assignment1/) | MongoDB fundamentals and data preparation using a Coffee Shop Orders dataset. Includes raw and cleaned JSON data, a Python cleaning script, MongoDB commands, screenshots, and the assignment report. |
| [assignment2/](assignment2/) | Business analytics on the Online Retail II dataset using MongoDB aggregation pipelines. Covers overall sales, country-wise performance, monthly trends, top customers, and repeat-customer analysis. |
| [project/](project/) | Netflix content catalogue analysis (Group 7), including the PS04 individual contribution and shared PS05 analysis, datasets, cleaning scripts, MongoDB queries, dashboard resources, results, and documentation. |

## Coursework

### Assignment 1 — MongoDB Basics & Data Preparation

Works with a synthetic coffee shop orders dataset to demonstrate:
- Data auditing and identification of quality issues.
- Cleaning and standardisation of JSON records using Python.
- MongoDB CRUD operations, filtering, projection, sorting, and aggregation.
- Schema considerations, validation, and query outputs.

**Tools:** Python 3, JSON, MongoDB, MongoDB Compass / mongosh.

[View Assignment 1 README](assignment1/README.md)

### Assignment 2 — Online Retail II Business Analytics

Uses the UCI Online Retail II dataset (2009–2010) to explore:
- Overall sales performance and revenue.
- Country-wise sales contribution.
- Monthly sales trends.
- Highest-value customers.
- Repeat-customer behaviour and revenue contribution.

The cleaned dataset contains 504,730 transaction lines. The analysis is implemented through MongoDB aggregation scripts and documented with reconciled results.

**Tools:** Python, MongoDB, MongoDB aggregation framework, JavaScript.

[View Assignment 2 README](assignment2/README.md)

### Group Project — Netflix Content Catalogue Analysis

Analyses a historical Netflix catalogue snapshot, with this repository documenting:
- **PS04:** Catalogue distribution by content format and length.
- **PS05:** How country, genre, format, and addition period combine in the catalogue.

The project folder includes the dataset and preparation workflow, runnable MongoDB queries, reference results, dashboard resources, and supporting documentation. The project README explains the individual and shared scope of the contribution.

**Tools:** Python, MongoDB, MongoDB aggregation framework, JSON, Excel, MongoDB Charts.

[View Project README](project/README.md)

## Technologies & Tools

- **MongoDB** — database operations and aggregation pipelines.
- **Python 3** — data cleaning, validation, and preparation.
- **JavaScript** — MongoDB shell query scripts.
- **JSON / JSONL / CSV** — data storage and exchange formats.
- **MongoDB Compass & mongosh** — database import, query execution, and verification.
- **MongoDB Charts** — project dashboard visualisation.

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/H-Mohanty77/bdma-075077.git
   cd bdma-075077
   ```

2. Open the folder for the assignment or project you want to explore.
3. Read its local README.md for dataset details, setup instructions, commands, and expected results.
4. Install only the dependencies listed in that folder's requirements.txt, where provided.
5. For MongoDB tasks, use your own MongoDB connection and import the relevant dataset as described in the corresponding README.

> **Important:** Keep database credentials and connection strings private. Do not commit passwords, API keys, or personal access tokens to the repository.

## Repository Structure

```text
bdma-075077/
├── assignment1/
│   ├── Assignment 1 Screenshots/
│   ├── Assignment_1.pdf
│   ├── clean_orders.py
│   ├── cleaning_results.json
│   ├── coffee_orders.json
│   ├── coffee_orders_clean.json
│   ├── mongo_commands.js
│   └── README.md
├── assignment2/
│   ├── Assignment_2_Screenshots/
│   ├── 01_overall_sales_analysis.js
│   ├── 02_country_wise_sales.js
│   ├── 03_monthly_sales_trend.js
│   ├── 04_top_customers.js
│   ├── 05_repeat_customer_analysis.js
│   ├── clean_retail.py
│   ├── cleaning_log.md
│   ├── mongodb_verified_results.json
│   ├── requirements.txt
│   └── README.md
├── project/
│   ├── dashboard/
│   ├── dataset/
│   ├── documentation/
│   ├── presentation/
│   ├── queries/
│   ├── results/
│   ├── scripts/
│   ├── requirements.txt
│   └── README.md
└── .gitignore
```

*The structure above highlights the main coursework files; each folder may contain additional supporting data, evidence, and documentation.*

## Notes

- Each coursework folder has its own README with detailed instructions and context.
- Datasets and results are retained alongside the scripts and reports to make the work easier to review and reproduce.
- Some analyses use historical or synthetic datasets; refer to the relevant project documentation for dataset scope and limitations.

---

**Course:** Business Data Management & Analytics  
**Repository:** [H-Mohanty77/bdma-075077](https://github.com/H-Mohanty77/bdma-075077)
