import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import imageObj from '../imageObj';
import HeaderLine from '../pages/HeaderLine';
import { useAppSelector } from '../redux/store';
import {
  FiGrid,
  FiBarChart2,
  FiPackage,
  FiShoppingBag,
  FiCreditCard,
  FiLayers,
  FiUsers,
  FiUserCheck,
  FiGlobe,
  FiSettings,
  FiZap,
  FiPlusCircle,
} from 'react-icons/fi';
import { FaServer } from 'react-icons/fa';

const navSections = [
  {
    title: 'MAIN',
    items: [
      { path: '/dashboard', label: 'Dashboard', icon: FiGrid },
      { path: '/dashboard/reports', label: 'Analytics Reports', icon: FiBarChart2 },
    ],
  },
  {
    title: 'STORE & INVENTORY',
    items: [
      { path: '/dashboard/products', label: 'Products Catalogue', icon: FiPackage },
      { path: '/dashboard/orders', label: 'Online Orders', icon: FiShoppingBag },
      { path: '/dashboard/addorders', label: 'Place Order', icon: FiPlusCircle },
      { path: '/dashboard/storesales', label: 'Store Sales', icon: FiCreditCard },
      { path: '/dashboard/categorylist', label: 'Category & Unit', icon: FiLayers },
    ],
  },
  {
    title: 'ADMINISTRATION',
    items: [
      { path: '/dashboard/staffmanagement', label: 'Staff Management', icon: FiUsers },
      { path: '/dashboard/user', label: 'Customer Users', icon: FiUserCheck },
      { path: '/dashboard/websitemanage', label: 'Website Management', icon: FiGlobe },
      { path: '/dashboard/setting', label: 'System Settings', icon: FiSettings },
      { path: '/dashboard/serverhealth', label: 'Server Health', icon: FaServer },
    ],
  },
];

const SidebarLayout = () => {
  const { pathname } = useLocation();
  const { themecolor } = useAppSelector((state) => state.colorToggle) || {};
  const bgColor = themecolor || '#1C352D';

  const isItemActive = (path: string) => {
    if (path === '/dashboard') {
      return pathname === '/dashboard' || pathname === '/dashboard/';
    }
    return pathname.startsWith(path);
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-100">
      {/* Sidebar */}
      <aside
        className="2xl:w-72 lg:w-20 hidden lg:flex flex-col h-full border-r border-slate-700/30 shadow-2xl transition-all duration-300 relative z-20 shrink-0 select-none"
        style={{ backgroundColor: bgColor }}
      >
        {/* Brand Header */}
        <div className="p-4 border-b border-white/10 flex items-center justify-between gap-3 bg-black/15 backdrop-blur-sm">
          <Link
            to="/dashboard"
            className="flex items-center gap-3 overflow-hidden transition-transform hover:scale-[1.02]"
          >
            <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shrink-0 border border-white/20 shadow-sm">
              <img
                src={imageObj.orginallogo || imageObj.logo}
                alt="Samabaya Logo"
                className="w-full h-full object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = imageObj.logo;
                }}
              />
            </div>
            <div className="2xl:flex flex-col hidden">
              <span className="text-sm font-black text-white tracking-wide uppercase">
                Samabaya
              </span>
              <span className='text-[14px] text-white tracking-wider'>Smart Bazar</span>

            </div>
          </Link>

          {/* Quick Sales POS Badge */}
          <Link
            to="/billingmodule"
            className="2xl:flex hidden items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-extrabold text-xs transition-all shadow-md shadow-emerald-950/30 hover:scale-105 active:scale-95 shrink-0"
            title="Open Sales POS Counter"
          >
            <FiZap className="stroke-[3]" size={13} />
            <span>POS Sales</span>
          </Link>
        </div>

        {/* Scrollable Navigation Area */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6 scrollbar-thin scrollbar-thumb-white/20">
          {navSections.map((section, sIdx) => (
            <div key={sIdx} className="space-y-1">
              {/* Section Header */}
              <div className="2xl:block hidden px-3 text-[10px] font-bold text-emerald-200/60 uppercase tracking-widest mb-2">
                {section.title}
              </div>

              {/* Section Links */}
              {section.items.map((item) => {
                const active = isItemActive(item.path);
                const IconComponent = item.icon;

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    title={item.label}
                    className={`group relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${active
                      ? 'bg-gradient-to-r from-emerald-500/30 via-emerald-500/15 to-transparent text-white border-l-4 border-emerald-400 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                      }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110 ${active
                        ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/30'
                        : 'bg-white/5 text-slate-300 group-hover:bg-white/15 group-hover:text-white'
                        }`}
                    >
                      <IconComponent size={17} />
                    </div>

                    <span className="2xl:block hidden truncate tracking-wide">
                      {item.label}
                    </span>

                    {/* Active Indicator Dot for Collapsed View */}
                    {active && (
                      <span className="2xl:hidden absolute right-2 w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Footer Quick Action Card */}
        <div className="p-3 border-t border-white/10 bg-black/20 backdrop-blur-sm">
          <Link
            to="/billingmodule"
            className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95 cursor-pointer"
          >
            <FiZap className="stroke-[3]" size={16} />
            <span className="2xl:inline hidden uppercase tracking-wider">
              Quick Billing POS
            </span>
          </Link>

          <div className="mt-2 2xl:flex hidden items-center justify-between px-1 text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>System Online</span>
            </span>
            <span className="text-[10px] text-emerald-200/50">v2.0</span>
          </div>
        </div>
      </aside>

      {/* Main Workspace Area */}
      <main className="flex-1 h-full overflow-y-auto bg-slate-50 flex flex-col min-w-0">
        <HeaderLine />

        <div className="flex-1 p-4  w-full ">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default SidebarLayout;

