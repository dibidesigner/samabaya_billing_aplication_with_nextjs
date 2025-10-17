import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../api/apiUrl";

export const productListApi = createAsyncThunk("product/Productlistfetch",async ()=>{
    const res = await axiosInstance.post("admin/product/productList")
    return res?.data?.products || []
})

interface Productlist {
    productList:any,
    productloading:boolean
}



const initialState:Productlist = {
    productloading:false,
    productList:[]
}

const productSlice = createSlice({
    name:"productlist",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(productListApi.pending,(state)=>{
          state.productloading = true
        }
        )
        .addCase(productListApi.fulfilled, (state, action)=>{
            state.productloading= false;
            state.productList = action.payload

    })
        .addCase(productListApi.rejected, (state)=>{ 
           state.productloading = false;
           state.productList = null
        })
    }

})

export default productSlice.reducer

