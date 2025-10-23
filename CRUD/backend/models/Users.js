const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name : {type:String,  },
    email:{type:String,  unique: true },
    age : {type:Number }
})

const UserModel = mongoose.model("Users", userSchema)
module.exports = UserModel