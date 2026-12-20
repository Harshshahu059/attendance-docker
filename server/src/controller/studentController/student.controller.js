import { ApiError, apiResponse, asyncHandler, uploadOnCloudinary } from "../../utils/utils.js";
import mongoose from "mongoose";
import bcrypt from 'bcrypt'
import { studentModel } from "../../models/student.model.js";
import jwt from 'jsonwebtoken'
import { getReceiverSocketId, io } from "../../socket.js";
import { qrSessionModel } from "../../models/qrSessions.model.js";
import { attendanceModel } from "../../models/attendance.model.js";
import { subjectModel } from "../../models/subjects.js";
import emailSender from "../../utils/resend.js";


const generateAccessAndrefreshToken = async (userId, fcmToken) => {
    try {
        const user = await studentModel.findById(userId)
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

const registerStudent = asyncHandler(async (req, res) => {

    const { studentId, studentName, department, yearOfStudy, studentEmail, studentPassword, classId, phoneNumber } = req.body

    // detailVaild its check the filed are not empty
    const detailVaild = [studentName, department, yearOfStudy, studentEmail, studentPassword, phoneNumber].some((filed) =>
        filed?.trim() === ""
    )
    if (detailVaild) {
        throw new ApiError(401, "All fields are required")
    }

    const user = await studentModel.findOne(
        { $or: [{ studentId }, { studentEmail }] }
    )
    if (user) {
        throw new ApiError(400, "Student with same studentId or email already existed !")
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

    const createUser = await studentModel.create({
        avatar: avatarUploadLocal?.secure_url,
        avatarPublicId: avatarUploadLocal?.public_id,
        studentName,
        studentPassword,
        studentEmail,
        studentName: studentName.toLowerCase(),
        studentId,
        department,
        classId,
        phoneNumber
    })

    const isUserCreated = await studentModel.findOne(createUser._id).select("-password -refreshToken")

    if (!isUserCreated) {
        throw new ApiError(500, "Internal server error while creating New User")
    }

    return res.status(200).json(
        new apiResponse(200, isUserCreated, "Register Student successfully")
    )


})

const loginStudent = asyncHandler(async (req, res) => {
    const { studentId, password, fcmToken } = req.body


    if ((!studentId)) {
        throw new ApiError(401, "studentId is required")
    }

    const user = await studentModel.findOne({ studentId })

    if (!user) {
        // return res.status(404).json({
        //     status:false,
        //     msg:"User not found"
        // })
        throw new ApiError(404, "Student not Found");
    }

    const vaild = await user.isPasswordMatch(password)

    if (!vaild) {
        throw new ApiError(404, "Wrong combination of studentId or password")
    }
    if (!user.isAproved) {
        throw new ApiError(403, "Your registration is not approved yet, please wait for the approval")
    }
    const { accessToken, refreshToken } = await generateAccessAndrefreshToken(user._id, fcmToken)
    const newuser = user.toObject()
    delete newuser.studentPassword
    delete newuser.refreshToken
    // const loggedInUser = await studentModel.findById(user._id).select("-password -refreshToken")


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
                user: newuser, accessToken, refreshToken //data
            }, "Student Login successfully"//message 
            ))

})
const logoutStudent = asyncHandler(async (req, res) => {
    const userId = req.user._id

    const user = await studentModel.findById(userId)

    if (user.fcmToken) {
        user.fcmToken = null
    }

    await user.save({ validateBeforeSave: false })

    if (!user) {
        throw new ApiError(404, "Student not exist")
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
            new apiResponse(200, user, "Student Logout successfully")
        )
})

const scanQrVerify = asyncHandler(async (req, res) => {
    const user = req.user
    const { qrSessionId } = req.body
    // //console.log("qrSessionId", qrSessionId)

    if (!qrSessionId) {
        throw new ApiError(404, "QR Session Not found")
    }

    const isQrSessionValid = await qrSessionModel.findById(qrSessionId)

    if (!isQrSessionValid) {
        throw new ApiError(404, "QR Session invalid or expired")
    }

    //console.log("isQrSessionValid", isQrSessionValid.facultyId.toString())
    const socketId = getReceiverSocketId(isQrSessionValid.facultyId.toString());
    //console.log("socketId", socketId)
    if (socketId) {
        io.to(socketId).emit("newScan", user);
    }

    res.status(200)
        .json(new apiResponse(200, "", "Marked attendance successfully"))
})

