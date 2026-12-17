const d=db.getSiblingDB("bdma_075036_a2");
printjson(d.loans_raw.aggregate([
  {
    "$set": {
      "principal": {
        "$convert": {
          "input": "$principal",
          "to": "int",
          "onError": null,
          "onNull": null
        }
      },
      "product": {
        "$toLower": {
          "$trim": {
            "input": "$product"
          }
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
      "_id": "$loanId",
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
      "principal": {
        "$gt": 0
      },
      "received": {
        "$gte": 0
      },
      "product": {
        "$in": [
          "personal",
          "auto",
          "education"
        ]
      },
      "risk": {
        "$in": [
          "Low",
          "Medium",
          "High"
        ]
      },
      "defaulted": {
        "$type": "bool"
      },
      "year": 2025
    }
  },
  {
    "$out": "loans_clean"
  }
]).toArray());