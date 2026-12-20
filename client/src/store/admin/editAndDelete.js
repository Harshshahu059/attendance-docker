import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { showErrorToast, showSuccessToast } from "../../utils/toastSounds";


export const editClasses = createAsyncThunk(
  'admin/editClasses',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.patch(
        `${import.meta.env.VITE_API_BASE_URL}/editclass/${credentials.id}`,
        credentials.data,
        { withCredentials: true }// this will Store the access and refresh Token in browser
      );
      showSuccessToast("Class edited successfully")
      return response.data.data; // { user, token }
    } catch (error) {
      showErrorToast(error.response?.data?.message)
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'edit classes failed'
      );
    }
  }
);

export const deleteClass = createAsyncThunk(
  'admin/deleteClass',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.delete(
        `${import.meta.env.VITE_API_BASE_URL}/deleteClass/${credentials}`,
        { withCredentials: true }// this will Store the access and refresh Token in browser
      );
      showSuccessToast("Class deleted successfully")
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
  editClassStatus: false,
  editClassesLoading: false,
  editClassesError: null,
  deleteClassStatus: false,
  deleteClassLoading: false,
  deleteClassError: null,
}

// Slice
const editAndDeleteClassSlice = createSlice({
  name: "editAndAddClass",
  initialState,
  reducers: {
    resetClassEditApproval: (state) => {
      state.editClassStatus = false
      state.deleteClassStatus = false;
      state.deleteClassLoading = false;
      state.deleteClassError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(editClasses.pending, (state) => {
        state.editClassesLoading = true;
        state.editClassesError = null;
      })
      .addCase(editClasses.fulfilled, (state, action) => {
        state.editClassesLoading = false;
        state.editClassStatus = true;
        state.classes = action.payload;
      })
      .addCase(editClasses.rejected, (state, action) => {
        state.editClassesLoading = false;
        state.editClassesError = action.payload;
      })
      .addCase(deleteClass.pending, (state) => {
        state.deleteClassLoading = true;
        state.deleteClassError = null;
      })
      .addCase(deleteClass.fulfilled, (state, action) => {
        state.deleteClassLoading = false;
        state.deleteClassStatus = true;
      })
      .addCase(deleteClass.rejected, (state, action) => {
        state.deleteClassLoading = false;
        state.deleteClassError = action.payload;
      })
  },
});

// Exports
export const { resetClassEditApproval } = editAndDeleteClassSlice.actions;
export default editAndDeleteClassSlice.reducer;
