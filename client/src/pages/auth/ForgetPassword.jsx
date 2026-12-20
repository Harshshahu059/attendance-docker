import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { MdOutlineEmail } from "react-icons/md";
import { IoShieldOutline } from "react-icons/io5";
import { LuKeyRound } from "react-icons/lu";
import { FaArrowLeft } from "react-icons/fa6";
import { FaRegCheckCircle } from "react-icons/fa";
import { showErrorToast, showSuccessToast } from "../../utils/toastSounds";
import "./ForgetPassword.css";
import FormInput from "../../components/auth/FormInput";
import ForgotPasswordEmail from "../../components/auth/ForgotPasswordEmail";
import VerifyOTP from "../../components/auth/VerifyOTP";
import Resetpassword from "../../components/auth/Resetpassword";
import SuccessReset from "../../components/auth/SuccessReset";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { forgotPasswordReset } from "../../store/forgotPassword";


export function ForgotPasswordScreen({ onBackToLogin }) {
  const [email, setEmail] = useState("");

  const {forgotPasswordStep, role } = useSelector((state) => state.forgotPassword);
  const navigate = useNavigate();
  const dispatch = useDispatch(); 
  console.log(role)



  return (
    <div className="forgot-password-screen">
      <div className="forgot-password-container">
        {forgotPasswordStep !== "success" && (
          <div className="backBtn" onClick={()=>{navigate("/login"); dispatch(forgotPasswordReset())}}>
            <FaArrowLeft size={16} className="mr-1" />
          </div>
        )}

        {/* Email Step */}
        {forgotPasswordStep === "email" && (
            <ForgotPasswordEmail setEmail={setEmail}  />
        )}

        {/* OTP Step */}
        {forgotPasswordStep === "otp" && (
          <VerifyOTP email={email}  />
        )}

        {/* Password Step */}
        {forgotPasswordStep === "password" && (
          <Resetpassword  />
        )}

        {/* Success Step */}
        {forgotPasswordStep === "success" && (
          <SuccessReset />
        )}

        <div className="forget-footer">
          <p>© 2026  Presentra. Secure Recovery Active.</p>
        </div>
      </div>
    </div>
  );
}