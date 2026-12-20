import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { showErrorToast, showSuccessToast } from "../../utils/toastSounds";

// Async thunk
export const verifyQr = createAsyncThunk(
  'student/verifyQr',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/scan-qr`,
        credentials,
       { withCredentials: true}// this will Store the access and refresh Token in browser
      );      
      showSuccessToast("QR code verified successfully")
      return response.data; // { user, token }
    } catch (error) {
      showErrorToast(error.response?.data?.message)
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'verifyQr failed'
      );
    }
  }
);

// Initial state
const initialState = {
  verifyQrStatus: false,
  verifyQrData: null,
  verifyQrLoading: false,
  verifyQrError: null,
  verifyQrAccessToken:null
};

// Slice
const verifyQrAuthSlice = createSlice({
  name: "verifyQrAuth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(verifyQr.pending, (state) => {
        state.verifyQrLoading = true;
        state.verifyQrError = null;
      })
      .addCase(verifyQr.fulfilled, (state, action) => {
        state.verifyQrLoading = false;
        state.verifyQrStatus = true;
        state.verifyQrData = action.payload;
        state.verifyQrAccessToken = action.payload.data.accessToken;
      })
      .addCase(verifyQr.rejected, (state, action) => {
        state.verifyQrLoading = false;
        state.verifyQrError = action.payload;
      });
  },
});

// Exports
export default verifyQrAuthSlice.reducer;