const getDashboardData = asyncHandler(async (req, res) => {
    const student = req.user

    //Card Data
    const totalClassAttended = await attendanceModel.countDocuments({
        studentsId: { $in: [student._id] }
    })
    const totalClassHeld = await attendanceModel.countDocuments({
        classId: student.classId
    })
    const TotalSubjects = await subjectModel.find({
        classId: student.classId
    })


    // Recent Attendance
    const attendancePercentage = totalClassHeld === 0 ? 0 : ((totalClassAttended / totalClassHeld) * 100).toFixed(2)

    const recentAttendance = await attendanceModel.find({
        studentsId: { $in: [student._id] }
    }).sort({ createdAt: -1 })
        .limit(4)
        .populate('subjectId', 'subjectName subjectCode')
        .populate('facultyId', 'facultyName')


    res.status(200).json(new apiResponse(200, {
        studentData: {
            studentId: student.studentId,
            studentName: student.studentName,
            department: student.department,

        },
        cardData: {
            totalSubjects: TotalSubjects?.length || 0,
            totalClassAttended: totalClassAttended,
            totalClassHeld: totalClassHeld,
            attendancePercentage: attendancePercentage
        },
        recentAttendance: recentAttendance?.map((attendance) => ({
            subjectName: attendance.subjectId.subjectName,
            facultyName: attendance.facultyId.facultyName,
            date: attendance.createdAt.toLocaleDateString(),
            time: attendance.createdAt.toLocaleTimeString()
        }))
    }, "Dashboard data retrieved successfully"))

})

// const getNextLectureData = asyncHandler(async (req, res) => {
//     const student = req.user;

//     const currentDate = new Date();
//     const currentDay = currentDate.toLocaleString('en-US', { weekday: 'long' });

//     const currentMinutes =
//         currentDate.getHours() * 60 + currentDate.getMinutes();

//         //console.log("currentDay", currentDay)
//         //console.log("currentMinutes", currentMinutes)

//     const lecture = await subjectModel.aggregate([
//         {
//             $match: {
//                 classId: student.classId,
//                 day: currentDay
//             }
//         },
//         {
//             $addFields: {
//                 timeInMinutes: {
//                     $let: {
//                         vars: {
//                             parts: { $split: ["$time", " "] }
//                         },
//                         in: {
//                             $let: {
//                                 vars: {
//                                     hm: { $split: [{ $arrayElemAt: ["$$parts", 0] }, ":"] },
//                                     mod: { $arrayElemAt: ["$$parts", 1] }
//                                 },
//                                 in: {
//                                     $add: [
//                                         {
//                                             $multiply: [
//                                                 {
//                                                     $cond: [
//                                                         { $eq: ["$$mod", "pm"] },
//                                                         {
//                                                             $cond: [
//                                                                 { $ne: [{ $toInt: { $arrayElemAt: ["$$hm", 0] } }, 12] },
//                                                                 { $add: [{ $toInt: { $arrayElemAt: ["$$hm", 0] } }, 12] },
//                                                                 12
//                                                             ]
//                                                         },
//                                                         {
//                                                             $cond: [
//                                                                 { $eq: [{ $toInt: { $arrayElemAt: ["$$hm", 0] } }, 12] },
//                                                                 0,
//                                                                 { $toInt: { $arrayElemAt: ["$$hm", 0] } }
//                                                             ]
//                                                         }
//                                                     ]
//                                                 },
//                                                 60
//                                             ]
//                                         },
//                                         { $toInt: { $arrayElemAt: ["$$hm", 1] } }
//                                     ]
//                                 }
//                             }
//                         }
//                     }
//                 }
//             }
//         },
//         {
//             $match: {
//                 timeInMinutes: { $gt: currentMinutes }
//             }
//         },
//         {
//             $addFields: {
//                 minutesLeft: {
//                     $subtract: ["$timeInMinutes", currentMinutes]
//                 }
//             }
//         },
//         {
//             $sort: { timeInMinutes: 1 }
//         },
//         {
//             $limit: 1
//         },
//         {
//             $project: {
//                 subjectName: 1,
//                 minutesLeft: 1
//             }
//         }
//     ]);

//     if (!lecture.length) {
//         return res.status(200).json(new apiResponse(200, null, "No more lectures for today"));
//     }

//     res.status(200).json(
//         new apiResponse(200, lecture[0], "Next lecture data retrieved successfully")
//     );
// });
const toMinutes = (timeStr) => {
    let [time, mod] = timeStr.split(' ');
    let [h, m] = time.split(':').map(Number);

    if (mod === 'pm' && h !== 12) h += 12;
    if (mod === 'am' && h === 12) h = 0;

    return h * 60 + m;
};

