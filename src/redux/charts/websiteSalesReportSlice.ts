import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../apiinstance/apiUrl";
import Apilist from "../../apiinstance/Apilist";

// Async thunk
export const websiteSalesreport = createAsyncThunk(
  "report/websiteSalesreport",
  async () => {
    const res = await axiosInstance.get(Apilist.websitesalereport);
    return res?.data?.allreport || [];
  }
);

type ComingDataType={
  reports:any[],
  salereports:any[]
}

// State type
interface OrderListState {
  report: ComingDataType | null; 
  loading: boolean;
  error: string | null;
}

// Initial state
const initialState: OrderListState = {
  report: null,
  loading: false,
  error: null
};

// Slice
const orderlistSlice = createSlice({
  name: "websitesalesreports",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(websiteSalesreport.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(websiteSalesreport.fulfilled, (state, action) => {
        state.loading = false;
        state.report = action.payload;
      })
      .addCase(websiteSalesreport.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      });
  }
});

export default orderlistSlice.reducer;
