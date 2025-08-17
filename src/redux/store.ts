// app/store.ts
import { configureStore } from '@reduxjs/toolkit'
import dashboardReducer from "./dashboardslice/dashboardSlice"
import productaddreducer from "./product/addProductSlice"
import authSlice from "./auth/authSlice"
import  resdata from './dashboardslice/productList'
import userList from "./auth/userList"
import orderlistReducer from "./product/orderhistory"
import categoryslice from "./product/productCategorySlice"
import weightunit from "../redux/product/weightunitSlice"

export const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
    addproduct:productaddreducer,
    authSlice:authSlice,
    resdata:resdata,
    userList:userList,
    orderlist: orderlistReducer,
    productcategory:categoryslice,
    weightunit:weightunit
  },
})


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
