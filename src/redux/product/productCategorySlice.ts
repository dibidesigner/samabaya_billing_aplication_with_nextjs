import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../apiinstance/apiUrl";

// Thunk for fetching categories
export const categorydata = createAsyncThunk(
  "fetch/productCategory",
  async () => {
    const res = await axiosInstance.get("/admin/category");
    return res.data.data;
  }
);

interface CategoryType {
  createdAt:string,
  prouctCategory:string,
  updatedAt:string,
  __v:number,
  _id:string
  }

interface slicetype {
  productCategory: CategoryType[],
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
      });
  }
});

export default categoryslice.reducer;
