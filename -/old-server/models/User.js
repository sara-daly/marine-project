// const mongoose = require("mongoose");

// const userSchema = new mongoose.Schema({
//   userEmail: String,
//   password: String,
//   userName: String,
//   phoneNumber: String,
//   role: {type : String , default : "buyer"},
//   preferences: { type: [String], default: ["default"] },
// });

// module.exports = mongoose.model("User", userSchema);





const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  fullName : {type : String , required : true },
  userEmail: {type : String , require : true },
  password: {type : String , require : true },
  phoneNumber: {type : String , require : true },
  role: {type : String , default : "buyer" , enum: ["buyer", "artisan", "admin"]},
  isVerified : {type : Boolean , default : false },
});

module.exports = mongoose.models.User || mongoose.model("User", userSchema , "User");