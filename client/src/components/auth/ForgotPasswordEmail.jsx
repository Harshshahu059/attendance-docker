import React from 'react'
import { MdOutlineEmail } from 'react-icons/md'
import FormInput from './FormInput'
import { showSuccessToast } from '../../utils/toastSounds';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { forgotPassword } from '../../store/forgotPassword';

function ForgotPasswordEmail({ setEmail  }) {
    const dispatch = useDispatch();
    const { forgotPasswordLoading, forgotPasswordStep , role} = useSelector((state) => state.forgotPassword);
    const { register, handleSubmit } = useForm();

    const handleSubmitEmail = async (data) => {
        setEmail(data.email);
        dispatch(forgotPassword({email:data.email, role:role}))
    }


    return (
        <div>
            <div className="text-center">
                <div className="icon-container">
                    <MdOutlineEmail size={40} />
                </div>
                <h2 className="heading">Forgot Password</h2>
                <p className="subheading">Enter your email address and we'll send you an OTP</p>
            </div>

            <form className="form"
                onSubmit={handleSubmit(handleSubmitEmail)}
            >
                <FormInput
                    label="Email"
                    type="email"
                {...register("email", {
                  required: "Email required",
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: "Invalid email address"
                  }
                })}
                />

                <button type="submit"
                    disabled={forgotPasswordLoading}
                    className="submit-button">
                    {forgotPasswordLoading ? (
                        <div className="loading-spinner"></div>
                    ) : (
                        "Send OTP"
                    )}
                </button>
            </form>
        </div>
    )
}

export default ForgotPasswordEmail