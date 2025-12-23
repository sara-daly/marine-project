const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Order = require("../models/Order");
const Rating = require("../models/Rating");
// delete user
router.delete("/user/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    
    res.json({ 
      message: "User deleted successfully",
      deletedUser: {
        id: user._id,
        userEmail : user.userEmail,
        fullName: user.fullName
      }
    });
    
  } catch (err) {
    console.error("Delete user error:", err);
    res.status(500).json({ error: "Failed to delete user" });
  }
});

router.get("/orders", async (req, res) => { 
    try {
        const allOrders = await Order.find().populate("productID" , "title");
        // .populate("userID", "userEmail fullName")
        // .populate("productID", "title price")
        // .populate("artisanID", "userEmail fullName")
            
        res.json({
            success: true,
            count: allOrders.length,
            orders: allOrders 
        });
    } catch (err) {
        console.log("Get all orders error: " + err.message);
        res.status(500).json({ error: "Failed to get orders data" });
    }
});

// get all ratings
router.get("/ratings", async (req, res) => {
    try {
        const allRatings = await Rating.find()
            .populate("userID", "userEmail phoneNumber")
            .populate("productID", "title price")
            .populate("orderID", "shippingAddress status")
            .sort({ createdAt: -1 });

        if (!allRatings || allRatings.length === 0) {
            return res.status(404).json({ error: "No ratings found" });
        }
        res.json({ 
            success: true,
            count: allRatings.length,
            ratings: allRatings 
        });
    } catch (err) {
        console.error("Get all ratings error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

router.put("/verify-payment",async(req,res)=>{
  try {

    const { orderID } = req.body ;
    const theOrder = await Order.findByIdAndUpdate(orderID,{status : "in progress"})
    if(!theOrder){
      return res.status(404).json({ error: "The order you are trying to verify isn't found" });
    }
    res.status(200).json({message: " successfully verified payment " , success : true })
    } catch (err) {
        console.error(" verify-payment server error:", err); 
        res.status(500).json({ error: "Server error" });
    }
});

router.put("/verify-artisan" , async(req , res )=>{
  try{
    const { artisanID } = req.body ;
    const unverifiedArtisan = await User.findById(artisanID);
    if(!unverifiedArtisan){
      return res.status(404).json({ error: "The artisan you are trying to verify isn't found" });
    }
    await User.findByIdAndUpdate(artisanID,{isVerified : true });
    res.status(200).json({message: " successfully verified artisan " , success : true });
    } catch (err) {
        console.error("Verify artisan server error:", err); // Fixed error message
        res.status(500).json({ error: "Server error" });
    }
})

// GET all unverified artisans
router.get("/unverified-artisans", async (req, res) => {
  try {
    // Find all users with role 'artisan' and isVerified = false
    const unverifiedArtisans = await User.find({ role: "artisan", isVerified: false })
    .select("fullName userEmail phoneNumber createdAt");

    res.status(200).json({
      success: true,
      count: unverifiedArtisans.length,
      artisans: unverifiedArtisans,
    });
  } catch (err) {
    console.error("Get unverified artisans error:", err);
    res.status(500).json({ error: "Server error" });
  }
});


module.exports = router ; 



// ai advance version 

// router.get("/all-orders", async (req, res) => {
//     try {
//         const allOrders = await Order.find()
//             .populate('customer_id', 'name email') // Populate customer info
//             .populate('product_id', 'title price') // Populate product info
//             .populate('artisan_id', 'name email')  // Populate artisan info
//             .sort({ createdAt: -1 }); // Newest orders first

//         res.json({ 
//             success: true,
//             count: allOrders.length,
//             orders: allOrders 
//         });
//     } catch (err) {
//         console.log("Getting all orders for admin error:", err.message);
//         res.status(500).json({ 
//             success: false,
//             error: "Failed to get orders data" 
//         });
//     }
// });