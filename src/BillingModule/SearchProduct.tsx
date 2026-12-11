import React from "react";
import { useAppDispatch } from "../redux/store";
import { activeBarcodeSeach, activeTypeSearch, bartypeSearch } from "../redux/toggleSearch";
import ReactIcons from "../ReactIcons";
import { FiSearch, FiGlobe } from "react-icons/fi";
import { PiBarcode } from "react-icons/pi";
import { FaRegKeyboard } from "react-icons/fa6";

export default function SearchProduct() {
  const dispatch = useAppDispatch();

  const toggleToTypeSearch = () => {
    dispatch(activeTypeSearch());
  };

  const toggleToBarSearch = () => {
    dispatch(activeBarcodeSeach());
  };

  const toggleToTypebar = () => {
    dispatch(bartypeSearch());
  };

  return (
    <div className="flex items-center gap-2">
      {/* Barcode Camera Scanner */}
      <button
        onClick={toggleToBarSearch}
        className="px-3 py-2 bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border border-slate-200 hover:border-emerald-300 rounded-xl transition-all shadow-xs flex items-center gap-1.5 text-xs font-semibold cursor-pointer active:scale-95"
        title="Barcode Camera Scanner (F2)"
      >
        <PiBarcode size={17} className="text-emerald-600" />
        <span className="hidden sm:inline">Scan</span>
      </button>

      {/* Manual Barcode Input */}
      <button
        onClick={toggleToTypebar}
        className="px-3 py-2 bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border border-slate-200 hover:border-emerald-300 rounded-xl transition-all shadow-xs flex items-center gap-1.5 text-xs font-semibold cursor-pointer active:scale-95"
        title="Type Barcode Number"
      >
        <FaRegKeyboard size={15} className="text-teal-600" />
        <span className="hidden sm:inline">Barcode No</span>
      </button>

      {/* Product Name Search */}
      <button
        onClick={toggleToTypeSearch}
        className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition-all shadow-md shadow-emerald-950/10 flex items-center gap-1.5 text-xs font-bold cursor-pointer active:scale-95"
        title="Search Product Name"
      >
        <FiSearch size={15} />
        <span>Search Item</span>
      </button>
    </div>
  );
}
