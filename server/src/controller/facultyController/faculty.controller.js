import { ApiError, apiResponse, asyncHandler, uploadOnCloudinary } from "../../utils/utils.js";
import mongoose from "mongoose";
import bcrypt from 'bcrypt'
import { facultyModel } from "../../models/faculty.model.js";
import jwt from "jsonwebtoken";
import { classModel } from "../../models/class.model.js";
import { qrSessionModel } from "../../models/qrSessions.model.js";
import { attendanceModel } from "../../models/attendance.model.js";
import { subjectModel } from "../../models/subjects.js";
import emailSender from "../../utils/resend.js";



const generateAccessAndrefreshToken = async (userId, fcmToken) => {
    try {
        const user = await facultyModel.findById(userId)
        const accessToken = user.generateAccessToken()
        const refreshToken = user.generateRefreshToken()
        user.refreshToken = refreshToken;
        if (fcmToken) {
            user.fcmToken = fcmToken
        }
        await user.save({ validateBeforeSave: false })
        return { accessToken, refreshToken }

    } catch (error) {
        throw new ApiError(500, "Someting went wrong while generated access and refersh token", error)
    }
}

const generateJWTToken = async (data, expiry) => {
    try {
        return jwt.sign(data,
            process.env.ATTEN_TOKEN_SECRET
            , { expiresIn: expiry }
        )
    } catch (error) {
        throw new ApiError(500, "Someting went wrong while generated JWT token", error)
    }
}

const registerFaculty = asyncHandler(async (req, res) => {

    const { facultyId,
        phoneNumber,
        assignedClass,
        facultyName,
        facultyEmail,
        facultyPassword,
        department } = req.body


    // detailVaild its check the filed are not empty
    const detailVaild = [facultyId, facultyName, facultyEmail, facultyPassword, phoneNumber].some((filed) =>
        filed?.trim() === ""
    )
    if (detailVaild) {
        throw new ApiError(401, "All fields are required")
    }

    const user = await facultyModel.findOne(
        { $or: [{ facultyName }, { facultyEmail }, { facultyId }] }
    )
    if (user) {
        throw new ApiError(400, "User with same faculty name , faculty Id or email already existed !")
    }

    // //console.log(req.file)

    const avatarPath = req.file?.path

    // //console.log("ok",avatarPath)

    if (!avatarPath) {
        throw new ApiError(404, "Avatar is required !!")
    }

    const avatarUploadLocal = await uploadOnCloudinary(avatarPath)
    // //console.log(avatarUploadLocal)

    if (!avatarUploadLocal) {
        throw new ApiError(404, "Error while uploding avatar to local")
    }

    //console.log("------data------", avatarPath, facultyId, facultyName, facultyEmail, facultyPassword, subjects, assignedClass, department)

    const createUser = await facultyModel.create({
        avatar: avatarUploadLocal?.secure_url,
        avatarPublicId: avatarUploadLocal?.public_id,
        facultyPassword,
        facultyEmail,
        facultyId,
        assignedClass,
        department,
        phoneNumber,
        facultyName: facultyName.toLowerCase()
    })

    const isUserCreated = await facultyModel.findOne(createUser._id).select("-password -refreshToken")

    if (!isUserCreated) {
        throw new ApiError(500, "Internal server error while creating New User")
    }

    return res.status(200).json(
        new apiResponse(200, isUserCreated, "Register Faculty successfully")
    )


})

