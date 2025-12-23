const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
// const Product = require("../models/Product");

// Create Order
router.post("/create",async(req , res )=>{
  try{
    const { userID , artisanID , productID , shippingAddress , color , size , pieces , preferences } = req.body ;
    if (!userID || !artisanID || !productID || !shippingAddress) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const order = new Order({
      userID ,
      artisanID ,
      productID ,
      shippingAddress ,
      color ,
      size ,
      pieces ,
      preferences
    });
    await order.save();
    res.json({ message: "Order added successfully", order , success : true });
  } catch (error) {
    console.error('Order Creating error:', error);
    res.status(500).json({ error: "Server error during Order Creation" });
  }
});

router.put("/accept-order-by-artisan",async(req,res)=>{
    try {
      const { orderID } = req.body ;
      const theOrder = await Order.findByIdAndUpdate(orderID,{status : "waiting for user to pay"})
      if(!theOrder){
        return res.status(404).json({ error: "The order you are trying to accept isn't found" });
      }
      res.status(200).json({message: " successfully accept-order-by-artisan " , success : true })
      } catch (err) {
          console.error("accept-order-by-artisan server error:", err); 
          res.status(500).json({ error: "Server error" });
      }
});

router.put("/reject-order-by-artisan",async(req,res)=>{
    try {
      const { orderID } = req.body ;
      const theOrder = await Order.findByIdAndUpdate(orderID,{status : "rejected by artisan"})
      if(!theOrder){
        return res.status(404).json({ error: "The order you are trying to reject isn't found" });
      }
      res.status(200).json({message: "successfully reject-order-by-artisan " , success : true })
      } catch (err) {
          console.error("reject-order-by-artisan server error:", err); 
          res.status(500).json({ error: "Server error" });
      }
});

router.put("/verify-done-by-user",async(req,res)=>{
    try {
      const { orderID } = req.body ;
      const theOrder = await Order.findByIdAndUpdate(orderID,{status : "done"})
      if(!theOrder){
        return res.status(404).json({ error: "The order you are trying to reject isn't found" });
      }
      res.status(200).json({message: "successfully reject-order-by-artisan " , success : true })
      } catch (err) {
          console.error("reject-order-by-artisan server error:", err); 
          res.status(500).json({ error: "Server error" });
      }
});

router.get("/get-orders-for-user/:userID",async(req,res)=>{
  try{
    const  userID  = req.params.userID ;
    const allOrders = await Order.find({userID}).populate("productID","title");
    res.status(200).json({allOrders,message:"Successfull order fetching " , success : true });
      } catch (err) {
          console.error("get-orders-for-user server error:", err); 
          res.status(500).json({ error: "Server error" });
      }
});

router.get("/get-orders-for-artisan/:artisanID",async(req,res)=>{
  try{
    const  artisanID  = req.params.artisanID ;
    const allOrders = await Order.find({artisanID}).populate("productID" , "title");
    res.status(200).json({allOrders,message:"Successfull order fetching " , success : true });
      } catch (err) {
          console.error("get-orders-for-artisan server error:", err); 
          res.status(500).json({ error: "Server error" });
      }
});


module.exports = router ;









// improved post by ai 
// router.post("/create", async (req, res) => {
//   try {
//     const { userID, artisanID, productID, shippingAddress, color, size, pieces, preferences } = req.body;

//     // Required fields
//     if (!userID || !artisanID || !productID || !shippingAddress) {
//       return res.status(400).json({ error: "Missing required fields", success: false });
//     }

//     // Validate ObjectIds
//     if (![userID, artisanID, productID].every(mongoose.Types.ObjectId.isValid)) {
//       return res.status(400).json({ error: "Invalid ID format", success: false });
//     }

//     // Check existence of related docs
//     const user = await User.findById(userID);
//     const artisan = await User.findById(artisanID);
//     const product = await Product.findById(productID);
//     if (!user || !artisan || !product) {
//       return res.status(404).json({ error: "User, artisan, or product not found", success: false });
//     }

//     const order = new Order({
//       userID,
//       artisanID,
//       productID,
//       shippingAddress,
//       color,
//       size,
//       pieces,
//       preferences
//     });

//     await order.save();

//     res.status(201).json({ message: "Order added successfully", order, success: true });
//   } catch (error) {
//     if (error.name === "ValidationError") {
//       return res.status(400).json({ error: error.message, success: false });
//     }
//     console.error("Order Creating error:", error);
//     res.status(500).json({ error: "Server error during Order Creation", success: false });
//   }
// });


