const express = require("express");
const router = express.Router();
const { getFoods, createFood } = require("../controllers/foodController");
const { protect } = require("../middleware/auth");

router.get("/", protect, getFoods);
router.post("/", protect, createFood);

module.exports = router;