const loginFaculty = asyncHandler(async (req, res) => {
    const { email, password, fcmToken } = req.body


    if ((!email)) {
        throw new ApiError(401, "email is required")
    }

    const user = await facultyModel.findOne({ facultyEmail: email })

    if (!user) {
        // return res.status(404).json({
        //     status:false,
        //     msg:"User not found"
        // })
        throw new ApiError(404, "Faculty not Found");
    }

    const vaild = await user.isPasswordMatch(password)

    if (!vaild) {
        throw new ApiError(404, "Wrong combination of email or password")
    }
    if (user.isAproved === false) {
        throw new ApiError(403, "Your registration is not approved yet, please wait for the approval")
    }
    const { accessToken, refreshToken } = await generateAccessAndrefreshToken(user._id, fcmToken)
    const loggedInUser = await facultyModel.findById(user._id).select("-password -refreshToken")


    const options = {
        httpOnly: true,
        secure: true,
        sameSite: 'None',
        maxAge: Number(process.env.COOKIE_AGE)
    }

    return res.status(200)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshToken", refreshToken, options)
        .json(
            new apiResponse(200, {
                user: loggedInUser, accessToken, refreshToken //data
            }, "Faculty Login successfully"//message 
            ))

})
const logoutFaculty = asyncHandler(async (req, res) => {
    const userId = req.user._id

    const user = await facultyModel.findById(userId)

    if (user.fcmToken) {
        user.fcmToken = null
    }

    await user.save({ validateBeforeSave: false })

    if (!user) {
        throw new ApiError(404, "Faculty not exist")
    }
    const options = {
        httpOnly: true,
        secure: true
    }
    res
        .status(200)
        .clearCookie("accessToken", options)
        .clearCookie("refreshToken", options)
        .json(
            new apiResponse(200, user, "Faculty Logout successfully")
        )
})

const generateQRCode = asyncHandler(async (req, res) => {
    const facultyId = req.user._id
    const { subjectId, classId } = req.body

    const todate = new Date()
    const start = new Date(todate.setHours(0, 0, 0, 0));
    const end = new Date(todate.setHours(23, 59, 59, 999));
    const isAttendanceAlreadyMarked = await attendanceModel.findOne({
        facultyId,
        subjectId,
        classId,
        createdAt: { $gte: start, $lte: end }
    })
    if (isAttendanceAlreadyMarked) {
        throw new ApiError(409, "Attendance already marked for this class and subject today")
    }

    const detailVaild = [subjectId, classId].some((filed) =>
        filed?.trim() === ""
    )

    if (detailVaild) {
        throw new ApiError(401, "All fields are required")
    }

    //console.log("generateQRCode", subjectId, classId)


    const expireAt = new Date(Date.now() + 60000); // 1 minute from now
    const qrSession = await qrSessionModel.create({
        classId,
        facultyId,
        subjectId,
        expireAt: expireAt,
    })
   
    const studentCount = await classModel.findById(classId).select("strength")
    

    if (!qrSession) {
        //console.log(qrSession)
        throw new ApiError(405, "Error while creating QR Session ,try again")
    }

    res.status(200)
        .json(new apiResponse(200, { qrSessionId: qrSession._id, facultyId ,classId,subjectId ,studentCount: studentCount?.strength}, "Successfully Generate !"))


})

const saveAttendance = asyncHandler(async (req, res) => {
    const facultyId = req.user._id
    const { studentsId, classId, subjectId } = req.body

    //console.log("saveAttendance", studentsId, classId, subjectId)
    if (!classId || !subjectId) {
        throw new ApiError(401, "All fields are required")
    }
    const attendance = await attendanceModel.create({
        studentsId,
        classId,
        subjectId,
        facultyId
    })

    if (!attendance) {
        throw new ApiError(405, "Error while saving attendance ,try again")
    }
    res.status(200)
        .json(new apiResponse(200, attendance, "Successfully saved attendance !"))
})


const dashboardCard = asyncHandler(async (req, res) => {
    const user = req.user
    const assignedClass = user.assignedClass.length
    const subjects = await subjectModel.find({ facultyId: user._id }).countDocuments()
    // Attendance Status : complete attendance
    //Attendance Compliance : Remaing attendance

    res.status(200)
        .json(new apiResponse(200, { assignedClass, subjects }, "DashboardCard"))
})

