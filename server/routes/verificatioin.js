const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const VerificationRequest = require("../models/VerificationRequest");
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

router.post("/", upload.array("images", 10), async (req, res) => {
  try {
    const { companyUserID, companyName, description, phoneNumber } = req.body;
    if (!companyUserID) {
      return res.status(400).json({ error: "company User ID is required" });
    }
    if (!req.files || req.files.length === 0) {
      return res
        .status(400)
        .json({ error: "At least one documnet is required" });
    }
    // Map uploaded files to paths relative to server
    const images = req.files.map((file) => "/images/" + file.filename);
    const documents = images;

    const verificationRequest = new VerificationRequest({
      companyUserID,
      companyName,
      description,
      phoneNumber,
      documents,
    });

    await verificationRequest.save();
    res.json({
      message: "Verification Request added successfully",
      verificationRequest,
      success: true,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" + err.message });
  }
});

router.put("/", async (req, res) => {
  try {
    const { companyUserID } = req.body;
    
    const verificationRequest = await VerificationRequest.findOne({
      companyUserID: companyUserID,
    });

    if (!verificationRequest) {
      return res.status(404).json({ error: "Verification request not found" });
    }

    const result = await User.findByIdAndUpdate(
      companyUserID,
      { 
        isVerified: true,
        verificationImages: verificationRequest.documents
      },
      { new: true }
    );

    const profile = new Profile({
      companyUserID: verificationRequest.companyUserID,
      companyName: verificationRequest.companyName,
      description: verificationRequest.description,
      phoneNumber: verificationRequest.phoneNumber,
      profileImages: verificationRequest.documents,
      services: ["transportation"],
      links: [],
    });

    await profile.save();

    try {
      await VerificationRequest.findOneAndDelete({
        companyUserID: companyUserID,
      });
    } catch (eer) {
      console.log(eer.message);
    }
    
    res.status(200).json({ user: result, profile: profile });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" + err.message });
  }
});

router.delete("/:companyUserID", async (req, res) => {
  try {
    const { companyUserID } = req.params;
    const result = await User.findByIdAndDelete(companyUserID);
    const res2 = VerificationRequest.findOneAndDelete({companyUserID:companyUserID});
    if (!result) {
      return res.status(404).json({ error: "User not found" });
    }
    res.status(200).json(result);
  } catch (err) {
    try{
          const res2 = VerificationRequest.findOneAndDelete({companyUserID:companyUserID});
    }catch(err){
      console.log("double error");
    }
    console.error(err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const verification = (await VerificationRequest.find()) || [];
    res.status(200).json({ verification: verification, succuss: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

module.exports = router;
