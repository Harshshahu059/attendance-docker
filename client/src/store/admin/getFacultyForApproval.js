import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


export const getFacultyForApproval = createAsyncThunk(
  'admin/getfacultyforapproval',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/getfacultyforapproval`,
        { withCredentials: true }// this will Store the access and refresh Token in browser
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

export const approveFaculty = createAsyncThunk(
  'admin/approveFaculty',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.patch(
        `${import.meta.env.VITE_API_BASE_URL}/giveApprovalToFaculty`,
        { facultyId: credentials.facultyId },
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
  facultysData: null,
  getLoading: false,
  getError: null,
  approveStatus: false,
  approveLoading: false,
  approveError: null,
}

// Slice
const getFacultyForApprovalSlice = createSlice({
  name: "getFacultyForApproval",
  initialState,
  reducers: {
    resetFacultyApproval: (state) => {
      state.approveStatus = false;
      state.approveLoading = false;
      state.approveError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getFacultyForApproval.pending, (state) => {
        state.getLoading = true;
        state.getError = null;
      })
      .addCase(getFacultyForApproval.fulfilled, (state, action) => {
        state.getLoading = false;
        state.getStatus = true;
        state.facultysData = action.payload;
      })
      .addCase(getFacultyForApproval.rejected, (state, action) => {
        state.getLoading = false;
        state.getError = action.payload;
      })
      .addCase(approveFaculty.pending, (state) => {
        state.approveLoading = true;
        state.approveError = null;
      })
      .addCase(approveFaculty.fulfilled, (state, action) => {
        state.approveLoading = false;
        state.approveStatus = true;
      })
      .addCase(approveFaculty.rejected, (state, action) => {
        state.approveLoading = false;
        state.approveError = action.payload;
      })
  },
});

// Exports
export const { resetFacultyApproval } = getFacultyForApprovalSlice.actions;
export default getFacultyForApprovalSlice.reducer;
