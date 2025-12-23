
const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
  companyUserID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  services : {
    type: [String],
    required: true,
    enum: ["transportation", "maintenance", "equipment"], // spelling fixed
  },
  companyName : { type: String, required: true }, // fixed typo
  links : {
    type: [String],
    validate : {
      validator: function (arr) {
        return arr.length <= 3; // ✅ max 3 items allowed
      },
      message: "You can only provide up to 3 links.",
    },
  },
  description : { type: String, required: true }, // fixed typo
  profileImages : {
    type: [String],
    validate: {
      validator: function (arr) {
        return arr.length <= 5;
      },
      message: "You can only provide up to 5 links.",
    },
  },
  phoneNumber : {
    type : String 
  }
});



module.exports =
  mongoose.models.Profile ||
  mongoose.model("Profile", profileSchema, "Profile");
