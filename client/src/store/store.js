import {configureStore, current} from '@reduxjs/toolkit'

import adminAuthReducer from './admin/adminAuthSlice.js'
import getStudentForApprovalReducer from "./admin/getStudentForApproval.js"
import getFacultyForApprovalReducer from "./admin/getFacultyForApproval.js"

import facultyAuthReducer from './faculty/facultyAuthSlice.js'
import generateQrAuthReducer from "./faculty/generateQr.js"
import facultyRegAuthReducer from './faculty/facultyRegistration.js'
import verifyQrAuthReducer from "./student/verifyQr.js"
import facultyDashboardReducer from './faculty/facultyDashboardSlice.js'
import getAttedanceReducer from './faculty/getAttendance.js'

import studentAuthReducer from "./student/StudentAuthSlice.js"
import studentRegAuthReducer from './student/studentRegistration.js'
import studentDashboardReducer from './student/studentDashboard.js'
import getMyAttedanceReducer from './student/getMyAttendance.js'

import getAndAddClassReducer from './admin/getAndAddClasses.js'
import editAndDeleteReducer from './admin/editAndDelete.js'


import editAndDeleteSubjectReducer from './admin/editAndDeleteSubject.js'
import getAndAddSubjectReducer from './admin/getAndAddSubject.js'

import adminDasboardReducer from './admin/adminDasboardSlice.js'

import dropDownReducer from './faculty/dropDownSlice.js'
import { getClassesAndFaculty } from './admin/subjectSlice.js'
import getClassesAndFacultyReducer from './admin/subjectSlice.js'

import  forgotPasswordReducer, { forgotPassword } from './forgotPassword.js'
import feedbackReducer from './feedback.js'


export const store= configureStore({
    reducer:{
        adminAuth:adminAuthReducer,
        studentForApproval:getStudentForApprovalReducer,
        facultyForApproval:getFacultyForApprovalReducer,
        facultyAuth:facultyAuthReducer,
        generateQrAuth:generateQrAuthReducer,
        facultyRegAuth:facultyRegAuthReducer,
        studentAuth:studentAuthReducer,
        verifyQrAuth:verifyQrAuthReducer,
        studentRegAuth:studentRegAuthReducer,
        getAndAddClass:getAndAddClassReducer,
        editAndDelete:editAndDeleteReducer,
        getAndAddSubject:getAndAddSubjectReducer,        
        editAndDeleteSubject:editAndDeleteSubjectReducer,
        adminDasboard:adminDasboardReducer,
        facultyDashboard:facultyDashboardReducer,
        getAttedance:getAttedanceReducer,
        studentDashboard:studentDashboardReducer,
        getMyAttedance:getMyAttedanceReducer,
        dropDown:dropDownReducer,
        getClassesAndFaculty:getClassesAndFacultyReducer,
        forgotPassword:forgotPasswordReducer,
        feedback:feedbackReducer,        
    }
})