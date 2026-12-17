// 04. Top 20 customers by revenue
// Business question: Which identified customers contribute the most revenue?
// Excludes missing Customer IDs, groups purchases by customer, counts distinct invoices, classifies repeat vs one-time customers and returns the top 20.
// Original evidence: SS09_Top_20_Customers.png
// Run in mongosh against the imported OnlineRetailDB dataset.

printjson(
  db.getSiblingDB("OnlineRetailDB")
    .getCollection("retail_transactions")
    .aggregate([
  { $match: { "Customer ID": { $ne: null } } },
  {
    $group: {
      _id: "$Customer ID",
      totalRevenue: { $sum: "$Revenue" },
      totalQuantity: { $sum: "$Quantity" },
      invoiceNumbers: { $addToSet: "$Invoice" },
      country: { $first: "$Country" }
    }
  },
  {
    $project: {
      _id: 0,
      customerID: "$_id",
      country: 1,
      totalRevenue: { $round: ["$totalRevenue", 2] },
      totalQuantity: 1,
      purchaseCount: { $size: "$invoiceNumbers" },
      customerType: {
        $cond: [
          { $gt: [{ $size: "$invoiceNumbers" }, 1] },
          "Repeat Customer",
          "One-time Customer"
        ]
      }
    }
  },
  { $sort: { totalRevenue: -1 } },
  { $limit: 20 }
], { allowDiskUse: true })
    .toArray()
);
