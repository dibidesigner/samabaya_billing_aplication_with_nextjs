import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../api/apiUrl";

// Thunk for fetching categories
export const weightunit= createAsyncThunk(
  "fetch/weightunit",
  async () => {
    const res = await axiosInstance.get("/products/addunit"); // <-- Replace with your API endpoint
    return res.data.data;
  }
);

interface slicetype {
  weightunitdata: String[],
  loading: boolean,
  error: String | null
}

const initialState: slicetype = {
  weightunitdata: [],
  loading: false,
  error: null
};

const weightunitslice = createSlice({
  name: "weightunit",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(weightunit.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(weightunit.fulfilled, (state, action) => {
        state.loading = false;
        state.weightunitdata = action.payload;
      })
      .addCase(weightunit.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

export default weightunitslice.reducer;
