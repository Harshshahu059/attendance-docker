import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { showErrorToast, showSuccessToast } from "../../utils/toastSounds";
import { useNavigate } from "react-router-dom";

// Async thunk
export const facultyReg = createAsyncThunk(
  'faculty/registration',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/facultyregister`,
        credentials,
       { withCredentials: true}// this will Store the access and refresh Token in browser
      );
      showSuccessToast("Faculty registered successfully, Please wait for admin approval")
      return response.data; // { user, token }
    } catch (error) {
      showErrorToast(error.response?.data?.message)
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Faculty registration failed'
      );
    }
  }
);

// Initial state
const initialState = {
  facultyRegStatus: false,
  facultyRegData: null,
  facultyRegLoading: false,
  facultyRegError: null,
  facultyRegAccessToken:null
};

// Slice
const facultyRegAuthSlice = createSlice({
  name: "facultyRegAuth",
  initialState,
  reducers: {
    facultyRegReset: (state) => {
      state.facultyRegStatus = false;
      state.facultyRegData = null;
      state.facultyRegLoading = false;
      state.facultyRegError = null;
      state.facultyRegAccessToken = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(facultyReg.pending, (state) => {
        state.facultyRegLoading = true;
        state.facultyRegError = null;
      })
      .addCase(facultyReg.fulfilled, (state, action) => {
        state.facultyRegLoading = false;
        state.facultyRegStatus = true;
        state.facultyRegData = action.payload;
        state.facultyRegAccessToken = action.payload.data.accessToken;
      })
      .addCase(facultyReg.rejected, (state, action) => {
        state.facultyRegLoading = false;
        state.facultyRegError = action.payload;
      })
  },
});

// Exports
export const { facultyRegReset } = facultyRegAuthSlice.actions;
export default facultyRegAuthSlice.reducer;