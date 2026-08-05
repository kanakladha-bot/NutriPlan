const Food = require("../models/Food");
const DietPlan = require("../models/DietPlan");
const WeeklyPlan = require("../models/WeeklyPlan");
const User = require("../models/User");
const {
  calculateTargets,
  generateMealPlan,
  generateWeeklyPlan,
  generateTips,
} = require("../utils/dietEngine");

// @route POST /api/diet/generate
// Runs the smart diet engine against the logged-in user's profile and
// saves a fresh personalized plan.
const generatePlan = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    const { profile } = user;

    if (!profile.age || !profile.heightCm || !profile.weightKg || !profile.gender) {
      return res.status(400).json({
        message: "Please complete onboarding (age, gender, height, weight) before generating a plan",
      });
    }

    const targets = calculateTargets(profile);
    const foods = await Food.find({});

    if (foods.length === 0) {
      return res.status(400).json({
        message: "No foods found in the database. Please run the seed script first (npm run seed).",
      });
    }

    const meals = generateMealPlan(foods, targets, profile);
    const tips = generateTips(profile, targets);

    const plan = await DietPlan.create({
      user: user._id,
      targets,
      meals,
      tips,
    });

    res.status(201).json(plan);
  } catch (err) {
    next(err);
  }
};

// @route GET /api/diet/latest
const getLatestPlan = async (req, res, next) => {
  try {
    const plan = await DietPlan.findOne({ user: req.user._id }).sort({ createdAt: -1 });
    if (!plan) return res.status(404).json({ message: "No diet plan found yet — generate one first" });
    res.json(plan);
  } catch (err) {
    next(err);
  }
};

// @route GET /api/diet/history
const getPlanHistory = async (req, res, next) => {
  try {
    const plans = await DietPlan.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(20);
    res.json(plans);
  } catch (err) {
    next(err);
  }
};

// @route POST /api/diet/generate-week
const generateWeekPlan = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    const { profile } = user;

    if (!profile.age || !profile.heightCm || !profile.weightKg || !profile.gender) {
      return res.status(400).json({
        message: "Please complete onboarding before generating a weekly plan",
      });
    }

    const targets = calculateTargets(profile);
    const foods = await Food.find({});
    if (foods.length === 0) {
      return res.status(400).json({ message: "No foods found. Run the seed script first (npm run seed)." });
    }

    const days = generateWeeklyPlan(foods, targets, profile);

    const weekly = await WeeklyPlan.create({
      user: user._id,
      targets: {
        calories: targets.calories,
        proteinG: targets.proteinG,
        carbsG: targets.carbsG,
        fatG: targets.fatG,
      },
      days,
    });

    res.status(201).json(weekly);
  } catch (err) {
    next(err);
  }
};

// @route GET /api/diet/week/latest
const getLatestWeekPlan = async (req, res, next) => {
  try {
    const plan = await WeeklyPlan.findOne({ user: req.user._id }).sort({ createdAt: -1 });
    if (!plan) return res.status(404).json({ message: "No weekly plan found yet — generate one first" });
    res.json(plan);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  generatePlan,
  getLatestPlan,
  getPlanHistory,
  generateWeekPlan,
  getLatestWeekPlan,
};
