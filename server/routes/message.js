const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const Message = require("../models/Message");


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
    const { serviceID , userID , phoneNumber , description , companyID } = req.body;
    if (!serviceID) {
      return res.status(400).json({ error: "service ID is required" });
    }
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: "At least one documnet is required" });
    }
    // Map uploaded files to paths relative to server
    const images = req.files.map(file => "/images/" + file.filename);
    const documents = images;

    const message = new Message({
    serviceID ,
    userID ,
    description ,
    phoneNumber,
    documents,
    companyID
    });

    await message.save();
    res.json({ message: "Message sent successfully",  data : message , success : true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" + err.message });
  }
});

router.get("/:companyID",async (req  , res )=>{
    try{
        const { companyID } = req.params ;
        const messages = await Message.find({companyID : companyID});
        res.status(200).json(messages);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});


module.exports = router ;
