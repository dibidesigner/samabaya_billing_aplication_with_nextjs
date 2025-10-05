import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "./api/apiUrl";
import Apilist from "./api/Apilist";

interface TokenState {
  token: any | null;
  tokenloading: boolean;
  error: string | null;
}


const initialState: TokenState = {
  token: null,
  tokenloading: false,
  error: null,
};

export const tokenSliceapicall = createAsyncThunk(
  "token/fetchtoken",
  async () => {
    const res = await axiosInstance.get(Apilist.token);
    return res.data.logeduser;
  }
);

const tokenSlice = createSlice({
  name: "tokenslice",
  initialState,
  reducers: {},
  extraReducers: (builder) =>
    builder
      .addCase(tokenSliceapicall.pending, (state) => {
        state.tokenloading = true;
        state.error = null; 
      })
      .addCase(tokenSliceapicall.fulfilled, (state, action) => {
        state.token = action.payload;
        state.tokenloading = false;
        state.error = null;
      })
      .addCase(tokenSliceapicall.rejected, (state, action) => {
        state.tokenloading = false;
        state.error = action.error.message || "Failed to fetch token";
      }),
});

export default tokenSlice.reducer;