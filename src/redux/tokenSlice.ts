import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "./api/apiUrl";
import Apilist from "./api/Apilist";

export const tokenSliceapicall = createAsyncThunk(
  "token/fetchtoken",
  async () => {
    const res = await axiosInstance.get(Apilist.token);
    return res.data.logeduser;
  }
);

const tokenSlice = createSlice({
  name: "tokenslice",
  initialState: {
    token: null,
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) =>
    builder
      .addCase(tokenSliceapicall.pending, (state) => {
        state.loading = true;
      })
      .addCase(tokenSliceapicall.fulfilled, (state, action) => {
        state.token = action.payload;
        state.loading = false;
      })
      .addCase(tokenSliceapicall.rejected, (state, action) => {
        state.loading = false;
      }),
});

export default tokenSlice.reducer;
