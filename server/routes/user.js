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



module.exports = router ;