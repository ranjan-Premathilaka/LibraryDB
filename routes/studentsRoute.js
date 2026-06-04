const express = require("express");
const router = express.Router();

const { addStudent } = require("../controllers/studentController");

// POST /api/students
router.post("/", addStudent);

module.exports = router;