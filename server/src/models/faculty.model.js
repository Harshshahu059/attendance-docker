import { Schema } from "mongoose";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import mongoose from "mongoose";

const facultySchema = new Schema({
    facultyId: {
        type: String,
        required: [true, 'faculty id is required !!!!'],
        unique: true,
    },
    facultyName: {
        type: String,
        required: [true, 'faculty name is required !!!!'],
        unique: true,
        lowerCase: true,
        trim: true,
    },
    facultyEmail: {
        type: String,
        required: [true, 'Email is required !!!!'],
        unique: true,
        lowerCase: true,
        trim: true,
        index: true
    },
    facultyPassword: {
        type: String,
        required: [true, 'Password is required !!!!'],
        trim: true,
    },
    department: {
        type: String,
        required: [true, 'Department is required !!!!'],
        trim: true,
    },
    assignedClass:[
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Class'
        }
    ],
    phoneNumber: {
        type: String,
        required: [true, 'Phone number is required !!!!'],
        trim: true,
    },
    avatar: {
        type: String,
        required: true,
    },
    avatarPublicId: {
        type: String,  // Cloudinary public ID (used for deletion)
        required: true
    },
    isAproved: {
        type: Boolean,
        default: false
    },
    otpCode: {
        type: String
    },
    otpExpiry: {
        type: Date
    },
}, { timestamps: true })

facultySchema.pre('save', async function () {
    if (!this.isModified("facultyPassword")) return; //used by  ismodifed to check password in change 
    this.facultyPassword = await bcrypt.hash(this.facultyPassword, 10)
    // next not used in modern mongoose, it is used in old version of mongoose, now we can directly return from the function without using next
})
facultySchema.methods.isPasswordMatch = async function (password) {
    return await bcrypt.compare(password, this.facultyPassword);
}
facultySchema.methods.generateAccessToken = function () {
    return jwt.sign(
        {
            _id: this._id,
            facultyName: this.facultyName,
            facultyEmail: this.facultyEmail
        },
        process.env.ACCESS_TOKEN_SECRET
        , {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}
facultySchema.methods.generateRefreshToken = function () {
    return jwt.sign(
        {
            _id: this._id
        },
        process.env.REFRESH_TOKEN_SECRET
        , { expiresIn: process.env.REFRESH_TOKEN_EXPIRY }
    )
}


export const facultyModel = mongoose.model('Faculty', facultySchema)// faculty