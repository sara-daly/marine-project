const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  title: { type: String, required: true }, // fixed typo
  description: { type: String, required: true }, // fixed typo
  postImages: {
    type: [String]
  },
});

module.exports =
  mongoose.models.News ||
  mongoose.model("Post", postSchema, "Post");
