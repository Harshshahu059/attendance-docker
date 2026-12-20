import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { showErrorToast, showSuccessToast } from "../utils/toastSounds";
import { useNavigate } from "react-router-dom";

// Async thunk
export const feedbackSend = createAsyncThunk(
    '/feedback',
    async (credentials, thunkAPI) => {
        try {
            const response = await axios.post(
                `${import.meta.env.VITE_API_BASE_URL}/feedback`,
                credentials,
                { withCredentials: true }// this will Store the access and refresh Token in browser
            );
            showSuccessToast("Feedback submitted successfully")
            return response.data.data;
        } catch (error) {
            showErrorToast(error.response?.data?.message)
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || 'Failed to submit feedback. Please try again.'
            );
        }
    }
);



// Initial state
const initialState = {
   feedbackLoading: false,
};

// Slice
const feedbackSlice = createSlice({
    name: "feedback",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(feedbackSend.pending, (state) => {
                state.feedbackLoading = true;
            })
            .addCase(feedbackSend.fulfilled, (state, action) => {
                state.feedbackLoading = false;
            })
            .addCase(feedbackSend.rejected, (state, action) => {
                state.feedbackLoading = false;
            })
           
    },
});

// Exports
export default feedbackSlice.reducer;