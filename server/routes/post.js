  const express = require("express");
  const router = express.Router();
  const multer = require("multer");
  const path = require("path");
  const Post = require("../models/Post");
  // const { userInfo } = require("os");
  // ----------------------
  // Multer configuration
  // ----------------------
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, path.join(__dirname, "../images")); // save inside server/images
    },
    filename: (req, file, cb) => {
      // Create a unique filename: timestamp-originalname
      cb(null, Date.now() + "-" + file.originalname);
    },
  });
  
  const upload = multer({ storage: storage });


router.post("/", upload.array("images", 10) ,async(req,res)=>{
  try {
    const { title , description } = req.body;
    // Map uploaded files to paths relative to server
    const images = req.files.map(file => "/images/" + file.filename);
    const postImages = images;
    const post = new Post({
    title ,
    description ,
    postImages
    });

    await post.save();
    res.json({ message: "Post added successfully", post , success : true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" + err.message });
  }
});


router.delete("/:postID", async (req, res) => {
  try {
    const { postID } = req.params;
    const result = await Post.findByIdAndDelete(postID);
    if (!result) {
      return res.status(404).json({ error: "Post not found" });
    }
    res.status(200).json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});


router.get("/",async (req  , res )=>{
    try{
        const posts = await Post.find();
        res.status(200).json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});


module.exports = router ;
