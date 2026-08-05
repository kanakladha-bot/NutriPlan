/**
 * dietEngine.js
 * The "smart" core of the app.
 * - Calculates BMR (Mifflin-St Jeor equation)
 * - Calculates TDEE using activity multipliers
 * - Adjusts calorie target based on the user's goal
 * - Computes a macro split (protein / carbs / fat) tuned to the goal
 * - Calculates BMI + category
 * - Selects foods from the database that fit dietary preference / allergies
 *   and greedily builds a day's meal plan that lands close to the calorie
 *   and macro targets for each meal slot.
 */

const ACTIVITY_MULTIPLIERS = {
  sedentary: 1.2, // little or no exercise
  light: 1.375, // light exercise 1-3 days/week
  moderate: 1.55, // moderate exercise 3-5 days/week
  active: 1.725, // hard exercise 6-7 days/week
  very_active: 1.9, // very hard exercise & physical job
};

// Calorie adjustment applied on top of TDEE depending on the goal
const GOAL_CALORIE_ADJUSTMENT = {
  lose_weight: -500, // ~0.5kg/week deficit
  maintain: 0,
  gain_muscle: 300,
  gain_weight: 500,
};

// Macro split (percentage of total calories) tuned per goal
const GOAL_MACRO_SPLIT = {
  lose_weight: { protein: 0.35, carbs: 0.35, fat: 0.3 },
  maintain: { protein: 0.3, carbs: 0.4, fat: 0.3 },
  gain_muscle: { protein: 0.3, carbs: 0.45, fat: 0.25 },
  gain_weight: { protein: 0.25, carbs: 0.5, fat: 0.25 },
};

// Proportion of daily calories assigned to each meal slot
const MEAL_CALORIE_SPLIT = {
  breakfast: 0.25,
  lunch: 0.35,
  dinner: 0.3,
  snack: 0.1,
};

function calculateBMR({ gender, weightKg, heightCm, age }) {
  // Mifflin-St Jeor Equation
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  if (gender === "male") return Math.round(base + 5);
  if (gender === "female") return Math.round(base - 161);
  return Math.round(base - 78); // average adjustment for "other"
}

function calculateTDEE(bmr, activityLevel) {
  const multiplier = ACTIVITY_MULTIPLIERS[activityLevel] || ACTIVITY_MULTIPLIERS.moderate;
  return Math.round(bmr * multiplier);
}

function calculateBMI(weightKg, heightCm) {
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  return Math.round(bmi * 10) / 10;
}

