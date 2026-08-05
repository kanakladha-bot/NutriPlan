const express = require("express");
const router = express.Router();
const { updateProfile, getProfile, toggleFavorite, getFavorites } = require("../controllers/userController");
const { protect } = require("../middleware/auth");

router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.get("/favorites", protect, getFavorites);
router.post("/favorites/:foodId", protect, toggleFavorite);

module.exports = router;
