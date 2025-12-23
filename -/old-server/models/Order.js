const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  artisanID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  productID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
  },
  
  shippingAddress: { type: String, required: true },
  color: String,           
  size: String,
  pieces: Number,

  preferences: String,     
  status : { type : String , default : "waiting for artist to accept order" },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});




module.exports =  mongoose.models.Order || mongoose.model("Order", orderSchema , "Order" );
