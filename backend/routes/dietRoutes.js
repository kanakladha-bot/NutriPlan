const express = require("express");
const router = express.Router();
const {
  generatePlan,
  getLatestPlan,
  getPlanHistory,
  generateWeekPlan,
  getLatestWeekPlan,
} = require("../controllers/dietController");
const { protect } = require("../middleware/auth");

router.post("/generate", protect, generatePlan);
router.get("/latest", protect, getLatestPlan);
router.get("/history", protect, getPlanHistory);
router.post("/generate-week", protect, generateWeekPlan);
router.get("/week/latest", protect, getLatestWeekPlan);

module.exports = router;
