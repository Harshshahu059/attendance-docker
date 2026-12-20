import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { showErrorToast, showSuccessToast } from "../utils/toastSounds";
import { useNavigate } from "react-router-dom";

// Async thunk
export const forgotPassword = createAsyncThunk(
    '/forgotPassword',
    async (credentials, thunkAPI) => {
        try {
            const response = await axios.post(
                `${import.meta.env.VITE_API_BASE_URL}/${credentials.role==="faculty" ? "fac-" : "stu-"}send-email`,
                { email: credentials.email },
                { withCredentials: true }// this will Store the access and refresh Token in browser
            );
            showSuccessToast("OTP Sent successfully")
            return response.data.data;
        } catch (error) {
            showErrorToast(error.response?.data?.message)
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || 'Fetch attendance failed'
            );
        }
    }
);
export const verifyOTP = createAsyncThunk(
    '/verifyOTP',
    async (credentials, thunkAPI) => {
        try {
            const response = await axios.post(
                `${import.meta.env.VITE_API_BASE_URL}/${credentials.role==="faculty" ? "fac-" : "stu-"}verify-otp`,
                { email: credentials.email, otp: credentials.otp },
                { withCredentials: true }   // this will Store the access and refresh Token in browser
            );
            showSuccessToast("OTP Verified successfully")
            return response.data.data;
        } catch (error) {
            showErrorToast(error.response?.data?.message)
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || 'Verification failed'
            );
        }
    }
);
export const changePassword = createAsyncThunk(
    '/changePassword',
    async (credentials, thunkAPI) => {
        try {
            const response = await axios.post(
                `${import.meta.env.VITE_API_BASE_URL}/${credentials.role==="faculty" ? "fac-" : "stu-"}change-password`,
                { newPassword: credentials.newPassword },
                { withCredentials: true } // this will Store the access and refresh Token in browser
            );
            showSuccessToast("Password changed successfully");
            return response.data.data;
        } catch (error) {
            showErrorToast(error.response?.data?.message)
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || 'Password change failed'
            );
        }
    }
);


// Initial state
const initialState = {
    forgotPasswordLoading: false,

    verifyOTPData: null,
    verifyOTPLoading: false,
    verifyOTPError: null,

    changePasswordStatus: false,
    changePasswordData: null,
    changePasswordLoading: false,
    changePasswordError: null,

    role:null,

    forgotPasswordStep: "email"
};

// Slice
const forgotPasswordSlice = createSlice({
    name: "forgotPassword",
    initialState,
    reducers: {
        forgotPasswordReset: (state) => {
            state.forgotPasswordLoading = false;
            state.verifyOTPData = null;
            state.verifyOTPLoading = false;
            state.verifyOTPError = null;
            state.changePasswordStatus = false;
            state.changePasswordData = null;
            state.changePasswordLoading = false;
            state.changePasswordError = null;
            state.role = null;
            state.forgotPasswordStep = "email";
        },
        setForgotPasswordRole: (state, action) => {
            state.role = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(forgotPassword.pending, (state) => {
                state.forgotPasswordLoading = true;
            })
            .addCase(forgotPassword.fulfilled, (state, action) => {
                state.forgotPasswordLoading = false;
                state.forgotPasswordStep = "otp";
            })
            .addCase(forgotPassword.rejected, (state, action) => {
                state.forgotPasswordLoading = false;
            })
            .addCase(changePassword.pending, (state) => {
                state.changePasswordLoading = true;
                state.changePasswordError = null;
            })
            .addCase(changePassword.fulfilled, (state, action) => {
                state.changePasswordLoading = false;
                state.changePasswordStatus = true;
                state.forgotPasswordStep = "success";

            })
            .addCase(changePassword.rejected, (state, action) => {
                state.changePasswordLoading = false;
                state.changePasswordError = action.payload;
                state.changePasswordData = null;
            })
            .addCase(verifyOTP.pending, (state) => {
                state.verifyOTPLoading = true;
                state.verifyOTPError = null;
            })
            .addCase(verifyOTP.fulfilled, (state, action) => {
                state.verifyOTPLoading = false;
                state.verifyOTPData = action.payload;
                state.forgotPasswordStep = "password";
            })
            .addCase(verifyOTP.rejected, (state, action) => {
                state.verifyOTPLoading = false;
                state.verifyOTPError = action.payload;
                state.verifyOTPData = null;
            })
    },
});

// Exports
export const { forgotPasswordReset, setForgotPasswordRole } = forgotPasswordSlice.actions;
export default forgotPasswordSlice.reducer;