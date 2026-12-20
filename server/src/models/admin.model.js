import { Schema } from "mongoose";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import mongoose from "mongoose";

const adminSchema= new Schema({
    adminName:{
        type:String,
        required: [true, 'Admin name is required !!!!'],
        unique:true,
        lowerCase: true,
        trim: true,
    },
    adminEmail:{
        type:String,
        required: [true, 'Email is required !!!!'],
        unique:true,
        lowerCase: true,
        trim: true,
        index: true
    },
    adminPassword:{
        type:String,
        required: [true, 'Password is required !!!!'],
        trim: true,
    }
},{timestamps:true})

adminSchema.pre('save', async function () {
    if(!this.isModified("adminPassword"))  return ; //used by  ismodifed to check password in change 
      this.adminPassword = await bcrypt.hash(this.adminPassword,10)
      // next not used in modern mongoose, it is used in old version of mongoose, now we can directly return from the function without using next
})
adminSchema.methods.isPasswordMatch= async function (password) {
    return await bcrypt.compare(password,this.adminPassword);
}
adminSchema.methods.generateAccessToken=function(){
    return jwt.sign(
        {
            _id:this._id,
            adminName:this.adminName,
            adminEmail:this.adminEmail
        },
        process.env.ACCESS_TOKEN_SECRET
        ,{
            expiresIn:process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}
adminSchema.methods.generateRefreshToken=function (){
    return jwt.sign (
        {
            _id:this._id
        },
        process.env.REFRESH_TOKEN_SECRET
        ,{expiresIn:process.env.REFRESH_TOKEN_EXPIRY }
    )
}


export const adminModel = mongoose.model('Admin', adminSchema)// admin