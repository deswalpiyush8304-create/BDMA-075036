const d=db.getSiblingDB("bdma_075036_a1");
printjson(d.performances_raw.aggregate([
  {
    "$set": {
      "points": {
        "$convert": {
          "input": "$points",
          "to": "int",
          "onError": null,
          "onNull": null
        }
      },
      "role": {
        "$trim": {
          "input": "$role"
        }
      }
    }
  },
  {
    "$sort": {
      "_id": 1
    }
  },
  {
    "$group": {
      "_id": "$eventId",
      "doc": {
        "$first": "$$ROOT"
      }
    }
  },
  {
    "$replaceRoot": {
      "newRoot": "$doc"
    }
  },
  {
    "$match": {
      "points": {
        "$gte": 0
      },
      "role": "starter"
    }
  },
  {
    "$lookup": {
      "from": "matches",
      "localField": "matchId",
      "foreignField": "_id",
      "as": "m"
    }
  },
  {
    "$lookup": {
      "from": "players",
      "localField": "playerId",
      "foreignField": "_id",
      "as": "p"
    }
  },
  {
    "$match": {
      "$expr": {
        "$and": [
          {
            "$eq": [
              {
                "$size": "$m"
              },
              1
            ]
          },
          {
            "$eq": [
              {
                "$size": "$p"
              },
              1
            ]
          },
          {
            "$eq": [
              {
                "$arrayElemAt": [
                  "$m.home",
                  0
                ]
              },
              {
                "$arrayElemAt": [
                  "$p.teamId",
                  0
                ]
              }
            ]
          }
        ]
      }
    }
  },
  {
    "$unset": [
      "m",
      "p"
    ]
  },
  {
    "$out": "performances_clean"
  }
]).toArray());