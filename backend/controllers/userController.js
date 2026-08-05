const User = require("../models/User");

// @route PUT /api/users/profile
// Used by the onboarding flow and profile edits. Anything the diet engine
// needs (age, gender, height, weight, activity, goal, preferences) lives here.
const updateProfile = async (req, res, next) => {
  try {
    const allowedFields = [
      "age",
      "gender",
      "heightCm",
      "weightKg",
      "activityLevel",
      "goal",
      "dietaryPreference",
      "allergies",
      "targetWeightKg",
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[`profile.${field}`] = req.body[field];
      }
    }
    updates["profile.onboardingComplete"] = true;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    res.json(user);
  } catch (err) {
    next(err);
  }
};

const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    res.json(user);
  } catch (err) {
    next(err);
  }
};

// @route POST /api/users/favorites/:foodId
// Toggles a food in/out of the user's favorites list.
const toggleFavorite = async (req, res, next) => {
  try {
    const { foodId } = req.params;
    const user = await User.findById(req.user._id);

    const alreadyFavorite = user.favoriteFoods.some((id) => id.toString() === foodId);
    if (alreadyFavorite) {
      user.favoriteFoods = user.favoriteFoods.filter((id) => id.toString() !== foodId);
    } else {
      user.favoriteFoods.push(foodId);
    }
    await user.save();

    res.json({ favoriteFoods: user.favoriteFoods, isFavorite: !alreadyFavorite });
  } catch (err) {
    next(err);
  }
};

// @route GET /api/users/favorites
const getFavorites = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate("favoriteFoods");
    res.json(user.favoriteFoods);
  } catch (err) {
    next(err);
  }
};

module.exports = { updateProfile, getProfile, toggleFavorite, getFavorites };
