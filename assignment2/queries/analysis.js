const d=db.getSiblingDB("bdma_075036_a2");
for (const minimum of [100,500,3000,3250]) {
 printjson({minimum,risk:d.loans_clean.aggregate([{$group:{_id:"$risk",n:{$sum:1},defaults:{$sum:{$cond:["$defaulted",1,0]}}}},{$match:{n:{$gte:minimum}}},{$set:{rate:{$multiply:[100,{$divide:["$defaults","$n"]}]}}},{$sort:{rate:-1,_id:1}}]).toArray()});
 printjson({minimum,product:d.loans_clean.aggregate([{$group:{_id:"$product",n:{$sum:1},principal:{$sum:"$principal"},received:{$sum:"$received"}}},{$match:{n:{$gte:minimum}}},{$set:{netReturn:{$multiply:[100,{$divide:[{$subtract:["$received","$principal"]},"$principal"]}]}}},{$sort:{netReturn:-1,_id:1}}]).toArray()});
}