import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../api/apiUrl";

// Async thunk
export const orderhistory = createAsyncThunk(
  "orderlist/fetchorderlist",
  async () => {
    const res = await axiosInstance.get("/admin/product/orderlist");
    return res.data;
  }
);

// State type
interface OrderListState {
  orderList: any[]; // you can replace `any[]` with your actual product/order type
  loading: boolean;
  error: string | null;
}

// Initial state
const initialState: OrderListState = {
  orderList: [],
  loading: false,
  error: null
};

// Slice
const orderlistSlice = createSlice({
  name: "orderlist",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(orderhistory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(orderhistory.fulfilled, (state, action) => {
        state.loading = false;
        state.orderList = action.payload;
      })
      .addCase(orderhistory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      });
  }
});

export default orderlistSlice.reducer;
