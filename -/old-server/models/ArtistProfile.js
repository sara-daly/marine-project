const mongoose = require("mongoose");

const artistProfileSchema = new mongoose.Schema({
  userID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    unique: true,
    required: true,
  },
  bio: String,
  address: String,
  profilePicture: String,
  ratingAvg: { type: Number, default: 0 },
});

module.exports =
  mongoose.models.ArtistProfile ||
  mongoose.model("ArtistProfile", artistProfileSchema, "ArtistProfile");
