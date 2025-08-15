const mongoose = require("mongoose")

const UsersSchema = new mongoose.Schema({

    name: String,
    email:String,
    age:Number

})

const userModel = mongoose.model("users",UsersSchema)

module.exports =  userModel