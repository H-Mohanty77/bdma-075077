# Online Retail II Business Analytics (MongoDB)

This project analyzes the **Online Retail II (2009–2010)** dataset using **MongoDB** and its Aggregation Framework to answer two core business questions:

1. **Sales Performance:** How does revenue perform across different countries and months?
2. **Customer Behavior:** Who are the highest-value customers, and how much revenue comes from repeat buyers?

**Author:** Himanshu Mohanty  
**Database:** `OnlineRetailDB` | **Collection:** `retail_transactions`

## 🧹 Dataset & Cleaning Summary

* **Original Records:** 525,461
* **Cleaned Records Imported:** 504,730
* **Cleaning Steps:**
  * Removed duplicate rows (6,865), cancelled orders (10,182), and invalid dates/prices/quantities (3,684).
  * Retained rows with missing `Customer ID` (103,814) for general sales queries, while filtering them out for customer-level analysis.
  * Standardized `InvoiceDate` and added a calculated `Revenue` field (`Quantity × Price`).

## 📊 Queries & Key Insights

1. **Overall Sales Performance (`01_overall_sales_analysis.js`)**  
   Calculates total records, revenue, units sold, average price, and unique customers.

2. **Country-Wise Sales (`02_country_wise_sales.js`)**  
   Groups sales by country. The **United Kingdom** is the dominant market (£1.65M+ in sample output), followed by **EIRE** and the **Netherlands**.

3. **Monthly Sales Trend (`03_monthly_sales_trend.js`)**  
   Tracks revenue by month (`YYYY-MM`), showing a post-holiday dip from **Dec 2009** (£822K) through **Jan 2010** (£651K) and **Feb 2010** (£524K).

4. **Top 20 Customers (`04_top_customers.js`)**  
   Ranks identified buyers by total spend and classifies them as *Repeat* or *One-time* customers. **Customer 18102 (UK)** leads in revenue.

5. **Repeat Customer Analysis (`05_repeat_customer_analysis.js`)**  
   Compares repeat buyers (`> 1` invoice) against one-time buyers (`1` invoice). Repeat customers account for **~47%** of identified buyers but generate over **82%** of customer revenue.

## 🚀 How to Run

1. Open **MongoDB Compass** and create a database named `OnlineRetailDB` with a collection named `retail_transactions`.
2. Import `online_retail_2009_2010.csv` into the collection.
3. Go to the **Aggregations** tab, paste any pipeline from the query files, and run it. *(Note: Turn off Compass preview sampling to run queries across all 504,730 documents).*

## AI Usage

ChatGPT was used to convert the existing MongoDB queries into runnable JavaScript files and develop and test the data cleaning and validation script.
