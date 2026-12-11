import React, { forwardRef, useEffect, useState } from "react";
import imageObj from "../imageObj";
import axiosInstance from "../apiinstance/apiUrl";
import Apilist from "../apiinstance/Apilist";
import { itemType, productType, InstallPrintProps } from "./BillType";
import { toast } from "react-toastify";

const BillPreview = forwardRef<HTMLDivElement, InstallPrintProps>(({ orderid }, ref) => {
  const [items, setItems] = useState<itemType | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const apiCall = async () => {
      try {
        setLoading(true);
        const response = await axiosInstance.post(
          Apilist.billprint,
          orderid
        );

        setItems(response?.data?.data || null);
      } catch (error) {
        toast.error("Failed to load receipt details");
      } finally {
        setLoading(false);
      }
    };

    if (orderid) {
      apiCall();
    } else {
      setLoading(false);
    }
  }, [orderid]);

  if (loading) {
    return (
      <div ref={ref} className="w-[300px] mx-auto bg-white p-4 font-mono text-xs text-center space-y-3 shadow-sm border border-slate-200">
        <div className="animate-pulse flex flex-col items-center gap-2 py-6 text-slate-400">
          <div className="w-12 h-12 bg-slate-200 rounded-full" />
          <div className="h-4 w-36 bg-slate-200 rounded" />
          <div className="h-3 w-28 bg-slate-100 rounded" />
          <p className="text-[11px] text-slate-400">Generating Receipt...</p>
        </div>
      </div>
    );
  }

  if (!items) return null;

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "-";
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;
    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const calculatedTotal =
    items?.totalPrice ||
    items?.product?.reduce(
      (sum, item) => sum + (item.productPrice * item.quantity || 0),
      0
    ) || 0;

  return (
    <div
      ref={ref}
      className="w-[300px] mx-auto bg-white p-4 font-mono text-xs text-slate-900 select-none shadow-sm border border-slate-200"
      style={{ fontFamily: "'Courier New', Courier, monospace" }}
    >
      {/* Header Logo & Store Title */}
      <div className="flex flex-col items-center text-center space-y-1">
        <img
          src={imageObj.dummylogo}
          alt="Store Logo"
          className="w-14 h-14 object-contain mb-1"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
        <h1 className="text-sm font-black uppercase tracking-wider text-slate-900">
          Samabaya Smart Bazar
        </h1>
        <p className="text-[10px] font-bold text-slate-700 uppercase">
          Sisupalgarh Cooperative Society
        </p>
        <p className="text-[9px] text-slate-500">
          Sisupalgarh, Bhubaneswar, Odisha
        </p>
      </div>

      {/* Dashed Separator */}
      <div className="border-b border-dashed border-slate-400 my-2.5" />

      {/* Invoice Info */}
      <div className="space-y-1 text-[11px]">
        <div className="flex justify-between">
          <span className="text-slate-600">Date:</span>
          <span className="font-semibold text-slate-900">{formatDate(items?.createdAt)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-600">Invoice:</span>
          <span className="font-bold text-slate-900 font-mono break-all">{items?._id || orderid}</span>
        </div>
        {items?.billingProcessby && (
          <div className="flex justify-between">
            <span className="text-slate-600">Billed By:</span>
            <span className="font-semibold text-slate-900">{items.billingProcessby}</span>
          </div>
        )}
      </div>

      {/* Dashed Separator */}
      <div className="border-b border-dashed border-slate-400 my-2.5" />

      {/* Items Table */}
      <table className="w-full text-[11px] text-left">
        <thead>
          <tr className="border-b border-slate-900 font-bold uppercase">
            <th className="py-1 text-left w-[42%]">Item</th>
            <th className="py-1 text-right w-[20%]">Price</th>
            <th className="py-1 text-center w-[16%]">Qty</th>
            <th className="py-1 text-right w-[22%]">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {items?.product?.map((item: productType, index: number) => {
            const lineTotal = item.totalPrice || (item.productPrice * item.quantity);
            return (
              <tr key={index} className="py-1">
                <td className="py-1.5 text-left font-medium leading-tight break-words pr-1">
                  {item?.product?.productName || "Product Item"}
                </td>
                <td className="py-1.5 text-right font-mono">
                  ₹{item?.productPrice?.toFixed(2) || "0.00"}
                </td>
                <td className="py-1.5 text-center font-bold">
                  {item?.quantity || 1}
                </td>
                <td className="py-1.5 text-right font-bold font-mono">
                  ₹{lineTotal?.toFixed(2) || "0.00"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Dashed Separator */}
      <div className="border-b border-dashed border-slate-400 my-2.5" />

      {/* Totals Section */}
      <div className="space-y-1.5 text-xs">
        <div className="flex justify-between font-bold text-slate-800">
          <span>Items Count:</span>
          <span>{items?.product?.length || 0}</span>
        </div>
        <div className="flex justify-between items-center text-sm font-black text-slate-900 border-t-2 border-b-2 border-slate-900 py-1.5">
          <span>TOTAL AMOUNT:</span>
          <span className="text-base font-mono">₹{calculatedTotal.toFixed(2)}</span>
        </div>
      </div>

      {/* Footer Message */}
      <div className="text-center mt-3 pt-2 border-t border-dashed border-slate-300 space-y-1">
        <p className="text-[11px] font-bold text-slate-800 uppercase tracking-wide">
          *** THANK YOU VISIT AGAIN ***
        </p>
        <p className="text-[9px] text-slate-500">
          Software by Samabaya Smart Bazar
        </p>
      </div>
    </div>
  );
});

export default BillPreview;