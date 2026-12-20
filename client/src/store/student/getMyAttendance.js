import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { showErrorToast, showSuccessToast } from "../../utils/toastSounds";
import { useNavigate } from "react-router-dom";

// Async thunk
export const getMyAttedance = createAsyncThunk(
  'faculty/getMyAttedance',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/my-attendance/?from=${credentials.from}&to=${credentials.to}&subjectId=${credentials.subjectId}`,
       { withCredentials: true}// this will Store the access and refresh Token in browser
      );
      showSuccessToast("Attendance data fetched successfully")
      return response.data.data;
    } catch (error) {
      showErrorToast(error.response?.data?.message)
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Fetch attendance failed'
      );
    }
  }
);
export const getAllSubjects = createAsyncThunk(
  'student/getAllSubjects',
  async (_, thunkAPI) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/all-subjects`,
        { withCredentials: true }
      );
      return response.data.data;
    } catch (error) {
      showErrorToast(error.response?.data?.message)
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Fetch subjects failed'
      );
    }
  }
);


// Initial state
const initialState = {
  getMyAttedanceStatus: false,
  getMyAttedanceData: null,
  getMyAttedanceLoading: false,
  getMyAttedanceError: null,
  getAllSubjectsStatus: false,
  getAllSubjectsData: null,
  getAllSubjectsLoading: false,
  getAllSubjectsError: null,
};

// Slice
const getMyAttedanceAuthSlice = createSlice({
  name: "getMyAttedanceAuth",
  initialState,
  reducers: {
    getMyAttedanceReset: (state) => {
      state.getMyAttedanceStatus = false;
      state.getMyAttedanceData = null;
      state.getMyAttedanceLoading = false;
      state.getMyAttedanceError = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getMyAttedance.pending, (state) => {
        state.getMyAttedanceLoading = true;
        state.getMyAttedanceError = null;
      })
      .addCase(getMyAttedance.fulfilled, (state, action) => {
        state.getMyAttedanceLoading = false;
        state.getMyAttedanceStatus = true;
        state.getMyAttedanceData = action.payload;
      })
      .addCase(getMyAttedance.rejected, (state, action) => {
        state.getMyAttedanceLoading = false;
        state.getMyAttedanceError = action.payload;
        state.getMyAttedanceData = null;
      })
      .addCase(getAllSubjects.pending, (state) => {
        state.getAllSubjectsLoading = true;
        state.getAllSubjectsError = null;
      })
      .addCase(getAllSubjects.fulfilled, (state, action) => {
        state.getAllSubjectsLoading = false;
        state.getAllSubjectsStatus = true;
        state.getAllSubjectsData = action.payload;
      })
      .addCase(getAllSubjects.rejected, (state, action) => {
        state.getAllSubjectsLoading = false;
        state.getAllSubjectsError = action.payload;
      })
  },
});

// Exports
export const { getMyAttedanceReset } = getMyAttedanceAuthSlice.actions;
export default getMyAttedanceAuthSlice.reducer;