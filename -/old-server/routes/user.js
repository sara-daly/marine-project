const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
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

const User = require("../models/User");
const Verification = require("../models/Verification");
const ArtistProfile = require("../models/ArtistProfile");

// Update preferences
// router.put("/:id/preferences", async (req, res) => {
//   try {
//     const { preferences } = req.body;
//     if (!Array.isArray(preferences)) return res.status(400).json({ error: "Preferences must be an array" });

//     const user = await User.findByIdAndUpdate(req.params.id, { preferences }, { new: true });
//     if (!user) return res.status(404).json({ error: "User not found" });

//     res.json({ message: "Preferences updated", preferences: user.preferences });
//   } catch (err) {
//     res.status(500).json({ error: "Failed to update preferences" });
//   }
// });



router.post("/verification-request", upload.array("images", 10) ,async(req,res)=>{
  try {
    const { artisanID , fullName  } = req.body;
    if (!artisanID) {
      return res.status(400).json({ error: "Artisan ID is required" });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: "At least one image is required" });
    }
    // Map uploaded files to paths relative to server
    const images = req.files.map(file => "/images/" + file.filename);
    const documentImage = images[0];

    const verification = new Verification({
      artisanID ,
      fullName ,
      documentImage
    });

    await verification.save();
    res.json({ message: "Verification request added successfully", verification , success : true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" + err.message });
  }
});

router.get("/verification-requests", async (req, res) => {
  try {
    const requests = await Verification.find()
      .populate("artisanID", "fullName userEmail isVerified")
      .sort({ createdAt: -1 }); // newest first

    res.status(200).json({
      success: true,
      count: requests.length,
      requests,
    });
  } catch (err) {
    console.error("Get verification requests error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.post( "/add-profile" , upload.array("images", 2) ,async(req,res)=>{
  try {
    const { userID , bio ,  address  } = req.body;
    if (!userID) {
      return res.status(400).json({ error: "User ID is required" });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: "At least one image is required" });
    }
    // Map uploaded files to paths relative to server
    const images = req.files.map(file => "/images/" + file.filename);
    const profilePicture = images[0];

    const artistProfile = new ArtistProfile({
      userID ,
      bio ,
      address ,
      profilePicture
    });

    await artistProfile.save();
    res.json({ message: "Profile added successfully", artistProfile , success : true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" + err.message });
  }
});

router.get("/profile/:userID", async (req, res) => {
  try {
    const profile = await ArtistProfile.findOne({ userID: req.params.userID }).populate("userID");
    if (!profile) {
      return res.status(404).json({ error: "Profile not found" });
    }
    res.json({ success: true, profile });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});



module.exports = router ;