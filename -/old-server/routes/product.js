


const express = require("express");
const router = express.Router();
const Product = require("../models/product");
const multer = require("multer");
const path = require("path");
const Order = require("../models/Order");
const Category = require("../models/Category");
// const { userInfo } = require("os");
// ----------------------
// Multer configuration
// ----------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../images")); // save inside server/images
  },
  filename: (req, file, cb) => {
    // Create a unique filename: timestamp-originalname
    cb(null, Date.now() + "-" + file.originalname);
  },
});

// Accept multiple images with field name 'images'
const upload = multer({ storage });

// ----------------------
// Routes
// ----------------------

// Add new product with images

router.post("/create", upload.array("images", 10), async (req, res) => {
  try {
    const { artisanID , categoryID , title , description , price } = req.body;
    if (!artisanID) {
      return res.status(400).json({ error: "Artisan ID is required" });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: "At least one image is required" });
    }
    // Map uploaded files to paths relative to server
    const images = req.files.map(file => "/images/" + file.filename);
    const mainImage = images[0];
    const productImages = images.slice(1);

    const product = new Product({
      artisanID ,
      categoryID ,
      title ,
      mainImage ,
      productImages ,
      description ,
      price : parseFloat(price)
    });

    await product.save();
    res.json({ message: "Product added successfully", product , success : true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" + err.message });
  }
});

// Get all Products with filters
// Get products with filters
router.get("/", async (req, res) => {
  try {
    const { artisanID, categoryID, productID } = req.query;
    
    // If specific product ID provided
    if (productID) {
      const product = await Product.findById(productID)
        // .populate('artisanID', 'fullName userEmail')
        .populate('Category', 'categoryName');
      
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      
      return res.json({ success: true, product });
    }
    
    // Build filter for multiple products
    const filter = {};
    
    if (artisanID) {
      filter.artisanID = artisanID; // Exact match
    }
    
    if (categoryID) {
      filter.categoryID = categoryID; // Exact match
    }
    
    const products = await Product.find(filter)
    .populate('categoryID', 'categoryName')
    .populate('artisanID', 'fullName userEmail')
      // .populate('categoryID', 'category_name')
    .sort({ createdAt: -1 });
    
    res.json({ 
      success: true, 
      count: products.length,
      products 
    });
    
  } catch (err) {
    console.error("Get products error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.delete("/:productID",async(req,res)=>{
  try{
    const ID = req.params.productID;
    const deleted = await Product.findByIdAndDelete(ID);

    if (!deleted) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json({message:"product deleted successfully" , success : true })
  }
  catch(err){
    console.log("procut deletion error : " + err.message);
    res.status(500).json({ error: "Server error" });
  }
})

module.exports = router;