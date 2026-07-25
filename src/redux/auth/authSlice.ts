// src/redux/auth/authSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../apiinstance/apiUrl';


export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials) => {
    try {
      const response = await axiosInstance.post("authentication/login", credentials);
      return response.data.user;
    } catch (error) {
      return null
    }
  }
);



type tokenType ={
    email:string,
    _id:string,
    mobile:string,
    role:string
}


type InitialType= {
    user: string | null, 
    token:tokenType | null,
    authloading: boolean,
}


const initialState:InitialType  = {
    user:  null, 
    token: null,
    authloading: false,
  }



const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.authloading = true;
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.authloading = false;
        state.user = action.payload.user || action.payload;
      })

      .addCase(loginUser.rejected, (state) => {
        state.authloading = false;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
