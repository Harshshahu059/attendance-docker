import { ApiError, apiResponse, asyncHandler, uploadOnCloudinary } from "../../utils/utils.js";
import mongoose from "mongoose";
import bcrypt from 'bcrypt'
import { adminModel } from "../../models/admin.model.js";
import { studentModel } from "../../models/student.model.js"
import { facultyModel } from "../../models/faculty.model.js";
import { classModel } from "../../models/class.model.js";
import { subjectModel } from "../../models/subjects.js";
import { attendanceModel } from "../../models/attendance.model.js";


const generateAccessAndrefreshToken = async (userId, fcmToken) => {
    try {
        const user = await adminModel.findById(userId)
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

const registerAdmin = asyncHandler(async (req, res) => {

    const { adminName, adminEmail, adminPassword } = req.body

    // detailVaild its check the filed are not empty
    const detailVaild = [adminName, adminEmail, adminPassword].some((filed) =>
        filed?.trim() === ""
    )
    if (detailVaild) {
        throw new ApiError(401, "All fields are required")
    }

    const user = await adminModel.findOne(
        { $or: [{ adminName }, { adminEmail }] }
    )
    if (user) {
        throw new ApiError(400, "User with same username or email already existed !")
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

    const createUser = await adminModel.create({
        avatar: avatarUploadLocal?.secure_url,
        avatarPublicId: avatarUploadLocal?.public_id,
        adminName,
        adminPassword,
        adminEmail,
        adminName: adminName.toLowerCase()
    })

    const isUserCreated = await adminModel.findOne(createUser._id).select("-password -refreshToken")

    if (!isUserCreated) {
        throw new ApiError(500, "Internal server error while creating New User")
    }

    return res.status(200).json(
        new apiResponse(200, isUserCreated, "Register Admin successfully")
    )


})

const loginAdmin = asyncHandler(async (req, res) => {
    const { email, password, fcmToken } = req.body


    if ((!email)) {
        throw new ApiError(401, "email is required")
    }

    const user = await adminModel.findOne({ adminEmail: email })

    if (!user) {
        // return res.status(404).json({
        //     status:false,
        //     msg:"User not found"
        // })
        throw new ApiError(404, "Admin not Found");
    }

    const vaild = await user.isPasswordMatch(password)

    if (!vaild) {
        throw new ApiError(404, "Wrong combination of email or password")
    }
    const { accessToken, refreshToken } = await generateAccessAndrefreshToken(user._id, fcmToken)
    const loggedInUser = await adminModel.findById(user._id).select("-password -refreshToken")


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
            }, "Admin Login successfully"//message 
            ))

})
const logoutAdmin = asyncHandler(async (req, res) => {
    const userId = req.user._id

    const user = await adminModel.findById(userId)

    if (user.fcmToken) {
        user.fcmToken = null
    }

    await user.save({ validateBeforeSave: false })

    if (!user) {
        throw new ApiError(404, "Admin not exist")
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
            new apiResponse(200, user, "Admin Logout successfully")
        )
})

const getStudentForApproval = asyncHandler(async (req, res) => {
    const students = await studentModel.find(
        { isAproved: "false" },
        { _id: 0, studentId: 1, studentName: 1, department: 1 ,avatar:1})
        .populate("classId", "className")
    if (!students) {
        throw new ApiError(404, "No no is waiting for approval")
    }
    //console.log(students)
    res.status(200)
        .json(new apiResponse(200, students, "Students waiting for approval"))
})

const getFacultyForApproval = asyncHandler(async (req, res) => {
    const faculties = await facultyModel.find(
        { isAproved: "false" },
        { _id: 0, facultyId: 1, facultyName: 1,facultyEmail: 1, department: 1,avatar: 1 })
    if (!faculties) {
        throw new ApiError(404, "No faculties are waiting for approval")
    }
    //console.log(faculties)
    res.status(200)
        .json(new apiResponse(200, faculties, "Faculties waiting for approval"))
})

