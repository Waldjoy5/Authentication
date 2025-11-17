import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    role:{
        type: String,
        enum:["user","admin"],
        default: "user"
    },
    isVerify:{
        type: Boolean,
        default: false
    },
    verificationToken:{
        type:String
    },
    passwordReset:{
        type: String 
    },
    passwordExpires:{
        type: Date
    }
},{
    timestamps: true
});


const User = mongoose.model("users",userSchema)

export default User;