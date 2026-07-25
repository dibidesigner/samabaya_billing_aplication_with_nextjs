import { createSlice } from "@reduxjs/toolkit";



const toggleSearchonBilling =createSlice({
    name:"toogleSearch",
    initialState:{
        barcodeSearch:"none",
    },
    reducers:{
        activeBarcodeSeach:(state)=>{
          state.barcodeSearch = "barcode";
        },
        activeTypeSearch:(state)=>{
            state.barcodeSearch = "typesearch";
        },
        bartypeSearch:(state)=>{
            state.barcodeSearch = "bartypesearch";
        },
        toggleSearch:(state)=>{
           state.barcodeSearch = "none";
        }
    }
});


export const {
    activeBarcodeSeach,activeTypeSearch,toggleSearch,bartypeSearch
} = toggleSearchonBilling.actions


export default toggleSearchonBilling.reducer;
