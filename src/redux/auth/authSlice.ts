// src/redux/auth/authSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../api/apiUrl';


export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials) => {
    try {
      const response = await axiosInstance.post("authentication/login", credentials);
      console.log(response)
      return response.data; // Expecting { user: {...}, token: "..." }
    } catch (error) {
      return null
    }
  }
);




const authSlice = createSlice({
  name: 'auth',

  initialState: {
    user:  null, 
    token: null,
    authloading: false,
    error: null,
  },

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
        state.error = null;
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
