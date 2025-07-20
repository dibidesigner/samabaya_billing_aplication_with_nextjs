// features/dashboard/dashboardSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiRequest } from "../api/apiUrl"

export const fetchDashboardData = createAsyncThunk(
  'dashboard/fetchDashboardData',
  async () => {
    const res = await apiRequest('/admin/product', 'POST')
    return res.dashboardData
  }
)

interface DashboardState {
  totalOrders: number
  totalUsers: number
  totalProducts: number
  graphData: number[]
  loading: boolean
  error: string | null
}

const initialState: DashboardState = {
  totalOrders: 0,
  totalUsers: 0,
  totalProducts: 0,
  graphData: [],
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
        state.graphData = action.payload.graphData
      })
      .addCase(fetchDashboardData.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? 'Something went wrong'
      })
  },
})

export default dashboardSlice.reducer
