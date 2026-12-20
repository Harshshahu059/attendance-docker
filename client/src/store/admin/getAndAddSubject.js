import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { showErrorToast, showSuccessToast } from "../../utils/toastSounds";


export const getSubjects = createAsyncThunk(
  'admin/getSubject',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/getsubject`,
        { withCredentials: true }// this will Store the access and refresh Token in browser
      );
      return response.data.data; // { user, token }
    } catch (error) {
      showErrorToast(error.response?.data?.message)
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'get subject failed'
      );
    }
  }
);

export const addSubject = createAsyncThunk(
  'admin/addSubject',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/addSubject`,
         {...credentials},
        { withCredentials: true }// this will Store the access and refresh Token in browser
      );
      showSuccessToast("Subject added successfully")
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
  subjects: null,
  getSubjectStatus: false,
  getSubjectLoading: false,
  getSubjectError: null,
  addSubjectStatus: false,
  addSubjectLoading: false,
  addSubjectError: null,
}

// Slice
const getAndAddSubjectSlice = createSlice({
  name: "getAndAddSubject",
  initialState,
  reducers: {
    resetSubjectApproval: (state) => {
      state.addSubjectStatus = false;
      state.addSubjectLoading = false;
      state.addSubjectError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getSubjects.pending, (state) => {
        state.getSubjectLoading = true;
        state.getSubjectError = null;
      })
      .addCase(getSubjects.fulfilled, (state, action) => {
        state.getSubjectLoading = false;
        state.getSubjectStatus = true;
        state.subjects = action.payload;
      })
      .addCase(getSubjects.rejected, (state, action) => {
        state.getSubjectLoading = false;
        state.getSubjectError = action.payload;
      })
      .addCase(addSubject.pending, (state) => {
        state.addSubjectLoading = true;
        state.addSubjectError = null;
      })
      .addCase(addSubject.fulfilled, (state, action) => {
        state.addSubjectLoading = false;
        state.addSubjectStatus = true;
      })
      .addCase(addSubject.rejected, (state, action) => {
        state.addSubjectLoading = false;
        state.addSubjectError = action.payload;
      })
  },
});

// Exports
export const { resetSubjectApproval } = getAndAddSubjectSlice.actions;
export default getAndAddSubjectSlice.reducer;
