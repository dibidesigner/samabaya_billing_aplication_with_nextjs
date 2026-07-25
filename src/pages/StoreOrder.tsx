import React, { useEffect, useRef, useState } from "react";
import { orderhistory } from "../redux/product/orderhistory";
import { useNavigate } from "react-router-dom";

import { staffListFetch } from "../redux/stafflist/staffListSlice";
import { useAppDispatch, useAppSelector } from "../redux/store";
import MuiMonthPicker from "./components/MuiMonthPicker";
import dayjs from "dayjs";
import { CiSearch } from "react-icons/ci";
import { offlineorderFetchData } from "../redux/billing/offlineOrderList";
import BillPreview from "../BillingModule/BillGenerate";
import { useReactToPrint } from "react-to-print";
import StoreSaleTable from "./MUI/StoreSaleTable";
import OfflineDataExcel from "./Excelgenerate/OfflineDataExcel";




function StoreOrder() {
  const dispatch = useAppDispatch();


  const billRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
          contentRef: billRef
        });
      
        
  const [filterstatus,setFilterStatus] = useState("")
  const [showBill, setShowBill] = useState(false);

  // Year month 
  const [selectedDate, setSelectedDate] = useState(dayjs());


  const formatSingleDate = (date: any) => {
    return date.format("YYYY-MM-DD");
  };
  
    

 useEffect(() => {
    const timefilter = formatSingleDate(selectedDate);

    dispatch(
      offlineorderFetchData({
        filterstatus,
        timefilter,
        rowsPerPage: 10,
        page: 1,
      })
    );

    dispatch(staffListFetch());
  }, [dispatch, filterstatus, selectedDate]);


  const [searchId,setSearchId] = useState("")

  const orderlistGetBYSearch =()=>{
     dispatch(offlineorderFetchData({searchId:searchId}));
  }

  


  useEffect(() => {
    dispatch(offlineorderFetchData({filterstatus:filterstatus}));
    dispatch(staffListFetch())
  }, [dispatch,filterstatus]);


  



  return (
    <>
    
      {showBill && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

                  <div className="bg-white p-6 rounded shadow-lg">



                    <div className="flex justify-between mt-4">

                      <button
                        className="bg-gray-400 text-white px-4 py-2 rounded"
                        onClick={() => setShowBill(false)}
                      >
                        Close
                      </button>

                      <button
                        className="bg-green-600 text-white px-4 py-2 rounded"
                        onClick={handlePrint}
                      >
                        Print Bill
                      </button>

                    </div>

                  </div>

          </div>
        )}
      <div className="w-full pt-1 pb-2 flex flex-row justify-between items-center font-bold mt-3">
        <div>Store Sales :</div>
        <div className="flex flex-row gap-2">
            <OfflineDataExcel />
            <div className="relative w-[300px]  h-10 border outline-gray-400 border-gray-300 rounded-sm">
              <input placeholder="Search by Customer Name" className="font-normal w-full h-full outline-none  pl-4 placeholder:text-xs" onChange={(e)=>setSearchId(e.target.value)}/>
              <div className="absolute -translate-y-1/2 top-1/2 right-4 cursor-pointer scale-100 hover:scale-110 transition-all duration-300" onClick={()=>orderlistGetBYSearch()}>
                 <CiSearch />
              </div>
              
            </div>
           
            <div className=" w-[200px] mr-5 cursor-pointer border border-gray-200 font-semibold  bg-gray-100">
              <MuiMonthPicker value={selectedDate} onChange={setSelectedDate}/>
            </div>
          
        </div>
      </div>

     <StoreSaleTable />
    </>
  );
}

export default StoreOrder;
