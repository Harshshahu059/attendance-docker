import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Async thunk
export const getAdminCards = createAsyncThunk(
  'adminDasboardSlice/getcardsdata',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/getcardsdata`,
       { withCredentials: true}// this will Store the access and refresh Token in browser
      );      
      return response.data.data; // { user, token }
    } catch (error) {
      console.log(error)
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Login failed'
      );
    }
  }
);

export const getAdminCharts = createAsyncThunk(
  'adminDasboardSlice/getChartsData',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/getbarandpiedata`,
       { withCredentials: true}// this will Store the access and refresh Token in browser
      );      
      return response.data.data; // { user, token }
    } catch (error) {
      console.log(error)
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Login failed'
      );
    }
  }
);

// Initial state
const initialState = {
  getAdminCardStatus: false,
  getAdminCardData: null,
  getAdminCardLoading: false,
  getAdminCardError: null,
  getAdminChartStatus: false,
  getAdminChartData: null,
  getAdminChartLoading: false,
  getAdminChartError: null,
};

// Slice
const adminDasboardSlice = createSlice({
  name: "adminDasboardSlice",
  initialState,
  reducers: { },
  extraReducers: (builder) => {
    builder
      .addCase(getAdminCards.pending, (state) => {
        state.getAdminCardLoading = true;
        state.getAdminCardError = null;
      })
      .addCase(getAdminCards.fulfilled, (state, action) => {
        state.getAdminCardLoading = false;
        state.getAdminCardStatus = true;
        state.getAdminCardData = action.payload;
      })
      .addCase(getAdminCards.rejected, (state, action) => {
        state.getAdminCardLoading = false;
        state.getAdminCardError = action.payload;
      })
      .addCase(getAdminCharts.pending, (state) => {
        state.getAdminChartLoading = true;
        state.getAdminChartError = null;
      })
      .addCase(getAdminCharts.fulfilled, (state, action) => {
        state.getAdminChartLoading = false;
        state.getAdminChartStatus = true;
        state.getAdminChartData = action.payload;
      })
      .addCase(getAdminCharts.rejected, (state, action) => {
        state.getAdminChartLoading = false;
        state.getAdminChartError = action.payload;
      })
    },
});

// Exports
export default adminDasboardSlice.reducer;
