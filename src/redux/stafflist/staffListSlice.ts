import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../api/apiUrl";
import Apilist from "../api/Apilist";

// Async thunk
export const staffListFetch = createAsyncThunk(
  "staff/stafffetch",
  async () => {
    const res = await axiosInstance.get(Apilist.staffList);
    return res.data;
  }
);

// State type
interface OrderListState {
  staff: any[]; // you can replace `any[]` with your actual product/order type
  loading: boolean;
  error: string | null;
}

// Initial state
const initialState: OrderListState = {
  staff: [],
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
      .addCase(staffListFetch.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(staffListFetch.fulfilled, (state, action) => {
        state.loading = false;
        state.staff = action.payload;
      })
      .addCase(staffListFetch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      });
  }
});

export default orderlistSlice.reducer;
