import mongoose, { mongo } from "mongoose";

const userSchema = new mongoose.Schema({
    name:{type:String, required:true},
    email:{type:String, required:true, unique:true},
    password:{type:String, required:true},
    verifyOtp:{type:String, default:''}, // whenever user see it it will be empty string, then only user should add some input on there
    verifyOtpExpireAt:{type:Number, default:0}, 
    isAccountVerified:{type:Boolean, default:false},
    resetOtp:{type:String, default:''},
    resetOtpExpireAt:{type:Number, default:0}
})

const userModel = mongoose.models.user || mongoose.model('user', userSchema)

export default userModel;