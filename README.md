# Business Data Management & Analytics (BDMA)

Coursework repository for **Business Data Management & Analytics**, containing two practical assignments built around MongoDB, data preparation, and business analysis.

**Student:** Himanshu Mohanty  
**Roll Number:** 075077  
**Section:** L

---

## Projects at a glance

| Project | Dataset | Main focus |
|---|---|---|
| [Assignment 1 – MongoDB Basics & Data Preparation](./assignment1/) | 100 synthetic coffee shop orders | Data quality checks, cleaning, document modelling, CRUD operations, queries, and aggregation |
| [Assignment 2 – Online Retail II Business Analytics](./assignment2/) | UCI Online Retail II, 2009–2010 worksheet | Large-scale transaction cleaning, sales performance, country and monthly analysis, and customer behaviour |

## Assignment 1: MongoDB Basics & Data Preparation

The first assignment uses a synthetic coffee shop orders dataset to demonstrate how raw data issues can be identified, corrected, and validated before database analysis.

**What it covers**
- Auditing duplicate order IDs, inconsistent order-status values, and missing customer names.
- Cleaning and validating JSON data with Python.
- Importing documents into MongoDB and performing updates, inserts, filtering, projection, sorting, and aggregation.
- Considering embedded versus referenced document relationships.

**Cleaning outcome:** all 100 orders are retained, with 100 unique order IDs, standardized status labels (73 Completed, 16 Pending, 11 Cancelled), and no missing customer-name values after imputation.

**Explore:** [Assignment 1 README](./assignment1/README.md) · [Cleaning script](./assignment1/clean_orders.py) · [MongoDB commands](./assignment1/mongo_commands.js)

## Assignment 2: Online Retail II Business Analytics

The second assignment analyses the **2009–2010 worksheet** from the UCI Online Retail II dataset. It uses MongoDB aggregation pipelines to answer sales and customer-behaviour questions.

**Business questions**
- How do sales perform across countries and months?
- Which identified customers generate the most revenue?
- How much revenue comes from repeat customers?

**Data preparation**
- Raw records: 525,461.
- Removed exact duplicates, cancellation lines, and invalid rows.
- Cleaned transaction lines: **504,730**.
- Rows with missing Customer IDs are retained for sales analysis and excluded from customer-level analysis.

**Verified results** (full-dataset MongoDB execution, 17 December 2026)

| Metric | Result |
|---|---:|
| Transaction lines | 504,730 |
| Total revenue | £10,271,762.65 |
| Quantity sold | 5,812,947 |
| Average unit price (unweighted) | £4.27 |
| Identified customers | 4,312 |
| Repeat identified customers | 2,893 (67.09%) |

**Selected insights**
- The United Kingdom contributed **85.79%** of overall sales (£8,812,311.82).
- November 2010 was the highest-revenue month (£1,464,293.14); December 2010 is a partial month.
- Repeat customers generated £8,301,929.26, or **94.36% of identified-customer revenue**.

These figures are based on positive-sale transaction lines and the documented cleaning rules. They describe the observed period, not lifetime customer behaviour or business profitability.

**Explore:** [Assignment 2 README](./assignment2/README.md) · [Cleaning script](./assignment2/clean_retail.py) · [Cleaning log](./assignment2/cleaning_log.md) · [Verified MongoDB results](./assignment2/mongodb_verified_results.json)

## Repository structure

```text
bdma-075077/
├── assignment1/
│   ├── README.md
│   ├── Assignment_1.pdf
│   ├── clean_orders.py
│   ├── mongo_commands.js
│   ├── coffee_orders.json
│   ├── coffee_orders_clean.json
│   ├── cleaning_results.json
│   └── Assignment 1 Screenshots/
│
├── assignment2/
│   ├── README.md
│   ├── Assigment 2.docx
│   ├── All_Queries.docx
│   ├── clean_retail.py
│   ├── cleaning_log.md
│   ├── requirements.txt
│   ├── 01_overall_sales_analysis.js
│   ├── 02_country_wise_sales.js
│   ├── 03_monthly_sales_trend.js
│   ├── 04_top_customers.js
│   ├── 05_repeat_customer_analysis.js
│   ├── mongodb_verified_results.json
│   └── Assignment_2_Screenshots/
│
└── README.md
```

The assignment folders also contain supporting datasets, reports, screenshots, and other evidence files.

## Tools and technologies

- **MongoDB / mongosh** – document database operations and aggregation pipelines
- **MongoDB Compass** – database import, inspection, and query execution
- **Python 3** – data cleaning, transformation, and validation
- **JavaScript** – MongoDB query and aggregation scripts
- **JSON / CSV** – data storage and exchange

## Getting started

1. Clone the repository:
   ```bash
   git clone https://github.com/H-Mohanty77/bdma-075077.git
   cd bdma-075077
   ```
2. Choose `assignment1/` or `assignment2/`.
3. Read that folder's README for prerequisites, dataset details, setup steps, and expected outputs.
4. Follow its instructions to run the Python cleaning script and MongoDB queries.

Each assignment has its own workflow. For Assignment 2, use the supplied cleaned CSV or follow its cleaning log to prepare the data before importing it. Keep database connection strings and credentials out of committed files.

## Notes and limitations

- Assignment 1 uses a synthetic, single-shop dataset; the `Unknown Customer` label does not identify one real person.
- Assignment 2 uses historical UCI Online Retail II data. Missing customer IDs limit customer-level analysis; December 2010 is partial; and the analysis does not measure costs, profit, or causal effects.
- Refer to each assignment README for dataset attribution, detailed methodology, validation evidence, and limitations.

---

*Coursework repository for Business Data Management & Analytics.*
