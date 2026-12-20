import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { showErrorToast , showSuccessToast} from "../../utils/toastSounds";

// Async thunk
export const generateQr = createAsyncThunk(
  'generateQr/generateQr',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/generate-qr`,
        credentials,
       { withCredentials: true}// this will Store the access and refresh Token in browser
      );      
      return response.data; // { user, token }
    } catch (error) {
      showErrorToast(error.response?.data?.message || 'generateQR failed !');
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'generateQr failed'
      );
    }
  }
);
export const saveAttendance = createAsyncThunk(
  'generateQr/saveAttendance',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/save-attendance`,
        credentials,
        { withCredentials: true}// this will Store the access and refresh Token in browser
      );      
      showSuccessToast('Attendance saved successfully');
      return response.data; // { user, token }
    } catch (error) {
      showErrorToast(error.response?.data?.message || 'saveAttendance failed');
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'saveAttendance failed'
      );
    }
  }
);


// Initial state
const initialState = {
  generateQrStatus: false,
  generateQrData: null,
  scanData: [],
  generateQrLoading: false,
  generateQrError: null,
  generateQrAccessToken:null,
  saveAttendanceStatus: false,
  saveAttendanceData: null,
  saveAttendanceLoading: false,
  saveAttendanceError: null,
};

// Slice
const generateQrAuthSlice = createSlice({
  name: "generateQrAuth",
  initialState,
  reducers: {
     newScanReceived: (state, action) => {
      if(state.scanData.length>0){
        const existingIndex = state.scanData.filter(student => student._id === action.payload._id);
        console.log("exist",existingIndex.length)
        // console.log(student => student._id === action.payload._id)
        if (existingIndex.length === 0) {
          state.scanData.push(action.payload); 
        }
      } else {
        state.scanData.push(action.payload);
      }

    },
    removeStudentFromScanData: (state, action) => {
      state.scanData = state.scanData.filter(student => student._id !== action.payload);
    },
    resetScanData:(state,action)=>{
      state.scanData=[]
    },
    resetGenerateQRState:(state,action)=>{
      state.generateQrStatus = false;
      state.generateQrData = null;
      state.scanData = [];
      state.generateQrLoading = false;
      state.generateQrError = null;
    }

  },
  extraReducers: (builder) => {
    builder
      .addCase(generateQr.pending, (state) => {
        state.generateQrLoading = true;
        state.generateQrError = null;
      })
      .addCase(generateQr.fulfilled, (state, action) => {
        state.generateQrLoading = false;
        state.generateQrStatus = true;
        state.generateQrData = action.payload;
        state.generateQrAccessToken = action.payload.data.accessToken;
      })
      .addCase(generateQr.rejected, (state, action) => {
        state.generateQrLoading = false;
        state.generateQrError = action.payload;
      })
      .addCase(saveAttendance.pending, (state) => {
        state.saveAttendanceLoading = true;
        state.saveAttendanceError = null;
      })
      .addCase(saveAttendance.fulfilled, (state, action) => {
        state.saveAttendanceLoading = false;
        state.saveAttendanceStatus = true;
        state.saveAttendanceData = action.payload;
      })
      .addCase(saveAttendance.rejected, (state, action) => {
        state.saveAttendanceLoading = false;
        state.saveAttendanceError = action.payload;
      });
  },
});

// Exports
export const { newScanReceived, removeStudentFromScanData, resetScanData ,resetGenerateQRState}=generateQrAuthSlice.actions; 
export default generateQrAuthSlice.reducer;
