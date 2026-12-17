// 05. Repeat customer statistics
// Business question: What proportion of identified customers make repeat purchases, and how much revenue do they contribute?
// A repeat customer has more than one distinct invoice in the dataset period.
// Original evidence: SS10_Repeat_Customer_Analysis.png
// Run in mongosh against the imported OnlineRetailDB dataset.

printjson(
  db.getSiblingDB("OnlineRetailDB")
    .getCollection("retail_transactions")
    .aggregate([
  { $match: { "Customer ID": { $ne: null } } },
  {
    $group: {
      _id: "$Customer ID",
      customerRevenue: { $sum: "$Revenue" },
      invoices: { $addToSet: "$Invoice" }
    }
  },
  {
    $group: {
      _id: null,
      totalCustomers: { $sum: 1 },
      repeatCustomers: {
        $sum: {
          $cond: [{ $gt: [{ $size: "$invoices" }, 1] }, 1, 0]
        }
      },
      repeatCustomerRevenue: {
        $sum: {
          $cond: [
            { $gt: [{ $size: "$invoices" }, 1] },
            "$customerRevenue",
            0
          ]
        }
      },
      oneTimeCustomerRevenue: {
        $sum: {
          $cond: [
            { $eq: [{ $size: "$invoices" }, 1] },
            "$customerRevenue",
            0
          ]
        }
      }
    }
  },
  {
    $project: {
      _id: 0,
      totalCustomers: 1,
      repeatCustomers: 1,
      oneTimeCustomers: { $subtract: ["$totalCustomers", "$repeatCustomers"] },
      repeatCustomerPercentage: {
        $round: [
          { $multiply: [{ $divide: ["$repeatCustomers", "$totalCustomers"] }, 100] },
          2
        ]
      },
      repeatCustomerRevenue: { $round: ["$repeatCustomerRevenue", 2] },
      oneTimeCustomerRevenue: { $round: ["$oneTimeCustomerRevenue", 2] }
    }
  }
], { allowDiskUse: true })
    .toArray()
);
