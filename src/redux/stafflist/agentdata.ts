import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axiosInstance from "../../apiinstance/apiUrl";
import Apilist from "../../apiinstance/Apilist";

// -------------------- Types --------------------

type UserDataType = Partial<{
  active: boolean;
  createdAt: string;
  duty: any[];
  email: string;
  fullname: string;
  gender: string;
  mobile: string;
  password: string;
  updatedAt: string;
  userRole: string;
  username: string;
  __v: number;
  _id: string;
}>;

type ProductType = {
  productId: any;
  quantity: number;
  price: number;
  _id: string;
};

type OrderType = {
  _id: string;
  orderid: string;
  ordermode: string;
  deliveryby: string;
  status: string;
  totalprice: number;
  createdAt: string;
  updatedAt: string;
  address: any;
  products: ProductType[];
  userid: UserDataType;
};

type AgentResponseType = {
  allData: OrderType[];
  totalorder: number;
  pending: number;
  delivered: number;
  canceled: number;
};

// -------------------- Thunk --------------------

export const fetchagentdata = createAsyncThunk<
  AgentResponseType,
  void,
  { rejectValue: string }
>("staff/agendata", async (_, { rejectWithValue }) => {
  try {
    const res = await axiosInstance.get(Apilist.agentdetails);
    return res.data.responsedata;
  } catch (error) {
    return rejectWithValue("Failed to fetch agent data");
  }
});

// -------------------- State --------------------

interface StaffState {
  agentresponsedata: AgentResponseType;
  agentdataloading: boolean;
  error: string | null;
}

const initialState: StaffState = {
  agentresponsedata: {
    allData: [],
    totalorder: 0,
    pending: 0,
    delivered: 0,
    canceled: 0,
  },
  agentdataloading: false,
  error: null,
};

// -------------------- Slice --------------------

const agentdataslice = createSlice({
  name: "agentdata",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchagentdata.pending, (state) => {
        state.agentdataloading = true;
        state.error = null;
      })
      .addCase(
        fetchagentdata.fulfilled,
        (state, action: PayloadAction<AgentResponseType>) => {
          state.agentresponsedata = action.payload;
          state.agentdataloading = false;
        }
      )
      .addCase(fetchagentdata.rejected, (state, action) => {
        state.agentdataloading = false;
        state.error =
          (action.payload as string) ||
          action.error.message ||
          "Something went wrong";
      });
  },
});

export default agentdataslice.reducer;