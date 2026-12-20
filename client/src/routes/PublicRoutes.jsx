import React from 'react'
import AdminLayout from '../layout/adminLayout/AdminLayout'
import AuthScreen from '../pages/auth/AuthScreen'
import { Route,Routes } from 'react-router-dom'
import Dashboard from '../pages/admin/Dashboard'
import Class from '../pages/admin/Class'
import Subject from '../pages/admin/Subject'
import Student from '../pages/admin/Student'
import Faculty from '../pages/admin/Faculty'
import FacultyLayout from '../layout/facultyLayout/FacultyLayout'
import FacultyDashboard from '../pages/faculty/FacultyDashboard'
import Attendance from '../pages/faculty/Attendance'
import GenerateQr from '../pages/faculty/GenerateQr'
import StudentLayout from '../layout/studentLayout/StudentLayout'
import StudentDashboard from '../pages/student/StudentDashboard'
import MyAttendance from '../pages/student/MyAttendance'
import ScanQr from '../pages/student/ScanQr'
import Landing from '../pages/Landing'
import RegistrationPage from '../pages/auth/RegistrationPage'
import { ForgotPasswordScreen } from '../pages/auth/ForgetPassword'
import PageNotFound from '../pages/PageNotFound'

function PublicRoutes() {
  return (
    <Routes>
         <Route path='/' element={ <Landing/>}/>
         <Route
            path="/login"
            element={
                <AuthScreen/>
            }
          />
         <Route
            path="/forgot-password"
            element={
                <ForgotPasswordScreen/>
            }
          />
         <Route
            path="/register"
            element={
                <RegistrationPage/>
            }
          />
          <Route
            path="/admin"
            element={
              <AdminLayout>
                <Dashboard/>                
              </AdminLayout>
            }
          />
          
          <Route
            path="/admin/dashboard"
            element={
              <AdminLayout>
                <Dashboard/>                
              </AdminLayout>
            }
          />
          <Route
            path="/admin/classes"
            element={
              <AdminLayout>
                <Class/>                
              </AdminLayout>
            }
          />
          <Route
            path="/admin/subjects"
            element={
              <AdminLayout>
                <Subject/>                
              </AdminLayout>
            }
          />
          <Route
            path="/admin/students"
            element={
              <AdminLayout>
                <Student/>                
              </AdminLayout>
            }
          />
          <Route
            path="/admin/faculty"
            element={
              <AdminLayout>
                <Faculty/>                
              </AdminLayout>
            }
          />

          {/* Faculty */}
          <Route
            path="/faculty/dashboard"
            element={
              <FacultyLayout>
                <FacultyDashboard/>                
              </FacultyLayout>
            }
          />
          <Route
            path="/faculty/generate-qr"
            element={
              <FacultyLayout>
                <GenerateQr/>                
              </FacultyLayout>
            }
          />
          <Route
            path="/faculty/attendance"
            element={
              <FacultyLayout>
                <Attendance/>                
              </FacultyLayout>
            }
          />
          {/* ṣtudents */}
          <Route
            path="/student/dashboard"
            element={
              <StudentLayout>
                <StudentDashboard/>                
              </StudentLayout>
            }
          />
          <Route
            path="/student/myattendance"
            element={
              <StudentLayout>
                <MyAttendance/>                
              </StudentLayout>
            }
          />
          <Route
            path="/student/scan-qr"
            element={
              <StudentLayout>
                <ScanQr/>                
              </StudentLayout>
            }
          />
          <Route
            path="*"
            element={
              <PageNotFound/>
            }
          />
    </Routes>
  )
}

export default PublicRoutes