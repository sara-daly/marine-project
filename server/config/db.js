const mongoose = require("mongoose");

const connectDB = async() =>{
    try{
        await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/");
        console.log("mongo db connected successfully 😊" );
    }
    catch(error){
        console.log("failed to connect to mongo db 💔");
        console.log(error.message)
        process.exit(1);
    }
}
module.exports = connectDB;