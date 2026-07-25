import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../apiinstance/apiUrl";

// Thunk for fetching categories
export const weightunit= createAsyncThunk(
  "fetch/weightunit",
  async () => {
    const res = await axiosInstance.get("/products/addunit"); 
    return res.data.data;
  }
);

type DataType={
  createdAt:string,
  updatedAt:string,
weightunit:number
__v:number
_id:string
}

interface slicetype {
  weightunitdata: DataType[],
  loading: boolean,
}

const initialState: slicetype = {
  weightunitdata: [],
  loading: false,
};

const weightunitslice = createSlice({
  name: "weightunit",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(weightunit.pending, (state) => {
        state.loading = true;
      })
      .addCase(weightunit.fulfilled, (state, action) => {
        state.loading = false;
        state.weightunitdata = action.payload;
      })
      .addCase(weightunit.rejected, (state, action) => {
        state.loading = false;
      });
  }
});

export default weightunitslice.reducer;
