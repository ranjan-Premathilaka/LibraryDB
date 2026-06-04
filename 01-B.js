db.Students.find({age:{$gte:21}});

db.Students.find({major:"Computer Science"});

db.Students.updateOne({registrationNumber:"2019ASP01"},{$set:{major:"Physics"}});

db.Students.deleteOne({registrationNumber:"2019ASP01"});