const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const Product = require("../models/Product");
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
const upload = multer({ storage: storage });




router.post("/", upload.array("images", 10) ,async(req,res)=>{
  try {
    const { companyID , title , description , price } = req.body;
    if (!companyID) {
      return res.status(400).json({ error: "company ID is required" });
    }
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: "At least one documnet is required" });
    }
    const parsedPrice = parseFloat(price);
    if (isNaN(parsedPrice)) {
      return res.status(400).json({ error: "Price must be a valid number" });
    }
    // Map uploaded files to paths relative to server
    const images = req.files.map(file => "/images/" + file.filename);
    const productImages = images;
    const product = new Product({
    companyID ,
    title ,
    description ,
    price : parsedPrice ,
    productImages
    });

    await product.save();
    res.json({ message: "Product added successfully", product , success : true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" + err.message });
  }
});


router.delete("/:productID", async (req, res) => {
  try {
    const { productID } = req.params;
    const result = await Product.findByIdAndDelete(productID);
    if (!result) {
      return res.status(404).json({ error: "User not found" });
    }
    res.status(200).json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

router.get("/all", async (req, res) => {
  try {
    const products = await Product.find()
      .populate("companyID", "fullName companyName phoneNumber _id");
    
    const validProducts = products.filter(p => p.companyID && p.companyID._id);
    
    res.status(200).json(validProducts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

router.get("/:userID", async (req, res) => {
  try {
    const { userID } = req.params;
    const products = await Product.find({ companyID: userID })
      .populate("companyID", "fullName companyName phoneNumber _id");
    res.status(200).json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});


module.exports = router;
