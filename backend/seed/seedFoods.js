/**
 * Run with: npm run seed
 * Wipes the Food collection and repopulates it with a starter catalog
 * covering all categories, diet tags, and common allergens so the
 * diet engine has enough variety to generate realistic plans.
 */
const dotenv = require("dotenv");
const connectDB = require("../config/db");
const Food = require("../models/Food");

dotenv.config();

const foods = [
  // BREAKFAST
  { name: "Vegetable Oats Porridge", category: "breakfast", caloriesPerServing: 250, servingSize: "1 bowl", macros: { proteinG: 8, carbsG: 40, fatG: 6, fiberG: 6 }, tags: ["vegetarian", "vegan", "low_carb_friendly"], allergens: [], imageEmoji: "🥣", description: "A warm, fiber-rich bowl of rolled oats simmered with mixed vegetables and light spices — slow-release energy to start the day." },
  { name: "Greek Yogurt with Berries", category: "breakfast", caloriesPerServing: 220, servingSize: "1 cup", macros: { proteinG: 18, carbsG: 24, fatG: 4, fiberG: 3 }, tags: ["vegetarian", "high_protein"], allergens: ["dairy"], imageEmoji: "🍓", description: "Thick, protein-packed Greek yogurt topped with a handful of antioxidant-rich mixed berries." },
  { name: "Scrambled Eggs & Whole Wheat Toast", category: "breakfast", caloriesPerServing: 320, servingSize: "2 eggs + 1 toast", macros: { proteinG: 20, carbsG: 26, fatG: 14, fiberG: 3 }, tags: ["vegetarian", "high_protein"], allergens: ["eggs", "gluten"], imageEmoji: "🍳", description: "Classic fluffy scrambled eggs served with a slice of fiber-rich whole wheat toast." },
  { name: "Tofu Scramble with Spinach", category: "breakfast", caloriesPerServing: 260, servingSize: "1 plate", macros: { proteinG: 18, carbsG: 12, fatG: 15, fiberG: 4 }, tags: ["vegan", "vegetarian", "high_protein"], allergens: ["soy"], imageEmoji: "🌱", description: "A plant-based take on scrambled eggs — pan-seared tofu crumbled with sauteed spinach and turmeric." },
  { name: "Peanut Butter Banana Smoothie", category: "breakfast", caloriesPerServing: 380, servingSize: "1 glass", macros: { proteinG: 14, carbsG: 45, fatG: 16, fiberG: 5 }, tags: ["vegetarian", "vegan"], allergens: ["nuts", "dairy"], imageEmoji: "🥤", description: "A creamy blended smoothie of ripe banana, peanut butter, and milk — great pre or post workout." },
  { name: "Keto Avocado & Bacon Bowl", category: "breakfast", caloriesPerServing: 420, servingSize: "1 bowl", macros: { proteinG: 18, carbsG: 8, fatG: 36, fiberG: 6 }, tags: ["keto", "low_carb"], allergens: [], imageEmoji: "🥑", description: "Rich, high-fat bowl of sliced avocado and crisped bacon for a strict low-carb morning." },
  { name: "Masala Vegetable Poha", category: "breakfast", caloriesPerServing: 230, servingSize: "1 plate", macros: { proteinG: 5, carbsG: 42, fatG: 5, fiberG: 4 }, tags: ["vegetarian", "vegan"], allergens: [], imageEmoji: "🍛", description: "Flattened rice tossed with mustard seeds, turmeric, peanuts, and mixed vegetables — a light, savory classic." },
  { name: "Protein Pancakes", category: "breakfast", caloriesPerServing: 340, servingSize: "3 pancakes", macros: { proteinG: 25, carbsG: 34, fatG: 9, fiberG: 3 }, tags: ["vegetarian", "high_protein"], allergens: ["eggs", "dairy", "gluten"], imageEmoji: "🥞", description: "Fluffy pancakes boosted with protein powder and eggs for a muscle-friendly breakfast." },

  // LUNCH
  { name: "Grilled Chicken & Quinoa Bowl", category: "lunch", caloriesPerServing: 480, servingSize: "1 bowl", macros: { proteinG: 40, carbsG: 42, fatG: 14, fiberG: 6 }, tags: ["high_protein"], allergens: [], imageEmoji: "🍗", description: "Lean grilled chicken breast over fluffy quinoa with roasted vegetables — a balanced high-protein lunch." },
  { name: "Chickpea & Vegetable Curry with Rice", category: "lunch", caloriesPerServing: 460, servingSize: "1 plate", macros: { proteinG: 16, carbsG: 68, fatG: 12, fiberG: 10 }, tags: ["vegetarian", "vegan"], allergens: [], imageEmoji: "🍲", description: "A hearty, plant-based curry of chickpeas and seasonal vegetables served over steamed rice." },
  { name: "Grilled Salmon with Steamed Vegetables", category: "lunch", caloriesPerServing: 420, servingSize: "1 plate", macros: { proteinG: 38, carbsG: 12, fatG: 22, fiberG: 5 }, tags: ["high_protein", "low_carb", "keto"], allergens: ["fish"], imageEmoji: "🐟", description: "Omega-3 rich grilled salmon fillet paired with lightly steamed seasonal vegetables." },
  { name: "Paneer Tikka Salad Bowl", category: "lunch", caloriesPerServing: 400, servingSize: "1 bowl", macros: { proteinG: 24, carbsG: 20, fatG: 24, fiberG: 6 }, tags: ["vegetarian", "high_protein", "low_carb"], allergens: ["dairy"], imageEmoji: "🥗", description: "Char-grilled paneer cubes over a crisp salad base — vegetarian, high-protein, and low-carb." },
  { name: "Turkey & Avocado Wrap", category: "lunch", caloriesPerServing: 450, servingSize: "1 wrap", macros: { proteinG: 30, carbsG: 36, fatG: 18, fiberG: 6 }, tags: ["high_protein"], allergens: ["gluten"], imageEmoji: "🌯", description: "Sliced turkey breast, creamy avocado, and greens rolled in a whole wheat wrap." },
  { name: "Lentil Soup with Whole Grain Bread", category: "lunch", caloriesPerServing: 380, servingSize: "1 bowl + 1 slice", macros: { proteinG: 20, carbsG: 55, fatG: 6, fiberG: 12 }, tags: ["vegetarian", "vegan"], allergens: ["gluten"], imageEmoji: "🍜", description: "A comforting, fiber-dense lentil soup served with a slice of whole grain bread." },
  { name: "Keto Zucchini Noodles with Ground Beef", category: "lunch", caloriesPerServing: 440, servingSize: "1 plate", macros: { proteinG: 32, carbsG: 10, fatG: 30, fiberG: 4 }, tags: ["keto", "low_carb", "high_protein"], allergens: [], imageEmoji: "🥩", description: "Spiralized zucchini noodles tossed with seasoned ground beef — a low-carb pasta alternative." },
  { name: "Rajma Chawal (Kidney Bean Curry & Rice)", category: "lunch", caloriesPerServing: 470, servingSize: "1 plate", macros: { proteinG: 18, carbsG: 78, fatG: 8, fiberG: 14 }, tags: ["vegetarian", "vegan"], allergens: [], imageEmoji: "🍚", description: "A North Indian staple — slow-cooked kidney bean curry served with steamed rice." },

  // DINNER
  { name: "Baked Fish with Sweet Potato", category: "dinner", caloriesPerServing: 430, servingSize: "1 plate", macros: { proteinG: 34, carbsG: 38, fatG: 12, fiberG: 6 }, tags: ["high_protein"], allergens: ["fish"], imageEmoji: "🍽️", description: "Oven-baked white fish fillet with roasted sweet potato wedges." },
  { name: "Stir-Fried Tofu & Vegetables", category: "dinner", caloriesPerServing: 350, servingSize: "1 bowl", macros: { proteinG: 20, carbsG: 24, fatG: 18, fiberG: 6 }, tags: ["vegan", "vegetarian"], allergens: ["soy"], imageEmoji: "🥘", description: "Quick high-heat stir fry of tofu cubes and crunchy mixed vegetables in a light soy glaze." },
  { name: "Grilled Chicken Breast with Broccoli", category: "dinner", caloriesPerServing: 380, servingSize: "1 plate", macros: { proteinG: 42, carbsG: 12, fatG: 14, fiberG: 5 }, tags: ["high_protein", "low_carb", "keto"], allergens: [], imageEmoji: "🥦", description: "Simple, clean grilled chicken breast with steamed broccoli — a bodybuilding staple." },
  { name: "Vegetable Khichdi", category: "dinner", caloriesPerServing: 340, servingSize: "1 bowl", macros: { proteinG: 12, carbsG: 58, fatG: 6, fiberG: 8 }, tags: ["vegetarian", "vegan"], allergens: [], imageEmoji: "🍚", description: "A soothing one-pot blend of rice, lentils, and vegetables — easy to digest comfort food." },
  { name: "Egg Bhurji with Sauteed Greens", category: "dinner", caloriesPerServing: 320, servingSize: "1 plate", macros: { proteinG: 22, carbsG: 10, fatG: 20, fiberG: 4 }, tags: ["vegetarian", "high_protein", "low_carb"], allergens: ["eggs"], imageEmoji: "🍳", description: "Indian-style spiced scrambled eggs served alongside sauteed leafy greens." },
  { name: "Paneer & Vegetable Stir Fry", category: "dinner", caloriesPerServing: 400, servingSize: "1 plate", macros: { proteinG: 22, carbsG: 18, fatG: 26, fiberG: 5 }, tags: ["vegetarian", "keto", "low_carb"], allergens: ["dairy"], imageEmoji: "🧀", description: "Cubes of paneer stir-fried with crunchy bell peppers and onions in light spices." },
  { name: "Grilled Shrimp Salad", category: "dinner", caloriesPerServing: 310, servingSize: "1 bowl", macros: { proteinG: 30, carbsG: 10, fatG: 15, fiberG: 4 }, tags: ["high_protein", "low_carb"], allergens: ["shellfish"], imageEmoji: "🍤", description: "Char-grilled shrimp over a bed of fresh greens — light, lean, and low-carb." },

  // SNACKS
  { name: "Mixed Nuts", category: "snack", caloriesPerServing: 180, servingSize: "small handful", macros: { proteinG: 6, carbsG: 6, fatG: 15, fiberG: 3 }, tags: ["vegetarian", "vegan", "keto", "low_carb"], allergens: ["nuts"], imageEmoji: "🥜", description: "A handful of almonds, walnuts, and cashews — healthy fats and a quick energy boost." },
  { name: "Apple with Peanut Butter", category: "snack", caloriesPerServing: 200, servingSize: "1 apple + 1 tbsp", macros: { proteinG: 5, carbsG: 26, fatG: 9, fiberG: 5 }, tags: ["vegetarian", "vegan"], allergens: ["nuts"], imageEmoji: "🍎", description: "Crisp apple slices paired with a tablespoon of natural peanut butter." },
  { name: "Protein Shake", category: "snack", caloriesPerServing: 160, servingSize: "1 scoop", macros: { proteinG: 25, carbsG: 5, fatG: 3, fiberG: 1 }, tags: ["high_protein", "low_carb"], allergens: ["dairy"], imageEmoji: "🥤", description: "A quick-mix whey protein shake — ideal for topping up protein between meals." },
  { name: "Roasted Chickpeas", category: "snack", caloriesPerServing: 150, servingSize: "1/2 cup", macros: { proteinG: 7, carbsG: 22, fatG: 3, fiberG: 6 }, tags: ["vegetarian", "vegan"], allergens: [], imageEmoji: "🫘", description: "Oven-roasted chickpeas seasoned with spices — a crunchy, fiber-rich snack." },
  { name: "Cheese & Whole Grain Crackers", category: "snack", caloriesPerServing: 190, servingSize: "3 crackers + cheese", macros: { proteinG: 9, carbsG: 14, fatG: 11, fiberG: 2 }, tags: ["vegetarian"], allergens: ["dairy", "gluten"], imageEmoji: "🧀", description: "A savory pairing of sharp cheese with crunchy whole grain crackers." },
  { name: "Cucumber & Hummus", category: "snack", caloriesPerServing: 120, servingSize: "1 cup + 2 tbsp", macros: { proteinG: 4, carbsG: 14, fatG: 5, fiberG: 4 }, tags: ["vegan", "vegetarian", "low_carb"], allergens: [], imageEmoji: "🥒", description: "Fresh cucumber sticks paired with creamy, protein-rich hummus." },
  { name: "Boiled Eggs", category: "snack", caloriesPerServing: 140, servingSize: "2 eggs", macros: { proteinG: 12, carbsG: 1, fatG: 10, fiberG: 0 }, tags: ["vegetarian", "high_protein", "keto", "low_carb"], allergens: ["eggs"], imageEmoji: "🥚", description: "Simple, portable, protein-dense boiled eggs — a keto and low-carb favorite." },

  // BEVERAGES
  { name: "Green Tea", category: "beverage", caloriesPerServing: 5, servingSize: "1 cup", macros: { proteinG: 0, carbsG: 1, fatG: 0, fiberG: 0 }, tags: ["vegan", "vegetarian", "keto", "low_carb"], allergens: [], imageEmoji: "🍵", description: "A light, antioxidant-rich, zero-calorie beverage." },
  { name: "Buttermilk (Chaas)", category: "beverage", caloriesPerServing: 90, servingSize: "1 glass", macros: { proteinG: 4, carbsG: 8, fatG: 3, fiberG: 0 }, tags: ["vegetarian"], allergens: ["dairy"], imageEmoji: "🥛", description: "A cooling, spiced yogurt-based drink popular after meals." },
  { name: "Black Coffee", category: "beverage", caloriesPerServing: 5, servingSize: "1 cup", macros: { proteinG: 0, carbsG: 1, fatG: 0, fiberG: 0 }, tags: ["vegan", "vegetarian", "keto", "low_carb"], allergens: [], imageEmoji: "☕", description: "Zero-calorie coffee, brewed black — a metabolism-friendly pick-me-up." },
];

const run = async () => {
  await connectDB();
  await Food.deleteMany({});
  await Food.insertMany(foods);
  console.log(`Seeded ${foods.length} food items.`);
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
