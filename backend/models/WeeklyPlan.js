const mongoose = require("mongoose");

const MealItemSchema = new mongoose.Schema(
  {
    food: { type: mongoose.Schema.Types.ObjectId, ref: "Food" },
    name: String,
    calories: Number,
    macros: {
      proteinG: Number,
      carbsG: Number,
      fatG: Number,
    },
  },
  { _id: false }
);

const DaySchema = new mongoose.Schema(
  {
    day: { type: String, required: true }, // Monday, Tuesday, ...
    meals: {
      breakfast: [MealItemSchema],
      lunch: [MealItemSchema],
      dinner: [MealItemSchema],
      snack: [MealItemSchema],
    },
    totalCalories: Number,
  },
  { _id: false }
);

const WeeklyPlanSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    generatedFor: { type: Date, default: Date.now },
    targets: {
      calories: Number,
      proteinG: Number,
      carbsG: Number,
      fatG: Number,
    },
    days: [DaySchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("WeeklyPlan", WeeklyPlanSchema);
