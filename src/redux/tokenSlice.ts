import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../apiinstance/apiUrl";
import Apilist from "../apiinstance/Apilist";




type logeddataType = {
  active: boolean
  createdAt: string
  duty: string[]        // FIXED
  email: string
  fullname: string
  gender: string
  mobile: string
  profileImage: string
  updatedAt: string
  userRole: string
  address?: string
  __v: number
  _id: string
}

type tokendataType = {
  email: string
  exp: number
  iat: number
  id: string
  mobile: string
  role: string
}

type tokenType = {
  success: boolean
  token: tokendataType
  logeduser: logeddataType,
  userRole: string;
  duty: boolean
}


type initialType = {
  token: tokenType | null
  tokenloading: boolean
}

const initialState: initialType = {
  token: null,
  tokenloading: true
}

export const tokenSliceapicall = createAsyncThunk(
  "token/fetchtoken",
  async () => {
    const res = await axiosInstance.get(Apilist.token);
    return res?.data;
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
      })
      .addCase(tokenSliceapicall.fulfilled, (state, action) => {
        state.token = action.payload;
        state.tokenloading = false;
      })
      .addCase(tokenSliceapicall.rejected, (state) => {
        state.tokenloading = false;
        state.token = null;
      }),
});

export default tokenSlice.reducer;