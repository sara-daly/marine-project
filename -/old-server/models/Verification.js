const mongoose = require("mongoose");

const artistVerification = new mongoose.Schema({
  artisanID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    unique: true,
    required: true,
  },
  documentImage : String,
  fullName : String,
});

module.exports = mongoose.models.Verification ||  mongoose.model("Verification", artistVerification , "Verification");