const dashboardTable = asyncHandler(async (req, res) => {
    const user = req.user

    //console.log("user", user._id)
    const now = new Date();
    const currentDay = now.toLocaleString('en-US', { weekday: 'long' });

    // const data = await facultyModel.aggregate(
    //     [
    //         {
    //             $match: {
    //                 _id: user._id
    //             },
    //         },
    //         {
    //             $lookup: {
    //                 from: "classes",
    //                 localField: "assignedClass",
    //                 foreignField: "_id",
    //                 as: "classData"
    //             }
    //         },
    //         {
    //             $lookup: {
    //                 from: "subjects",
    //                 localField: "subjects",
    //                 foreignField: "_id",
    //                 as: "subjectsData"
    //             }
    //         },
    //         {
    //             $addFields: {
    //                 tableData: {
    //                     $map: {
    //                         input: "$classData",
    //                         as: "class",
    //                         in: {
    //                             class_name: "$$class.className",
    //                             department: "$$class.department",
    //                             year: "$$class.year",
    //                             strength: "$$class.strength",
    //                             subject_name: { $arrayElemAt: ["$subjectsData.subjectName", 0] },
    //                             time: { $arrayElemAt: ["$subjectsData.time", 0] },
    //                             day: { $arrayElemAt: ["$subjectsData.day", 0] }
    //                         }
    //                     }
    //                 }
    //             }
    //         },
    //         {
    //             $project: {
    //                 tableData: 1 // Include the new merged array in the output
    //             }
    //         }
    //     ]
    // )

    const data = await subjectModel.find({ facultyId: user._id, day: currentDay })
        .populate("classId", "className  department year strength")

    res.status(200)
        .json(new apiResponse(200, data, "DashboardTable"))

})

const getAttendance = asyncHandler(async (req, res) => {
    if (!req.query) {
        throw new ApiError(400, "Request body should not be empty for this endpoint")
    }
    const user = req.user
    //console.log("params", req.query)
    const { from, to, subjectId } = req.query

    if (!from || !to || !subjectId) {
        throw new ApiError(404, "From date, To date, and Subject ID are required to get attendance")
    }

    const start = new Date(from);
    start.setHours(0, 0, 0, 0);

    const end = new Date(to);
    end.setHours(23, 59, 59, 999);

    //console.log(start, end);

    const attendance = await attendanceModel.find({
        facultyId: user._id,
        subjectId,
        createdAt: { $gte: start, $lte: end }
    }).populate("studentsId", "studentName studentId")
        .populate("subjectId", "subjectName")
        .populate("classId", "className")
    // critical  // populate ("find " , "what to show in response")

    // //console.log("attendance", attendance[4].studentsId);
    // STEP 1: Student-wise + Date-wise
    const studentMap = {};
    const dateWise = [];

    attendance.forEach(record => {
        const date = new Date(record.createdAt)
            .toLocaleDateString("en-GB"); // dd/mm/yyyy

        const names = [];

        record.studentsId.forEach(student => {
            names.push(student.studentName);

            if (!studentMap[student._id]) {
                studentMap[student._id] = {
                    name: student.studentName,
                    rollNo: student.studentId,
                    present_count: 0
                };
            }

            studentMap[student._id].present_count += 1;
        });

        // only push if at least 1 present
        if (names.length > 0) {
            dateWise.push({
                date,
                student_names: names
            });
        }
    });

    // STEP 2: Final Output
    const result = {
        student_data_table: Object.values(studentMap),
        student_data_date_wise: dateWise,
        total_attendance_days: attendance.length,
        subject_name: attendance[0]?.subjectId?.subjectName || "N/A",
        class_name: attendance[0]?.classId?.className || "N/A",
    };
    res.status(200)
        .json(new apiResponse(200, result, "Attendance retrieved successfully"))

})

const getClasses = asyncHandler(async (req, res) => {
    const user = req.user
    const classes = await classModel.find({ _id: { $in: user.assignedClass } }).select("className")
    res.status(200)
        .json(new apiResponse(200, classes, "Classes retrieved successfully"))

})

