const mongoose = require("mongoose");
const productSchema = new mongoose.Schema({
  artisanID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  categoryID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true,
  },

  title: { type : String,required: true},
  description: String,
  price: { type: Number, required: true },
  productImages: {
    type: [String], // array of image URLs
    default: [],
  },

  mainImage : {
    type: String
  },
});


// this import solves the probelm that i get when calling the module 
module.exports = mongoose.models.Product || mongoose.model("Product", productSchema , "Product");

// module.exports = mongoose.model("Product", productSchema);
