import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


export const getClassesAndFaculty = createAsyncThunk(
  'admin/getClassesAndFaculty',
  async (_, thunkAPI) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/getallfacultyandclasses`,
        { withCredentials: true }
      );
      return response.data.data; 
    } catch (error) {
      console.log(error)
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Failed to fetch classes and faculty'
      );
    }
  }
);



// Initial state
const initialState = {
 allClassesAndFaculty: null,
 allClassesAndFacultyloading: false
}

// Slice
const getClassesAndFacultySlice = createSlice({
  name: "getClassesAndFaculty",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getClassesAndFaculty.pending, (state) => {
        state.allClassesAndFacultyloading = true;
      })
      .addCase(getClassesAndFaculty.fulfilled, (state, action) => {
        state.allClassesAndFacultyloading = false;
        state.allClassesAndFaculty = action.payload;
      })
      .addCase(getClassesAndFaculty.rejected, (state, action) => {
        state.allClassesAndFacultyloading = false;
      })
  },
});

export default getClassesAndFacultySlice.reducer;
