// 01. Overall business performance
// Business question: What is the overall sales performance of the business?
// Calculates record count, total revenue, quantity sold, average unit price and distinct identified customers.
// Original evidence: SS06_Overall_Sales_Analysis.png
// Run in mongosh against the imported OnlineRetailDB dataset.

printjson(
  db.getSiblingDB("OnlineRetailDB")
    .getCollection("retail_transactions")
    .aggregate([
  {
    $group: {
      _id: null,
      totalRecords: { $sum: 1 },
      totalRevenue: { $sum: "$Revenue" },
      totalQuantitySold: { $sum: "$Quantity" },
      averageProductPrice: { $avg: "$Price" },
      uniqueCustomers: { $addToSet: "$Customer ID" }
    }
  },
  {
    $project: {
      _id: 0,
      totalRecords: 1,
      totalRevenue: { $round: ["$totalRevenue", 2] },
      totalQuantitySold: 1,
      averageProductPrice: { $round: ["$averageProductPrice", 2] },
      uniqueCustomerCount: {
        $size: {
          $filter: {
            input: "$uniqueCustomers",
            as: "customer",
            cond: { $ne: ["$$customer", null] }
          }
        }
      }
    }
  }
], { allowDiskUse: true })
    .toArray()
);
