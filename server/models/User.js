
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  userEmail: { type: String, required: true },
  password: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  role: { type: String, default: "buyer", enum: ["buyer", "company", "admin"] },
  isVerified: { type: Boolean, default: false },
  companyName: { type: String },
  acceptedCompanies: {
    type: [mongoose.Schema.Types.ObjectId],
    ref: "User",
    default: [],
  },
  verificationImages: {
    type: [String],
    default: [],
  },
});

module.exports = mongoose.models.User || mongoose.model("User", userSchema , "User");

