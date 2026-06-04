const mongoose = require("mongoose");

const bookBorrowingSchema = new mongoose.Schema({
    registrationNUmber:{
        type:String,
        required:true
    },
    bookId:{
        type:String,
        required:true
    },
    loanDtae:{
        type:Date
    },
    returnDate:{
         type:Date
    },
    returned:{
        type:Boolean,
        default:false
    }
});

module.exports = mongoose.model("books",bookBorrowingSchema);