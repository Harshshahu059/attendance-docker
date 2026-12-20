import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Async thunk
export const loginFaculty = createAsyncThunk(
  'faculty/login',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/facultylogin`,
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
export const logoutFaculty = createAsyncThunk(
  'faculty/logout',
  async (thunkAPI) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/facultylogout`,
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
  facultyStatus: false,
  facultyData: null,
  facultyLoading: false,
  facultyError: null,
  facultyAccessToken:null
};

// Slice
const facultyAuthSlice = createSlice({
  name: "facultyAuth",
  initialState,
  reducers: {
    facultyLogoutState: (state) => {
      state.facultyStatus = false;
      state.facultyData = null;
      state.facultyAccessToken = null;
      sessionStorage.removeItem('refreshToken');
    },
    resetFacultyAuthState: (state) => {
      state.facultyStatus = false;
      state.facultyData = null;
      state.facultyAccessToken = null;
      state.facultyError = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginFaculty.pending, (state) => {
        state.facultyLoading = true;
        state.facultyError = null;
      })
      .addCase(loginFaculty.fulfilled, (state, action) => {
        state.facultyLoading = false;
        state.facultyStatus = true;
        state.facultyData = action.payload;
        state.facultyAccessToken = action.payload.data.accessToken;
      })
      .addCase(loginFaculty.rejected, (state, action) => {
        state.facultyLoading = false;
        state.facultyError = action.payload;
      })
      .addCase(logoutFaculty.pending, (state) => {
        state.facultyLoading = true;
        state.facultyError = null;
      })
      .addCase(logoutFaculty.fulfilled, (state, action) => {
        state.facultyLoading = false;
        state.facultyStatus = false;
        state.facultyData=null;
        state.facultyAccessToken=null;
      })
      .addCase(logoutFaculty.rejected, (state, action) => {
        state.facultyLoading = false;
        state.facultyError = action.payload;
      });
  },
});

// Exports
export const {facultyLogoutState, resetFacultyAuthState } = facultyAuthSlice.actions;
export default facultyAuthSlice.reducer;
