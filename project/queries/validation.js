// Run in mongosh against netflix_project.netflix_titles (after full JSONL import).
// No credentials stored. Outputs are full collection results, not sampled previews.

var validation_source = db.getSiblingDB("netflix_project").getCollection("netflix_titles");

print("validation_overview");
printjson(validation_source.aggregate([
  {
    "$group": {
      "_id": null,
      "totalTitles": {
        "$sum": 1
      },
      "ids": {
        "$addToSet": "$show_id"
      },
      "knownAddedYears": {
        "$sum": {
          "$cond": [
            {
              "$isNumber": "$added_year"
            },
            1,
            0
          ]
        }
      },
      "knownCountries": {
        "$sum": {
          "$cond": [
            {
              "$eq": [
                {
                  "$type": "$countries"
                },
                "string"
              ]
            },
            1,
            0
          ]
        }
      },
      "knownGenres": {
        "$sum": {
          "$cond": [
            {
              "$eq": [
                {
                  "$type": "$genres"
                },
                "string"
              ]
            },
            1,
            0
          ]
        }
      }
    }
  },
  {
    "$project": {
      "_id": 0,
      "totalTitles": 1,
      "uniqueShowIds": {
        "$size": "$ids"
      },
      "knownAddedYears": 1,
      "knownCountries": 1,
      "knownGenres": 1
    }
  }
], {allowDiskUse:true}).toArray());

print("validation_duplicate_ids");
printjson(validation_source.aggregate([
  {
    "$group": {
      "_id": "$show_id",
      "n": {
        "$sum": 1
      }
    }
  },
  {
    "$match": {
      "n": {
        "$gt": 1
      }
    }
  },
  {
    "$sort": {
      "_id": 1
    }
  }
], {allowDiskUse:true}).toArray());
