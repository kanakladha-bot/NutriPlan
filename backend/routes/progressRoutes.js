const express = require("express");
const router = express.Router();
const {
  logProgress,
  getProgress,
  deleteProgress,
  quickAddWater,
  getToday,
  getStats,
} = require("../controllers/progressController");
const { protect } = require("../middleware/auth");

router.post("/", protect, logProgress);
router.get("/", protect, getProgress);
router.delete("/:id", protect, deleteProgress);
router.patch("/water", protect, quickAddWater);
router.get("/today", protect, getToday);
router.get("/stats", protect, getStats);

module.exports = router;
