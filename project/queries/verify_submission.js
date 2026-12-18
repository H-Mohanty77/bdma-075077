// Read-only validation; paste this complete file into Compass mongosh.
var c = db.getSiblingDB("netflix_project").getCollection("netflix_titles");
var expected = {
  "validation": {
    "totalTitles": 8807,
    "uniqueShowIds": 8807,
    "knownAddedYears": 8797,
    "knownCountries": 7976,
    "knownGenres": 8807
  },
  "PS04_format": [
    {
      "contentType": "Movie",
      "totalTitles": 6131
    },
    {
      "contentType": "TV Show",
      "totalTitles": 2676
    }
  ],
  "PS04_movie_runtime_frequency": [
    {
      "value": 3,
      "totalTitles": 1
    },
    {
      "value": 5,
      "totalTitles": 1
    },
    {
      "value": 8,
      "totalTitles": 1
    },
    {
      "value": 9,
      "totalTitles": 1
    },
    {
      "value": 10,
      "totalTitles": 1
    },
    {
      "value": 11,
      "totalTitles": 2
    },
    {
      "value": 12,
      "totalTitles": 3
    },
    {
      "value": 13,
      "totalTitles": 3
    },
    {
      "value": 14,
      "totalTitles": 3
    },
    {
      "value": 15,
      "totalTitles": 3
    },
    {
      "value": 16,
      "totalTitles": 1
    },
    {
      "value": 17,
      "totalTitles": 3
    },
    {
      "value": 18,
      "totalTitles": 1
    },
    {
      "value": 19,
      "totalTitles": 2
    },
    {
      "value": 20,
      "totalTitles": 2
    },
    {
      "value": 21,
      "totalTitles": 3
    },
    {
      "value": 22,
      "totalTitles": 16
    },
    {
      "value": 23,
      "totalTitles": 13
    },
    {
      "value": 24,
      "totalTitles": 23
    },
    {
      "value": 25,
      "totalTitles": 11
    },
    {
      "value": 26,
      "totalTitles": 6
    },
    {
      "value": 27,
      "totalTitles": 3
    },
    {
      "value": 28,
      "totalTitles": 10
    },
    {
      "value": 29,
      "totalTitles": 11
    },
    {
      "value": 30,
      "totalTitles": 6
    },
    {
      "value": 31,
      "totalTitles": 2
    },
    {
      "value": 32,
      "totalTitles": 9
    },
    {
      "value": 33,
      "totalTitles": 6
    },
    {
      "value": 34,
      "totalTitles": 3
    },
    {
      "value": 35,
      "totalTitles": 5
    },
    {
      "value": 36,
      "totalTitles": 5
    },
    {
      "value": 37,
      "totalTitles": 3
    },
    {
      "value": 38,
      "totalTitles": 5
    },
    {
      "value": 39,
      "totalTitles": 2
    },
    {
      "value": 40,
      "totalTitles": 13
    },
    {
      "value": 41,
      "totalTitles": 3
    },
    {
      "value": 42,
      "totalTitles": 9
    },
    {
      "value": 43,
      "totalTitles": 1
    },
    {
      "value": 44,
      "totalTitles": 19
    },
    {
      "value": 45,
      "totalTitles": 10
    },
    {
      "value": 46,
      "totalTitles": 24
    },
    {
      "value": 47,
      "totalTitles": 11
    },
    {
      "value": 48,
      "totalTitles": 8
    },
    {
      "value": 49,
      "totalTitles": 9
    },
    {
      "value": 50,
      "totalTitles": 10
    },
    {
      "value": 51,
      "totalTitles": 11
    },
    {
      "value": 52,
      "totalTitles": 20
    },
    {
      "value": 53,
      "totalTitles": 24
    },
    {
      "value": 54,
      "totalTitles": 24
    },
    {
      "value": 55,
      "totalTitles": 16
    },
    {
      "value": 56,
      "totalTitles": 12
    },
    {
      "value": 57,
      "totalTitles": 14
    },
    {
      "value": 58,
      "totalTitles": 25
    },
    {
      "value": 59,
      "totalTitles": 25
    },
    {
      "value": 60,
      "totalTitles": 29
    },
    {
      "value": 61,
      "totalTitles": 31
    },
    {
      "value": 62,
      "totalTitles": 24
    },
    {
      "value": 63,
      "totalTitles": 32
    },
    {
      "value": 64,
      "totalTitles": 23
    },
    {
      "value": 65,
      "totalTitles": 25
    },
    {
      "value": 66,
      "totalTitles": 29
    },
    {
      "value": 67,
      "totalTitles": 21
    },
    {
      "value": 68,
      "totalTitles": 25
    },
    {
      "value": 69,
      "totalTitles": 28
    },
    {
      "value": 70,
      "totalTitles": 28
    },
    {
      "value": 71,
      "totalTitles": 28
    },
    {
      "value": 72,
      "totalTitles": 33
    },
    {
      "value": 73,
      "totalTitles": 30
    },
    {
      "value": 74,
      "totalTitles": 32
    },
    {
      "value": 75,
      "totalTitles": 35
    },
    {
      "value": 76,
      "totalTitles": 31
    },
    {
      "value": 77,
      "totalTitles": 30
    },
    {
      "value": 78,
      "totalTitles": 45
    },
    {
      "value": 79,
      "totalTitles": 35
    },
    {
      "value": 80,
      "totalTitles": 43
    },
    {
      "value": 81,
      "totalTitles": 62
    },
    {
      "value": 82,
      "totalTitles": 52
    },
    {
      "value": 83,
      "totalTitles": 65
    },
    {
      "value": 84,
      "totalTitles": 68
    },
    {
      "value": 85,
      "totalTitles": 73
    },
    {
      "value": 86,
      "totalTitles": 103
    },
    {
      "value": 87,
      "totalTitles": 101
    },
    {
      "value": 88,
      "totalTitles": 116
    },
    {
      "value": 89,
      "totalTitles": 106
    },
    {
      "value": 90,
      "totalTitles": 152
    },
    {
      "value": 91,
      "totalTitles": 144
    },
    {
      "value": 92,
      "totalTitles": 129
    },
    {
      "value": 93,
      "totalTitles": 146
    },
    {
      "value": 94,
      "totalTitles": 146
    },
    {
      "value": 95,
      "totalTitles": 137
    },
    {
      "value": 96,
      "totalTitles": 130
    },
    {
      "value": 97,
      "totalTitles": 146
    },
    {
      "value": 98,
      "totalTitles": 120
    },
    {
      "value": 99,
      "totalTitles": 118
    },
    {
      "value": 100,
      "totalTitles": 108
    },
    {
      "value": 101,
      "totalTitles": 116
    },
    {
      "value": 102,
      "totalTitles": 122
    },
    {
      "value": 103,
      "totalTitles": 114
    },
    {
      "value": 104,
      "totalTitles": 104
    },
    {
      "value": 105,
      "totalTitles": 101
    },
    {
      "value": 106,
      "totalTitles": 111
    },
    {
      "value": 107,
      "totalTitles": 98
    },
    {
      "value": 108,
      "totalTitles": 87
    },
    {
      "value": 109,
      "totalTitles": 69
    },
    {
      "value": 110,
      "totalTitles": 97
    },
    {
      "value": 111,
      "totalTitles": 68
    },
    {
      "value": 112,
      "totalTitles": 74
    },
    {
      "value": 113,
      "totalTitles": 69
    },
    {
      "value": 114,
      "totalTitles": 56
    },
    {
      "value": 115,
      "totalTitles": 61
    },
    {
      "value": 116,
      "totalTitles": 80
    },
    {
      "value": 117,
      "totalTitles": 61
    },
    {
      "value": 118,
      "totalTitles": 65
    },
    {
      "value": 119,
      "totalTitles": 63
    },
    {
      "value": 120,
      "totalTitles": 56
    },
    {
      "value": 121,
      "totalTitles": 54
    },
    {
      "value": 122,
      "totalTitles": 45
    },
    {
      "value": 123,
      "totalTitles": 44
    },
    {
      "value": 124,
      "totalTitles": 52
    },
    {
      "value": 125,
      "totalTitles": 36
    },
    {
      "value": 126,
      "totalTitles": 44
    },
    {
      "value": 127,
      "totalTitles": 48
    },
    {
      "value": 128,
      "totalTitles": 41
    },
    {
      "value": 129,
      "totalTitles": 32
    },
    {
      "value": 130,
      "totalTitles": 40
    },
    {
      "value": 131,
      "totalTitles": 34
    },
    {
      "value": 132,
      "totalTitles": 37
    },
    {
      "value": 133,
      "totalTitles": 42
    },
    {
      "value": 134,
      "totalTitles": 22
    },
    {
      "value": 135,
      "totalTitles": 39
    },
    {
      "value": 136,
      "totalTitles": 23
    },
    {
      "value": 137,
      "totalTitles": 38
    },
    {
      "value": 138,
      "totalTitles": 21
    },
    {
      "value": 139,
      "totalTitles": 22
    },
    {
      "value": 140,
      "totalTitles": 25
    },
    {
      "value": 141,
      "totalTitles": 19
    },
    {
      "value": 142,
      "totalTitles": 13
    },
    {
      "value": 143,
      "totalTitles": 23
    },
    {
      "value": 144,
      "totalTitles": 9
    },
    {
      "value": 145,
      "totalTitles": 18
    },
    {
      "value": 146,
      "totalTitles": 13
    },
    {
      "value": 147,
      "totalTitles": 12
    },
    {
      "value": 148,
      "totalTitles": 19
    },
    {
      "value": 149,
      "totalTitles": 15
    },
    {
      "value": 150,
      "totalTitles": 17
    },
    {
      "value": 151,
      "totalTitles": 15
    },
    {
      "value": 152,
      "totalTitles": 5
    },
    {
      "value": 153,
      "totalTitles": 11
    },
    {
      "value": 154,
      "totalTitles": 13
    },
    {
      "value": 155,
      "totalTitles": 10
    },
    {
      "value": 156,
      "totalTitles": 10
    },
    {
      "value": 157,
      "totalTitles": 6
    },
    {
      "value": 158,
      "totalTitles": 12
    },
    {
      "value": 159,
      "totalTitles": 6
    },
    {
      "value": 160,
      "totalTitles": 6
    },
    {
      "value": 161,
      "totalTitles": 10
    },
    {
      "value": 162,
      "totalTitles": 14
    },
    {
      "value": 163,
      "totalTitles": 11
    },
    {
      "value": 164,
      "totalTitles": 4
    },
    {
      "value": 165,
      "totalTitles": 8
    },
    {
      "value": 166,
      "totalTitles": 8
    },
    {
      "value": 167,
      "totalTitles": 1
    },
    {
      "value": 168,
      "totalTitles": 7
    },
    {
      "value": 169,
      "totalTitles": 2
    },
    {
      "value": 170,
      "totalTitles": 5
    },
    {
      "value": 171,
      "totalTitles": 7
    },
    {
      "value": 172,
      "totalTitles": 4
    },
    {
      "value": 173,
      "totalTitles": 6
    },
    {
      "value": 174,
      "totalTitles": 2
    },
    {
      "value": 176,
      "totalTitles": 5
    },
    {
      "value": 177,
      "totalTitles": 5
    },
    {
      "value": 178,
      "totalTitles": 1
    },
    {
      "value": 179,
      "totalTitles": 2
    },
    {
      "value": 180,
      "totalTitles": 2
    },
    {
      "value": 181,
      "totalTitles": 4
    },
    {
      "value": 182,
      "totalTitles": 3
    },
    {
      "value": 185,
      "totalTitles": 6
    },
    {
      "value": 186,
      "totalTitles": 1
    },
    {
      "value": 187,
      "totalTitles": 2
    },
    {
      "value": 189,
      "totalTitles": 1
    },
    {
      "value": 190,
      "totalTitles": 2
    },
    {
      "value": 191,
      "totalTitles": 1
    },
    {
      "value": 192,
      "totalTitles": 2
    },
    {
      "value": 193,
      "totalTitles": 1
    },
    {
      "value": 194,
      "totalTitles": 1
    },
    {
      "value": 195,
      "totalTitles": 2
    },
    {
      "value": 196,
      "totalTitles": 1
    },
    {
      "value": 200,
      "totalTitles": 1
    },
    {
      "value": 201,
      "totalTitles": 1
    },
    {
      "value": 203,
      "totalTitles": 1
    },
    {
      "value": 204,
      "totalTitles": 2
    },
    {
      "value": 205,
      "totalTitles": 1
    },
    {
      "value": 208,
      "totalTitles": 1
    },
    {
      "value": 209,
      "totalTitles": 2
    },
    {
      "value": 212,
      "totalTitles": 1
    },
    {
      "value": 214,
      "totalTitles": 1
    },
    {
      "value": 224,
      "totalTitles": 1
    },
    {
      "value": 228,
      "totalTitles": 1
    },
    {
      "value": 229,
      "totalTitles": 1
    },
    {
      "value": 230,
      "totalTitles": 1
    },
    {
      "value": 233,
      "totalTitles": 1
    },
    {
      "value": 237,
      "totalTitles": 1
    },
    {
      "value": 253,
      "totalTitles": 1
    },
    {
      "value": 273,
      "totalTitles": 1
    },
    {
      "value": 312,
      "totalTitles": 1
    }
  ],
  "PS04_tv_seasons": [
    {
      "value": 1,
      "totalTitles": 1793
    },
    {
      "value": 2,
      "totalTitles": 425
    },
    {
      "value": 3,
      "totalTitles": 199
    },
    {
      "value": 4,
      "totalTitles": 95
    },
    {
      "value": 5,
      "totalTitles": 65
    },
    {
      "value": 6,
      "totalTitles": 33
    },
    {
      "value": 7,
      "totalTitles": 23
    },
    {
      "value": 8,
      "totalTitles": 17
    },
    {
      "value": 9,
      "totalTitles": 9
    },
    {
      "value": 10,
      "totalTitles": 7
    },
    {
      "value": 11,
      "totalTitles": 2
    },
    {
      "value": 12,
      "totalTitles": 2
    },
    {
      "value": 13,
      "totalTitles": 3
    },
    {
      "value": 15,
      "totalTitles": 2
    },
    {
      "value": 17,
      "totalTitles": 1
    }
  ],
  "PS04_runtime_histogram_15min": [
    {
      "binStart": 0,
      "binEnd": 15,
      "totalTitles": 16
    },
    {
      "binStart": 15,
      "binEnd": 30,
      "totalTitles": 108
    },
    {
      "binStart": 30,
      "binEnd": 45,
      "totalTitles": 91
    },
    {
      "binStart": 45,
      "binEnd": 60,
      "totalTitles": 243
    },
    {
      "binStart": 60,
      "binEnd": 75,
      "totalTitles": 418
    },
    {
      "binStart": 75,
      "binEnd": 90,
      "totalTitles": 965
    },
    {
      "binStart": 90,
      "binEnd": 105,
      "totalTitles": 1932
    },
    {
      "binStart": 105,
      "binEnd": 120,
      "totalTitles": 1160
    },
    {
      "binStart": 120,
      "binEnd": 135,
      "totalTitles": 627
    },
    {
      "binStart": 135,
      "binEnd": 150,
      "totalTitles": 309
    },
    {
      "binStart": 150,
      "binEnd": 165,
      "totalTitles": 150
    },
    {
      "binStart": 165,
      "binEnd": 180,
      "totalTitles": 63
    },
    {
      "binStart": 180,
      "binEnd": 195,
      "totalTitles": 26
    },
    {
      "binStart": 195,
      "binEnd": 210,
      "totalTitles": 12
    },
    {
      "binStart": 210,
      "binEnd": 225,
      "totalTitles": 3
    },
    {
      "binStart": 225,
      "binEnd": 240,
      "totalTitles": 5
    },
    {
      "binStart": 240,
      "binEnd": 255,
      "totalTitles": 1
    },
    {
      "binStart": 270,
      "binEnd": 285,
      "totalTitles": 1
    },
    {
      "binStart": 300,
      "binEnd": 315,
      "totalTitles": 1
    }
  ],
  "PS04_medians": {
    "medianMovieRuntimeMinutes": 98,
    "medianTVShowSeasons": 1.0
  },
  "PS05_top5_country_format": [
    {
      "country": "United States",
      "contentType": "Movie",
      "totalTitles": 2752
    },
    {
      "country": "United States",
      "contentType": "TV Show",
      "totalTitles": 938
    },
    {
      "country": "India",
      "contentType": "Movie",
      "totalTitles": 962
    },
    {
      "country": "India",
      "contentType": "TV Show",
      "totalTitles": 84
    },
    {
      "country": "United Kingdom",
      "contentType": "Movie",
      "totalTitles": 534
    },
    {
      "country": "United Kingdom",
      "contentType": "TV Show",
      "totalTitles": 272
    },
    {
      "country": "Canada",
      "contentType": "Movie",
      "totalTitles": 319
    },
    {
      "country": "Canada",
      "contentType": "TV Show",
      "totalTitles": 126
    },
    {
      "country": "France",
      "contentType": "Movie",
      "totalTitles": 303
    },
    {
      "country": "France",
      "contentType": "TV Show",
      "totalTitles": 90
    }
  ],
  "PS05_top5_movie_genres_2018_2021": [
    {
      "country": "United States",
      "genre": "Dramas",
      "totalTitles": 703
    },
    {
      "country": "United States",
      "genre": "International Movies",
      "totalTitles": 125
    },
    {
      "country": "United States",
      "genre": "Comedies",
      "totalTitles": 580
    },
    {
      "country": "United States",
      "genre": "Action & Adventure",
      "totalTitles": 373
    },
    {
      "country": "United States",
      "genre": "Independent Movies",
      "totalTitles": 297
    },
    {
      "country": "India",
      "genre": "Dramas",
      "totalTitles": 557
    },
    {
      "country": "India",
      "genre": "International Movies",
      "totalTitles": 715
    },
    {
      "country": "India",
      "genre": "Comedies",
      "totalTitles": 291
    },
    {
      "country": "India",
      "genre": "Action & Adventure",
      "totalTitles": 107
    },
    {
      "country": "India",
      "genre": "Independent Movies",
      "totalTitles": 138
    },
    {
      "country": "United Kingdom",
      "genre": "Dramas",
      "totalTitles": 174
    },
    {
      "country": "United Kingdom",
      "genre": "International Movies",
      "totalTitles": 118
    },
    {
      "country": "United Kingdom",
      "genre": "Comedies",
      "totalTitles": 80
    },
    {
      "country": "United Kingdom",
      "genre": "Action & Adventure",
      "totalTitles": 78
    },
    {
      "country": "United Kingdom",
      "genre": "Independent Movies",
      "totalTitles": 63
    },
    {
      "country": "Canada",
      "genre": "Dramas",
      "totalTitles": 70
    },
    {
      "country": "Canada",
      "genre": "International Movies",
      "totalTitles": 36
    },
    {
      "country": "Canada",
      "genre": "Comedies",
      "totalTitles": 67
    },
    {
      "country": "Canada",
      "genre": "Action & Adventure",
      "totalTitles": 36
    },
    {
      "country": "Canada",
      "genre": "Independent Movies",
      "totalTitles": 39
    },
    {
      "country": "France",
      "genre": "Dramas",
      "totalTitles": 126
    },
    {
      "country": "France",
      "genre": "International Movies",
      "totalTitles": 149
    },
    {
      "country": "France",
      "genre": "Comedies",
      "totalTitles": 35
    },
    {
      "country": "France",
      "genre": "Action & Adventure",
      "totalTitles": 30
    },
    {
      "country": "France",
      "genre": "Independent Movies",
      "totalTitles": 58
    }
  ]
};
var pipelines = {
  "PS04_format": [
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
  ],
  "PS04_movie_runtime_frequency": [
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
  ],
  "PS04_tv_seasons": [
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
  ],
  "PS04_runtime_histogram_15min": [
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
  ],
  "PS05_top5_country_format": [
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
  ],
  "PS05_top5_movie_genres_2018_2021": [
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
  ]
};
function canonical(rows) {
  return rows.map(r => JSON.stringify(Object.fromEntries(Object.keys(r).sort().map(k => [k,r[k]])))).sort().join("\n");
}
var actual = {};
var checks = {};
actual.validation = {
  totalTitles:c.countDocuments({}),
  uniqueShowIds:c.distinct("show_id").length,
  knownAddedYears:c.countDocuments({added_year:{$type:"number"}}),
  knownCountries:c.countDocuments({countries:{$type:"string"}}),
  knownGenres:c.countDocuments({genres:{$type:"string"}})
};
checks.validation = canonical([actual.validation]) === canonical([expected.validation]);
for (var k of Object.keys(pipelines)) {
  actual[k] = c.aggregate(pipelines[k],{allowDiskUse:true}).toArray();
  checks[k] = canonical(actual[k]) === canonical(expected[k]);
}
function median(rows) {
  var values = rows.flatMap(r => Array(r.totalTitles).fill(r.value));
  values.sort((a,b) => a-b);
  var n=values.length;
  return n ? (values[Math.floor((n-1)/2)]+values[Math.floor(n/2)])/2 : null;
}
actual.PS04_medians = {medianMovieRuntimeMinutes:median(actual.PS04_movie_runtime_frequency),medianTVShowSeasons:median(actual.PS04_tv_seasons)};
checks.PS04_medians = canonical([actual.PS04_medians]) === canonical([expected.PS04_medians]);
printjson({validation:actual.validation,format:actual.PS04_format,medians:actual.PS04_medians,checks,allPassed:Object.values(checks).every(Boolean)});
