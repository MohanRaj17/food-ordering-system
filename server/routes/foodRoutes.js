const express = require("express");
const Food = require("../models/Food");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Add food
router.post("/add", protect, async (req, res) => {
  try {
    const { name, price, description, image } = req.body;

    const food = await Food.create({
      name,
      price,
      description,
      image,
    });

    res.status(201).json({
      message: "Food added",
      food,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all food
router.get("/", async (req, res) => {
  try {
    const foods = await Food.find();
    res.json(foods);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
