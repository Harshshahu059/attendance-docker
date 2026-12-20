import {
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
} from "../controller/facultyController/faculty.controller.js"
import { Router } from "express";
import { upload } from "../middleware/multer.middleware.js"
import { verfyFacultyJWT } from "../middleware/auth.middleware.js"
import { errorHandler } from "../middleware/error.middleware.js";

const router = Router()

router.route('/facultyregister').post(
    upload.single('avatar'), registerFaculty
)
router.route('/facultylogin').post(loginFaculty)
router.route('/facultylogout').post(verfyFacultyJWT, logoutFaculty)
router.route('/generate-qr').post(verfyFacultyJWT, generateQRCode)
router.route('/save-attendance').post(verfyFacultyJWT, saveAttendance)
router.route('/dashboard-card').get(verfyFacultyJWT,dashboardCard)
router.route('/dashboard-table').get(verfyFacultyJWT,dashboardTable)
router.route('/get-attendance').get(verfyFacultyJWT,getAttendance)

//DropDown for faculty 
router.route('/get-classes').get(verfyFacultyJWT,getClasses)
router.route('/get-subjects').get(verfyFacultyJWT,getSubjects)
router.route('/get-allsubjects').get(verfyFacultyJWT,getAllSubjects)

router.route('/fac-send-email').post(sendEmail)
router.route('/fac-verify-otp').post(verifyOtp)
router.route('/fac-change-password').post(verfyFacultyJWT,changePassword)

router.use(errorHandler);
export default router