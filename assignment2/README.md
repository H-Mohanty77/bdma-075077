# Online Retail II Business Analytics (MongoDB)

**Author:** Himanshu Mohanty | **Roll No.:** 075077 | **Section:** L  
**Database:** `OnlineRetailDB` | **Collection:** `retail_transactions`

## Business problems

1. **Sales performance:** How does revenue perform across countries and months? The sales and planning team uses the positive-sale transaction lines to prioritise markets and plan inventory and promotion. Metrics: revenue (GBP), units, distinct invoices and identified customers, during 1 Dec 2009–9 Dec 2010.
2. **Customer behaviour:** Which identified customers generate the most revenue, and how much do repeat buyers contribute? The marketing and retention team uses revenue and distinct invoice count to prioritise customers. A repeat customer has more than one distinct invoice in the observed period.

## Dataset and cleaning

Source: Chen, D. (2012). [Online Retail II](https://archive.ics.uci.edu/dataset/502/online+retail+ii), UCI Machine Learning Repository (DOI: 10.24432/C5CG6D, CC BY 4.0). Use the worksheet `Year 2009-2010`. One record represents one product line on an invoice. A customer may have several invoices and each invoice may contain several product lines.

- Raw records: 525,461.
- Removed: 6,865 exact duplicates, 10,182 cancellation lines, and 3,684 invalid rows.
- Cleaned records: **504,730**.
- Missing Customer IDs: 103,814 rows retained for sales analysis, excluded for customer-level analysis.
- Revenue = Quantity × Price, rounded to two decimal places. All prices and revenues are in GBP.

`clean_retail.py`, `cleaning_log.md`, `cleaning_results.json` and `requirements.txt` provide tested cleaning steps and before/after evidence. The existing ZIP contains the cleaned CSV, not the original UCI workbook.

## Full MongoDB results (verified against the clean data)

All five submitted pipelines were rerun on the complete collection in the connected MongoDB shell on **17 December 2026**. `countDocuments({})` and the overall query both returned **504,730**. Country and month revenues each reconcile to £10,271,762.65, matching the cleaned CSV.

| Overall metric | Verified value |
|---|---:|
| Transaction lines | 504,730 |
| Total revenue | £10,271,762.65 |
| Quantity | 5,812,947 |
| Average unit price (unweighted) | £4.27 |
| Identified customers | 4,312 |

| Query | Key result and interpretation |
|---|---|
| `01_overall_sales_analysis.js` | The full collection generated £10,271,762.65 in sales revenue. |
| `02_country_wise_sales.js` | United Kingdom: £8,812,311.82 (85.79% of overall sales); EIRE: £380,909.57; Netherlands: £268,784.35. The business should maintain UK service levels and assess other market opportunities. |
| `03_monthly_sales_trend.js` | 13 months; revenue was highest in Nov 2010 (£1,464,293.14). Dec 2010 is partial, so do not compare it directly with full months. |
| `04_top_customers.js` | Customer 18102 leads (£349,164.35), followed by 14646 and 14156. Prioritise high-value buyers for retention initiatives. |
| `05_repeat_customer_analysis.js` | 2,893 of 4,312 identified customers are repeat buyers (67.09%); their revenue is £8,301,929.26, or 94.36% of identified-customer revenue (£8,798,233.73). |

`mongodb_verified_results.json` records the observed live outputs and the independent reconciliation of every query against the cleaned CSV. `Assigment 2.docx` includes the updated analysis and limitations. The nine full-dataset MongoDB shell screenshots in `Assignment_2_Screenshots/` (SS06 to SS10, including continuation images), also embedded in `All_Queries.docx`, document the verified execution. The earlier 100,000-row preview and 47% repeat figure are superseded. The screenshots show the query and visible results; the JSON provides the complete reconciled outputs.

## How to run

1. To reproduce cleaning, download the original UCI workbook or UCI ZIP using the source link and follow `cleaning_log.md`. Or extract the provided `online_retail_2009_2010.zip` to access the existing cleaned CSV.
2. In MongoDB Compass, create or select `OnlineRetailDB.retail_transactions` and import the cleaned CSV once. Ensure `Quantity`, `Price` and `Revenue` are numeric, and missing Customer IDs are null or absent, not empty strings. Verify `countDocuments({})` returns 504,730.
3. Open the connected MongoDB shell. Each of the five `.js` files contains a complete aggregation command. Paste and run one script at a time in the shell. Alternatively, in a connected standalone `mongosh`, run `load("01_overall_sales_analysis.js")` from this folder, and repeat for files 02–05. Do not commit connection strings. In the Compass Aggregations editor, paste only the pipeline array and click **Run** rather than relying on the preview.
4. Reconcile the outputs against the above totals and `mongodb_verified_results.json`.

## Limitations

The data covers historical positive sales only and excludes cancellations and nonpositive quantities/prices. Missing customer IDs restrict customer-level analysis. Repeat purchasing measures only the observed period, not lifetime loyalty; identified-customer revenue is the denominator of repeat revenue share. December 2010 is partial, and no profit, costs or causal effects are measured.

## AI Usage

ChatGPT assisted with converting the existing MongoDB queries into runnable JavaScript files, developing and testing data cleaning/validation, rerunning the five queries against the full collection, reconciling the results with the CSV, and updating the documentation.
