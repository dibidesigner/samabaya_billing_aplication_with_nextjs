import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import dayjs from "dayjs";
import { fetchDashboardData } from "../redux/dashboardslice/dashboardSlice";
import { staffListFetch } from "../redux/stafflist/staffListSlice";
import { useAppDispatch, useAppSelector } from "../redux/store";
import Orderslist from "../pages/Orderslist";
import RingLoader from "../pages/components/RingLoader";
import {
  FiShoppingBag,
  FiPackage,
  FiUsers,
  FiArrowUpRight,
  FiGlobe,
  FiPlus,
  FiRefreshCw,
  FiCalendar,
} from "react-icons/fi";
import { MdOutlineStorefront } from "react-icons/md";
import StoreOrder from "../pages/StoreOrder";
import DailyStockAlert from "./DailyStockAlert";

function Dashboard() {
  const dispatch = useAppDispatch();

  const {
    totalOrders = 0,
    totalUsers = 0,
    totalProducts = 0,
    staff = 0,
    totalWeightStock = 0,
    totalOpenStock = 0,
    totalOfflineOrder = 0,
    dashboardloading = false,
  } = useAppSelector((state) => state.dashboard) || {};

  useEffect(() => {
    dispatch(staffListFetch());
    dispatch(fetchDashboardData());
  }, [dispatch]);

  const handleRefresh = () => {
    dispatch(fetchDashboardData());
    dispatch(staffListFetch());
  };

  const currentDateFormatted = dayjs().format("dddd, D MMMM YYYY");

  return (
    <div className="w-full min-h-screen space-y-6 ">
      {/* Hero Header Banner */}
      <DailyStockAlert />
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-800 via-green-700 to-teal-700 p-6 sm:p-8 text-white shadow-xl shadow-emerald-950/10">
        {/* Background Decorative Elements */}
        <div className="absolute -top-12 -right-12 w-64 h-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-64 h-64 rounded-full bg-emerald-400/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-2 text-emerald-200 text-xs font-semibold uppercase tracking-wider mb-2">
              <FiCalendar className="text-emerald-300" />
              <span>{currentDateFormatted}</span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse ml-2" />
              <span className="text-emerald-100 font-normal">Live System</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Samabaya Smart Bazar Dashboard
            </h1>
            <p className="text-emerald-100/90 text-sm mt-1 max-w-xl">
              Real-time analytics for online & store sales, product inventory, customer accounts, and order management.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleRefresh}
              className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md text-white text-xs font-medium transition-all flex items-center gap-2 border border-white/10 cursor-pointer shadow-sm active:scale-95"
              title="Refresh Dashboard Stats"
            >
              <FiRefreshCw className="text-sm" />
              <span>Refresh</span>
            </button>

            <Link
              to="/dashboard/addproduct"
              className="px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-semibold text-xs transition-all shadow-md flex items-center gap-2 cursor-pointer active:scale-95"
            >
              <FiPlus className="text-sm stroke-[3]" />
              <span>Add Product</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Metric Cards Grid */}
      {dashboardloading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="h-44 bg-slate-200/80 rounded-2xl animate-pulse flex justify-center items-center"
            >
              <RingLoader size={8} color="border-emerald-600" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* 1. Total Orders Card */}
          <Link
            to="/dashboard/orders"
            className="group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-slate-200/80 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
          >
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/20 group-hover:scale-110 transition-transform duration-300">
                  <FiShoppingBag size={22} />
                </div>
                <div>
                  <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Sales Overview
                  </span>
                  <h3 className="text-base font-bold text-slate-800">
                    Total Orders
                  </h3>
                </div>
              </div>

              <div className="w-8 h-8 rounded-full bg-slate-50 group-hover:bg-emerald-50 text-slate-400 group-hover:text-emerald-600 flex items-center justify-center transition-colors">
                <FiArrowUpRight size={18} />
              </div>
            </div>

            <div className="my-4">
              <div className="text-3xl font-black text-slate-900 tracking-tight">
                {(totalOrders + totalOfflineOrder).toLocaleString()}
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Total orders across online and in-store channels
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg font-semibold">
                <FiGlobe size={13} />
                <span>Online: {totalOrders}</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg font-semibold">
                <MdOutlineStorefront size={14} />
                <span>Store: {totalOfflineOrder}</span>
              </div>
            </div>
          </Link>

          {/* 2. Total Products Card */}
          <Link
            to="/dashboard/products"
            className="group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-slate-200/80 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
          >
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white flex items-center justify-center shadow-md shadow-amber-500/20 group-hover:scale-110 transition-transform duration-300">
                  <FiPackage size={22} />
                </div>
                <div>
                  <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Inventory Status
                  </span>
                  <h3 className="text-base font-bold text-slate-800">
                    Total Products
                  </h3>
                </div>
              </div>

              <div className="w-8 h-8 rounded-full bg-slate-50 group-hover:bg-amber-50 text-slate-400 group-hover:text-amber-600 flex items-center justify-center transition-colors">
                <FiArrowUpRight size={18} />
              </div>
            </div>

            <div className="my-4">
              <div className="text-3xl font-black text-slate-900 tracking-tight">
                {totalProducts.toLocaleString()}
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Active product listings in system catalogue
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1 text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg font-semibold">
                <span>Packet:</span>
                <span className="font-bold">{totalWeightStock} pkts</span>
              </div>
              <div className="flex items-center gap-1 text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg font-semibold">
                <span>Open:</span>
                <span className="font-bold">{totalOpenStock} g</span>
              </div>
            </div>
          </Link>

          {/* 3. Total Users Card */}
          <Link
            to="/dashboard/user"
            className="group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-slate-200/80 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
          >
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20 group-hover:scale-110 transition-transform duration-300">
                  <FiUsers size={22} />
                </div>
                <div>
                  <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Accounts & Team
                  </span>
                  <h3 className="text-base font-bold text-slate-800">
                    Total Users
                  </h3>
                </div>
              </div>

              <div className="w-8 h-8 rounded-full bg-slate-50 group-hover:bg-blue-50 text-slate-400 group-hover:text-blue-600 flex items-center justify-center transition-colors">
                <FiArrowUpRight size={18} />
              </div>
            </div>

            <div className="my-4">
              <div className="text-3xl font-black text-slate-900 tracking-tight">
                {(totalUsers + staff).toLocaleString()}
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Registered customer accounts and staff users
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1 text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg font-semibold">
                <span>Customers:</span>
                <span className="font-bold">{totalUsers}</span>
              </div>
              <div className="flex items-center gap-1 text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg font-semibold">
                <span>Staff:</span>
                <span className="font-bold">{staff}</span>
              </div>
            </div>
          </Link>
        </div>
      )}

      {/* Orders Table Container */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6">
        {/* <Orderslist /> */}
        <StoreOrder />
      </div>
    </div>
  );
}

export default Dashboard;

