const Food = require("../models/Food");

// @route GET /api/foods
const getFoods = async (req, res, next) => {
  try {
    const { category, tag, search } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (tag) filter.tags = tag;
    if (search) filter.name = { $regex: search, $options: "i" };

    const foods = await Food.find(filter).sort({ name: 1 });
    res.json(foods);
  } catch (err) {
    next(err);
  }
};

// @route POST /api/foods  (admin / seeding use)
const createFood = async (req, res, next) => {
  try {
    const food = await Food.create(req.body);
    res.status(201).json(food);
  } catch (err) {
    next(err);
  }
};

module.exports = { getFoods, createFood };
