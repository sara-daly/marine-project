const express = require("express");
const router = express.Router();
const Product = require("../models/product");
const Rating = require("../models/Rating");

router.post("/", async(req , res )=>{
    try{
        const { userID , productID , orderID , ratingNumber } = req.body ;
        if(ratingNumber > 5 || ratingNumber < 1){
            return res.status(400).json({ error: "Rating should be between 1 - 5 !" });
        }
        const newRating = new Rating({
            userID , productID , orderID , ratingNumber
        });
        await newRating.save();
        res.status(201).json({message : "Rating created successfully , thank you " , success : true})
    }
    catch(err){
        console.error("Get products error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

router.get("/",async(req,res)=>{
    try{
        const { productID } = req.query ;
        const ratedProduct = await Product.findById(productID);
        if(!ratedProduct){
            return res.status(404).json({ error: "Product not found" });
        }
        const allRatings = await Rating.find({productID},{ratingNumber : 1 });
        if(!allRatings || allRatings.length === 0 ){
            return res.status(404).json({ error: "Product not rated yet " });
        }
        let avgRating = 0 ;
        for(let i = 0 ; i < allRatings.length ; i++ ){
            avgRating += allRatings[i].ratingNumber;
        }
        avgRating /= allRatings.length ;
        res.json({averageRating : avgRating , success: true, totalRating : allRatings.length })
    }
    catch(err){
        console.error("Get average rating error:", err );
        res.status(500).json({ error: "Server error" });
    }
});

module.exports = router;