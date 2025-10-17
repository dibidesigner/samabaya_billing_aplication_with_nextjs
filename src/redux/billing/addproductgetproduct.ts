import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axiosInstance from "../api/apiUrl";
import Apilist from "../api/Apilist";

interface ProductItem {
    _id: string;
    productName: string;
    price: number;
}

interface BillingState {
    billingdata: ProductItem[];
    billingsaveloading: boolean;
    billingsaveerror: string | null;
}

const initialState: BillingState = {
    billingdata: [], 
    billingsaveloading: false,
    billingsaveerror: null,
};


export const callbilling = createAsyncThunk<
    ProductItem,
    string 
>(
    "fetch/callingapibilling",
    async (billingdataId: string, { rejectWithValue }) => {
        try {
            const res = await axiosInstance.post(Apilist.billingsaverecord, { productId: billingdataId });
            return res?.data?.product as ProductItem || []; 
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || "Failed to add product.");
        }
    }
);


const billingsaveSlice = createSlice({
    name: "billingsave",
    initialState,
    reducers: {
        clearBillingData: (state) => {
            state.billingdata = [];
        },
        removeProductFromBilling: (state, action: PayloadAction<number>) => {
            const indexToRemove = action.payload;


            if (indexToRemove >= 0 && indexToRemove < state.billingdata.length) {
                state.billingdata.splice(indexToRemove, 1);
            }
        },

    },
    extraReducers: (builder) => {
        builder
            .addCase(callbilling.pending, (state) => {
                state.billingsaveloading = true;
                state.billingsaveerror = null;
            })
            .addCase(callbilling.fulfilled, (state, action: PayloadAction<ProductItem>) => {
                state.billingsaveloading = false;
                state.billingdata.push(action.payload); 
                state.billingsaveerror = null;
            })
            .addCase(callbilling.rejected, (state, action) => {
                state.billingsaveloading = false;
                state.billingsaveerror = (action.payload as string) || action.error.message || "An unknown error occurred";
            });
    },
});

export const { clearBillingData,removeProductFromBilling } = billingsaveSlice.actions;

export default billingsaveSlice.reducer;