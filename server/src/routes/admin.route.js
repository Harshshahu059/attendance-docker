import {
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
} from "../controller/adminController/admin.controller.js";
import { Router } from "express";
import { upload } from "../middleware/multer.middleware.js"
import { verfyAdminJWT } from "../middleware/auth.middleware.js"

import { errorHandler } from "../middleware/error.middleware.js";

const router = Router()

router.route('/adminregister').post(
    upload.single('avatar'), registerAdmin
)

router.route('/adminlogin').post(loginAdmin)


router.route('/adminlogout').post(verfyAdminJWT, logoutAdmin)

router.route('/getstudentforapproval').get(verfyAdminJWT,getStudentForApproval)
router.route('/getfacultyforapproval').get(verfyAdminJWT,getFacultyForApproval)
router.route('/giveapprovaltostudent').patch(verfyAdminJWT,giveApprovalToStudent)
router.route('/giveapprovaltofaculty').patch(verfyAdminJWT,giveApprovalToFaculty)
router.route('/addclass').post(verfyAdminJWT,addClass)
router.route('/getclasses').get(verfyAdminJWT,getClass)
router.route('/editclass/:classId').patch(verfyAdminJWT,editClass)
router.route('/deleteclass/:classId').delete(verfyAdminJWT,deleteClass)
router.route('/addsubject').post(verfyAdminJWT,addSubjects)
router.route('/getsubject').get(verfyAdminJWT,getSubjects)
router.route('/editsubject/:subject_id').patch(verfyAdminJWT,editSubjects)
router.route('/deletesubject/:subject_id').delete(verfyAdminJWT,deleteSubjects)

router.route('/getcardsdata').get(verfyAdminJWT,getCardsData)
router.route('/getbarandpiedata').get(verfyAdminJWT,getBarAndPieData)
router.route('/getallfacultyandclasses').get(verfyAdminJWT,getAllFacultyAndClasses)

router.use(errorHandler); 

export default router