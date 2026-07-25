import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axiosInstance from '../../apiinstance/apiUrl'
import Apilist from '../../apiinstance/Apilist'



export const fetchDashboardData = createAsyncThunk(
  'dashboard/fetchDashboardData',
  async () => {
    const res = await axiosInstance.post(Apilist.dashboarddata)
    return res.data
  }
)

interface DashboardState {
  totalOrders: number
  totalUsers: number
  totalProducts: number,
  staff:number,
  totalWeightStock:number,
  totalOpenStock:number,
  orders:String | null,
  totalOfflineOrder: number ,
  dashboardloading: boolean
  error: string | null
}

const initialState: DashboardState = {
  totalOrders: 0,
  totalUsers: 0,
  totalProducts: 0,
  staff:0,
  totalWeightStock:0,
  totalOpenStock:0,
  totalOfflineOrder:0,
  orders:null,
  dashboardloading: true,
  error: null,
}

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardData.pending, (state:any) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchDashboardData.fulfilled, (state, action) => {
        state.dashboardloading = false
        state.totalOrders = action.payload.totalOrders
        state.totalUsers = action.payload.totalUsers
        state.staff = action.payload.staff,
        state.totalWeightStock = action.payload.totalWeightStock,
        state.totalOpenStock = action.payload.totalOpenStock,
        state.totalProducts = action.payload.totalProducts,
        state.totalOfflineOrder = action.payload.totalOfflineOrder,
        state.orders = action.payload.orders
      })
      .addCase(fetchDashboardData.rejected, (state, action) => {
        state.dashboardloading = false
        state.error = action.error.message ?? 'Something went wrong'
      })
  },
})

export default dashboardSlice.reducer
