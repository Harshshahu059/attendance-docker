import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { showErrorToast, showSuccessToast } from "../../utils/toastSounds";

// Async thunk
export const studentReg = createAsyncThunk(
  'student/registration',
  async (credentials, thunkAPI) => {

    try {
      console.log("Registering student with credentials:", credentials);
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/studentregister`,
        credentials,
       { withCredentials: true}// this will Store the access and refresh Token in browser
      );      
      showSuccessToast("Student registered successfully, Please wait for admin approval")
      return response.data; // { user, token }
    } catch (error) {
      console.log(error)
      showErrorToast(error.response?.data?.message)
      return thunkAPI.rejectWithValue(error.response?.data?.message || 'Student registration failed');
    }
  }
);

// Initial state
const initialState = {
  studentRegStatus: false,
  studentRegData: null,
  studentRegLoading: false,
  studentRegError: null,
  studentRegAccessToken:null
};

// Slice
const studentRegAuthSlice = createSlice({
  name: "studentRegAuth",
  initialState,
  reducers: {
    studentRegReset: (state) => {
      state.studentRegStatus = false;
      state.studentRegData = null;
      state.studentRegLoading = false;
      state.studentRegError = null;
      state.studentRegAccessToken = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(studentReg.pending, (state) => {
        state.studentRegLoading = true;
        state.studentRegError = null;
      })
      .addCase(studentReg.fulfilled, (state, action) => {
        state.studentRegLoading = false;
        state.studentRegStatus = true;
        state.studentRegData = action.payload;
        state.studentRegAccessToken = action.payload.data.accessToken;
      })
      .addCase(studentReg.rejected, (state, action) => {
        console.log("Student registration failed with error payload:", action.payload);
        state.studentRegLoading = false;
        state.studentRegError = action.payload;
      })
  },
});

// Exports
export const { studentRegReset } = studentRegAuthSlice.actions;
export default studentRegAuthSlice.reducer;