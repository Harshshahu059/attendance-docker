import {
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
} from "../controller/studentController/student.controller.js";
import { Router } from "express";
import { upload } from "../middleware/multer.middleware.js"
import { verfyStudentJWT } from "../middleware/auth.middleware.js"
import { errorHandler } from "../middleware/error.middleware.js";

const router = Router()

router.route('/studentregister').post(
    upload.single('avatar'), registerStudent
)
router.route('/studentlogin').post(loginStudent)
router.route('/studentlogout').post(verfyStudentJWT, logoutStudent)
router.route('/scan-qr').post(verfyStudentJWT, scanQrVerify)
router.route('/student-dashboard').get(verfyStudentJWT, getDashboardData)
router.route('/next-lecture').get(verfyStudentJWT, getNextLectureData)
router.route('/my-attendance').get(verfyStudentJWT, getMyAttendance)
router.route('/all-subjects').get(verfyStudentJWT, getAllSubjects)
router.route('/stu-send-email').post(sendEmail)
router.route('/stu-verify-otp').post(verifyOtp)
router.route('/stu-change-password').post(verfyStudentJWT,changePassword)
router.use(errorHandler);

export default router
