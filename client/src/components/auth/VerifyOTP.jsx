import React, { useEffect, useState } from 'react'
import { IoShieldOutline } from 'react-icons/io5'
import { showSuccessToast } from '../../utils/toastSounds';
import { useDispatch, useSelector } from 'react-redux';
import { forgotPassword, verifyOTP } from '../../store/forgotPassword';

function VerifyOTP({ email }) {
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [timer, setTimer] = useState(300);
    const isSubmitting = false;
    const dispatch = useDispatch();
    const {verifyOTPLoading ,role,forgotPasswordLoading} = useSelector((state) => state.forgotPassword);

    useEffect(() => {
        if (timer > 0) {
            const interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [timer]);

    const handleOtpChange = (index, value) => {
        if (value.length > 1) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Auto-focus next input
        if (value && index < 5) {
            const nextInput = document.getElementById(`otp-${index + 1}`);
            nextInput?.focus();
        }
    };

    const handleOtpSubmit = (e) => {
        e.preventDefault();
        const otpValue = otp.join("");

        if (otpValue.length !== 6) {
            showErrorToast("Please enter complete OTP");
            return;
        }

        dispatch(verifyOTP({ email, otp: otpValue, role: role }))

        
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, "0")}`;
    };

    const handleResendOtp = () => {
        dispatch(forgotPassword({ email }))
    }


    return (
        <div>
            <div className="text-center">
                <div className="icon-container">
                    <IoShieldOutline size={40} />
                </div>
                <h2 className="heading">Verify OTP</h2>
                <p className="subheading">
                    Enter the 6-digit code sent to <span className="email-display">{email}</span>
                </p>
            </div>

            <form className="form"
            onSubmit={handleOtpSubmit}
            >
                <div>
                    <label className="label">Enter OTP</label>
                    <div className="otp-input-container">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                id={`otp-${index}`}
                                type="text"
                                maxLength={1}
                                value={digit}
                                onChange={(e) => handleOtpChange(index, e.target.value)}
                                className="otp-input"
                            />
                        ))}
                    </div>
                </div>

                <div className="text-center">
                    {timer > 0 ? (
                        <p className="otp-timer">
                            OTP expires in <span className="timer-time">{formatTime(timer)}</span>
                        </p>
                    ) : (
                        <button
                            type="button"
                            onClick={handleResendOtp}
                            className="resend-otp-button"
                        >
                            Resend OTP
                        </button>
                    )}
                </div>

                <button type="submit"
                    disabled={verifyOTPLoading||forgotPasswordLoading}
                    className="submit-button">
                    {verifyOTPLoading ||forgotPasswordLoading ? (
                        <div className="loading-spinner"></div>
                    ) : (
                        "Verify OTP"
                    )}
                </button>
            </form>
        </div>
    )
}

export default VerifyOTP