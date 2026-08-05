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

const DietPlanSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    generatedFor: { type: Date, default: Date.now },
    targets: {
      calories: Number,
      proteinG: Number,
      carbsG: Number,
      fatG: Number,
      bmr: Number,
      tdee: Number,
      bmi: Number,
      bmiCategory: String,
    },
    meals: {
      breakfast: [MealItemSchema],
      lunch: [MealItemSchema],
      dinner: [MealItemSchema],
      snack: [MealItemSchema],
    },
    tips: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("DietPlan", DietPlanSchema);
