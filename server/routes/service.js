  const express = require("express");
  const router = express.Router();
  const multer = require("multer");
  const path = require("path");
  const Service = require("../models/Service");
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
    const { companyID , title , serviceType , description , price } = req.body;
    if (!companyID) {
      return res.status(400).json({ error: "company ID is required" });
    }
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: "At least one document is required" });
    }
    const parsedPrice = parseFloat(price);
    if (isNaN(parsedPrice)) {
      return res.status(400).json({ error: "Price must be a valid number" });
    }

    // Map uploaded files to paths relative to server
    const images = req.files.map(file => "/images/" + file.filename);
    const serviceImages = images;
    const service = new Service({
    companyID ,
    title ,
    serviceType ,
    description ,
    price : parsedPrice,
    serviceImages
    });

    await service.save();
    res.json({ message: "Service added successfully", service , success : true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" + err.message });
  }
});


router.delete("/:serviceID", async (req, res) => {
  try {
    const { serviceID } = req.params;
    const services = await Service.findByIdAndDelete(serviceID);
    if (!services) {
      return res.status(404).json({ error: "service not found" });
    }
    res.status(200).json(services);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});


router.get("/company/:companyID", async (req, res) => {
  try {
    const { companyID } = req.params;
    if (!companyID) {
      return res.status(400).json({ error: "companyID is required" });
    }
    const services = await Service.find({ companyID: companyID })
      .populate("companyID", "fullName companyName phoneNumber _id");
    
    if (!services || services.length === 0) {
      return res.status(404).json({ error: "No services are found" });
    }
    res.status(200).json(services);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

router.get("/:serviceType", async (req, res) => {
  try {
    const { serviceType } = req.params;
    if (!serviceType) {
      return res.status(400).json({ error: "serviceType is required" });
    }
    const services = await Service.find({ serviceType: serviceType })
      .populate("companyID", "fullName companyName phoneNumber _id");
    
    const validServices = services.filter(s => s.companyID && s.companyID._id);
    
    if (!validServices || validServices.length === 0) {
      return res.status(404).json({ error: "No services are found" });
    }
    res.status(200).json(validServices);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

module.exports = router ;
