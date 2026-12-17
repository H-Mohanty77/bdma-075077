// 02. Country-wise sales performance
// Business question: Which countries generate the most revenue?
// Groups transactions by country and calculates revenue, quantity, distinct invoices and distinct identified customers.
// Original evidence: SS07_Country_Wise_Revenue.png
// Run in mongosh against the imported OnlineRetailDB dataset.

printjson(
  db.getSiblingDB("OnlineRetailDB")
    .getCollection("retail_transactions")
    .aggregate([
  {
    $group: {
      _id: "$Country",
      totalRevenue: { $sum: "$Revenue" },
      totalQuantity: { $sum: "$Quantity" },
      totalInvoices: { $addToSet: "$Invoice" },
      totalCustomers: { $addToSet: "$Customer ID" }
    }
  },
  {
    $project: {
      _id: 0,
      country: "$_id",
      totalRevenue: { $round: ["$totalRevenue", 2] },
      totalQuantity: 1,
      invoiceCount: { $size: "$totalInvoices" },
      customerCount: {
        $size: {
          $filter: {
            input: "$totalCustomers",
            as: "customer",
            cond: { $ne: ["$$customer", null] }
          }
        }
      }
    }
  },
  { $sort: { totalRevenue: -1 } }
], { allowDiskUse: true })
    .toArray()
);
