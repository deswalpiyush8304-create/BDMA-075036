const d=db.getSiblingDB("bdma_075036_a1");
printjson(d.performances_clean.find({points:{$gte:25},role:"starter"},{_id:0,eventId:1,points:1}).sort({points:-1,eventId:1}).limit(5).toArray());
printjson(d.performances_raw.countDocuments({}));
printjson(d.performances_clean.aggregate([{$lookup:{from:"players",localField:"playerId",foreignField:"_id",as:"player"}},{$unwind:"$player"},{$group:{_id:"$player.teamId",n:{$sum:1},points:{$sum:"$points"}}},{$sort:{points:-1,_id:1}},{$limit:5}]).toArray());