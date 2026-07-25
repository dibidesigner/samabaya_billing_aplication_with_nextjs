import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../apiinstance/apiUrl";
import Apilist from "../../apiinstance/Apilist";

// Async thunk to fetch staff list
export const staffListFetch = createAsyncThunk(
  "staff/fetch",
  async () => {
    const res = await axiosInstance.get(Apilist.staffList);
    return res?.data?.stafflist || [];
  }
);


interface StaffState {
  stafflist: any[]; 
  stafflistloading: boolean;
  error: string | null;
}


const initialState: StaffState = {
  stafflist: [],
  stafflistloading: false,
  error: null,
};


const staffSlice = createSlice({
  name: "staff",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(staffListFetch.pending, (state) => {
        state.stafflistloading = true;
        state.error = null;
      })
      .addCase(staffListFetch.fulfilled, (state, action) => {
        state.stafflistloading = false;
        state.stafflist = action.payload;
      })
      .addCase(staffListFetch.rejected, (state, action) => {
        state.stafflistloading= false;
        state.error = "Something went wrong";
      });
  },
});

export default staffSlice.reducer;
