const moongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    registerationNumber: {
        type: String,
        required: true
    },
    name:{
        type: String,
        required: true
    },
    age:{
        type:Number,
        required:true
    },
    major:{
        type:String,
        default:"Mathematics",
    }
});

module.exports = mongoose.model("Student", studentSchema);