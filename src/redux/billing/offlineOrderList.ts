
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../apiinstance/apiUrl";
import Apilist from "../../apiinstance/Apilist";
// filterstatus,
export const offlineorderFetchData = createAsyncThunk
            ("staff/offlineorderdata", async ({searchId="",timefilter="",rowsPerPage=10,page=1}:{ filterstatus?: string; searchId?: string,timefilter?:string | any,rowsPerPage?:number,page?:number } = {},{rejectWithValue}) => {
            try {
                const payload = {searchId,timefilter,limit:rowsPerPage,page}
                const res = await axiosInstance.get(Apilist.offlineorder,{ params: payload });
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
  product: productType[]; 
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
