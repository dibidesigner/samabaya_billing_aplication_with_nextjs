import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppSelector } from "../redux/store";
import imageObj from "../imageObj";
import {
  ArrowLeft,
  User,
  Phone,
  MapPin,
  Truck,
  Star,
  Package,
  Wallet,
  LogOut,
  Edit3,
  ChevronRight,
  LayoutDashboard,
  Lock,
  CheckCircle2,
  ShieldCheck
} from "lucide-react";
import axiosInstance from "../apiinstance/apiUrl";

export default function Profilepage() {
  const navigate = useNavigate();

  // Redux token state for user details
  const { token } = useAppSelector((state) => state.tokenSlice) || {};
  const user = token?.logeduser;

  // Redux agent data slice for statistics if available
  const { agentresponsedata } = useAppSelector(
    (state) => state.agentdataslice
  ) || {
    agentresponsedata: { totalorder: 245, delivered: 228 }
  };

  const logoutFunction = async () => {
    try {
      await axiosInstance.post("/authentication/logout");
    } catch (error) {

    } finally {
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center justify-start antialiased font-sans">
      {/* Mobile App Shell Container */}
      <div className="w-full max-w-md bg-slate-950 min-h-screen shadow-2xl relative pb-28 flex flex-col border-x border-slate-800">

        {/* Top Sticky Header Bar */}
        <div className="bg-slate-900/90 border-b border-slate-800 p-4 sticky top-0 z-30 backdrop-blur-md flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate("/deliveryscreen")}
            className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
            title="Back to Dashboard"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <h1 className="text-sm font-bold text-white tracking-wide uppercase">
            Partner Profile
          </h1>

          <Link
            to="/editprofile"
            className="p-2 rounded-xl bg-slate-800 text-emerald-400 hover:bg-slate-700 transition-colors"
            title="Edit Profile"
          >
            <Edit3 className="w-5 h-5" />
          </Link>
        </div>

        <div className="p-4 space-y-4 flex-1">
          {/* Executive Profile Card */}
          <div className="bg-gradient-to-b from-slate-900 to-slate-900/80 rounded-2xl p-6 border border-slate-800 text-center flex flex-col items-center relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-44 h-44 rounded-full bg-emerald-500/15 blur-2xl pointer-events-none" />

            <div className="relative mb-3">
              <div className="w-24 h-24 rounded-full border-4 border-emerald-500/80 overflow-hidden shadow-xl bg-slate-800">
                <img
                  src={user?.profileImage || "https://i.pravatar.cc/200"}
                  alt="Delivery Partner"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = imageObj.maleimage;
                  }}
                />
              </div>
              <span className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-400 border-2 border-slate-950 rounded-full" />
            </div>

            <h2 className="text-lg font-bold text-white leading-tight">
              {user?.fullname || "Rajesh Kumar"}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Delivery Executive
            </p>

            <div className="mt-3 flex items-center gap-2">
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full text-xs font-mono font-semibold">
                ID: DEL-10245
              </span>
              <span className="px-2.5 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full text-xs font-bold flex items-center gap-1">
                <Star className="w-3 h-3 text-amber-400 fill-amber-400" /> 4.9
              </span>
            </div>
          </div>

          {/* Quick Contact & Info Details */}
          <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 space-y-3">
            <div className="flex items-center gap-3 text-xs">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
                <Phone className="w-4 h-4" />
              </div>
              <div className="overflow-hidden">
                <span className="text-[10px] text-slate-500 font-semibold uppercase block">Phone Number</span>
                <span className="font-semibold text-white font-mono">
                  {user?.mobile || "+91 98765 43210"}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs pt-2 border-t border-slate-800/80">
              <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center shrink-0 border border-indigo-500/20">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="overflow-hidden">
                <span className="text-[10px] text-slate-500 font-semibold uppercase block">Assigned Zone</span>
                <span className="font-semibold text-white">
                  {user?.address || "Bhubaneswar, Odisha"}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs pt-2 border-t border-slate-800/80">
              <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0 border border-purple-500/20">
                <Truck className="w-4 h-4" />
              </div>
              <div className="overflow-hidden">
                <span className="text-[10px] text-slate-500 font-semibold uppercase block">Vehicle Info</span>
                <span className="font-semibold text-white">
                  Bike Delivery Partner (OD02AB1234)
                </span>
              </div>
            </div>
          </div>

          {/* Statistics Grid */}
          <div className="grid grid-cols-2 gap-3">
            {/* Total Completed Orders */}
            <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 flex flex-col justify-between">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold">
                <Package className="w-4 h-4" />
                <span>Total Orders</span>
              </div>
              <div className="mt-3">
                <span className="text-2xl font-black text-white">
                  {agentresponsedata?.delivered || 245}
                </span>
                <span className="text-[10px] text-slate-400 block mt-0.5">Completed</span>
              </div>
            </div>

            {/* Today's Earning */}
            <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 flex flex-col justify-between">
              <div className="flex items-center gap-2 text-blue-400 text-xs font-semibold">
                <Wallet className="w-4 h-4" />
                <span>Today's Earning</span>
              </div>
              <div className="mt-3">
                <span className="text-2xl font-black text-white">₹1,250</span>
                <span className="text-[10px] text-emerald-400 mt-0.5 flex items-center gap-0.5">
                  <CheckCircle2 className="w-3 h-3 inline" /> Payout Ready
                </span>
              </div>
            </div>
          </div>

          {/* Action Menu List */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden divide-y divide-slate-800/80">
            {/* Dashboard Link */}
            <button
              type="button"
              onClick={() => navigate("/deliveryscreen")}
              className="w-full px-4 py-3.5 flex items-center justify-between text-xs font-bold text-slate-200 hover:bg-slate-800/60 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                  <LayoutDashboard className="w-4 h-4" />
                </div>
                <span>Delivery Dashboard</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </button>

            {/* Edit Profile Link */}
            <Link
              to="/editprofile"
              className="w-full px-4 py-3.5 flex items-center justify-between text-xs font-bold text-slate-200 hover:bg-slate-800/60 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                  <Edit3 className="w-4 h-4" />
                </div>
                <span>Edit Profile Information</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </Link>

            {/* Change Password Link */}
            <Link
              to="/editprofile"
              className="w-full px-4 py-3.5 flex items-center justify-between text-xs font-bold text-slate-200 hover:bg-slate-800/60 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                  <Lock className="w-4 h-4" />
                </div>
                <span>Security & Password</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </Link>

            {/* Logout Action */}
            <button
              type="button"
              onClick={logoutFunction}
              className="w-full px-4 py-3.5 flex items-center justify-between text-xs font-bold text-red-400 hover:bg-red-950/30 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center">
                  <LogOut className="w-4 h-4" />
                </div>
                <span>Log Out Account</span>
              </div>
              <ChevronRight className="w-4 h-4 text-red-500/60" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}