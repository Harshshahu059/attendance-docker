import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Async thunk
export const getFacultyTable = createAsyncThunk(
  'facultyDashboardSlice/getFacultyTableData',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/dashboard-table`,
       { withCredentials: true}// this will Store the access and refresh Token in browser
      );      
      console.log("Table Data:", response.data.data);
      return response.data.data; // { user, token }
    } catch (error) {
      console.log(error)
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'dashboard-table failed'
      );
    }
  }
);
export const getFacultyCards = createAsyncThunk(
  'facultyDashboardSlice/getFacultyCards',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/dashboard-card`,
       { withCredentials: true}// this will Store the access and refresh Token in browser
      );      
      return response.data.data; // { user, token }
    } catch (error) {
      console.log(error)
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'dashboard-card failed'
      );
    }
  }
);

// Initial state
const initialState = {
  getFacultyCardStatus: false,
  getFacultyCardData: null,
  getFacultyCardLoading: false,
  getFacultyCardError: null,
  getFacultyTableData: null,
  getFacultyTableLoading: false,
  getFacultyTableError: null,
};

// Slice
const facultyDashboardSlice = createSlice({
  name: "facultyDashboardSlice",
  initialState,
  reducers: { },
  extraReducers: (builder) => {
    builder
      .addCase(getFacultyCards.pending, (state) => {
        state.getFacultyCardLoading = true;
        state.getFacultyCardError = null;
      })
      .addCase(getFacultyCards.fulfilled, (state, action) => {
        state.getFacultyCardLoading = false;
        state.getFacultyCardStatus = true;
        state.getFacultyCardData = action.payload;
      })
      .addCase(getFacultyCards.rejected, (state, action) => {
        state.getFacultyCardLoading = false;
        state.getFacultyCardError = action.payload;
      })
      .addCase(getFacultyTable.pending, (state) => {
        state.getFacultyTableLoading = true;
        state.getFacultyTableError = null;
      })
      .addCase(getFacultyTable.fulfilled, (state, action) => {
        state.getFacultyTableLoading = false;
        state.getFacultyTableData = action.payload;
      })
      .addCase(getFacultyTable.rejected, (state, action) => {
        state.getFacultyTableLoading = false;
        state.getFacultyTableError = action.payload;
      })
    },
});

// Exports
export default facultyDashboardSlice.reducer;
