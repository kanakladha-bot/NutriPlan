const mongoose = require("mongoose");

const ProgressSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    date: { type: Date, default: Date.now },
    weightKg: { type: Number, required: true },
    caloriesConsumed: { type: Number },
    waterIntakeL: { type: Number },
    note: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Progress", ProgressSchema);
