import React, { useState } from 'react'
import { LuKeyRound } from 'react-icons/lu'
import FormInput from './FormInput'
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { showErrorToast } from '../../utils/toastSounds';
import { changePassword } from '../../store/forgotPassword';

function Resetpassword() {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const { register, handleSubmit } = useForm();
  const { changePasswordLoading , role } = useSelector((state) => state.forgotPassword);
  
  const handlePasswordSubmit = (data) => {
    if(data.newPassword !== data.confirmPassword){  
      showErrorToast("Passwords do not match");
      return;
    }  
    dispatch(changePassword({ newPassword: data.newPassword, role: role }))
  }

  return (
    <div>
        <div className="text-center">
              <div className="icon-container">
                <LuKeyRound size={40} />
              </div>
              <h2 className="heading">Reset Password</h2>
              <p className="subheading">Create a new strong password for your account</p>
            </div>

            <form className="form" 
            onSubmit={handleSubmit(handlePasswordSubmit)}
            >
              <div className="input-group">
                <FormInput
                  label="New Password"
                  type={"password"}
                  {...register("newPassword", {
                    required: "Password required",
                  })}
                />

                <FormInput
                  label="Confirm Password"
                  type={showPassword ? "text" : "password"}
                  {...register("confirmPassword", {
                    required: "Confirm Password required",
                  })}
                />
              </div>

              <div className="password-requirements">
                <p className="requirements-text">
                  <span className="requirements-header">Password requirements:</span>
                  <br />
                  • At least 8 characters long
                  <br />
                  • Mix of uppercase and lowercase letters
                  <br />• Include numbers and special characters
                </p>
              </div>

              <button type="submit" disabled={changePasswordLoading} className="submit-button">
                {changePasswordLoading ? (
                  <div className="loading-spinner"></div>
                ) : (
                  "Reset Password"
                )}
              </button>
            </form>
    </div>
  )
}

export default Resetpassword