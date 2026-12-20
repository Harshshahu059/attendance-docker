import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { showErrorToast, showSuccessToast } from "../../utils/toastSounds";


export const editSubject = createAsyncThunk(
  'admin/editSubject',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.patch(
        `${import.meta.env.VITE_API_BASE_URL}/editsubject/${credentials.id}`,
        credentials.data,
        { withCredentials: true }// this will Store the access and refresh Token in browser
      );
      showSuccessToast("Subject edited successfully")
      return response.data.data; // { user, token }
    } catch (error) {
      showErrorToast(error.response?.data?.message)
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'edit subjectes failed'
      );
    }
  }
);

export const deleteSubject = createAsyncThunk(
  'admin/deleteSubject',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.delete(
        `${import.meta.env.VITE_API_BASE_URL}/deletesubject/${credentials}`,
        { withCredentials: true }// this will Store the access and refresh Token in browser
      );
      showSuccessToast("Subject deleted successfully")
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
  subjectes: null,
  editSubjectStatus: false,
  editSubjectLoading: false,
  editSubjectError: null,
  deleteSubjectStatus: false,
  deleteSubjectLoading: false,
  deleteSubjectError: null,
}

// Slice
const editAndDeleteSubjectSlice = createSlice({
  name: "editAndAddSubject",
  initialState,
  reducers: {
    resetSubjectEditApproval: (state) => {
      state.editSubjectStatus = false
      state.deleteSubjectStatus = false;
      state.deleteSubjectLoading = false;
      state.deleteSubjectError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(editSubject.pending, (state) => {
        state.editSubjectLoading = true;
        state.editSubjectError = null;
      })
      .addCase(editSubject.fulfilled, (state, action) => {
        state.editSubjectLoading = false;
        state.editSubjectStatus = true;
        state.subjectes = action.payload;
      })
      .addCase(editSubject.rejected, (state, action) => {
        state.editSubjectLoading = false;
        state.editSubjectError = action.payload;
      })
      .addCase(deleteSubject.pending, (state) => {
        state.deleteSubjectLoading = true;
        state.deleteSubjectError = null;
      })
      .addCase(deleteSubject.fulfilled, (state, action) => {
        state.deleteSubjectLoading = false;
        state.deleteSubjectStatus = true;
      })
      .addCase(deleteSubject.rejected, (state, action) => {
        state.deleteSubjectLoading = false;
        state.deleteSubjectError = action.payload;
      })
  },
});

// Exports
export const { resetSubjectEditApproval } = editAndDeleteSubjectSlice.actions;
export default editAndDeleteSubjectSlice.reducer;