const giveApprovalToStudent = asyncHandler(async (req, res) => {
    const { studentId } = req.body
    //console.log(studentId)
    const para = {
        studentId: studentId,
        isAproved: "false"
    }
    const itsVaild = await studentModel.findOneAndUpdate(para, { isAproved: "true" })
    //console.log(itsVaild)
    if (!itsVaild) {
        throw new ApiError(404, "Student not found")
    }

    res.status(200)
        .json(new apiResponse(200, studentId, "Approved"))

})
const giveApprovalToFaculty = asyncHandler(async (req, res) => {
    const { facultyId } = req.body
    //console.log(facultyId)
    const para = {
        facultyId: facultyId,
        isAproved: "false"
    }
    const itsVaild = await facultyModel.findOneAndUpdate(para, { isAproved: "true" })
    //console.log(itsVaild)
    if (!itsVaild) {
        throw new ApiError(404, "Faculty not found")
    }

    res.status(200)
        .json(new apiResponse(200, facultyId, "Approved"))

})

const addClass = asyncHandler(async (req, res) => {
    const { className, department, year, strength } = req.body

    const deatailVaild = [className, department, year].some((filed) =>
        filed?.trim() === ""
    )

    if (deatailVaild) {
        throw new ApiError(402, "All Field required !")
    }

    const isAlreadyExist = await classModel.findOne({ className })

    if (isAlreadyExist) {
        throw new ApiError(409, "Class Already Existed")
    }

    const isCreated = await classModel.create({ className, department, year, strength })
    res.status(201)
        .json(new apiResponse(201, isCreated, "Class added successfully"))
})
const getClass = asyncHandler(async (req, res) => {
    const classes = await classModel.find()
    if (!classes) {
        throw new ApiError(404, "No class found")
    }
    res.status(200)
        .json(new apiResponse(200, classes, "All classes"))
})
const editClass = asyncHandler(async (req, res) => {
    const { classId } = req.params
    const { className, department, year, strength } = req.body
    const detailVaild = [className, department, year].some((filed) =>
        filed?.trim() === ""
    )
    const classExist = await classModel.findById(classId)
    if (!classExist) {
        throw new ApiError(404, "Class not found")
    }
    if (detailVaild) {
        throw new ApiError(400, "All fields are required")
    }

    classExist.className = className
    classExist.department = department
    classExist.year = year
    classExist.strength = strength
    await classExist.save()
    res.status(200)
        .json(new apiResponse(200, classExist, "Class updated successfully"))

})
const deleteClass = asyncHandler(async (req, res) => {
    const { classId } = req.params
    if (!classId) {
        throw new ApiError(404, "Id is required !")
    }
    const isExist = await classModel.findOneAndDelete({ _id: classId })
    if (!isExist) {
        throw new ApiError(404, "class not found")
    }
    res.status(200)
        .json(new apiResponse(200, "", "Classs Delete successfully"))
})

const addSubjects = asyncHandler(async (req, res) => {
    const { facultyId, classId, subjectName, subjectCode, year, day, time } = req.body

    const deatailVaild = [facultyId, subjectName, subjectCode, year, day, time, classId].some((filed) =>
        filed?.trim() === ""
    )

    if (deatailVaild) {
        throw new ApiError(402, "All Field required !")
    }

    const isAlreadyExist = await subjectModel.findOne({ subjectCode })

    if (isAlreadyExist) {
        throw new ApiError(409, "Subject Already Existed With same subject Code")
    }

    const isCreated = await subjectModel.create({ facultyId, classId, subjectName, subjectCode, year, day, time })
    res.status(201)
        .json(new apiResponse(201, isCreated, "Subject added successfully"))
})

const getSubjects = asyncHandler(async (req, res) => {
    const subjects = await subjectModel.find()
                          .populate("facultyId", "facultyName")
                          .populate("classId", "className")
    if (!subjects) {
        throw new ApiError(404, "No Subject found")
    }
    res.status(200)
        .json(new apiResponse(200, subjects, "All Subject"))
})

