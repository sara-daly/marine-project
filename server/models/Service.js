const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema({
  companyID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  title: { type: String, required: true },
  serviceType: { 
    type: String,
    required: true,
    enum: ["transportation", "maintenance"],
  },
  description: { type: String, required: true },
  serviceImages: {
    type: [String]
  },
  price: { type: Number, required: true },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports =
  mongoose.models.Service ||
  mongoose.model("Service", serviceSchema, "Service");
