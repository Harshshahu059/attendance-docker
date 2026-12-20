import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


export const getStudentForApproval = createAsyncThunk(
  'admin/getstudentforapproval',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/getstudentforapproval`,
        { withCredentials: true }// this will Store the access and refresh Token in browser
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

export const approveStudent = createAsyncThunk(
  'admin/approveStudent',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.patch(
        `${import.meta.env.VITE_API_BASE_URL}/giveApprovalToStudent`,
        { studentId: credentials.studentId },
        { withCredentials: true }// this will Store the access and refresh Token in browser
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

// Initial state
const initialState = {
  getStatus: false,
  studentsData: null,
  getLoading: false,
  getError: null,
  approveStatus: false,
  approveLoading: false,
  approveError: null,
}

// Slice
const getStudentForApprovalSlice = createSlice({
  name: "getStudentForApproval",
  initialState,
  reducers: {
    resetApproval: (state) => {
      state.approveStatus = false;
      state.approveLoading = false;
      state.approveError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getStudentForApproval.pending, (state) => {
        state.getLoading = true;
        state.getError = null;
      })
      .addCase(getStudentForApproval.fulfilled, (state, action) => {
        state.getLoading = false;
        state.getStatus = true;
        state.studentsData = action.payload;
      })
      .addCase(getStudentForApproval.rejected, (state, action) => {
        state.getLoading = false;
        state.getError = action.payload;
      })
      .addCase(approveStudent.pending, (state) => {
        state.approveLoading = true;
        state.approveError = null;
      })
      .addCase(approveStudent.fulfilled, (state, action) => {
        state.approveLoading = false;
        state.approveStatus = true;
      })
      .addCase(approveStudent.rejected, (state, action) => {
        state.approveLoading = false;
        state.approveError = action.payload;
      })
  },
});

// Exports
export const { resetApproval } = getStudentForApprovalSlice.actions;
export default getStudentForApprovalSlice.reducer;
