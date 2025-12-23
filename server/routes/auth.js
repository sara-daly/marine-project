const express = require("express");
const jwt = require('jsonwebtoken');
const router = express.Router();
const User = require("../models/User");

const JWT_SECRET = process.env.JWT_SECRET || '1234567890';

// Register
router.post("/register", async (req, res) => {
  try {
    const { fullName, userEmail, password, phoneNumber, role } = req.body;
    // Check if user already exists
    const exists = await User.findOne({ userEmail });
    if (exists) return res.status(400).json({ error: "User already exists" });
    // Validate role
    const validRoles = ["buyer","company"];
    if(!role){
      return res.status(400).json({ error:"no role assigned !"});
    }
    if(validRoles.indexOf(role) === -1) {
      return res.status(400).json({ error: "Can't create an account with this role " + role });
    }
    
    // Create new user 
    const user = new User({ fullName, userEmail, password, phoneNumber, role });
    await user.save();

    // Create JWT payload and token (same as login)
    const payload = {
      userId: user._id,
      role: user.role,
      fullName: user.fullName,
      userEmail: user.userEmail,
      phoneNumber: user.phoneNumber,
      isVerified : false ,
    };
    
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });
    
    // Send response with token (same format as login)
    res.json({ 
      message: "User registered successfully", 
      token: token,
      userId: user._id, 
      role: user.role, 
      fullName: user.fullName,
      phoneNumber: user.phoneNumber,
      isVerified : false 
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: "Server error during registration" });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { userEmail, password } = req.body;

    // Find the user by email and password
    const user = await User.findOne({ userEmail, password }); 
    
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Create JWT payload
    const payload = {
      userId: user._id,
      role: user.role,
      fullName: user.fullName,
      userEmail: user.userEmail,
      phoneNumber: user.phoneNumber,
      isVerified:user.isVerified
    };
    
    // Sign the token
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });
    
    // Send response
    res.json({ 
      message: "Login successful", 
      token: token,
      userId: user._id, 
      role: user.role, 
      fullName: user.fullName,
      phoneNumber: user.phoneNumber,
      isVerified:user.isVerified
    });
    
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: "Server error during login" });
  }
});

// Get user details by ID
router.get("/user/:userID", async (req, res) => {
  try {
    const { userID } = req.params;
    
    const user = await User.findById(userID);
    
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    
    res.json({
      _id: user._id,
      fullName: user.fullName,
      userEmail: user.userEmail,
      phoneNumber: user.phoneNumber,
      role: user.role,
      companyName: user.companyName,
      isVerified: user.isVerified
    });
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: "Server error" });
  }
});

// Get all verified companies
router.get("/companies/all/list", async (req, res) => {
  try {
    const companies = await User.find({ 
      role: "company",
      isVerified: true 
    }).select("_id fullName companyName phoneNumber userEmail");
    
    res.json(companies);
  } catch (error) {
    console.error('Error fetching companies:', error);
    res.status(500).json({ error: "Server error" });
  }
});

// Get available companies (excluding accepted ones) for a buyer
router.get("/companies/available/:buyerID", async (req, res) => {
  try {
    const { buyerID } = req.params;
    
    const buyer = await User.findById(buyerID).select("acceptedCompanies");
    
    if (!buyer) {
      return res.status(404).json({ error: "Buyer not found" });
    }

    const acceptedCompanies = buyer.acceptedCompanies || [];
    
    const companies = await User.find({ 
      role: "company",
      isVerified: true,
      _id: { $nin: acceptedCompanies }
    }).select("_id fullName companyName phoneNumber userEmail verificationImages");
    
    res.json(companies);
  } catch (error) {
    console.error('Error fetching available companies:', error);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;