const editSubjects = asyncHandler(async (req, res) => {
    const { subject_id } = req.params
    const { facultyId, subjectName, subjectCode, department, year, day, time } = req.body
    const detailVaild = [subjectName, subjectCode, department, year, day, time].some((filed) =>
        filed?.trim() === ""
    )
    const subjectExist = await subjectModel.findById(subject_id)
    if (!subjectExist) {
        throw new ApiError(404, "subject not found")
    }
    if (detailVaild) {
        throw new ApiError(400, "All fields are required")
    }
      
    subjectExist.facultyId = facultyId
    subjectExist.subjectName = subjectName
    subjectExist.subjectCode = subjectCode
    subjectExist.department = department
    subjectExist.year = year
    subjectExist.day = day
    subjectExist.time = time
    await subjectExist.save()

    res.status(200)
        .json(new apiResponse(200, subjectExist, "Subject updated successfully"))

})
const deleteSubjects = asyncHandler(async (req, res) => {
    const { subject_id } = req.params
    if (!subject_id) {
        throw new ApiError(404, "subject_id is required !")
    }
    const isExist = await subjectModel.findOneAndDelete({ _id: subject_id })
    if (!isExist) {
        throw new ApiError(404, "subject not found")
    }
    res.status(200)
        .json(new apiResponse(200, "", "subject Delete successfully"))
})


const getCardsData = asyncHandler(async (req, res) => {
    //Total Students
    //Total Faculty
    //Total Classes
    //Total subjects
    const totalStudents = (await studentModel.find({ isAproved: "true" })).length
    const totalFacultys = (await facultyModel.find({isAproved:"true"})).length
    const totalClasses = (await classModel.find()).length
    const totalSubjects = (await subjectModel.find()).length
    res.status(200)
        .json(new apiResponse(200, { totalStudents, totalFacultys, totalClasses, totalSubjects }, "TotalStudent"))
})

const getBarAndPieData = asyncHandler(async (req, res) => {
    const totalStudentPromise = studentModel.countDocuments({ isAproved: "true" });

    let currentDay = new Date();
    let validDays = 0;

    const dayRanges = [];

    // Step 1: Prepare day ranges
    while (validDays < 6) {
        if (currentDay.getDay() !== 0) {
            const dayStart = new Date(currentDay);
            dayStart.setHours(0, 0, 0, 0);

            const dayEnd = new Date(dayStart);
            dayEnd.setHours(23, 59, 59, 999);

            dayRanges.push({
                date: new Date(currentDay),
                start: dayStart,
                end: dayEnd
            });

            validDays++;
        }
        currentDay.setDate(currentDay.getDate() - 1);
    }

    // Step 2: Aggregation queries (parallel)
    const attendancePromises = dayRanges.map(day =>
        attendanceModel.aggregate([
            {
                $match: {
                    createdAt: { $gte: day.start, $lte: day.end }
                }
            },
            {
                $unwind: "$studentsId"
            },
            {
                $group: {
                    _id: {
                        student: { $toString: "$studentsId" } // force uniqueness
                    }
                }
            },
            {
                $group: {
                    _id: null,
                    uniqueStudents: { $sum: 1 }
                }
            }
        ])
    );

    const [totalStudent, ...attendanceResults] = await Promise.all([
        totalStudentPromise,
        ...attendancePromises
    ]);

    // Step 3: Build labels + data
    const labels = [];
    const data = [];

    dayRanges.forEach((day, index) => {
        const uniqueCount = attendanceResults[index][0]?.uniqueStudents || 0;

        const percentage = totalStudent === 0
            ? 0
            : Number(((uniqueCount / totalStudent) * 100).toFixed(2));

        const dayName = day.date.toLocaleDateString("en-US", { weekday: "short" });
        const month = day.date.toLocaleDateString("en-US", { month: "short" });
        const dateNum = day.date.getDate();

        labels.push(`${dayName} (${month} ${dateNum})`);
        data.push(percentage);
    });

    labels.reverse();
    data.reverse();

    res.status(200).json(
        new apiResponse(200, { labels, data }, "Accurate Attendance Data")
    );
});

const getAllFacultyAndClasses=asyncHandler(async(req,res)=>{
    const faculties=await facultyModel.find({isAproved:"true"},{facultyName:1})
    const classes=await classModel.find({},{className:1})
    res.status(200).json(
        new apiResponse(200,{faculties,classes},"All Faculty and Classes")
    )
})

export {
    registerAdmin,
    loginAdmin,
    logoutAdmin,
    getStudentForApproval,
    getFacultyForApproval,
    giveApprovalToStudent,
    giveApprovalToFaculty,
    addClass,
    getClass,
    editClass,
    deleteClass,
    addSubjects,
    getSubjects,
    editSubjects,
    deleteSubjects,
    getCardsData,
    getBarAndPieData,
    getAllFacultyAndClasses
}