import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../api/apiUrl";


export const orderhistory = createAsyncThunk(
  "orderlist/fetchorderlist",
  async (orderstatus) => {
    const res = await axiosInstance.post("/order/allorderlist",orderstatus);
    return res?.data?.orderlist;
  }
);


interface OrderListState {
  orderList: any[]; 
  orderloading: boolean;
  error: string | null;
}


const initialState: OrderListState = {
  orderList: [],
  orderloading: false,
  error: null
};


const orderlistSlice = createSlice({
  name: "orderlist",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(orderhistory.pending, (state) => {
        state.orderloading = true;
        state.error = null;
      })
      .addCase(orderhistory.fulfilled, (state, action) => {
        state.orderloading = false;
        state.orderList = action.payload;
      })
      .addCase(orderhistory.rejected, (state, action) => {
        state.orderloading = false;
        state.error = action.error.message || "Something went wrong";
      });
  }
});

export default orderlistSlice.reducer;
