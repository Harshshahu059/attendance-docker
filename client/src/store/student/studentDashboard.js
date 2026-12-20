import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Async thunk
export const getStudentDashboard = createAsyncThunk(
  'student/dashboard',
  async (thunkAPI) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/student-dashboard`,
       { withCredentials: true}// this will Store the access and refresh Token in browser
      );      
      return response.data.data; // { user, token }
    } catch (error) {
      console.log(error)
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Login failed'
      );
    }
  }
);

export const getNextLecture = createAsyncThunk(
  'student/dashboard-next-lecture',
  async (thunkAPI) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/next-lecture`,
       { withCredentials: true}// this will Store the access and refresh Token in browser
      );      
      return response.data.data; // { user, token }
    } catch (error) {
      console.log(error)
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Login failed'
      );
    }
  }
);




// Initial state
const initialState = {
  studentDashboardStatus: false,
  studentDashboardData: null,
  studentDashboardLoading: false,
  studentDashboardError: null,
  studentDashboardData:null,
  getNextLectureStatus: false,
  getNextLectureData: null,
  getNextLectureLoading: false,
  getNextLectureError: null,
};

// Slice
const studentDashboardSlice = createSlice({
  name: "studentDashboard",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getStudentDashboard.pending, (state) => {
        state.studentLoading = true;
        state.studentError = null;
      })
      .addCase(getStudentDashboard.fulfilled, (state, action) => {
        state.studentLoading = false;
        state.studentStatus = true;
        state.studentDashboardData = action.payload;
      })
      .addCase(getStudentDashboard.rejected, (state, action) => {
        state.studentLoading = false;
        state.studentError = action.payload;
      })
      .addCase(getNextLecture.pending, (state) => {
        state.getNextLectureLoading = true;
        state.getNextLectureError = null;
      })
      .addCase(getNextLecture.fulfilled, (state, action) => {
        state.getNextLectureLoading = false;
        state.getNextLectureStatus = true;
        state.getNextLectureData = action.payload;
      })
      .addCase(getNextLecture.rejected, (state, action) => {
        state.getNextLectureLoading = false;
        state.getNextLectureError = action.payload;
      })
  },
});

// Exports
export default studentDashboardSlice.reducer;