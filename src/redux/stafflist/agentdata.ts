import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../apiinstance/apiUrl";
import Apilist from "../../apiinstance/Apilist";

// Async thunk to fetch staff list
export const fetchagentdata = createAsyncThunk<
  any[], // or Agent[]
  void,
  { rejectValue: string }
>("staff/agendata", async (_, { rejectWithValue }) => {
  try {
    const res = await axiosInstance.get(Apilist.agentdetails);
    console.log(res.data)
    return res.data;
  } catch (error: any) {
    return rejectWithValue("Failed to fetch agent data");
  }
});

type userDatatype =Partial<{
  active:boolean,
  createdAt:string,
  duty:any[],
  email:string,
  fullname:string,
  gender:string,
  mobile:string,
  password:string,
  updatedAt:string,
  userRole:string,
  username:string,
  __v:string,
  _id:string
}>

type AgentDataType ={
  allData:any[],
  totalorder:number,
  userdata:userDatatype[]
}


interface StaffState {
  agentresponsedata: AgentDataType[]; 
  agentdataloading: boolean;
  error: string | null;
}


const initialState: StaffState = {
  agentresponsedata: [],
  agentdataloading: false,
  error: null,
};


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
      .addCase(fetchagentdata.fulfilled, (state, action) => {
        state.agentresponsedata = action.payload?.responsedata;
        state.agentdataloading = false;
      })
      .addCase(fetchagentdata.rejected, (state, action) => {
        state.error = action.error.message || "Something went wrong";
        state.agentdataloading = false;
      });
  },
});

export default agentdataslice.reducer;
