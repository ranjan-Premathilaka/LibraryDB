const express= require("express");
const router=express.Router();

const{
    addBookBorrowing,
    getAllBorrowings,
    returnUpdate,
    deleteBooks,        
    retriveReturned
}= require("../controllers/bookBorrowingController");

router.post("/",addBookBorrowing);
router.get("/",getAllBorrowings);
router.put("/return",returnUpdate);
router.delete("/",deleteBooks);
router.get("/returned",retriveReturned);

module.exports=router;