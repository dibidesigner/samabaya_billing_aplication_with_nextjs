import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../api/apiUrl";
import Apilist from "../api/Apilist";

// Async thunk to fetch staff list
export const staffListFetch = createAsyncThunk(
  "staff/fetch",
  async () => {
    const res = await axiosInstance.get(Apilist.staffList);
    return res.data?.stafflist || res.data;
  }
);

// State type
interface StaffState {
  stafflist: any[]; // replace `any` with your staff type if possible
  loading: boolean;
  error: string | null;
}

// Initial state
const initialState: StaffState = {
  stafflist: [],
  loading: false,
  error: null,
};

// Slice
const staffSlice = createSlice({
  name: "staff",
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
        state.stafflist = action.payload;
      })
      .addCase(staffListFetch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      });
  },
});

export default staffSlice.reducer;
