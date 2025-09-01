// features/dashboard/dashboardSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axiosInstance from '../api/apiUrl'



export const fetchDashboardData = createAsyncThunk(
  'dashboard/fetchDashboardData',
  async () => {
    const res = await axiosInstance.post('/admin/dashboard')
    console.log(res.data)
    return res.data
  }
)

interface DashboardState {
  totalOrders: number
  totalUsers: number
  totalProducts: number,
  orders:String | null,
  loading: boolean
  error: string | null
}

const initialState: DashboardState = {
  totalOrders: 0,
  totalUsers: 0,
  totalProducts: 0,
  orders:null,
  loading: false,
  error: null,
}

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardData.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchDashboardData.fulfilled, (state, action) => {
        state.loading = false
        state.totalOrders = action.payload.totalOrders
        state.totalUsers = action.payload.totalUsers
        state.totalProducts = action.payload.totalProducts
        state.orders = action.payload.orders
      })
      .addCase(fetchDashboardData.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? 'Something went wrong'
      })
  },
})

export default dashboardSlice.reducer
