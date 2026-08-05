const Progress = require("../models/Progress");
const User = require("../models/User");
const { calculateStreak } = require("../utils/dietEngine");

// @route POST /api/progress
const logProgress = async (req, res, next) => {
  try {
    const { weightKg, caloriesConsumed, waterIntakeL, note, date } = req.body;
    if (!weightKg) {
      return res.status(400).json({ message: "weightKg is required" });
    }

    const entry = await Progress.create({
      user: req.user._id,
      weightKg,
      caloriesConsumed,
      waterIntakeL,
      note,
      date: date || Date.now(),
    });

    res.status(201).json(entry);
  } catch (err) {
    next(err);
  }
};

// @route GET /api/progress
const getProgress = async (req, res, next) => {
  try {
    const entries = await Progress.find({ user: req.user._id }).sort({ date: 1 });
    res.json(entries);
  } catch (err) {
    next(err);
  }
};

// @route DELETE /api/progress/:id
const deleteProgress = async (req, res, next) => {
  try {
    const entry = await Progress.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!entry) return res.status(404).json({ message: "Entry not found" });
    res.json({ message: "Entry deleted" });
  } catch (err) {
    next(err);
  }
};

// @route PATCH /api/progress/water
// Upserts today's entry and increments its water intake — used by the
// dashboard's quick-add water tracker widget.
const quickAddWater = async (req, res, next) => {
  try {
    const { amountL } = req.body;
    if (!amountL) return res.status(400).json({ message: "amountL is required" });

    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    let entry = await Progress.findOne({
      user: req.user._id,
      date: { $gte: startOfDay, $lte: endOfDay },
    });

    if (entry) {
      entry.waterIntakeL = Math.max(0, (entry.waterIntakeL || 0) + amountL);
      await entry.save();
    } else {
      const user = await User.findById(req.user._id);
      entry = await Progress.create({
        user: req.user._id,
        weightKg: user.profile.weightKg || 0,
        waterIntakeL: Math.max(0, amountL),
      });
    }

    res.json(entry);
  } catch (err) {
    next(err);
  }
};

// @route GET /api/progress/today
const getToday = async (req, res, next) => {
  try {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const entry = await Progress.findOne({
      user: req.user._id,
      date: { $gte: startOfDay, $lte: endOfDay },
    });

    res.json(entry || null);
  } catch (err) {
    next(err);
  }
};

// @route GET /api/progress/stats
// Powers the achievements/badges UI: streaks + weight-goal progress.
const getStats = async (req, res, next) => {
  try {
    const entries = await Progress.find({ user: req.user._id }).sort({ date: 1 });
    const streak = calculateStreak(entries);

    const user = await User.findById(req.user._id);
    let weightProgress = null;
    if (entries.length > 0 && user.profile.targetWeightKg) {
      const startWeight = entries[0].weightKg;
      const currentWeight = entries[entries.length - 1].weightKg;
      const target = user.profile.targetWeightKg;
      const totalDelta = startWeight - target;
      const currentDelta = startWeight - currentWeight;
      const percent = totalDelta !== 0 ? Math.min(100, Math.max(0, Math.round((currentDelta / totalDelta) * 100))) : 0;
      weightProgress = { startWeight, currentWeight, target, percent };
    }

    res.json({ ...streak, weightProgress });
  } catch (err) {
    next(err);
  }
};

module.exports = { logProgress, getProgress, deleteProgress, quickAddWater, getToday, getStats };
