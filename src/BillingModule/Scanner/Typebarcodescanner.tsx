import React, { useState } from "react";
import { useAppDispatch } from "../../redux/store";
import { callbilling } from "../../redux/billing/addproductgetproduct";
import { toggleSearch } from "../../redux/toggleSearch";
import { PiBarcode } from "react-icons/pi";
import { FiX, FiPlus } from "react-icons/fi";

export default function Typebarcodescanner() {
  const dispatch = useAppDispatch();
  const [barcode, setBarcode] = useState("");

  const requestgetproductname = () => {
    if (!barcode.trim()) return;
    dispatch(callbilling(barcode));
    setBarcode("");
  };

  const closethesearch = () => {
    dispatch(toggleSearch());
  };

  return (
    <div className="relative w-[400px] bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 space-y-3 animate-in fade-in zoom-in-95 duration-150">
      <div className="flex justify-between items-center pb-2 border-b border-slate-100">
        <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
          <PiBarcode className="text-teal-600" size={18} />
          <span>Enter Barcode Number</span>
        </div>
        <button
          onClick={closethesearch}
          className="w-7 h-7 rounded-full bg-slate-100 hover:bg-rose-50 text-slate-400 hover:text-rose-600 flex items-center justify-center transition-colors cursor-pointer"
          title="Close Barcode Search"
        >
          <FiX size={15} />
        </button>
      </div>

      <div className="relative flex items-center gap-2">
        <input
          type="text"
          value={barcode}
          placeholder="Scan or type barcode (e.g. 8901234...)"
          onChange={(e) => setBarcode(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && requestgetproductname()}
          autoComplete="off"
          autoFocus
          className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-3 text-xs text-slate-800 placeholder:text-slate-400 outline-none focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all font-mono"
        />

        <button
          onClick={requestgetproductname}
          className="px-4 py-2.5 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-xs font-bold transition-all shadow-md active:scale-95 shrink-0 cursor-pointer flex items-center gap-1"
        >
          <FiPlus size={14} />
          <span>Add</span>
        </button>
      </div>
    </div>
  );
}

