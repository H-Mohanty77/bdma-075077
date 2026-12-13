"""
Assignment 1 - cleaning pipeline for the synthetic coffee-order dataset.

Input : coffee_orders.json (raw, untouched)
Output: coffee_orders_clean.json (cleaned), results.json (counts and query results)

Each step is numbered so it can be matched to the cleaning log in the report.
"""
import json
import collections
import copy

RAW = "coffee_orders.json"
CLEAN = "coffee_orders_clean.json"
RESULTS = "cleaning_results.json"

with open(RAW) as f:
    raw = json.load(f)

docs = copy.deepcopy(raw)
log = {}

# ---- BEFORE counts -------------------------------------------------------
id_counts = collections.Counter(d["order_id"] for d in docs)
log["before"] = {
    "documents": len(docs),
    "distinct_order_ids": len(id_counts),
    "documents_sharing_an_order_id": sum(v for v in id_counts.values() if v > 1),
    "extra_documents_from_reused_ids": sum(v - 1 for v in id_counts.values() if v > 1),
    "non_standard_status_values": sum(1 for d in docs if d["status"] not in ("Completed", "Pending", "Cancelled")),
    "status_variants": dict(collections.Counter(d["status"] for d in docs)),
    "null_customer_names": sum(1 for d in docs if d["customer_name"] is None),
}

# ---- Step 1: remove exact duplicate rows (none expected) ------------------
seen, unique = set(), []
for d in docs:
    k = json.dumps(d, sort_keys=True)
    if k not in seen:
        seen.add(k)
        unique.append(d)
log["exact_duplicate_rows_removed"] = len(docs) - len(unique)
docs = unique

# ---- Step 2: reassign order_id so every document has its own ID -----------
# Original IDs were reused across unrelated orders (different customer, drink,
# price, date). They are NOT duplicates, so no rows are deleted. Each document
# gets a new sequential ID in file order: ORD-101 .. ORD-200.
for i, d in enumerate(docs, start=101):
    d["order_id"] = f"ORD-{i}"

# ---- Step 3: normalise status casing ----------------------------------------
status_map = {"completed": "Completed", "pending": "Pending", "cancelled": "Cancelled"}
for d in docs:
    d["status"] = status_map.get(d["status"].strip().lower(), d["status"])

# ---- Step 4: fill missing customer names ------------------------------------
for d in docs:
    if d["customer_name"] is None or str(d["customer_name"]).strip() == "":
        d["customer_name"] = "Unknown Customer"

# ---- AFTER counts ------------------------------------------------------------
ids_after = collections.Counter(d["order_id"] for d in docs)
log["after"] = {
    "documents": len(docs),
    "distinct_order_ids": len(ids_after),
    "documents_sharing_an_order_id": sum(v for v in ids_after.values() if v > 1),
    "non_standard_status_values": sum(1 for d in docs if d["status"] not in ("Completed", "Pending", "Cancelled")),
    "status_values": dict(collections.Counter(d["status"] for d in docs)),
    "null_customer_names": sum(1 for d in docs if d["customer_name"] is None),
    "unknown_customer_names": sum(1 for d in docs if d["customer_name"] == "Unknown Customer"),
    "non_positive_prices": sum(1 for d in docs if not d["price"] > 0),
    "bad_date_format": sum(1 for d in docs if not __import__("re").match(r"^\d{4}-\d{2}-\d{2}$", d["order_date"])),
    "min_price": min(d["price"] for d in docs),
    "max_price": max(d["price"] for d in docs),
    "date_range": [min(d["order_date"] for d in docs), max(d["order_date"] for d in docs)],
}

# ---- Query results (same logic as the mongosh commands) -----------------------
pending = [d for d in docs if d["status"] == "Pending"]
projected = [{"coffee_type": d["coffee_type"], "price": d["price"]} for d in docs[:3]]
top3 = sorted(docs, key=lambda d: d["price"], reverse=True)[:3]
cancelled = sum(1 for d in docs if d["status"] == "Cancelled")
downtown = sum(1 for d in docs if d["shop_info"]["location"] == "Downtown")
unknown = [d for d in docs if d["customer_name"] == "Unknown Customer"]
per_customer = collections.Counter(d["customer_name"] for d in docs)

results = {
    "before_after": log,
    "pending_count": len(pending),
    "pending_first_3": [{"order_id": d["order_id"], "customer_name": d["customer_name"], "coffee_type": d["coffee_type"], "price": d["price"], "order_date": d["order_date"]} for d in pending[:3]],
    "projection_first_3": projected,
    "top3_price": [{"order_id": d["order_id"], "customer_name": d["customer_name"], "coffee_type": d["coffee_type"], "price": d["price"], "status": d["status"]} for d in top3],
    "cancelled_count": cancelled,
    "downtown_count": downtown,
    "unknown_customer_count": len(unknown),
    "orders_per_customer": dict(per_customer),
}

with open(CLEAN, "w") as f:
    json.dump(docs, f, indent=2)
with open(RESULTS, "w") as f:
    json.dump(results, f, indent=2)

print(json.dumps(results, indent=2))
