import React, { use } from 'react'
import { FaRegCheckCircle } from 'react-icons/fa'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {  forgotPasswordReset } from '../../store/forgotPassword'



function SuccessReset() {
    const navigate = useNavigate()
    const dispatch=useDispatch()

    return (
        <div>
            <div className="text-center">
                <div className="icon-container success">
                    <FaRegCheckCircle size={40} />
                </div>
                <h2 className="heading">Password Reset!</h2>
                <p className="subheading">Your password has been successfully reset</p>
            </div>

            <div className="mt-8">
                <button
                    onClick={() => {navigate('/login');dispatch(forgotPasswordReset())}}
                    className="submit-button"
                >
                    Back to Login
                </button>
            </div>
        </div>
    )
}

export default SuccessReset