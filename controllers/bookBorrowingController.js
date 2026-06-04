const BookBorrowing = require("../models/bookBorrowingModel");

// Add a new borrowing record
const addBookBorrowing = async (req, res) => {

    try {

        // Create a new object using data sent from Postman
        const book = new BookBorrowing(req.body);

        // Save the object to MongoDB
        await book.save();

        // Send saved data back to the user
        res.status(201).json(book);

    } catch (error) {

        // If an error happens, send error message
        res.status(500).json({
            message: error.message
        });

    }
};

const getAllBorrowings = async(req,res)=>{
    try{
        const borrowings = await BookBorrowing.find();
        res.status(200).json(borrowings);
    }catch(error){
        res.status(500).json({
            message:error.message
        });

    }
}

const returnUpdate = async(req,res)=>{
    try{
        const uptateStatus = await BookBorrowing.findOneAndUpdate(
            { bookId:req.body.bookId},
            req.body,
            { new: true}
        );
        res.status(200).json(uptateStatus);
        if(!updateStatus){
            return res.status(404).json({
                message:"Book borrowing record not found"
            });
        }
    }
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }
}
/*findOneAndUpdate(
    { bookId: "B001" },   // what to find
    { returned: true },   // what to change
    { new: true }         // return updated version
);*/

const deleteBooks = async(req,res)=>{
    try{
        const deleteStatus = await BookBorrowing.findOneAndDelete({
            registrationNumber:req.body.registrationNumber
        });
        if(!deleteStatus){
            return res.status(404).json({
                message:"cannot find book to delete"
            });
        }
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
}

const retriveReturned=async(req,res)=>{
    try{
        const findRetrived = await BookBorrowing.find({
            returned:true
        });
        res.status(200).json(findRetrived);
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
}

module.exports = {
    addBookBorrowing,
    getAllBorrowings,
    returnUpdate,
    deleteBooks,        
    retriveReturned 
};