const getSubjects = asyncHandler(async (req, res) => {
    const { classId } = req.query
    if (!classId) {
        throw new ApiError(400, "Class ID is required")
    }
    const user = req.user
    const subjects = await subjectModel.find({ facultyId: user._id, classId }).select("subjectName")
    res.status(200)
        .json(new apiResponse(200, subjects, "Subjects retrieved successfully"))
})

const getAllSubjects = asyncHandler(async (req, res) => {
    const user = req.user

    const subjects = await subjectModel.find({ facultyId: user._id }).select("subjectName subjectCode")
    res.status(200)
        .json(new apiResponse(200, subjects, "Subjects retrieved successfully"))
})

const sendEmail = asyncHandler(async (req, res) => {
    const { email } = req.body
    if (!email) {
        throw new ApiError("Email is required to send the otp")
    }

    const isEmailExist = await facultyModel.findOne({ facultyEmail: email })

    if (!isEmailExist) {
        throw new ApiError(404, "User with this email id not existed")
    }

    let otpCode = ""
    for (let i = 0; i < 6; i++) {
        otpCode += Math.floor(Math.random() * 10).toString()
    }

    const hashedOtp = await bcrypt.hash(otpCode, 10)
    const expiry = new Date(Date.now() + 5 * 60 * 1000)

    isEmailExist.otpCode = hashedOtp
    isEmailExist.otpExpiry = expiry

    await isEmailExist.save({ validateBeforeSave: false })

    const html = `<p style="font-size:14px;">Your OTP for Presentra</p>

        <div style="
          display:inline-block;
          border:1px dashed #999;
          padding:12px 20px;
          font-size:32px;
          font-weight:700;
          letter-spacing:6px;
          user-select:all;
        ">
          ${otpCode}
        </div>
        
        <p style="font-size:12px; color:#777; margin-top:8px;">
          Tap and hold to copy
        </p>
        `

    const info = await emailSender(email, "OTP Verification", html)

    res.
        status(200)
        .json(
            new apiResponse(200, { email, info }, "Check you email")
        )
})

const verifyOtp = asyncHandler(async (req, res) => {
    const { email, otp } = req.body
    if (!otp) {
        throw new ApiError(400, "OTP is Required")
    }
    const user = await facultyModel.findOne({ facultyEmail: email })

    if (!user) {
        throw new ApiError(404, "User not found")
    }

    const isVaild = await bcrypt.compare(otp, user.otpCode);

    if (!isVaild) {
        throw new ApiError(401, "Invaild OTP")
    }

    if (user.otpExpiry < new Date()) {
        throw new ApiError(406, "OTP is expiry")
    }

    const { accessToken } = await generateAccessAndrefreshToken(user._id)
    const options = {
        httpOnly: true,
        secure: true,
        sameSite: 'None',
        maxAge: Number(5 * 60 * 1000) // 5 minutes
    }

    res.status(200)
        .cookie("accessToken", accessToken, options)
        .json(new apiResponse(200, { accessToken: accessToken }, "OTP is Correct"))

})

const changePassword = asyncHandler(async (req, res) => {
    const user = req.user
    const { newPassword } = req.body

    const isUser = await facultyModel.findById(user._id)

    if (!isUser) {
        throw new ApiError(404, "User not Found")
    }
    // console.log("isUser", isUser, newPassword)
    // this call pre and define in user.model but findByIdAndUpdate not call the "pre"
    isUser.facultyPassword = newPassword
    // console.log("isUser after change password", isUser)
    await isUser.save()
    // console.log("isUser after change password......", isUser)

    res.status(200)
        .json(new apiResponse(200, {}, "Password is Changed succesFully"))
})


export {
    registerFaculty,
    loginFaculty,
    logoutFaculty,
    generateQRCode,
    saveAttendance,
    dashboardCard,
    dashboardTable,
    getAttendance,
    getClasses,
    getSubjects,
    getAllSubjects,
    sendEmail,
    verifyOtp,
    changePassword
}

