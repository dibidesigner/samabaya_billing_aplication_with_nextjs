import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../apiinstance/apiUrl";
import Apilist from "../../apiinstance/Apilist";


// 🔥 API CALL
export const productListApi = createAsyncThunk(
  "product/Productlistfetch",
  async (
    {
      page = 1,
      limit = 10,
      search = "",
      availability,
      lowStock,
    }: {
      page: number;
      limit: number;
      search?: string;
      availability?: boolean;
      lowStock?: boolean;
    }
  ) => {
    const payload = {
      page,
      limit,
      search,
      availability,
      lowStock,
    };

    const res = await axiosInstance.post(
      Apilist.productList,
      payload
    );

    return res.data; 
  }
);

// 🧠 STATE TYPE
interface ProductlistState {
  productList: any[];
  productloading: boolean;
  total: number;
  page: number;
  limit: number;
}

// 🧾 INITIAL STATE
const initialState: ProductlistState = {
  productloading: false,
  productList: [],
  total: 0,
  page: 1,
  limit: 10,
};

// 🧩 SLICE
const productSlice = createSlice({
  name: "productlist",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(productListApi.pending, (state) => {
        state.productloading = true;
      })

      .addCase(productListApi.fulfilled, (state, action) => {
        state.productloading = false;

        state.productList = action.payload.products || [];
        state.total = action.payload.total || 0;
        state.page = action.payload.page || 1;
        state.limit = action.payload.limit || 10;
      })

      .addCase(productListApi.rejected, (state) => {
        state.productloading = false;
        state.productList = [];
      });
  },
});

export default productSlice.reducer;