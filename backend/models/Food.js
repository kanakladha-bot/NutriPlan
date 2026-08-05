const mongoose = require("mongoose");

const FoodSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ["breakfast", "lunch", "dinner", "snack", "beverage"],
      required: true,
    },
    caloriesPerServing: { type: Number, required: true },
    servingSize: { type: String, default: "1 serving" },
    macros: {
      proteinG: { type: Number, default: 0 },
      carbsG: { type: Number, default: 0 },
      fatG: { type: Number, default: 0 },
      fiberG: { type: Number, default: 0 },
    },
    tags: [{ type: String }], // e.g. vegetarian, vegan, keto, high_protein, low_carb, gluten_free
    allergens: [{ type: String }], // e.g. nuts, dairy, gluten, soy, eggs
    imageEmoji: { type: String, default: "🍽️" },
    description: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Food", FoodSchema);
