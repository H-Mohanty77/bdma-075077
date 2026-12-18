// Read-only, run in mongosh after importing dataset/netflix_titles.jsonl.
var collection = db.getSiblingDB("netflix_project").getCollection("netflix_titles");

print("PS05_top5_country_format");
printjson(collection.aggregate([
  {
    "$match": {
      "countries": {
        "$type": "string"
      }
    }
  },
  {
    "$project": {
      "type": 1,
      "country": {
        "$split": [
          "$countries",
          ","
        ]
      }
    }
  },
  {
    "$unwind": "$country"
  },
  {
    "$set": {
      "country": {
        "$trim": {
          "input": "$country"
        }
      }
    }
  },
  {
    "$group": {
      "_id": "$country",
      "total": {
        "$sum": 1
      },
      "movies": {
        "$sum": {
          "$cond": [
            {
              "$eq": [
                "$type",
                "Movie"
              ]
            },
            1,
            0
          ]
        }
      },
      "tvShows": {
        "$sum": {
          "$cond": [
            {
              "$eq": [
                "$type",
                "TV Show"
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
    "$sort": {
      "total": -1,
      "_id": 1
    }
  },
  {
    "$limit": 5
  },
  {
    "$project": {
      "_id": 0,
      "country": "$_id",
      "formats": [
        {
          "contentType": "Movie",
          "totalTitles": "$movies"
        },
        {
          "contentType": "TV Show",
          "totalTitles": "$tvShows"
        }
      ]
    }
  },
  {
    "$unwind": "$formats"
  },
  {
    "$project": {
      "country": 1,
      "contentType": "$formats.contentType",
      "totalTitles": "$formats.totalTitles"
    }
  }
], {allowDiskUse:true}).toArray());

print("PS05_top5_movie_genres_2018_2021");
printjson(collection.aggregate([
  {
    "$match": {
      "type": "Movie",
      "added_year": {
        "$gte": 2018,
        "$lte": 2021
      },
      "countries": {
        "$type": "string"
      },
      "genres": {
        "$type": "string"
      }
    }
  },
  {
    "$project": {
      "country": {
        "$split": [
          "$countries",
          ","
        ]
      },
      "genre": {
        "$split": [
          "$genres",
          ","
        ]
      }
    }
  },
  {
    "$unwind": "$country"
  },
  {
    "$unwind": "$genre"
  },
  {
    "$set": {
      "country": {
        "$trim": {
          "input": "$country"
        }
      },
      "genre": {
        "$trim": {
          "input": "$genre"
        }
      }
    }
  },
  {
    "$match": {
      "country": {
        "$in": [
          "United States",
          "India",
          "United Kingdom",
          "Canada",
          "France"
        ]
      }
    }
  },
  {
    "$group": {
      "_id": {
        "country": "$country",
        "genre": "$genre"
      },
      "totalTitles": {
        "$sum": 1
      }
    }
  },
  {
    "$group": {
      "_id": "$_id.genre",
      "total": {
        "$sum": "$totalTitles"
      },
      "countries": {
        "$push": {
          "country": "$_id.country",
          "totalTitles": "$totalTitles"
        }
      }
    }
  },
  {
    "$sort": {
      "total": -1,
      "_id": 1
    }
  },
  {
    "$limit": 5
  },
  {
    "$unwind": "$countries"
  },
  {
    "$project": {
      "_id": 0,
      "genre": "$_id",
      "country": "$countries.country",
      "totalTitles": "$countries.totalTitles"
    }
  }
], {allowDiskUse:true}).toArray());
