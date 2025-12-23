const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
    serviceID : { 
        type: mongoose.Schema.Types.ObjectId,
        ref: "Service",
        required: true,
    },

    userID : { 
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    companyID : { 
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

    phoneNumber : {type : String , required : true },

    description: { type: String, required: true },

    documents : {
    type: [String]
    },

});

module.exports =
  mongoose.models.Message ||
  mongoose.model("Message", messageSchema , "Message");
