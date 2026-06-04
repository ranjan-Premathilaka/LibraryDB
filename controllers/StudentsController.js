const Student = require("../models/Student.js");

const addStudent = async (req,res)=>{
    try{
        const existingStudent = await Student.findOne({
            registrationNumber:req.body.registrationNumber
        });
        if(existingStudent){
            return res.status(400).jasn({
                message:"Student with this registration number already exists" 
            });
        }
        const Student = new Student({req.body});
        await Student.save();
        res.status(200).jasn({
            message:"Student added successfully",
        });
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
    
}

module.exports={addStudent};