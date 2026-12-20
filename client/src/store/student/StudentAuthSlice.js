import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Async thunk
export const loginStudent = createAsyncThunk(
  'student/login',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/studentlogin`,
        credentials,
       { withCredentials: true}// this will Store the access and refresh Token in browser
      );      
      return response.data; // { user, token }
    } catch (error) {
      console.log(error)
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Login failed'
      );
    }
  }
);
export const logoutStudent = createAsyncThunk(
  'student/logout',
  async (thunkAPI) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/studentlogout`,
        {},
       { withCredentials: true}// this will Store the access and refresh Token in browser
      );      
      return response.data; 
    } catch (error) {
      console.log(error)
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Logout failed'
      );
    }
  }
);

// Initial state
const initialState = {
  studentStatus: false,
  studentData: null,
  studentLoading: false,
  studentError: null,
  studentAccessToken:null
};

// Slice
const studentAuthSlice = createSlice({
  name: "studentAuth",
  initialState,
  reducers: {
    resetStudentAuthState: (state) => {
      state.studentStatus = false;
      state.studentData = null;
      state.studentAccessToken = null;
      sessionStorage.removeItem('refreshToken');
      state.studentError = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginStudent.pending, (state) => {
        state.studentLoading = true;
        state.studentError = null;
      })
      .addCase(loginStudent.fulfilled, (state, action) => {
        state.studentLoading = false;
        state.studentStatus = true;
        state.studentData = action.payload;
        state.studentAccessToken = action.payload.data.accessToken;
      })
      .addCase(loginStudent.rejected, (state, action) => {
        state.studentLoading = false;
        state.studentError = action.payload;
      })
      .addCase(logoutStudent.pending, (state) => {
        state.studentLoading = true;
        state.studentError = null;
      })
      .addCase(logoutStudent.fulfilled, (state, action) => {
        state.studentLoading = false;
        state.studentStatus = false;
        state.studentData=null;
        state.studentAccessToken=null;
      })
      .addCase(logoutStudent.rejected, (state, action) => {
        state.studentLoading = false;
        state.studentError = action.payload;
      });
  },
});

// Exports
export const {resetStudentAuthState} = studentAuthSlice.actions;
export default studentAuthSlice.reducer;
