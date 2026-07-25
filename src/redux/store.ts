
import { configureStore } from '@reduxjs/toolkit'
import dashboardReducer from "./dashboardslice/dashboardSlice"
import productaddreducer from "./product/addProductSlice"
import authSlice from "./auth/authSlice"
import productListStore from './dashboardslice/productList'
import userList from "./auth/userList"
import orderlistReducer from "./product/orderhistory"
import categoryslice from "./product/productCategorySlice"
import weightunit from "../redux/product/weightunitSlice"
import tokenSlice from "../redux/tokenSlice"
import stafflistSlice from "../redux/stafflist/staffListSlice"
import websitesalesreport from "../redux/charts/websiteSalesReportSlice"
import getStoreDetails from "../redux/websitedataSlice"
import { useDispatch, useSelector } from 'react-redux'
import type { TypedUseSelectorHook } from 'react-redux'
import billingsearchdata from "../redux/billing/addproductgetproduct"
import orderrecordList from "../redux/stafflist/deliveryrecord"
import agentdataslice from "../redux/stafflist/agentdata"
import offlineorderlist from "../redux/billing/offlineOrderList"
import colorToggle from "../redux/ColorChange"


//Internal Redux
import SearchSwitch from "../redux/toggleSearch"



export const store = configureStore({
      reducer: {
        dashboard: dashboardReducer,
        addproduct:productaddreducer,
        authSlice:authSlice,
        productListStore,
        userList:userList,
        orderlistReducer,
        productcategory:categoryslice,
        weightunit:weightunit,
        tokenSlice,
        stafflistSlice,
        websitesalesreport,
        getStoreDetails,
        billingsearchdata,
        orderrecordList,
        agentdataslice,
        offlineorderlist,

        //Switch
        SearchSwitch,
        colorToggle
      },
    })



export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
