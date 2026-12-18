// Read-only, run in mongosh after importing dataset/netflix_titles.jsonl.
var collection = db.getSiblingDB("netflix_project").getCollection("netflix_titles");

print("PS04_format");
printjson(collection.aggregate([
  {
    "$group": {
      "_id": "$type",
      "totalTitles": {
        "$sum": 1
      }
    }
  },
  {
    "$project": {
      "_id": 0,
      "contentType": "$_id",
      "totalTitles": 1
    }
  },
  {
    "$sort": {
      "totalTitles": -1,
      "contentType": 1
    }
  }
], {allowDiskUse:true}).toArray());

print("PS04_movie_runtime_frequency");
printjson(collection.aggregate([
  {
    "$match": {
      "type": "Movie",
      "duration_minutes": {
        "$type": "number"
      }
    }
  },
  {
    "$group": {
      "_id": "$duration_minutes",
      "totalTitles": {
        "$sum": 1
      }
    }
  },
  {
    "$project": {
      "_id": 0,
      "value": "$_id",
      "totalTitles": 1
    }
  },
  {
    "$sort": {
      "value": 1
    }
  }
], {allowDiskUse:true}).toArray());

print("PS04_tv_seasons");
printjson(collection.aggregate([
  {
    "$match": {
      "type": "TV Show",
      "season_count": {
        "$type": "number"
      }
    }
  },
  {
    "$group": {
      "_id": "$season_count",
      "totalTitles": {
        "$sum": 1
      }
    }
  },
  {
    "$project": {
      "_id": 0,
      "value": "$_id",
      "totalTitles": 1
    }
  },
  {
    "$sort": {
      "value": 1
    }
  }
], {allowDiskUse:true}).toArray());

print("PS04_runtime_histogram_15min");
printjson(collection.aggregate([
  {
    "$match": {
      "type": "Movie",
      "duration_minutes": {
        "$type": "number"
      }
    }
  },
  {
    "$set": {
      "binStart": {
        "$multiply": [
          {
            "$floor": {
              "$divide": [
                "$duration_minutes",
                15
              ]
            }
          },
          15
        ]
      }
    }
  },
  {
    "$group": {
      "_id": "$binStart",
      "totalTitles": {
        "$sum": 1
      }
    }
  },
  {
    "$project": {
      "_id": 0,
      "binStart": "$_id",
      "binEnd": {
        "$add": [
          "$_id",
          15
        ]
      },
      "totalTitles": 1
    }
  },
  {
    "$sort": {
      "binStart": 1
    }
  }
], {allowDiskUse:true}).toArray());

// Exact median computed from the sorted frequency distribution; not an approximate percentile.
function medianFromFrequency(rows) {
  var n = rows.reduce((s,r) => s+r.totalTitles,0);
  if (!n) return null;
  var lower = Math.floor((n-1)/2), upper = Math.floor(n/2), at = 0, lo, hi;
  for (var r of rows) {
    at += r.totalTitles;
    if (lo === undefined && at > lower) lo = r.value;
    if (at > upper) { hi = r.value; break; }
  }
  return (lo + hi)/2;
}
var movieFreq = collection.aggregate([{"$match": {"type": "Movie", "duration_minutes": {"$type": "number"}}}, {"$group": {"_id": "$duration_minutes", "totalTitles": {"$sum": 1}}}, {"$project": {"_id": 0, "value": "$_id", "totalTitles": 1}}, {"$sort": {"value": 1}}]).toArray();
var tvFreq = collection.aggregate([{"$match": {"type": "TV Show", "season_count": {"$type": "number"}}}, {"$group": {"_id": "$season_count", "totalTitles": {"$sum": 1}}}, {"$project": {"_id": 0, "value": "$_id", "totalTitles": 1}}, {"$sort": {"value": 1}}]).toArray();
printjson({medianMovieRuntimeMinutes:medianFromFrequency(movieFreq),medianTVShowSeasons:medianFromFrequency(tvFreq)});
