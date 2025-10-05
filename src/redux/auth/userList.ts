import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../api/apiUrl";


export const fetchUserList = createAsyncThunk("userlist/fetchUserList", async () => {
  const userRes = await axiosInstance.post("/authentication/userlist", {});
  return userRes?.data?.users;
});


export interface UserType {
  username: string;
  fullname: string;
  mobile: string;
  email: string;
  active: boolean;
  userRole: string;
  profileImage: string;
  password: string;
}

interface UserListState {
  users: UserType[];
  loading: boolean;
  error: string | null;
}


const initialState: UserListState = {
  users: [],
  loading: false,
  error: null,
};


const userListSlice = createSlice({
  name: "userlist",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserList.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUserList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      });
  },
});


export default userListSlice.reducer;