function bmiCategory(bmi) {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal weight";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

function calculateTargets(profile) {
  const { age, gender, heightCm, weightKg, activityLevel, goal } = profile;

  const bmr = calculateBMR({ gender, weightKg, heightCm, age });
  const tdee = calculateTDEE(bmr, activityLevel);
  const adjustment = GOAL_CALORIE_ADJUSTMENT[goal] ?? 0;

  // Never recommend below a safe minimum
  const calories = Math.max(1200, tdee + adjustment);

  const split = GOAL_MACRO_SPLIT[goal] || GOAL_MACRO_SPLIT.maintain;
  const proteinG = Math.round((calories * split.protein) / 4); // 4 kcal/g protein
  const carbsG = Math.round((calories * split.carbs) / 4); // 4 kcal/g carbs
  const fatG = Math.round((calories * split.fat) / 9); // 9 kcal/g fat

  const bmi = calculateBMI(weightKg, heightCm);

  return {
    bmr,
    tdee,
    calories,
    proteinG,
    carbsG,
    fatG,
    bmi,
    bmiCategory: bmiCategory(bmi),
  };
}

/**
 * Filters the food catalog down to items compatible with the user's
 * dietary preference and allergy list.
 */
function filterFoodsForUser(foods, profile) {
  const { dietaryPreference, allergies = [] } = profile;

  return foods.filter((food) => {
    const hasAllergen = food.allergens?.some((a) =>
      allergies.map((x) => x.toLowerCase()).includes(a.toLowerCase())
    );
    if (hasAllergen) return false;

    if (dietaryPreference && dietaryPreference !== "none") {
      if (!food.tags?.includes(dietaryPreference)) return false;
    }

    return true;
  });
}

/**
 * Greedily picks foods for a meal slot until the calorie budget for that
 * slot is (approximately) filled, favoring items that keep protein high
 * relative to calories -- a simple "protein density" heuristic.
 */
function buildMealFromBudget(candidateFoods, calorieBudget) {
  const pool = candidateFoods
    .slice()
    .sort((a, b) => {
      const densityA = (a.macros?.proteinG || 0) / (a.caloriesPerServing || 1);
      const densityB = (b.macros?.proteinG || 0) / (b.caloriesPerServing || 1);
      return densityB - densityA;
    });

  const meal = [];
  let remaining = calorieBudget;
  let attempts = 0;

  while (remaining > 60 && attempts < pool.length * 2 && pool.length > 0) {
    // pick from a rotating window so meals don't feel repetitive
    const food = pool[attempts % pool.length];
    if (food.caloriesPerServing <= remaining + 80) {
      meal.push({
        food: food._id,
        name: food.name,
        calories: food.caloriesPerServing,
        macros: {
          proteinG: food.macros?.proteinG || 0,
          carbsG: food.macros?.carbsG || 0,
          fatG: food.macros?.fatG || 0,
        },
      });
      remaining -= food.caloriesPerServing;
    }
    attempts++;
  }

  return meal;
}

/**
 * Generates a full day's meal plan (breakfast / lunch / dinner / snack)
 * from the food catalog based on the user's calculated calorie targets.
 */
function generateMealPlan(foods, targets, profile) {
  const compatibleFoods = filterFoodsForUser(foods, profile);

  const meals = {};
  for (const [slot, ratio] of Object.entries(MEAL_CALORIE_SPLIT)) {
    const slotFoods = compatibleFoods.filter((f) => f.category === slot);
    const fallback = slotFoods.length ? slotFoods : compatibleFoods; // fallback so a slot is never empty
    const budget = Math.round(targets.calories * ratio);
    meals[slot] = buildMealFromBudget(fallback, budget);
  }

  return meals;
}

function generateTips(profile, targets) {
  const tips = [];

  if (targets.bmiCategory === "Underweight") {
    tips.push("Your BMI suggests you're underweight — prioritize calorie-dense, nutrient-rich foods like nuts, dairy, and whole grains.");
  } else if (targets.bmiCategory === "Overweight" || targets.bmiCategory === "Obese") {
    tips.push("A moderate calorie deficit combined with regular activity is the safest path to sustainable weight loss — avoid extreme restriction.");
  } else {
    tips.push("Your BMI is in the normal range — focus on maintaining balanced nutrition and consistent activity.");
  }

  if (profile.goal === "gain_muscle") {
    tips.push("Spread your protein intake across all meals (roughly 20-40g each) to support muscle protein synthesis throughout the day.");
  }
  if (profile.goal === "lose_weight") {
    tips.push("Fiber-rich foods and adequate protein help you stay full for longer on fewer calories.");
  }

  tips.push("Drink at least 2-3 liters of water daily and aim for 7-9 hours of sleep — both directly affect metabolism and recovery.");

  if (profile.activityLevel === "sedentary") {
    tips.push("Even light daily movement, like a 20-30 minute walk, meaningfully improves metabolic health.");
  }

  return tips;
}

const DAYS_OF_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/**
 * Generates a full 7-day meal plan. Each day rotates the starting offset
 * through the candidate pool so the week doesn't repeat the same meals
 * every day, while still respecting calorie/macro targets and dietary
 * filters.
 */
function generateWeeklyPlan(foods, targets, profile) {
  const compatibleFoods = filterFoodsForUser(foods, profile);

  return DAYS_OF_WEEK.map((day, dayIndex) => {
    const meals = {};
    let totalCalories = 0;

    for (const [slot, ratio] of Object.entries(MEAL_CALORIE_SPLIT)) {
      const slotFoods = compatibleFoods.filter((f) => f.category === slot);
      const fallback = slotFoods.length ? slotFoods : compatibleFoods;
      // Rotate the pool per day so Monday and Tuesday don't look identical
      const rotated = [...fallback.slice(dayIndex % fallback.length), ...fallback.slice(0, dayIndex % fallback.length)];
      const budget = Math.round(targets.calories * ratio);
      const mealItems = buildMealFromBudget(rotated, budget);
      meals[slot] = mealItems;
      totalCalories += mealItems.reduce((sum, i) => sum + (i.calories || 0), 0);
    }

    return { day, meals, totalCalories };
  });
}

/**
 * Computes a logging streak (consecutive days with a progress entry) from
 * an array of Progress documents, plus a few simple derived stats used to
 * power the achievements/badges UI.
 */
function calculateStreak(entries) {
  if (!entries || entries.length === 0) {
    return { currentStreak: 0, longestStreak: 0, totalEntries: 0 };
  }

  const dayStrings = [
    ...new Set(entries.map((e) => new Date(e.date).toISOString().slice(0, 10))),
  ].sort();

  let longest = 1;
  let run = 1;
  for (let i = 1; i < dayStrings.length; i++) {
    const prev = new Date(dayStrings[i - 1]);
    const curr = new Date(dayStrings[i]);
    const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      run += 1;
    } else {
      run = 1;
    }
    longest = Math.max(longest, run);
  }

  // current streak: walk back from the most recent logged day
  const today = new Date().toISOString().slice(0, 10);
  const msPerDay = 1000 * 60 * 60 * 24;
  let current = 0;
  let cursor = new Date(dayStrings[dayStrings.length - 1]);
  const lastLogged = dayStrings[dayStrings.length - 1];
  const daysSinceLast = Math.round((new Date(today) - new Date(lastLogged)) / msPerDay);

  if (daysSinceLast <= 1) {
    // still "alive" — count backwards through consecutive days
    const set = new Set(dayStrings);
    let d = new Date(lastLogged);
    while (set.has(d.toISOString().slice(0, 10))) {
      current += 1;
      d = new Date(d.getTime() - msPerDay);
    }
  }

  return { currentStreak: current, longestStreak: longest, totalEntries: entries.length };
}

module.exports = {
  calculateBMR,
  calculateTDEE,
  calculateBMI,
  bmiCategory,
  calculateTargets,
  filterFoodsForUser,
  generateMealPlan,
  generateWeeklyPlan,
  generateTips,
  calculateStreak,
  DAYS_OF_WEEK,
};
