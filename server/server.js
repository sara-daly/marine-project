// my imported libraries 
const express = require("express");
const cors = require("cors");
const path = require("path");
require('dotenv').config({ path: './.env' }); // a .env file contains all of the sensitive data .

const PORT = process.env.PORT ; // Fallback to 4000 if not in .env


// my imported files
const connectDB = require("./config/db.js");

const authRoutes = require("./routes/auth.js");
const messageRoutes = require("./routes/message.js");
const postRoutes = require("./routes/post.js");
const productRoutes = require("./routes/product.js");
const serviceRoutes = require("./routes/service.js");
const profileRoutes = require("./routes/profile.js");
const userRoutes = require("./routes/user.js");
const verificationRoutes = require("./routes/verificatioin.js");
const orderRoutes = require("./routes/order.js");

// we created an express instance from the module express new we have and express app 
const app = express();

const COMPUTERIP = process.env.COMPUTERIP;



app.use("/images", express.static(path.join(__dirname, "images")));

// we applid the express.json() middleware to the app instance (to parse json request body )
app.use(express.json());
// we applied the cors middleware to the app instance ( to handle cross origin requests )
app.use(cors({
    origin:[
        "http://localhost:5173", // ← Vite web app 
        `http://${COMPUTERIP}:4000`, // ← My backend itself 
        `exp://${COMPUTERIP}:19000`, // ← Expo development app on your network
        `http://${COMPUTERIP}:19006`, // ← Expo Metro bundler on your network
        "http://localhost:19006", // ← Expo Metro bundler locally
    ]
}))


// routes use 
app.use("/auth",authRoutes);
app.use("/verification",verificationRoutes);
app.use("/message", messageRoutes);
app.use("/post", postRoutes);
app.use("/product", productRoutes);
app.use("/service", serviceRoutes);
app.use("/profile", profileRoutes);
app.use("/user", userRoutes);
app.use("/order", orderRoutes);


app.get("/",(req,res)=>{
    res.json({message :"helloooooo"})
    console.log("test api worked");
})

// connection to db with erro handling :
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
      console.log(`✅ Database connected successfully`);
    });
  })
  .catch((error) => {
    console.error("❌ Failed to connect to database:", error);
    process.exit(1); // Exit if DB connection fails
  });
