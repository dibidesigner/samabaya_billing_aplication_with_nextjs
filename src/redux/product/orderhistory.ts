import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../apiinstance/apiUrl";


export const orderhistory = createAsyncThunk(
  "orderlist/fetchorderlist",
  async ({ filterstatus, searchId, timefilter, rowsPerPage, page }: { filterstatus?: string; searchId?: string; timefilter?: string | any; rowsPerPage?: number; page?: number } = {}) => {
    const payload = { filterstatus, searchId, timefilter, limit: rowsPerPage, page };
  
    const res = await axiosInstance.post("/order/allorderlist", payload);
    return res?.data?.orderlist;
  }
);

interface OrderedProduct {
  productId: {
    _id: string;
    name: string;
    price: number;
    // other fields except images
  };
  quantity: number;
  price: number;
}

interface OrderAddress {
  address: string;
  city: string;
  landmark?: string;
  pincode: string;
  fullname: string;
  mobileno: string;
  emailid: string;
}

interface OrderListItem {
  _id: string;
  orderid: string;
  products: OrderedProduct[];
  address: OrderAddress;
  totalprice: number;
  status: string;
  createdAt: string;
  updatedAt: string;
}

interface OrderListState {
  orderList: OrderListItem[];
  orderloading: boolean;
  error: string | null;
}

const initialState: OrderListState = {
  orderList: [],
  orderloading: false,
  error: null,
};


const orderlistSlice = createSlice({
  name: "orderlist",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(orderhistory.pending, (state) => {
        state.orderloading = true;
        state.error = null;
      })
      .addCase(orderhistory.fulfilled, (state, action) => {
        state.orderloading = false;
        state.orderList = action.payload;
      })
      .addCase(orderhistory.rejected, (state, action) => {
        state.orderloading = false;
        state.error = action.error.message || "Something went wrong";
      });

      
  }
});

export default orderlistSlice.reducer;
