// app/store.ts
import { configureStore } from '@reduxjs/toolkit'
import dashboardReducer from "./dashboardslice/dashboardSlice"

export const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
  },
})


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
