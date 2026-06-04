const express = require("express");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config();

const studentsRoutes = require("./routes/studentRoute");
const booksRoutes = require("./routes/bookBorrowingRoute");

const app = express();

app.use(express.json());

connectDB();

app.use("/api/students", studentsRoutes);
app.use("/api/books", booksRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});