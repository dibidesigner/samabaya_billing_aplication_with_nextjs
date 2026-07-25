import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../apiinstance/apiUrl";


export const fetchUserList = createAsyncThunk("userlist/fetchUserList", async ({designation,searchName}:{designation:string,searchName:string}) => {
  const payload = {designation,searchName}
  const userRes = await axiosInstance.post("/authentication/userlist", payload);
  return userRes?.data?.users;
});


export interface UserType {
  username: string;
  fullname: string;
  mobile: string;
  gender:string,
  email: string;
  active: string;
  userRole: string;
  profileImage: string;
  password: string;
  _id:string,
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
