import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axiosInstance from "../../apiinstance/apiUrl";
import Apilist from "../../apiinstance/Apilist";


interface ProductItem {
  _id: string;
  productName: string;
  price: number;
  finalPrice:number,
  discountAmount:number,
  productType?: string;
  quantity: number; 
  stock?: number;
  discount:number;
  cartQuantity: number; 
  weightQty?: number; 
}

interface BillingState {
    billingdata: ProductItem[];
    totalGlobalPrice: number;
    billingsaveloading: boolean;
    billingsaveerror: string | null;
}

/* ================= INITIAL ================= */

const initialState: BillingState = {
    billingdata: [],
    totalGlobalPrice: 0,
    billingsaveloading: false,
    billingsaveerror: null,
};

/* ================= HELPER ================= */

// const calculateTotal = (items: any[]) => {
//   return items.reduce((total, item) => {

//     const isWeight = item.productType === "open";

//     const baseTotal = isWeight
//       ? (item.price / 1000) * (item.weightQty || 0)
//       : item.price * (item.cartQuantity || 0);

//     const final = item.discount
//       ? baseTotal - (item.discount / 100) * baseTotal
//       : baseTotal;

//     return total + final;

//   }, 0);
// };


const calculateTotal = (items:any[]) =>
  items.reduce((sum, item) => {
    const baseTotal =
      item.productType === "open"
        ? (item.price / 1000) * (item.weightQty || 0)
        : item.price * (item.cartQuantity || 0);

    const discountAmount = (item.discount || 0) / 100 * baseTotal;

    return sum + (baseTotal - discountAmount);
  }, 0);


/* ================= API ================= */

export const callbilling = createAsyncThunk<
    ProductItem,
    string
>(
    "billing/addProduct",
    async (productId: string, { rejectWithValue }) => {
        try {
            const res = await axiosInstance.post(
                Apilist.billingsaverecord,
                { productId }
            );

            if (!res?.data?.product) {
                throw new Error("No product found");
            }

            return res.data.product;
        } catch (error: any) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to add product"
            );
        }
    }
);

/* ================= SLICE ================= */

const billingsaveSlice = createSlice({
    name: "billingsave",
    initialState,

    reducers: {
        clearBillingData: (state) => {
            state.billingdata = [];
            state.totalGlobalPrice = 0;
        },

        removeProductFromBilling: (state, action: PayloadAction<string>) => {
            state.billingdata = state.billingdata.filter(
                item => item._id !== action.payload
            );
            state.totalGlobalPrice = calculateTotal(state.billingdata);
        },

        quantityIncrement: (state, action: PayloadAction<string>) => {
                const item = state.billingdata.find(
                    i => i._id === action.payload
                );

                if (item) {
                    if (!item.stock || item.cartQuantity < item.stock) {
                        item.cartQuantity += 1;
                    }
                }

                state.totalGlobalPrice = calculateTotal(state.billingdata);
            },


        quantityDecrement: (state, action: PayloadAction<string>) => {
                    const item = state.billingdata.find(
                        i => i._id === action.payload
                    );

                    if (item) {
                        item.cartQuantity -= 1;

                        if (item.cartQuantity <= 0) {
                            state.billingdata = state.billingdata.filter(
                                i => i._id !== item._id
                            );
                        }
                    }

                    state.totalGlobalPrice = calculateTotal(state.billingdata);
                },

        
        // quantityIncrement: (state, action: PayloadAction<string>) => {
        //     const item = state.billingdata.find(
        //         i => i._id === action.payload
        //     );

        //     if (item) {
        //         if (!item.stock || item.cartQuantity < item.stock) {
        //             item.cartQuantity += 1;
        //             item.finalPrice = item.price * item.cartQuantity
        //         }
        //     }

        //     state.totalGlobalPrice = calculateTotal(state.billingdata);
        // },

        
        // quantityDecrement: (state, action: PayloadAction<string>) => {
        //     const item = state.billingdata.find(
        //         i => i._id === action.payload
        //     );

        //     if (item) {
        //         item.cartQuantity -= 1;
        //         item.finalPrice = item.price * item.cartQuantity
        //         if (item.cartQuantity <= 0) {
        //             state.billingdata = state.billingdata.filter(
        //                 i => i._id !== item._id
        //             );
        //         }
        //     }

        //     state.totalGlobalPrice = calculateTotal(state.billingdata);
        // },


        setQuantity: (
            state,
            action: PayloadAction<{ itemid: string; qty: number }>
        ) => {
            const { itemid, qty } = action.payload;

            const item = state.billingdata.find(i => i._id === itemid);

            if (item) {
                if (qty <= 0) {
                    state.billingdata = state.billingdata.filter(
                        i => i._id !== itemid
                    );
                } else if (!item.stock || qty <= item.stock) {
                    item.cartQuantity = qty;
                }
            }

            state.totalGlobalPrice = calculateTotal(state.billingdata);
        },
        setWeight: (
                state,
                action: PayloadAction<{ itemid: string; weight: number }>
                ) => {
                const { itemid, weight } = action.payload;

                const item = state.billingdata.find(i => i._id === itemid);

                if (item) {
                    item.weightQty = weight;
                    item.finalPrice = (item.price / 1000) * item.weightQty
                }

                state.totalGlobalPrice = calculateTotal(state.billingdata);
                },


       addDiscount: (
                state,
                action: PayloadAction<{ itemid: string; discount: number }>
                ) => {
                const { itemid, discount } = action.payload;

                const item = state.billingdata.find(i => i._id === itemid);

                if (item) {
                    item.discount = discount;

                    const baseTotal =
                    item.productType === "open"
                        ? (item.price / 1000) * (item.weightQty || 0)
                        : item.price * (item.cartQuantity || 0);

                    item.discountAmount = (discount / 100) * baseTotal || 0;
                }

                state.totalGlobalPrice = calculateTotal(state.billingdata);
                }
                            
            
            
            },
                    




    extraReducers: (builder) => {
        builder
            .addCase(callbilling.pending, (state) => {
                state.billingsaveloading = true;
                state.billingsaveerror = null;
            })

            .addCase(callbilling.fulfilled, (state, action) => {
                state.billingsaveloading = false;

                const existing = state.billingdata.find(
                    item => item._id === action.payload._id
                    
                );

               

                if (existing) {
                        if (!existing.stock || existing.cartQuantity < existing.stock) {
                            existing.cartQuantity += 1;

                            // ensure discount exists
                            if (existing.discount === undefined) {
                            existing.discount = 0;
                            }
                        }
                        }else {
                    state.billingdata.push({
                        ...action.payload,
                        cartQuantity: 1,
                        discount: 0,
                        finalPrice: action.payload.price, 
                        });
                }

                state.totalGlobalPrice = calculateTotal(state.billingdata);
            })

            .addCase(callbilling.rejected, (state, action) => {
                state.billingsaveloading = false;
                state.billingsaveerror =
                    (action.payload as string) ||
                    action.error.message ||
                    "Error adding product";
            });
    },
});

/* ================= EXPORT ================= */

export const {
    clearBillingData,
    removeProductFromBilling,
    quantityIncrement,
    quantityDecrement,
    setQuantity,
    setWeight,
    addDiscount
} = billingsaveSlice.actions;

export default billingsaveSlice.reducer;