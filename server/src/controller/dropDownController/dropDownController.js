import { ApiError, apiResponse, asyncHandler, uploadOnCloudinary } from "../../utils/utils.js";
import mongoose from "mongoose";
import bcrypt from 'bcrypt'
import { adminModel } from "../../models/admin.model.js";
import { studentModel } from "../../models/student.model.js"
import { facultyModel } from "../../models/faculty.model.js";
import { classModel } from "../../models/class.model.js";
import { subjectModel } from "../../models/subjects.js";

const allDropDownData = asyncHandler(async (_ , res) => {
    const classes = await classModel.find({}).select('className')
    const subjects = await subjectModel.find({}).select('subjectName')
    res.status(200)
        .json(new apiResponse(true,{ classes, subjects }, "All dropdown data"))
})



export { allDropDownData }