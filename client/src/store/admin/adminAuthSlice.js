import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Async thunk
export const loginAdmin = createAsyncThunk(
  'admin/login',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/adminlogin`,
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
export const logoutAdmin = createAsyncThunk(
  'admin/logout',
  async (thunkAPI) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/adminlogout`,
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
  adminStatus: false,
  adminData: null,
  adminLoading: false,
  adminError: null,
  adminAccessToken:null
};

// Slice
const adminAuthSlice = createSlice({
  name: "adminAuth",
  initialState,
  reducers: {
    logout: (state) => {
      state.adminStatus = false;
      state.adminData = null;
      state.adminAccessToken = null;
      sessionStorage.removeItem('refreshToken');
    },
    resetAdminAuthState: (state) => {
      state.adminStatus = false;
      state.adminData = null;
      state.adminAccessToken = null;
      state.adminError = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginAdmin.pending, (state) => {
        state.adminLoading = true;
        state.adminError = null;
      })
      .addCase(loginAdmin.fulfilled, (state, action) => {
        state.adminLoading = false;
        state.adminStatus = true;
        state.adminData = action.payload;
        state.adminAccessToken = action.payload.data.accessToken;
      })
      .addCase(loginAdmin.rejected, (state, action) => {
        state.adminLoading = false;
        state.adminError = action.payload;
      })
      .addCase(logoutAdmin.pending, (state) => {
        state.adminLoading = true;
        state.adminError = null;
      })
      .addCase(logoutAdmin.fulfilled, (state, action) => {
        state.adminLoading = false;
        state.adminStatus = false;
        state.adminData=null;
        state.adminAccessToken=null;
      })
      .addCase(logoutAdmin.rejected, (state, action) => {
        state.adminLoading = false;
        state.adminError = action.payload;
      });
  },
});

// Exports
export const {logout, resetAdminAuthState} = adminAuthSlice.actions;
export default adminAuthSlice.reducer;
