import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../api/apiUrl";

// Thunk for fetching categories
export const categorydata = createAsyncThunk(
  "fetch/productCategory",
  async () => {
    const res = await axiosInstance.get("/admin/category"); // <-- Replace with your API endpoint
    return res.data.data;
  }
);

interface slicetype {
  productCategory: String[],
  loading: boolean,
  error: String | null
}

const initialState: slicetype = {
  productCategory: [],
  loading: false,
  error: null
};

const categoryslice = createSlice({
  name: "productcategory",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(categorydata.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(categorydata.fulfilled, (state, action) => {
        state.loading = false;
        state.productCategory = action.payload;
      })
      .addCase(categorydata.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

export default categoryslice.reducer;
