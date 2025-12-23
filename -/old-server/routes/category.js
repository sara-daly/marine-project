const express = require("express");
const router = express.Router();
const Category = require("../models/Category");

// Update preferences
router.post("/create", async (req, res) => {
  try {
    const { categoryName } = req.body;
    if (!categoryName) {
      return res.status(400).json({ error: "Category name is required" });
    }
    const cat = Category.find({categoryName : categoryName });
    if(!cat){
      return res.status(404).json({ error: "Category name is required" });
    }
    const category = new Category({
      categoryName,
    });
    await category.save();
    res.json({
      message: "category added successfully",
      category,
      success: true,
    });
  } catch (error) {
    console.error("Category  error:", error);
    res.status(500).json({ error: "Server error while creating a category" });
  }
});

module.exports = router;
