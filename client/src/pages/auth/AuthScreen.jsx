import React, { useEffect, useState } from "react";
import { LiaShieldAltSolid } from "react-icons/lia";
import { FaRegCircleUser } from "react-icons/fa6";
import { LuQrCode } from "react-icons/lu";
import { PiSignInDuotone } from "react-icons/pi";
import "./AuthScreen.css";
import { useNavigate } from "react-router-dom";
import { useForm } from 'react-hook-form'
import { loginAdmin, resetAdminAuthState } from "../../store/admin/adminAuthSlice";
import { useDispatch, useSelector } from "react-redux";
import { showErrorToast, showSuccessToast } from "../../utils/toastSounds";
import { loginStudent, resetStudentAuthState } from "../../store/student/StudentAuthSlice";
import { loginFaculty, resetFacultyAuthState } from "../../store/faculty/facultyAuthSlice";
import { setForgotPasswordRole } from "../../store/forgotPassword";

function AuthScreen({ onLogin }) {
  const [role, setRole] = useState("admin");
  const navigate = useNavigate()
  const dispatch = useDispatch()


  const { register, handleSubmit, formState: { errors } } = useForm()
  const { adminStatus, adminError, adminLoading } = useSelector((state) => state.adminAuth)
  const { studentStatus, studentError, studentLoading } = useSelector((state) => state.studentAuth)
  const { facultyStatus, facultyError, facultyLoading } = useSelector((state) => state.facultyAuth)

  const [showPass, setShowPass] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);

  const roles = ["admin", "faculty", "student"];

  useEffect(() => {
    const index = roles.indexOf(role);
    document.documentElement.style.setProperty("--slide", `${index * 100}%`);
  }, [role]);



  useEffect(() => {
    const handleSuccess = (path) => {
      navigate(path);
      setTimeout(() => {
        showSuccessToast("Login successfully");
      }, 300);
    };

    const handleError = (error) => {
      showErrorToast(error || "Login failed");
    };

    if (adminStatus) return handleSuccess("/admin/dashboard");
    if (studentStatus) return handleSuccess("/student/dashboard");
    if (facultyStatus) return handleSuccess("/faculty/dashboard");

    if (adminError) return handleError(adminError);
    if (studentError) return handleError(studentError);
    if (facultyError) return handleError(facultyError);

    
   return () => {
      dispatch(resetAdminAuthState());
      dispatch(resetStudentAuthState());
      dispatch(resetFacultyAuthState());
    };
  }, [
    adminStatus,
    studentStatus,
    facultyStatus,
    adminError,
    studentError,
    facultyError,
  ]);


  const handleStudentLogin = (data) => {
    data = {
      studentId: data.studentId,
      password: data.password
    }
    dispatch(loginStudent(data))
    return;
  }

  const handleFacultyLogin = (data) => {
    data = {
      email: data.email,
      password: data.password
    }
    dispatch(loginFaculty(data))
    return;
  }

  const handleAdminLogin = (data) => {
    data = {
      email: data.email,
      password: data.password
    }
    dispatch(loginAdmin(data))
    return;
  }

  const handleLogin = (data) => {
    try {
      if (role === "admin") return handleAdminLogin(data)
      if (role === "faculty") return handleFacultyLogin(data)
      if (role === "student") return handleStudentLogin(data)

      console.log(adminStatus)
    } catch (error) {
      showErrorToast(error.message || "Something went wrong !!");
    }
  };

  const onError = (errors) => {
    Object.values(errors).forEach(err => {
      console.log(err.message)
      showErrorToast(err.message);
    });
  }

  const handleForgotPassword = () => {
     dispatch(setForgotPasswordRole(role)) 
     navigate("/forgot-password");
  }



  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo-box">
           <span>P</span>
          </div>

          <h2>
            Welcome{" "}
            {role === "admin"
              ? "Administrator"
              : role === "faculty"
                ? "Faculty Member"
                : "Student"}
          </h2>

          <p>
            {role === "admin"
              ? "Manage academic operations securely"
              : role === "faculty"
                ? "Track and manage attendance seamlessly"
                : "Access your attendance records instantly"}
          </p>
        </div>

        <div className="role-selector">
          {roles.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`role-btn ${role === r ? "active" : ""}`}
            >
              {r}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit(handleLogin)}>

          {/* Email / ID */}
          {/* Email / Student ID */}
          <div className="form-field">
            <div className="outlined-input">
              {role === "student" ? (
                <input
                  type="number"
                  placeholder=" "
                  {...register("studentId", { required: "Student ID required" })}
                />
              ) : (
                <input
                  type="email"
                  placeholder=" "
                  {...register("email", { required: "Email required" })}
                />
              )}

              <label>
                {role === "student" ? "Student ID" : "Email Address"}
              </label>
            </div>

            {errors.email && (
              <span className="error-text">{errors.email.message}</span>
            )}
            {errors.studentId && (
              <span className="error-text">{errors.studentId.message}</span>
            )}
          </div>

          {/* Password */}
          <div className="form-field">
            <div className="outlined-input">
              <input
                type={showPass ? "text" : "password"}
                placeholder=" "
                {...register("password", { required: "Password required" })}
              />

              <label>Password</label>

              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? "Hide" : "Show"}
              </button>
            </div>

            {errors.password && (
              <span className="error-text">{errors.password.message}</span>
            )}
          </div>

          <div className="form-options">
            <label>              
            </label>
           {
            role !== "admin" && 
             <p onClick={handleForgotPassword} className="forgot-link">
              Forgot password?
             </p>
           }
          </div>

          <button
            type="submit"
            className={`submit-btn ${loginSuccess ? "success" : ""}`}
          >
            {studentLoading||adminLoading||facultyLoading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="footer-text">
          Secure JWT Authentication • 2026
        </div>
      </div>
    </div>
  );
}

export default AuthScreen