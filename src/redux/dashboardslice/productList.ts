import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../api/apiUrl";

export const resdata = createAsyncThunk("product/Productlistfetch",async ()=>{
    const res = await axiosInstance.post("admin/product/productList")
    return res.data
})

interface Productlist {
    data:any,
    loading:boolean
}



const initialState:Productlist = {
    loading:false,
    data:null
}

const productSlice = createSlice({
    name:"productlist",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(resdata.pending,(state)=>{
          state.loading = true
        }
        )
        .addCase(resdata.fulfilled, (state, action)=>{
            state.loading= false;
            state.data = action.payload

    })
        .addCase(resdata.rejected, (state)=>{ 
           state.loading = false;
           state.data = null
        })
    }

})

export default productSlice.reducer

