# Business Data Management & Analytics (BDMA)

A collection of coursework and practical exercises for **Business Data Management & Analytics**. This repository brings together two MongoDB-focused assignments covering data preparation, database operations, and business analytics.

**Student:** Himanshu Mohanty  
**Roll Number:** 075077  
**Section:** L

---

## Repository Overview

| Assignment | Focus | What it covers |
|---|---|---|
| [Assignment 1 – MongoDB Basics & Data Preparation](./assignment1/) | Coffee shop orders | JSON data auditing and cleaning, MongoDB document structure, CRUD operations, filtering, sorting, and aggregation. |
| [Assignment 2 – Online Retail II Business Analytics](./assignment2/) | Online retail transactions | Large-scale data cleaning and MongoDB aggregation to analyse overall sales, country performance, monthly trends, top customers, and repeat purchasing. |

## Assignment Details

### 1. MongoDB Basics & Data Preparation

Works with a 100-record coffee shop orders dataset.

- Identifies and resolves duplicate order IDs, inconsistent order-status values, and missing customer names.
- Includes a Python cleaning and validation script.
- Demonstrates MongoDB queries, updates, inserts, and aggregation.
- Includes the assignment report and execution screenshots.

**Start here:** [Assignment 1 README](./assignment1/README.md)

### 2. Online Retail II Business Analytics

Analyses the 2009–2010 period of the UCI Online Retail II dataset.

- Cleans and validates retail transaction data.
- Uses MongoDB aggregation pipelines to calculate sales and customer metrics.
- Examines overall revenue, country-wise performance, monthly sales trends, top customers, and repeat-customer behaviour.
- Includes query scripts, cleaning evidence, verified results, documentation, and screenshots.

**Start here:** [Assignment 2 README](./assignment2/README.md)

## Repository Structure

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

*The folders also contain supporting datasets and other assignment files.*

## Tools & Technologies

- **MongoDB / mongosh** – document database operations and aggregation pipelines
- **Python 3** – data cleaning, transformation, and validation
- **JavaScript** – MongoDB query and aggregation scripts
- **JSON / CSV** – data storage and exchange
- **MongoDB Compass** – database import and query execution

## Getting Started

1. Clone this repository:
   ```bash
   git clone https://github.com/H-Mohanty77/bdma-075077.git
   cd bdma-075077
   ```
2. Open the assignment folder you want to explore.
3. Read its README for dataset details, prerequisites, instructions, and expected outputs.
4. Follow the relevant Python and MongoDB instructions in that assignment's documentation.

Each assignment is self-contained and has its own setup instructions. In particular, use the relevant assignment README before importing data or running scripts. Keep database connection strings and credentials out of committed files.

## Notes

- Assignment 1 uses a synthetic coffee shop dataset.
- Assignment 2 uses the UCI Online Retail II dataset; its source, licence, cleaning approach, metrics, and limitations are documented in the assignment folder.
- Screenshots and reports are included as supporting evidence of the work.

---

*Coursework repository for Business Data Management & Analytics.*
