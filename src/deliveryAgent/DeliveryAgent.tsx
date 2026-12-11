import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { tokenSliceapicall } from "../redux/tokenSlice";
import { useAppDispatch, useAppSelector } from "../redux/store";
import { orderrecordFetch } from "../redux/stafflist/deliveryrecord";
import { fetchagentdata } from "../redux/stafflist/agentdata";
import { toast } from "react-toastify";
import imageObj from "../imageObj";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs, { Dayjs } from "dayjs";
import {
  Phone,
  CheckCircle2,
  Clock,
  MapPin,
  Package,
  Power,
  LogOut,
  RefreshCw,
  User,
  Filter,
  Calendar as CalendarIcon,
  XCircle,
  Truck,
  Sparkles,
  ChevronRight,
  ShoppingBag
} from "lucide-react";
import axiosInstance from "../apiinstance/apiUrl";
import Apilist from "../apiinstance/Apilist";

export default function DeliveryAgent() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  // Redux state
  const { agentresponsedata, agentdataloading } = useAppSelector(
    (state) => state.agentdataslice
  ) || {
    agentresponsedata: {
      allData: [],
      totalorder: 0,
      pending: 0,
      delivered: 0,
      canceled: 0
    },
    agentdataloading: false
  };

  const { orderrecord = [], orderrecordloading = false } = useAppSelector(
    (state) => state.orderrecordList
  ) || {};

  const { token } = useAppSelector((state) => state.tokenSlice) || {};

  // Local state
  const [duty, setDuty] = useState<boolean>(false);
  const [value, setValue] = useState<Dayjs | null>(null);
  const [status, setStatus] = useState<string>("");
  const [showDatePicker, setShowDatePicker] = useState<boolean>(false);

  const user = token?.logeduser;

  // Sync duty status from token
  useEffect(() => {
    if (token) {
      setDuty(Boolean(token?.duty ?? token?.logeduser?.active));
    }
  }, [token]);

  // Initial data fetch
  useEffect(() => {
    dispatch(tokenSliceapicall());
    dispatch(fetchagentdata());
  }, [dispatch]);

  // Refetch orders on filter changes
  useEffect(() => {
    const timefilter = value ? dayjs(value).format("YYYY-MM-DD") : "";
    dispatch(orderrecordFetch({ timefilter, status }));
  }, [dispatch, value, status]);

  const refreshData = () => {
    dispatch(fetchagentdata());
    const timefilter = value ? dayjs(value).format("YYYY-MM-DD") : "";
    dispatch(orderrecordFetch({ timefilter, status }));
    toast.info("Refreshed orders list");
  };

  const logoutFunction = async () => {
    try {
      await axiosInstance.post("/authentication/logout");
    } catch (error) {
    } finally {
      navigate("/");
    }
  };

  const dutyOn = async () => {
    try {
      await axiosInstance.post(Apilist.duty, { active: "on" });
      setDuty(true);
      toast.success("Welcome! You are now On Duty");
      dispatch(tokenSliceapicall());
    } catch (error) {
      toast.error("Failed to turn on Duty");
    }
  };

  const dutyOff = async () => {
    try {
      await axiosInstance.post(Apilist.duty, { active: "off" });
      setDuty(false);
      toast.info("Off Duty mode activated");
      dispatch(tokenSliceapicall());
    } catch (error) {
      toast.error("Failed to turn off Duty");
    }
  };

  const deliveryStatus = async (itemid: string, orderid: string) => {
    try {
      await axiosInstance.post(Apilist.deliverystatus, { deliveryid: itemid });
      toast.success(`Order #${orderid} marked as delivered! 🎉`);
      const timefilter = value ? dayjs(value).format("YYYY-MM-DD") : "";
      dispatch(orderrecordFetch({ timefilter, status }));
      dispatch(fetchagentdata());
    } catch (error) {
      toast.error("Failed to mark order as delivered");
    }
  };

  function formatDate(dateString: string) {
    if (!dateString) return "";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }

  // Filter tab counts
  const totalCount = agentresponsedata?.totalorder || orderrecord?.length || 0;
  const pendingCount = agentresponsedata?.pending || 0;
  const deliveredCount = agentresponsedata?.delivered || 0;
  const canceledCount = agentresponsedata?.canceled || 0;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center justify-start antialiased font-sans">
      {/* Mobile App Viewport Container */}
      <div className="w-full max-w-md bg-slate-950 min-h-screen shadow-2xl relative pb-28 flex flex-col border-x border-slate-800">

        {/* Top App Header & Executive Profile */}
        <div className="bg-gradient-to-b from-slate-900 via-emerald-950/40 to-slate-950 p-4 border-b border-slate-800/80 sticky top-0 z-30 backdrop-blur-md bg-opacity-90">
          {/* Top Bar: Brand & Profile Link */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Link to="/profilepage" className="relative cursor-pointer group">
                <div className="w-11 h-11 rounded-full bg-slate-800 border-2 border-emerald-500/80 overflow-hidden shadow-md">
                  <img
                    src={user?.profileImage || imageObj.maleimage}
                    alt="Delivery Partner"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = imageObj.maleimage;
                    }}
                  />
                </div>
                {/* Active Duty Indicator Badge */}
                <span
                  className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-slate-950 ${duty ? "bg-emerald-400 animate-pulse" : "bg-amber-500"
                    }`}
                />
              </Link>

              <div>
                <h1 className="text-sm font-bold text-white leading-tight flex items-center gap-1.5">
                  {user?.fullname || "Delivery Partner"}
                </h1>
                <p className="text-[11px] text-slate-400 font-mono">
                  {user?.mobile || "Samabaya Express"}
                </p>
              </div>
            </div>

            {/* Quick Action Group */}
            <div className="flex items-center gap-2">
              {/*        
              <button
                type="button"
                onClick={duty ? dutyOff : dutyOn}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 border shadow-sm cursor-pointer ${
                  duty
                    ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30"
                    : "bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30"
                }`}
              >
                <Power className={`w-3.5 h-3.5 ${duty ? "text-emerald-400" : "text-amber-400"}`} />
                <span>{duty ? "ON DUTY" : "OFF DUTY"}</span>
              </button> */}


              <button
                type="button"
                onClick={logoutFunction}
                className="p-2 rounded-full bg-slate-800 hover:bg-red-950/40 text-slate-400 hover:text-red-400 transition-colors border border-slate-700/60 cursor-pointer"
                title="Log Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Compact Stat Cards Grid (Space-Efficient App Bar) */}
          <div className="grid grid-cols-4 gap-2 mt-4">
            {/* Total */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 text-center">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                Total
              </span>
              <span className="text-lg font-black text-white">{totalCount}</span>
            </div>

            {/* Pending */}
            <button
              onClick={() => setStatus("pending")}
              className={`border rounded-xl p-2.5 text-center transition-all cursor-pointer ${status === "pending"
                ? "bg-amber-500/20 border-amber-500 text-amber-300"
                : "bg-slate-900/90 border-slate-800 hover:border-amber-500/50"
                }`}
            >
              <span className="text-[10px] font-semibold text-amber-400 uppercase tracking-wider block">
                Pending
              </span>
              <span className="text-lg font-black text-amber-300">{pendingCount}</span>
            </button>

            {/* Delivered */}
            <button
              onClick={() => setStatus("delivered")}
              className={`border rounded-xl p-2.5 text-center transition-all cursor-pointer ${status === "delivered"
                ? "bg-emerald-500/20 border-emerald-500 text-emerald-300"
                : "bg-slate-900/90 border-slate-800 hover:border-emerald-500/50"
                }`}
            >
              <span className="text-[10px] font-semibold text-emerald-400 uppercase tracking-wider block">
                Delivered
              </span>
              <span className="text-lg font-black text-emerald-300">{deliveredCount}</span>
            </button>

            {/* Cancelled */}
            <button
              onClick={() => setStatus("canceled")}
              className={`border rounded-xl p-2.5 text-center transition-all cursor-pointer ${status === "canceled"
                ? "bg-red-500/20 border-red-500 text-red-300"
                : "bg-slate-900/90 border-slate-800 hover:border-red-500/50"
                }`}
            >
              <span className="text-[10px] font-semibold text-red-400 uppercase tracking-wider block">
                Cancelled
              </span>
              <span className="text-lg font-black text-red-300">{canceledCount}</span>
            </button>
          </div>
        </div>

        {/* Filter Navigation Bar */}
        <div className="px-4 py-3 bg-slate-950 border-b border-slate-800/60 space-y-2">
          {/* Status Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs font-semibold">
            <button
              onClick={() => setStatus("")}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all cursor-pointer ${status === ""
                ? "bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/20"
                : "bg-slate-900 text-slate-400 hover:text-white"
                }`}
            >
              All Orders
            </button>
            <button
              onClick={() => setStatus("pending")}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all cursor-pointer ${status === "pending"
                ? "bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20"
                : "bg-slate-900 text-slate-400 hover:text-white"
                }`}
            >
              Pending ({pendingCount})
            </button>
            <button
              onClick={() => setStatus("delivered")}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all cursor-pointer ${status === "delivered"
                ? "bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/20"
                : "bg-slate-900 text-slate-400 hover:text-white"
                }`}
            >
              Delivered ({deliveredCount})
            </button>
            <button
              onClick={() => setStatus("canceled")}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all cursor-pointer ${status === "canceled"
                ? "bg-red-500 text-slate-950 font-bold shadow-md shadow-red-500/20"
                : "bg-slate-900 text-slate-400 hover:text-white"
                }`}
            >
              Cancelled ({canceledCount})
            </button>
          </div>

          {/* Date Picker Filter Bar (Toggleable / Compact) */}
          <div className="flex items-center justify-between pt-1 text-xs">
            <div className="flex items-center gap-2 text-slate-400">
              <CalendarIcon className="w-3.5 h-3.5 text-emerald-400" />
              <span>
                {value ? dayjs(value).format("DD MMM YYYY") : "All Dates"}
              </span>
              {value && (
                <button
                  onClick={() => setValue(null)}
                  className="text-[10px] text-amber-400 underline hover:text-amber-300 ml-1 cursor-pointer"
                >
                  Clear Date
                </button>
              )}
            </div>

            <button
              onClick={() => setShowDatePicker(!showDatePicker)}
              className="text-[11px] font-medium text-emerald-400 bg-emerald-950/60 hover:bg-emerald-900/60 px-2.5 py-1 rounded-md border border-emerald-800/60 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Filter className="w-3 h-3" />
              <span>{showDatePicker ? "Hide Date Filter" : "Select Date"}</span>
            </button>
          </div>

          {showDatePicker && (
            <div className="pt-2">
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  label="Filter by Order Date"
                  value={value}
                  onChange={(newValue) => {
                    setValue(newValue);
                    setShowDatePicker(false);
                  }}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      size: "small",
                      sx: {
                        svg: { color: "#10b981" },
                        input: { color: "#fff", fontSize: "12px" },
                        label: { color: "#94a3b8", fontSize: "12px" },
                        fieldset: { borderColor: "#334155" }
                      }
                    }
                  }}
                />
              </LocalizationProvider>
            </div>
          )}
        </div>

        {/* Orders Feed */}
        <div className="p-4 space-y-3 flex-1">
          {orderrecordloading || agentdataloading ? (
            <div className="p-8 text-center space-y-3">
              <RefreshCw className="w-7 h-7 text-emerald-400 animate-spin mx-auto" />
              <p className="text-xs text-slate-400">Loading delivery orders...</p>
            </div>
          ) : !orderrecord || orderrecord.length === 0 ? (
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-8 text-center space-y-3 my-4">
              <div className="w-12 h-12 rounded-full bg-slate-800 text-slate-500 flex items-center justify-center mx-auto">
                <Package className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-white">No Orders Found</h3>
              <p className="text-xs text-slate-400 max-w-xs mx-auto">
                {status
                  ? `No orders matching status '${status}'.`
                  : "No delivery assignments active at this time."}
              </p>
            </div>
          ) : (
            orderrecord.map((item: any) => {
              const isPending = item.status === "pending";
              const isDelivered = item.status === "delivered";
              const isCancelled =
                item.status === "cancelled" || item.status === "canceled";

              return (
                <div
                  key={item._id}
                  className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-lg hover:border-slate-700 transition-all flex flex-col justify-between"
                >
                  {/* Order Card Header */}
                  <div className="px-4 py-3 bg-slate-800/60 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ShoppingBag className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs font-mono font-bold text-white tracking-wide">
                        #{item.orderid}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-slate-400 font-mono">
                        {formatDate(item.createdAt)}
                      </span>

                      {/* Status Badge */}
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 ${isDelivered
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                          : isCancelled
                            ? "bg-red-500/20 text-red-300 border border-red-500/40"
                            : "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                          }`}
                      >
                        {isPending && (
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                        )}
                        {item.status}
                      </span>
                    </div>
                  </div>

                  {/* Customer & Location Content */}
                  <div className="p-4 space-y-3">
                    {/* Customer Info */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-slate-400" />
                          {item?.address?.fullname || "Customer"}
                        </h4>

                        <div className="flex items-start gap-1.5 text-xs text-slate-300">
                          <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="leading-snug">
                            {item?.address?.address || "Address unavailable"}
                            {item?.address?.city && `, ${item.address.city}`}
                          </span>
                        </div>
                      </div>

                      {/* Phone Call Icon Button */}
                      {item?.address?.mobileno && (
                        <a
                          href={`tel:+91${item.address.mobileno}`}
                          className="w-10 h-10 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 flex items-center justify-center shrink-0 transition-colors shadow-sm cursor-pointer"
                          title="Call Customer"
                        >
                          <Phone className="w-4 h-4 text-emerald-400" />
                        </a>
                      )}
                    </div>

                    {/* Products Items Count Footer */}
                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5 text-slate-400">
                        <Package className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Items:</span>
                        <span className="font-bold text-white bg-slate-800 px-2 py-0.5 rounded text-[11px]">
                          {item?.products?.length || 0} Products
                        </span>
                      </div>

                      {/* Action Button */}
                      {isPending ? (
                        <button
                          type="button"
                          onClick={() => deliveryStatus(item._id, item.orderid)}
                          className="px-4 py-2 rounded-xl 0 font-black text-xs transition-all shadow-md text-white  border border-gray-400/50 flex items-center gap-1.5 cursor-pointer active:scale-95"
                        >
                          <span>Mark Delivered</span>
                        </button>
                      ) :
                        <></>
                      }
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Floating App Refresh Control */}
        <div className="fixed bottom-5 max-w-md w-full px-4 left-1/2 -translate-x-1/2 pointer-events-none z-40">
          <div className="pointer-events-auto flex items-center justify-between bg-slate-900/90 backdrop-blur-lg border border-slate-800 p-2.5 rounded-2xl shadow-2xl">
            <div className="flex items-center gap-2 pl-2">
              <Truck className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-slate-200">
                {duty ? "On Duty Active" : "Off Duty Mode"}
              </span>
            </div>

            <button
              type="button"
              onClick={refreshData}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-all shadow-md flex items-center gap-1.5 cursor-pointer active:scale-95"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refresh Orders</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
