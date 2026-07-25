import React, { useEffect, useRef, useState } from "react";
import { orderhistory } from "../redux/product/orderhistory";
import { staffListFetch } from "../redux/stafflist/staffListSlice";
import { useAppDispatch, useAppSelector } from "../redux/store";
import MuiMonthPicker from "./components/MuiMonthPicker";
import dayjs from "dayjs";
import { CiSearch } from "react-icons/ci";
import OrderTable from "./MUI/OrderTable";




function Orderslist() {
  const dispatch = useAppDispatch();
  const isFirstLoad = useRef(true);

  const [filterstatus,setFilterStatus] = useState("")
  

  const [month, setMonth] = useState(dayjs())

  const [searchId,setSearchId] = useState("")

  const orderlistGetBYSearch =()=>{
     dispatch(orderhistory({searchId:searchId}));
  }

  

  useEffect(() => {
    dispatch(staffListFetch())
  }, [dispatch,filterstatus]);

  const {orderList = []} = useAppSelector((state) => state?.orderlistReducer);


  useEffect(()=>{
    if (isFirstLoad.current){
      if(orderList.length == 0){
       dispatch(orderhistory({}));
      }
      isFirstLoad.current = false;
      return;
    }
    else{
      dispatch(orderhistory({filterstatus:filterstatus,timefilter:month}))
    }
    
  },[dispatch,month,filterstatus])





  return (
    <>
    <div className="w-full pt-1 pb-2 flex flex-row justify-between items-center font-bold mt-3">
        <div>Online Order List :</div>
        <div className="flex flex-row gap-2">
            <div className="relative w-[300px]  h-10 border outline-gray-400 border-gray-300 rounded-sm">
              <input placeholder="Search by Order Id or Customer Name" className="font-normal w-full h-full outline-none  pl-4 placeholder:text-xs" onChange={(e)=>setSearchId(e.target.value)}/>
              <div className="absolute -translate-y-1/2 top-1/2 right-4 cursor-pointer scale-100 hover:scale-110 transition-all duration-300" onClick={()=>orderlistGetBYSearch()}>
                 <CiSearch />
              </div>
              
            </div>
           
            <div className=" w-[200px] mr-5 cursor-pointer border border-gray-200 font-semibold  bg-gray-100">
              <MuiMonthPicker value={month} onChange={setMonth}/>
            </div>
          
            <div className="font-normal mr-5 cursor-pointer border border-gray-200  bg-gray-100 px-4">
              <select name="" id="" className=" py-2 w-40 focus:ring-0 bg-transparent border-none outline-none " 
              onChange={(e)=>{
                setFilterStatus(e.target.value)
                
              }}
                
                >
                <option value="" className="w-full">All</option>
                <option value="pending" className="w-full">Pending</option>
                <option value="delivered" className="w-full">Delivered</option>
                <option value="cancelled" className="w-full">Cancelled</option>
              </select>
            </div>
        </div>
      </div>

     <OrderTable />
    </>
  );
}

export default Orderslist;
