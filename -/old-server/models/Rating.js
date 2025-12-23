
const mongoose = require("mongoose");

const ratingSchema = new mongoose.Schema({
  orderID: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
  userID: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  productID: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  ratingNumber: { type: Number, required: true, min: 1, max: 5 },
}, { timestamps: true });

module.exports = mongoose.models.Rating || mongoose.model("Rating", ratingSchema , "Rating");