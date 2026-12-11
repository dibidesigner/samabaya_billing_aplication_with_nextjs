import React, { useEffect, useRef, useState } from "react";
import { orderhistory } from "../redux/product/orderhistory";
import { staffListFetch } from "../redux/stafflist/staffListSlice";
import { useAppDispatch, useAppSelector } from "../redux/store";
import MuiMonthPicker from "./components/MuiMonthPicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs, { Dayjs } from "dayjs";
import { FiSearch, FiX, FiFilter, FiList } from "react-icons/fi";
import OrderTable from "./MUI/OrderTable";

function Orderslist() {
  const dispatch = useAppDispatch();
  const isFirstLoad = useRef(true);

  const [filterstatus, setFilterStatus] = useState("");
  const [month, setMonth] = useState<Dayjs | null>(dayjs());
  const [searchId, setSearchId] = useState("");

  const handleSearchSubmit = () => {
    dispatch(orderhistory({ searchId, filterstatus, timefilter: month }));
  };

  const handleClearSearch = () => {
    setSearchId("");
    dispatch(orderhistory({ searchId: "", filterstatus, timefilter: month }));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearchSubmit();
    }
  };

  useEffect(() => {
    dispatch(staffListFetch());
  }, [dispatch]);

  const { orderList = [] } = useAppSelector((state) => state?.orderlistReducer) || {};

  useEffect(() => {
    if (isFirstLoad.current) {
      if (orderList.length === 0) {
        dispatch(orderhistory({}));
      }
      isFirstLoad.current = false;
      return;
    } else {
      dispatch(orderhistory({ filterstatus, searchId, timefilter: month }));
    }
  }, [dispatch, month, filterstatus]);

  return (
    <div className="w-full space-y-4">
      {/* Top Header & Filter Controls Bar */}
      <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-2 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <FiList size={18} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Online Orders List
            </h2>
            <p className="text-xs text-slate-400">
              Manage online orders, track delivery assignments, and filter records
            </p>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="w-full md:w-auto flex flex-wrap items-center gap-3">
          {/* Search Box */}
          <div className="relative flex-1 md:w-72 h-10">
            <input
              type="text"
              placeholder="Search by Order ID or Customer..."
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full h-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-9 text-xs text-slate-800 placeholder:text-slate-400 outline-none focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
            />
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <FiSearch size={15} />
            </div>
            {searchId ? (
              <button
                onClick={handleClearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                title="Clear Search"
              >
                <FiX size={15} />
              </button>
            ) : (
              <button
                onClick={handleSearchSubmit}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-600 transition-colors cursor-pointer"
                title="Submit Search"
              >
                <FiSearch size={15} />
              </button>
            )}
          </div>

          {/* Month Picker */}
          <div className="w-48">
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <MuiMonthPicker value={month} onChange={setMonth} label="Filter Month" />
            </LocalizationProvider>
          </div>

          {/* Status Select Filter */}
          <div className="relative w-36 h-10 bg-slate-50 border border-slate-200 rounded-xl flex items-center px-3">
            <FiFilter className="text-slate-400 mr-2 text-xs" />
            <select
              value={filterstatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full h-full bg-transparent text-xs font-medium text-slate-700 outline-none cursor-pointer"
            >
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </div>

      {/* Order Table Component */}
      <OrderTable />
    </div>
  );
}

export default Orderslist;

