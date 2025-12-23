const mongoose = require("mongoose");

const verificationRequestSchema = new mongoose.Schema({
  companyUserID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  companyName: { type: String, required: true },
  phoneNumber : {type : String , required : true },
  description: { type: String, required: true },
  documents : {
    type: [String]
  },
});

module.exports =
  mongoose.models.VerificationRequest ||
  mongoose.model("VerificationRequest", verificationRequestSchema, "VerificationRequest");
