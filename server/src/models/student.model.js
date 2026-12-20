import { Schema } from "mongoose";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import mongoose from "mongoose";

const studentSchema = new Schema({
    studentName: {
        type: String,
        required: [true, 'student name is required !!!!'],
        unique: true,
        lowerCase: true,
        trim: true,
    },
    studentEmail: {
        type: String,
        required: [true, 'Email is required !!!!'],
        unique: true,
        lowerCase: true,
        trim: true,
    },
    studentPassword: {
        type: String,
        required: [true, 'Password is required !!!!'],
        trim: true,
    },
    studentId: {
        type: String,
        required: [true, 'student id is required !!!!'],
        unique: true,
        lowerCase: true,
        trim: true,
        index: true
    },
    department: {
        type: String,
        required: [true, 'Department is required !!!!'],
        trim: true,
    },
    // yearOfStudy:{
    //     type:String,
    //     required: [true, 'Year of study is required !!!!'],
    //     trim: true,
    // },
    phoneNumber: {
        type: String,
        required: [true, 'Phone number is required !!!!'],
        unique: true,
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
    // use [{}] to create an array of ObjectIds referencing the 'class' collection
    classId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Class'
    },
    otpCode: {
        type: String
    },
    otpExpiry: {
        type: Date
    },

}, { timestamps: true })

studentSchema.pre('save', async function () {
    if (!this.isModified("studentPassword")) return; //used by  ismodifed to check password in change 
    this.studentPassword = await bcrypt.hash(this.studentPassword, 10)
    // next not used in modern mongoose, it is used in old version of mongoose, now we can directly return from the function without using next
})
studentSchema.methods.isPasswordMatch = async function (password) {
    return await bcrypt.compare(password, this.studentPassword);
}
studentSchema.methods.generateAccessToken = function () {
    return jwt.sign(
        {
            _id: this._id,
            studentName: this.studentName,
            studentEmail: this.studentEmail
        },
        process.env.ACCESS_TOKEN_SECRET
        , {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}
studentSchema.methods.generateRefreshToken = function () {
    return jwt.sign(
        {
            _id: this._id
        },
        process.env.REFRESH_TOKEN_SECRET
        , { expiresIn: process.env.REFRESH_TOKEN_EXPIRY }
    )
}


export const studentModel = mongoose.model('Student', studentSchema)// student