
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../api/apiUrl";
import Apilist from "../api/Apilist";

export const offlineorderFetchData = createAsyncThunk
            ("staff/offlineorderdata", async (_, { rejectWithValue }) => {
            try {
                const res = await axiosInstance.get(Apilist.offlineorder);
                return res.data.offlineorderlist;
            } catch (error: any) {
                return rejectWithValue("Failed to fetch agent data");
            }
        });


type productType ={
   productName:string
}        

interface IOfflineOrder {
  _id: string;
  customername: string;
  cutomermobileno: string;
  productName:string,
  customermembership: boolean;
  billingProcessby: string;
  totalPrice: number;
  product: productType[]; // array of product IDs
  createdAt: string;
  updatedAt: string;
}     

type initialStatetype={
    orderlist:IOfflineOrder[],
    offlineorderlistloading:boolean
}

const initialState:initialStatetype={
      orderlist:[],
      offlineorderlistloading:false
}


const offlineOrderReducer = createSlice({
    name:"OfflineOrderData",
    initialState:initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
        
        .addCase(offlineorderFetchData.pending,(state)=>{
           state.offlineorderlistloading=true
        })

        .addCase(offlineorderFetchData.fulfilled, (state,action)=>{
            state.orderlist = action.payload,
            state.offlineorderlistloading= false
        })

        .addCase(offlineorderFetchData.rejected, (state)=>{
            state.offlineorderlistloading=false
        })

    
       
    }
})

export default offlineOrderReducer.reducer
