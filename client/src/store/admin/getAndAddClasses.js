import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { showErrorToast, showSuccessToast } from "../../utils/toastSounds";


export const getClasses = createAsyncThunk(
  'admin/getClasses',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/getclasses`,
        { withCredentials: true }// this will Store the access and refresh Token in browser
      );
      return response.data.data; // { user, token }
    } catch (error) {
      showErrorToast(error.response?.data?.message)
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'get classes failed'
      );
    }
  }
);

export const addClass = createAsyncThunk(
  'admin/addClass',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/addClass`,
         {...credentials},
        { withCredentials: true }// this will Store the access and refresh Token in browser
      );
      showSuccessToast("Class added successfully")
      return response.data; // { user, token }
    } catch (error) {
      showErrorToast(error.response?.data?.message)
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Login failed'
      );
    }
  }
);

// Initial state
const initialState = {
  classes: null,
  getClassStatus: false,
  getClassesLoading: false,
  getClassesError: null,
  addClassStatus: false,
  addClassLoading: false,
  addClassError: null,
}

// Slice
const getAndAddClassSlice = createSlice({
  name: "getAndAddClass",
  initialState,
  reducers: {
    resetClassApproval: (state) => {
      state.addClassStatus = false;
      state.addClassLoading = false;
      state.addClassError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getClasses.pending, (state) => {
        state.getClassesLoading = true;
        state.getClassesError = null;
      })
      .addCase(getClasses.fulfilled, (state, action) => {
        state.getClassesLoading = false;
        state.getClassStatus = true;
        state.classes = action.payload;
      })
      .addCase(getClasses.rejected, (state, action) => {
        state.getClassesLoading = false;
        state.getClassesError = action.payload;
      })
      .addCase(addClass.pending, (state) => {
        state.addClassLoading = true;
        state.addClassError = null;
      })
      .addCase(addClass.fulfilled, (state, action) => {
        state.addClassLoading = false;
        state.addClassStatus = true;
      })
      .addCase(addClass.rejected, (state, action) => {
        state.addClassLoading = false;
        state.addClassError = action.payload;
      })
  },
});

// Exports
export const { resetClassApproval } = getAndAddClassSlice.actions;
export default getAndAddClassSlice.reducer;
