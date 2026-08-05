const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6, select: false },

    // Onboarding / profile data used by the smart diet engine
    profile: {
      age: { type: Number },
      gender: { type: String, enum: ["male", "female", "other"] },
      heightCm: { type: Number },
      weightKg: { type: Number },
      activityLevel: {
        type: String,
        enum: ["sedentary", "light", "moderate", "active", "very_active"],
        default: "moderate",
      },
      goal: {
        type: String,
        enum: ["lose_weight", "maintain", "gain_muscle", "gain_weight"],
        default: "maintain",
      },
      dietaryPreference: {
        type: String,
        enum: ["none", "vegetarian", "vegan", "keto", "high_protein", "low_carb"],
        default: "none",
      },
      allergies: [{ type: String }],
      targetWeightKg: { type: Number },
      dailyWaterGoalL: { type: Number, default: 3 },
      onboardingComplete: { type: Boolean, default: false },
    },

    favoriteFoods: [{ type: mongoose.Schema.Types.ObjectId, ref: "Food" }],
  },
  { timestamps: true }
);

UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

UserSchema.methods.comparePassword = function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model("User", UserSchema);
