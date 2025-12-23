  const express = require("express");
  const router = express.Router();
  const multer = require("multer");
  const path = require("path");
  const Profile = require("../models/Profile");
  const User = require("../models/User");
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
    const { companyUserID , services , companyName , links , description , phoneNumber } = req.body;
    if (!companyUserID) {
      return res.status(400).json({ error: "company User ID is required" });
    }
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: "At least one documnet is required" });
    }
    // Map uploaded files to paths relative to server
    const images = req.files.map(file => "/images/" + file.filename);
    const profileImages = images;

    const profile = new Profile({
    companyUserID ,
    services ,
    companyName ,
    links,
    description,
    phoneNumber,
    profileImages
    });

    await profile.save();
    res.json({ message: "Profile added successfully", profile , success : true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" + err.message });
  }
});

router.delete("/:companyUserID", async (req, res) => {
  try {
    const { companyUserID } = req.params;
    const result = await Profile.findOneAndDelete({companyUserID:companyUserID});
    if (!result) {
      return res.status(404).json({ error: "Profile not found" });
    }
    res.status(200).json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

router.get("/:profileID",async (req  , res )=>{
  try{
    const { profileID } = req.params;
    if(!profileID){
      return res.status(400).json({ error: "Profile ID is required" });
    }
    const profile = await Profile.findById(profileID);
    if (!profile) {
      return res.status(404).json({ error: "Profile not found" });
    }
    res.status(200).json(profile);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

module.exports = router ;
