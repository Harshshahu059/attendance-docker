import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { showErrorToast, showSuccessToast } from "../../utils/toastSounds";
import { useNavigate } from "react-router-dom";

// Async thunk
export const getAttedance = createAsyncThunk(
  'faculty/getAttedance',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/get-attendance/?from=${credentials.from}&to=${credentials.to}&subjectId=${credentials.subjectId}`,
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

// Initial state
const initialState = {
  getAttedanceStatus: false,
  getAttedanceData: null,
  getAttedanceLoading: false,
  getAttedanceError: null,
};

// Slice
const getAttedanceAuthSlice = createSlice({
  name: "getAttedanceAuth",
  initialState,
  reducers: {
    getAttedanceReset: (state) => {
      state.getAttedanceStatus = false;
      state.getAttedanceData = null;
      state.getAttedanceLoading = false;
      state.getAttedanceError = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAttedance.pending, (state) => {
        state.getAttedanceLoading = true;
        state.getAttedanceError = null;
      })
      .addCase(getAttedance.fulfilled, (state, action) => {
        state.getAttedanceLoading = false;
        state.getAttedanceStatus = true;
        state.getAttedanceData = action.payload;
      })
      .addCase(getAttedance.rejected, (state, action) => {
        state.getAttedanceLoading = false;
        state.getAttedanceError = action.payload;
      })
  },
});

// Exports
export const { getAttedanceReset } = getAttedanceAuthSlice.actions;
export default getAttedanceAuthSlice.reducer;