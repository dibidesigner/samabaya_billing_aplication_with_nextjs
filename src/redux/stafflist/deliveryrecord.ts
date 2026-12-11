import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../apiinstance/apiUrl";
import Apilist from "../../apiinstance/Apilist";

// Async thunk to fetch staff list
export const orderrecordFetch = createAsyncThunk(
  "orderrecord/fetch",
  async ({ timefilter, status }: { timefilter?: string; status?: string } = {}) => {
    const payload = { timefilter, status };
    const res = await axiosInstance.post(Apilist.orderecord, payload);
    return res?.data?.orderlist;
  }
);


interface StaffState {
  orderrecord: any[];
  orderrecordloading: boolean;
  error: string | null;
}


const initialState: StaffState = {
  orderrecord: [],
  orderrecordloading: false,
  error: null,
};


const orderrecordSlice = createSlice({
  name: "orderrecord",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(orderrecordFetch.pending, (state) => {
        state.orderrecordloading = true;
        state.error = null;
      })
      .addCase(orderrecordFetch.fulfilled, (state, action) => {
        state.orderrecord = action.payload;
        state.orderrecordloading = false;
      })
      .addCase(orderrecordFetch.rejected, (state, action) => {
        state.orderrecordloading = false;
        state.error = action.error.message || "Something went wrong";
      });
  },
});

export default orderrecordSlice.reducer;
