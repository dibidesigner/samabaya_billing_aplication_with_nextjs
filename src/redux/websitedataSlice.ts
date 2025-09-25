import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "./api/apiUrl";

export const saveStoreDetails = createAsyncThunk(
  "store/saveStoreDetails",
  async (formData: any) => {
    const response = await axiosInstance.post(
      "/website/admincontactdetails",
      formData
    );
    return response.data; // Ensure backend returns updated object
  }
);

export const getStoreDetails = createAsyncThunk(
  "store/getStoreDetails",
  async () => {
    const response = await axiosInstance.get("/website/admincontactdetails");
    return response.data.contactdetails;
  }
);

const storeSlice = createSlice({
  name: "store",
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    // Save
    builder
      .addCase(saveStoreDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(saveStoreDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.data = { ...state.data, ...action.payload }; // merge updated fields
      })
      .addCase(saveStoreDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      });

    // Get
    builder
      .addCase(getStoreDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getStoreDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(getStoreDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      });
  },
});

export default storeSlice.reducer;
