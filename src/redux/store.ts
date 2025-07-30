// app/store.ts
import { configureStore } from '@reduxjs/toolkit'
import dashboardReducer from "./dashboardslice/dashboardSlice"
import productaddreducer from "./product/addProductSlice"

export const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
    addproduct:productaddreducer
  },
})


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
