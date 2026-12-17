// Assignment 1 - MongoDB commands (run in mongosh or Compass shell)
// Database: CoffeeShopDB   Collection: orders

// ---------- 1. Import the raw dataset (before cleaning) ----------
// Command line (run in a terminal, not in mongosh):
//   mongoimport --uri "<your-atlas-uri>" --db CoffeeShopDB --collection orders --jsonArray --file coffee_orders.json --drop

use("CoffeeShopDB");

// ---------- 2. Cleaning and validation ----------

// 2a. Before counts
db.orders.countDocuments({});                                       // 100
db.orders.distinct("order_id").length;                              // 11
db.orders.countDocuments({ status: { $in: ["COMPLETED", "completed"] } }); // 52
db.orders.countDocuments({ customer_name: null });                  // 10

// 2b. Reassign order_id so each document has its own ID (ORD-101 .. ORD-200).
// Documents are processed in insertion (file) order.
let n = 101;
db.orders.find({}, { _id: 1 }).sort({ _id: 1 }).forEach(doc => {
  db.orders.updateOne({ _id: doc._id }, { $set: { order_id: "ORD-" + n } });
  n++;
});

// 2c. Normalise status casing
db.orders.updateMany({ status: { $regex: /^completed$/i } }, { $set: { status: "Completed" } });

// 2d. Replace missing customer names
db.orders.updateMany({ customer_name: null }, { $set: { customer_name: "Unknown Customer" } });

// 2e. Validation checks (all should return 0)
db.orders.aggregate([{ $group: { _id: "$order_id", n: { $sum: 1 } } }, { $match: { n: { $gt: 1 } } }]).toArray().length;
db.orders.countDocuments({ status: { $nin: ["Completed", "Pending", "Cancelled"] } });
db.orders.countDocuments({ price: { $lte: 0 } });
db.orders.countDocuments({ customer_name: null });

// ---------- 3. Queries ----------

// Q1: Filter - only Pending orders
db.orders.find({ status: "Pending" }).limit(3);

// Q2: Projection - coffee type and price only
db.orders.find({}, { coffee_type: 1, price: 1, _id: 0 }).limit(3);

// Q3: Sort - top 3 most expensive orders
db.orders.find({}, { order_id: 1, customer_name: 1, coffee_type: 1, price: 1, status: 1, _id: 0 })
  .sort({ price: -1 }).limit(3);

// Q4: Count - cancelled orders
db.orders.countDocuments({ status: "Cancelled" });

// Q5: Relationship-aware (embedded) query - nested field in shop_info
db.orders.countDocuments({ "shop_info.location": "Downtown" });

// Q6: Aggregation - orders per customer, including Unknown Customer
db.orders.aggregate([
  { $group: { _id: "$customer_name", orders: { $sum: 1 } } },
  { $sort: { orders: -1 } }
]);

// ---------- 4. Insertion example (creation of a new order) ----------
db.orders.insertOne({
  order_id: "ORD-201",
  customer_name: "Alice",
  coffee_type: "Latte",
  price: 4.75,
  status: "Pending",
  order_date: "2026-12-11",
  shop_info: { shop_id: "SHOP-01", location: "Downtown", barista: "Sarah" }
});