const getNextLectureData = asyncHandler(async (req, res) => {
    const student = req.user;

    const now = new Date();
    const currentDay = now.toLocaleString('en-US', { weekday: 'long' });
    const currentMinutes = now.getHours() * 60 + now.getMinutes();


    // Fetch only today's lectures
    const lectures = await subjectModel.find({
        classId: student.classId,
        day: currentDay
    }).populate('facultyId', 'facultyName').select("subjectName time facultyId")

    // Find next lecture (JS side)
    const nextLecture = lectures
        .map(l => ({
            subjectName: l.subjectName,
            minutesLeft: toMinutes(l.time) - currentMinutes,
            facultyName: l.facultyId?.facultyName || "Unknown"
        }))
        .filter(l => l.minutesLeft > 0)
        .sort((a, b) => a.minutesLeft - b.minutesLeft)[0];

    if (!nextLecture) {
        return res.status(200).json(new apiResponse(200, null, "No more lectures for today"));
    }

    res.status(200).json(
        new apiResponse(200, nextLecture, "Next lecture data retrieved successfully")
    );
});

const getMyAttendance = asyncHandler(async (req, res) => {
    if (!req.query) {
        throw new ApiError(400, "Request body should not be empty for this endpoint")
    }
    const student = req.user
    //console.log("params", req.query)
    const { from, to, subjectId } = req.query

    if (!from || !to || !subjectId) {
        throw new ApiError(404, "From date, To date, and Subject ID are required to get attendance")
    }

    const start = new Date(from);
    start.setHours(0, 0, 0, 0);

    const end = new Date(to);
    end.setHours(23, 59, 59, 999);

    const attendance = await attendanceModel.find({
        classId: student.classId,
        subjectId,
        createdAt: { $gte: start, $lte: end }
    }).populate("subjectId", "subjectName subjectCode")
        .populate("classId", "className")
    // critical  // populate ("find " , "what to show in response")

    //console.log("attendance", attendance)
    if (!attendance.length) {
        throw new ApiError(404, "No attendance records found for the specified criteria")
    }

    const totalClasses = attendance.length
    const attendedClasses = attendance.filter(a => a.studentsId.includes(student._id)).length
    const attendancePercentage = totalClasses === 0 ? 0 : ((attendedClasses / totalClasses) * 100).toFixed(2)

    res.status(200)
        .json(new apiResponse(200,
            {
                subjectCode: attendance[0]?.subjectId?.subjectCode,
                subjectName: attendance[0]?.subjectId?.subjectName,
                totalClasses,
                attendedClasses,
                attendancePercentage
            }, "Attendance retrieved successfully"))
})

const getAllSubjects = asyncHandler(async (req, res) => {
    const user = req.user
    //console.log("getAllSubjects user", user.subjects)
    const subjects = await subjectModel.find({ classId: user.classId }).select("subjectName subjectCode")
    res.status(200)
        .json(new apiResponse(200, subjects, "Subjects retrieved successfully"))
})

const sendEmail = asyncHandler(async (req, res) => {
    const { email } = req.body
    if (!email) {
        throw new ApiError("Email is required to send the otp")
    }

    const isEmailExist = await studentModel.findOne({ studentEmail: email })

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

    const info = await emailSender(email, "OTP Verification",html)

    res.
        status(200)
        .json(
            new apiResponse(200, { email }, "Check you email")
        )
})

const verifyOtp = asyncHandler(async (req, res) => {
    const { email, otp } = req.body
    if (!otp) {
        throw new ApiError(400, "OTP is Required")
    }
    const user = await studentModel.findOne({ studentEmail:email })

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
        .json(new apiResponse(200, {  }, "OTP is Correct"))

})

const changePassword = asyncHandler(async (req, res) => {
    const user = req.user
    const { newPassword } = req.body

    const isUser = await studentModel.findById(user._id)
    
    if (!isUser) {
        throw new ApiError(404, "User not Found")
    }
    // console.log("isUser", isUser, newPassword)
    // this call pre and define in user.model but findByIdAndUpdate not call the "pre"
    isUser.studentPassword = newPassword
    // console.log("isUser after change password", isUser)
    await isUser.save()
    // console.log("isUser after change password......", isUser)

    res.status(200)
        .json(new apiResponse(200, {}, "Password is Changed succesFully"))
})


export {
    registerStudent,
    loginStudent,
    logoutStudent,
    scanQrVerify,
    getDashboardData,
    getNextLectureData,
    getMyAttendance,
    getAllSubjects,
    sendEmail,
    verifyOtp,
    changePassword
}
