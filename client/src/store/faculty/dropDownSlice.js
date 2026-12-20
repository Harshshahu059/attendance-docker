import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { showErrorToast, showSuccessToast } from "../../utils/toastSounds";
import { useNavigate } from "react-router-dom";
import { get } from "react-hook-form";

// Async thunk
export const dropDown = createAsyncThunk(
  'registration/dropDown',
  async (_, thunkAPI) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/alldropdowndata`,
       { withCredentials: true}// this will Store the access and refresh Token in browser
      );
      return response.data.data; // { user, token }
    } catch (error) {
      showErrorToast(error.response?.data?.message)
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'DropDown data fetch failed'
      );
    }
  }
);

export const getClass = createAsyncThunk(
  'generate-qr/getclass',
  async (_, thunkAPI) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/get-classes`,
       { withCredentials: true}// this will Store the access and refresh Token in browser
      );
      return response.data.data; // { user, token }
    } catch (error) {
      showErrorToast(error.response?.data?.message)
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'get-classes data fetch failed'
      );
    }
  }
);

export const getSubject = createAsyncThunk(
  'generate-qr/getsubject',
  async (classId, thunkAPI) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/get-subjects/?classId=${classId}`,
       { withCredentials: true}// this will Store the access and refresh Token in browser
      );
      return response.data.data; // { user, token }
    } catch (error) {
      showErrorToast(error.response?.data?.message)
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'get-subjects data fetch failed'
      );
    }
  }
);

export const getAllSubject = createAsyncThunk(
  'generate-qr/getallsubjects',
  async (_, thunkAPI) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/get-allsubjects`,
       { withCredentials: true}// this will Store the access and refresh Token in browser
      );
      return response.data.data; // { user, token }
    } catch (error) {
      showErrorToast(error.response?.data?.message)
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'get-allsubjects data fetch failed'
      );
    }
  }
);

// Initial state
const initialState = {
  dropDownData: null,
  getClassData: null,
  getSubjectData: null,
  getAllSubjectData: null,

};

// Slice
const dropDownAuthSlice = createSlice({
  name: "dropDownAuth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(dropDown.fulfilled, (state, action) => {
        state.dropDownLoading = false;
        state.dropDownStatus = true;
        state.dropDownData = action.payload;
      })
      .addCase(getClass.fulfilled, (state, action) => {
        state.getClassLoading = false;
        state.getClassStatus = true;
        state.getClassData = action.payload;
      })
      .addCase(getSubject.fulfilled, (state, action) => {
        state.getSubjectLoading = false;
        state.getSubjectStatus = true;
        state.getSubjectData = action.payload;
      })
      .addCase(getAllSubject.fulfilled, (state, action) => {
        state.getAllSubjectData = action.payload;
      })
  },
});

// Exports
export default dropDownAuthSlice.reducer;