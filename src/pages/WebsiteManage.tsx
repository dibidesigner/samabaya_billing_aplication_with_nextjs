import { useState } from "react";
import Carausel from "./WebsiteManage/Carausel";
import StoreForm from "./WebsiteManage/ContactInformation";
import MobileCarausel from "./WebsiteManage/MobileCarausel";
import { FiMonitor, FiSmartphone, FiShoppingBag, FiGlobe, FiLayers } from "react-icons/fi";

function WebsiteManage() {
  const [activeTab, setActiveTab] = useState<"all" | "desktop" | "mobile" | "info">("all");

  return (
    <div className="w-full p-3 space-y-3">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 rounded-3xl p-6 sm:p-8 text-white shadow-lg border border-slate-800 relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
              <FiGlobe size={13} />
              <span>CMS & Web Management</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Website Content Manager
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl">
              Customize your cooperative store's homepage sliders, mobile application banners, contact information, social links, and branding details.
            </p>
          </div>

          {/* Quick Stats Pill */}
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/10 self-start md:self-auto shrink-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-bold text-sm">
              POS
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-200">Store Website Live</div>
              <div className="text-[11px] text-emerald-400 font-medium">Public Store Catalog Active</div>
            </div>
          </div>
        </div>

        {/* Tab Navigation Dock */}
        <div className="flex items-center gap-2 mt-8 pt-6 border-t border-white/10 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${activeTab === "all"
              ? "bg-white text-slate-900 shadow-md font-bold"
              : "bg-white/5 hover:bg-white/10 text-slate-300"
              }`}
          >
            <FiLayers size={15} />
            <span>All Sections</span>
          </button>

          <button
            onClick={() => setActiveTab("desktop")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${activeTab === "desktop"
              ? "bg-white text-slate-900 shadow-md font-bold"
              : "bg-white/5 hover:bg-white/10 text-slate-300"
              }`}
          >
            <FiMonitor size={15} />
            <span>Desktop Banners</span>
          </button>

          <button
            onClick={() => setActiveTab("mobile")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${activeTab === "mobile"
              ? "bg-white text-slate-900 shadow-md font-bold"
              : "bg-white/5 hover:bg-white/10 text-slate-300"
              }`}
          >
            <FiSmartphone size={15} />
            <span>Mobile Banners</span>
          </button>

          <button
            onClick={() => setActiveTab("info")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${activeTab === "info"
              ? "bg-white text-slate-900 shadow-md font-bold"
              : "bg-white/5 hover:bg-white/10 text-slate-300"
              }`}
          >
            <FiShoppingBag size={15} />
            <span>Store Information</span>
          </button>
        </div>
      </div>

      {/* Main Content View */}
      <div className="space-y-6">
        {(activeTab === "all" || activeTab === "desktop") && <Carausel />}
        {(activeTab === "all" || activeTab === "mobile") && <MobileCarausel />}
        {(activeTab === "all" || activeTab === "info") && <StoreForm />}
      </div>
    </div>
  );
}

export default WebsiteManage;
