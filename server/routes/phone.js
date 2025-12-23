const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const Phone = require("../models/Phone");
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
    const { mobileModel , manufacturer , price , cameraPixles } = req.body;
    if (!mobileModel) {
      return res.status(400).json({ error: "mobileModel is required" });
    }
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: "At least one image is required" });
    }
    // Map uploaded files to paths relative to server
    const images = req.files.map(file => "/images/" + file.filename);
    const phoneImages = images;

    const phone = new Phone({
        mobileModel ,
        manufacturer ,
        price ,
        cameraPixles,
        phoneImages
    });

    await phone.save();
    res.json({ message: "Phone added successfully", phone , success : true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" + err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const phones = await Phone.find();
    res.status(200).json({
      success: true,
      count: phones.length,
      phones,
    });
  } catch (err) {
    console.error("Get Phones error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router ;