// 03. Monthly sales trend
// Business question: How does revenue change month by month?
// Converts InvoiceDate to a date if possible, groups by YYYY-MM, and calculates revenue, quantity, distinct invoices and identified customers.
// Original evidence: SS08_Monthly_Sales_Trend.png
// Run in mongosh against the imported OnlineRetailDB dataset.

printjson(
  db.getSiblingDB("OnlineRetailDB")
    .getCollection("retail_transactions")
    .aggregate([
  {
    $addFields: {
      convertedDate: {
        $convert: {
          input: "$InvoiceDate",
          to: "date",
          onError: null,
          onNull: null
        }
      }
    }
  },
  { $match: { convertedDate: { $ne: null } } },
  {
    $group: {
      _id: {
        $dateToString: { format: "%Y-%m", date: "$convertedDate" }
      },
      monthlyRevenue: { $sum: "$Revenue" },
      totalQuantity: { $sum: "$Quantity" },
      invoices: { $addToSet: "$Invoice" },
      customers: { $addToSet: "$Customer ID" }
    }
  },
  {
    $project: {
      _id: 0,
      month: "$_id",
      monthlyRevenue: { $round: ["$monthlyRevenue", 2] },
      totalQuantity: 1,
      invoiceCount: { $size: "$invoices" },
      customerCount: {
        $size: {
          $filter: {
            input: "$customers",
            as: "customer",
            cond: { $ne: ["$$customer", null] }
          }
        }
      }
    }
  },
  { $sort: { month: 1 } }
], { allowDiskUse: true })
    .toArray()
);
