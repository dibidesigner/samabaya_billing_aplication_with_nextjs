import React, { useEffect, useCallback, useState } from "react";
import SearchProduct from "./SearchProduct";
import { useLiveDateTime } from "./DateTime";
import { useAppDispatch, useAppSelector } from "../redux/store";
import { IoSearchSharp } from "react-icons/io5";
import { toast } from "react-toastify";
import {
  removeProductFromBilling,
  clearBillingData,
  quantityIncrement,
  quantityDecrement,
  setWeight,
  addDiscount,
} from "../redux/billing/addproductgetproduct";
import imageObj from "../imageObj";
import { GoScreenFull, GoScreenNormal } from "react-icons/go";
import BillingScanner from "./Scanner/BarcodeScanner";
import TypeSearch from "./TypeSearch";
import ScanningAnimation from "./ScanningAnimation";
import { toggleSearch } from "../redux/toggleSearch";
import SuccessAnimation from "./SuccessAnimation";
import { Link, useNavigate } from "react-router-dom";
import Typebarcodescanner from "./Scanner/Typebarcodescanner";
import axiosInstance from "../apiinstance/apiUrl";
import Apilist from "../apiinstance/Apilist";
import { useLogout } from "../hooks/logout";
import {
  FiMinus,
  FiPlus,
  FiTrash2,
  FiUser,
  FiClock,
  FiCheckCircle,
  FiPrinter,
  FiX,
  FiPackage,
  FiLogOut,
  FiDollarSign,
  FiPlusCircle,
  FiShoppingCart,
} from "react-icons/fi";
import { FaRupeeSign } from "react-icons/fa";


type ProductType = {
  _id?: string;
  imageBase641?: string;
  barcode?: number;
  availability?: boolean;
  productName?: string;
  productType?: string;
  productCategory?: string;
  quantity?: number;
  productUnit?: number | string;
  price?: number;
  stock?: number;
};

type CustomerDetailsType = {
  fullname?: string;
};

export default function BillingBase() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const logout = useLogout();
  const { time12h, date } = useLiveDateTime();

  const [product, setProduct] = useState<ProductType>({});
  const [customerDetails, setCustomerDetails] = useState<CustomerDetailsType>({});
  const [buyerName, setBuyerName] = useState("");
  const [buyerMo, setBuyerMo] = useState("");
  const [clientMoney, setClientMoney] = useState("");
  const [returnAmount, setReturnAmount] = useState(0);
  const [calculate, setCalculate] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [QRCode, setQRCode] = useState(false);
  const [scan, setScan] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [weightPopup, setWeightPopup] = useState(false);

  const { token } = useAppSelector((state) => state.tokenSlice) || {};
  const { barcodeSearch } = useAppSelector((state) => state.SearchSwitch) || {};
  const [recentbillid, setRecentBillId] = useState("");
  const [weightQty, setWeightQty] = useState(0);

  const [weightSet, setWeightSet] = useState({
    productid: "",
    productPrice: 0,
    billSlNo: 0,
    stock: 0,
  });

  useEffect(() => {
    setBuyerName(customerDetails?.fullname || "");
  }, [customerDetails]);

  useEffect(() => {
    setReturnAmount(Number(clientMoney) - Number(totalGlobalPrice));
  }, [clientMoney]);

  const handleF2Press = useCallback((event: KeyboardEvent) => {
    if (event.key === "F2") {
      event.preventDefault();
      setScan((prev) => !prev);
    }
    if (event.key === "Escape") {
      event.preventDefault();
      cancelBilling();
    }
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", handleF2Press);
    return () => {
      window.removeEventListener("keydown", handleF2Press);
    };
  }, [handleF2Press]);

  const { billingdata = [], totalGlobalPrice = 0 } = useAppSelector(
    (state) => state.billingsearchdata
  ) || {};

  const ChangeWeight = (
    id: string,
    price: number,
    slno: number,
    stock: number
  ) => {
    setWeightSet({
      productid: id,
      productPrice: price,
      billSlNo: slno,
      stock: stock,
    });
    setWeightPopup(true);
  };

  const viewProduct = async (itemid: any) => {
    try {
      if (!itemid) return;
      const { data } = await axiosInstance.post(`${Apilist.singleProduct}`, itemid);
      setProduct(data?.singleoproduct);
    } catch (error) {
      toast.error("Internal Error, please try later....");
    }
  };

  const getCustomerInformation = async () => {
    try {
      if (!buyerMo) {
        toast.error("Please enter mobile no");
        return;
      }
      const res = await axiosInstance.post(Apilist.customerinformation, buyerMo);
      setCustomerDetails(res?.data?.customerinformation);
    } catch (error: unknown) {
      toast.error("Details Not Found");
    }
  };

  const handleRemoveProduct = (productId: string) => {
    dispatch(removeProductFromBilling(productId));
  };

  const cancelBilling = () => {
    dispatch(clearBillingData());
    setCustomerDetails({});
    setProduct({});
    setBuyerMo("");
    setBuyerName("");
  };

  const handleFullScreen = () => {
    const element = document.documentElement;
    if (!document.fullscreenElement) {
      element.requestFullscreen().catch(() => {
        toast.error("Failed to fullscreen Mode");
      });
      setFullscreen(true);
    } else {
      document.exitFullscreen();
      setFullscreen(false);
    }
  };

  const adddiscount = (itemid: string, discount: number) => {
    if (discount > 100) {
      toast.error("Please Provide number between 1-100");
      return;
    }
    dispatch(addDiscount({ itemid, discount }));
  };

  const CashBillNow = async () => {
    if (!billingdata || billingdata.length === 0) {
      toast.error("Cart is empty! Please add products before confirming bill.");
      return;
    }

    try {
      const billby = token?.logeduser?.fullname || "Admin";
      const customerinformation = {
        buyerName: buyerName.trim() || "Non Provided",
        buyerMo: buyerMo.trim() || "N/A",
        billby,
        billingdata,
        totalMoney: totalGlobalPrice,
      };

      const recentbill = await axiosInstance.post(
        Apilist.offlineorder,
        customerinformation
      );

      if (recentbill?.data?.offlineorderstatus?._id) {
        const newBillId = recentbill.data.offlineorderstatus._id;
        setRecentBillId(newBillId);
        setCalculate(false);
        setOrderSuccess(true);
      } else {
        toast.error(recentbill?.data?.message || "Something went wrong with billing");
      }
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message || "Failed to confirm billing. Please try again."
      );
    }
  };

  const WeightChange = () => {
    const qtyGram = Number(weightQty);
    if (!qtyGram || qtyGram <= 0) {
      toast.error("Enter valid weight");
      return;
    }
    if (weightQty > weightSet.stock) {
      toast.error("Stock not available");
      return;
    }

    dispatch(
      setWeight({
        itemid: weightSet.productid,
        weight: qtyGram,
      })
    );
    setWeightPopup(false);
  };

  const printBill = async (id: string) => {
    try {
      const res = await axiosInstance.post(
        Apilist.billinglist,
        { id },
        { responseType: "blob" }
      );

      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const printWindow = window.open(url);

      if (printWindow) {
        printWindow.onload = () => {
          printWindow.focus();
          printWindow.print();
        };
      }

      setOrderSuccess(false);
      cancelBilling();
    } catch (error) {
      toast.error("Failed to Print Bill");
    }
  };

  return (
    <div className="w-full h-screen flex flex-col bg-slate-100 text-slate-800 relative overflow-hidden select-none font-sans">
      {/* -------------------- OVERLAYS & MODALS -------------------- */}



      {/* Barcode Camera Scanner Modal */}
      {barcodeSearch === "barcode" && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex justify-center items-center">
          <div className="bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 relative flex flex-col items-center gap-4 animate-in fade-in zoom-in-95 duration-150">
            <BillingScanner />
            <div className="w-[450px] flex flex-col items-center gap-3">
              <ScanningAnimation width="w-80" height="h-14" />
              <p className="text-xs font-semibold text-slate-500">Scan product barcode using camera...</p>
            </div>
            <button
              onClick={() => dispatch(toggleSearch())}
              className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-lg hover:bg-rose-700 transition-colors cursor-pointer"
            >
              <FiX size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Product Name Search Modal */}
      {barcodeSearch === "typesearch" && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex justify-center items-center">
          <TypeSearch />
        </div>
      )}

      {/* Manual Barcode Input Modal */}
      {barcodeSearch === "bartypesearch" && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex justify-center items-center">
          <Typebarcodescanner />
        </div>
      )}

      {/* Set Weight Gram Popup */}
      {weightPopup && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex justify-center items-center">
          <div className="bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 w-80 relative flex flex-col items-center gap-4 animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={() => setWeightPopup(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
            >
              <FiX size={18} />
            </button>

            <div className="w-full text-left">
              <h3 className="font-bold text-slate-800 text-sm">Set Product Weight</h3>
              <p className="text-[11px] text-slate-400">Enter quantity in grams (gm)</p>
            </div>

            <div className="w-full">
              <input
                type="number"
                placeholder="Weight in grams (e.g. 500)"
                className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl px-4 text-xs font-semibold text-slate-800 placeholder:text-slate-400 outline-none focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                onChange={(e) => setWeightQty(Number(e.target.value))}
                autoFocus
              />
            </div>

            <button
              onClick={WeightChange}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md transition-all active:scale-95 cursor-pointer"
            >
              Confirm Weight
            </button>
          </div>
        </div>
      )}

      {/* Order Success Popup */}
      {orderSuccess && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex justify-center items-center">
          <div className="bg-white rounded-3xl p-8 shadow-2xl border border-slate-200 w-[450px] flex flex-col items-center text-center space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <SuccessAnimation />

            <div>
              <h3 className="text-lg font-bold text-slate-800">Order Completed Successfully!</h3>
              <p className="text-xs text-slate-400">Transaction recorded in billing system</p>
            </div>

            <div className="text-3xl font-black text-emerald-600 bg-emerald-50 border border-emerald-200 px-6 py-2 rounded-2xl">
              ₹{totalGlobalPrice.toLocaleString("en-IN")}/-
            </div>

            <div className="flex items-center gap-4 pt-2">
              <button
                onClick={() => {
                  setOrderSuccess(false);
                  cancelBilling();
                }}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <FiPlusCircle size={15} />
                <span>New Bill</span>
              </button>

              <button
                onClick={() => printBill(recentbillid)}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
              >
                <FiPrinter size={15} />
                <span>Print Bill</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cash Calculator / Change Return Modal */}
      {calculate && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex justify-center items-center">
          <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-2xl border border-slate-800 w-[460px] space-y-5 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2 font-bold text-sm text-emerald-400">
                <FaRupeeSign size={18} />
                <span>Cash Payment & Change Calculator</span>
              </div>
              <button
                onClick={() => setCalculate(false)}
                className="text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <FiX size={18} />
              </button>
            </div>

            <div className="bg-slate-800/80 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>Cash Received:</span>
                <input
                  type="text"
                  placeholder="00.00"
                  value={clientMoney}
                  onChange={(e) => setClientMoney(e.target.value)}
                  className="w-32 bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-right font-bold text-sm text-emerald-300 outline-none focus:border-emerald-500"
                  autoFocus
                />
              </div>

              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>Total Payable Amount:</span>
                <span className="font-bold text-slate-100">₹{totalGlobalPrice}.00/-</span>
              </div>

              <div className="pt-2 border-t border-slate-700 flex items-center justify-between text-sm font-bold">
                <span className="text-amber-300">Change Return to Customer:</span>
                <span className="text-xl font-black text-emerald-400">
                  ₹{returnAmount > 0 ? returnAmount : 0}.00/-
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setCalculate(false)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs rounded-xl transition-all cursor-pointer"
              >
                Close
              </button>

              <button
                onClick={CashBillNow}
                className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs rounded-xl shadow-lg transition-all active:scale-95 cursor-pointer"
              >
                Sale Now & Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Manual Scanning Input Placeholder */}
      {scan && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex justify-center items-center">
          <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-2xl border border-slate-800 space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Manual Barcode Keyer</h3>
            <input
              type="text"
              placeholder="XX X XX XXXX XX"
              className="bg-white text-slate-900 w-80 h-11 rounded-xl px-4 font-mono text-sm outline-none focus:ring-2 focus:ring-emerald-500"
              autoFocus
            />
          </div>
        </div>
      )}

      {/* QR Code Popup */}
      {QRCode && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex justify-center items-center">
          <div className="bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 flex flex-col items-center gap-4">
            <img src={imageObj.qrcode} alt="QR Code" className="w-64 h-64 object-contain" />
            <button
              onClick={() => setQRCode(false)}
              className="px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-all cursor-pointer"
            >
              Close QR Code
            </button>
          </div>
        </div>
      )}

      {/* -------------------- 1. TOP DARK POS HEADER BAR -------------------- */}
      <header className="w-full bg-slate-900 text-white px-4 py-2.5 flex items-center justify-between shadow-lg border-b border-slate-800 text-xs shrink-0">
        <div className="flex items-center gap-6">
          {/* Customer Name Input */}
          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-medium hidden md:inline">Customer:</span>
            <input
              type="text"
              placeholder="Enter Customer Name"
              value={buyerName || ""}
              onChange={(e) => setBuyerName(e.target.value)}
              className="w-44 sm:w-52 h-8 bg-slate-800 border border-slate-700 rounded-lg px-3 text-xs text-white placeholder:text-slate-500 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            />
          </div>

          {/* Customer Mobile Input & Search Button */}
          <div className="flex items-center gap-1.5 relative">
            <span className="text-slate-400 font-medium hidden md:inline">Mobile:</span>
            <div className="flex items-center">
              <input
                type="text"
                placeholder="Enter Mobile No"
                value={buyerMo}
                onChange={(e) => setBuyerMo(e.target.value)}
                className="w-36 sm:w-44 h-8 bg-slate-800 border border-slate-700 rounded-l-lg px-3 text-xs text-white placeholder:text-slate-500 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
              />
              <button
                onClick={getCustomerInformation}
                className="h-8 px-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-r-lg transition-colors cursor-pointer flex items-center justify-center"
                title="Search Customer Info"
              >
                <IoSearchSharp size={15} />
              </button>
            </div>
          </div>

          {/* Customer Badges */}
          <div className="hidden lg:flex items-center gap-3 border-l border-slate-800 pl-4 text-slate-400">
            <div className="flex items-center gap-1">
              <span>Type:</span>
              <span className="font-semibold text-emerald-400 bg-emerald-500/15 px-2 py-0.5 rounded-md text-[11px]">Regular</span>
            </div>
            <div className="flex items-center gap-1">
              <span>Member:</span>
              <span className="font-semibold text-emerald-400 bg-emerald-500/15 px-2 py-0.5 rounded-md text-[11px]">Yes</span>
            </div>
          </div>
        </div>

        {/* Live Date, Time, Cashier Info, Fullscreen */}
        <div className="flex items-center gap-5">
          <div className="hidden xl:flex items-center gap-1.5 text-slate-400">
            <FiClock className="text-emerald-400" size={13} />
            <span className="font-semibold text-slate-200">{date}, {time12h}</span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 text-slate-400 border-l border-slate-800 pl-4">
            <FiUser className="text-emerald-400" size={13} />
            <span className="font-semibold text-slate-200">{token?.logeduser?.fullname || "Cashier"}</span>
          </div>

          <button
            onClick={handleFullScreen}
            className="p-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
            title="Toggle Fullscreen"
          >
            {fullscreen ? <GoScreenNormal size={16} /> : <GoScreenFull size={16} />}
          </button>
        </div>
      </header>

      {/* -------------------- 2. SECONDARY ACTION BAR -------------------- */}
      <div className="w-full bg-white border-b border-slate-200/80 px-4 py-2.5 flex items-center justify-between shadow-xs shrink-0">
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3">
          <Link to="/dashboard" className="flex items-center gap-2">
            <img src={imageObj.cutlogo || imageObj.logo} className="h-9 w-auto object-contain" alt="Logo" />
            <div className="hidden sm:flex flex-col">
              <span className="text-xs font-black text-slate-800 tracking-wider uppercase">POS Billing Terminal</span>
              <span className="text-[10px] text-emerald-600 font-bold uppercase">Samabaya Smart Bazar</span>
            </div>
          </Link>
        </div>

        {/* Middle Action Controls */}
        <div className="flex items-center gap-3">
          {/* Cancel Billing (Esc) */}
          <button
            onClick={cancelBilling}
            className="px-3.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-semibold text-xs rounded-xl transition-all flex items-center gap-1.5 cursor-pointer shadow-xs active:scale-95"
          >
            <span>Cancel</span>
            <kbd className="px-1.5 py-0.5 bg-white border border-rose-200 rounded text-[10px] text-rose-800 font-mono">Esc</kbd>
          </button>


          {/* Search Product Controls Component */}
          <SearchProduct />
          {/* New Bill Button */}
          <button
            onClick={cancelBilling}
            className={`px-3.5 py-1.5 bg-indigo-50  ${billingdata.length === 0 ? "text-gray-400 cursor-not-allowed hidden" : "text-indigo-700 cursor-pointer active:scale-9 hover:bg-indigo-100  hover:text-indigo-700"}  border border-indigo-200 font-semibold text-xs rounded-xl transition-all flex items-center gap-1.5  shadow-xs `}
          >
            <FiPlusCircle size={14} />
            <span>New Bill</span>
          </button>

        </div>

        {/* Dashboard & Logout Links */}
        <div className="flex items-center gap-4">
          <Link
            to="/dashboard"
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 transition-colors cursor-pointer hidden md:inline"
          >
            Go to Dashboard
          </Link>

          <button
            onClick={logout}
            className="flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-700 transition-colors cursor-pointer"
          >
            <FiLogOut size={14} />
            <span className="hidden sm:inline">Logout</span>
          </button>

        </div>

      </div>

      {/* -------------------- 3. MAIN WORKSPACE (TABLE + DETAILS) -------------------- */}
      <div className="flex-1 p-3 grid grid-cols-12 gap-3 min-h-0 overflow-hidden">
        {/* Left Column: Products Table */}
        <div
          className="col-span-12 lg:col-span-9 2xl:col-span-10 bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col h-full relative"
          onClick={() => setProduct({})}
        >
          <div className="flex-1 overflow-y-auto relative scrollbar-thin scrollbar-thumb-slate-200">
            <table className="w-full text-xs text-left text-slate-600">
              <thead className="sticky top-0 z-10 text-white bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 font-bold uppercase tracking-wider text-[11px] shadow-sm">
                <tr>
                  <th scope="col" className="p-3 text-center w-10">#</th>
                  <th scope="col" className="px-4 py-3">Barcode</th>
                  <th scope="col" className="px-4 py-3">Product Name</th>
                  <th scope="col" className="px-4 py-3 text-center">Stock</th>
                  <th scope="col" className="px-4 py-3">Unit</th>
                  <th scope="col" className="px-4 py-3 text-right">Price (₹)</th>
                  <th scope="col" className="px-4 py-3 text-center">Qty / Weight</th>
                  <th scope="col" className="px-4 py-3 text-center">Discount (%)</th>
                  <th scope="col" className="px-4 py-3 text-right">Total (₹)</th>
                  <th scope="col" className="px-4 py-3 text-center">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {billingdata.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="py-20 text-center text-slate-400">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <FiShoppingCart size={32} className="text-slate-300" />
                        <span className="font-semibold text-slate-600">No items added to billing cart</span>
                        <span className="text-xs text-slate-400">Use scanner or search button above to add products</span>
                      </div>
                    </td>
                  </tr>
                ) : (
                  billingdata.map((item: any, index: number) => {
                    const isSelected = item?._id === product._id;
                    const baseTotal =
                      item.productType === "open" || item.productType === ""
                        ? (item.price / 1000) * (item.weightQty || 0)
                        : item.price * (item.cartQuantity || 0);
                    const discountAmount = ((item.discount || 0) / 100) * baseTotal;
                    const finalItemTotal = baseTotal - discountAmount;

                    return (
                      <tr
                        key={item._id || index}
                        className={`transition-colors text-xs ${isSelected
                          ? "bg-emerald-50/90 border-l-4 border-emerald-500 font-medium"
                          : index % 2 === 0
                            ? "bg-white"
                            : "bg-slate-50/60"
                          } hover:bg-emerald-50/50`}
                      >
                        <td className="p-3 text-center font-semibold text-slate-400">{index + 1}</td>

                        <td
                          onClick={() => viewProduct(item?._id)}
                          className="px-4 py-2.5 font-semibold text-slate-800 hover:text-emerald-700 cursor-pointer"
                        >
                          {item?.barcode ? (
                            <span className="font-mono bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200">{item.barcode}</span>
                          ) : (
                            <span className="text-slate-400 font-normal italic">N/A</span>
                          )}
                        </td>

                        <td
                          className="px-4 py-2.5 font-bold text-slate-800 hover:text-emerald-700 cursor-pointer"
                          onClick={() => viewProduct(item?._id)}
                        >
                          {item?.productName}
                        </td>

                        <td className="px-4 py-2.5 text-center font-bold text-rose-600">
                          <span className="bg-rose-50 text-rose-700 border border-rose-200 px-2 py-0.5 rounded-full text-[11px]">
                            {item?.stock}
                          </span>
                        </td>

                        <td className="px-4 py-2.5 font-semibold text-slate-600">
                          {item.productType === "open" ? (
                            "Open / Weight"
                          ) : (
                            <span>{item?.quantity} {item?.productUnit}</span>
                          )}
                        </td>

                        <td className="px-4 py-2.5 text-right font-semibold text-slate-700">
                          ₹{(item.price || 0).toFixed(2)}
                        </td>

                        <td className="px-4 py-2.5 text-center">
                          {item.productType === "open" || item.productType === "" ? (
                            <div className="flex items-center justify-center gap-2">
                              <span className="font-bold text-slate-800">{item.weightQty || 0} gm</span>
                              <button
                                onClick={() => ChangeWeight(item._id, item.price, index + 1, item.stock)}
                                className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-lg text-[11px] font-bold transition-all cursor-pointer"
                              >
                                Set Weight
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center justify-center gap-3">
                              <button
                                onClick={() => dispatch(quantityDecrement(item._id))}
                                className="w-6 h-6 rounded-md bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-700 flex items-center justify-center transition-colors cursor-pointer"
                              >
                                <FiMinus size={12} />
                              </button>
                              <span className="font-bold text-slate-900 w-5 text-center">{item.cartQuantity}</span>
                              <button
                                onClick={() => dispatch(quantityIncrement(item._id))}
                                className="w-6 h-6 rounded-md bg-slate-100 hover:bg-emerald-100 text-slate-600 hover:text-emerald-700 flex items-center justify-center transition-colors cursor-pointer"
                              >
                                <FiPlus size={12} />
                              </button>
                            </div>
                          )}
                        </td>

                        <td className="px-4 py-2.5 text-center">
                          <input
                            type="number"
                            min="0"
                            max="100"
                            placeholder="0%"
                            value={item.discount || ""}
                            onChange={(e) => adddiscount(item._id, Number(e.target.value))}
                            className="w-16 h-7 bg-white border border-slate-200 focus:border-emerald-500 rounded-lg px-2 text-center font-semibold text-xs outline-none"
                          />
                        </td>

                        <td className="px-4 py-2.5 text-right font-black text-emerald-700 text-sm">
                          ₹{finalItemTotal.toFixed(2)}
                        </td>

                        <td className="px-4 py-2.5 text-center">
                          <button
                            onClick={() => handleRemoveProduct(item._id)}
                            className="p-1.5 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                            title="Remove Product"
                          >
                            <FiTrash2 size={15} />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Selected Product Details */}
        <div className="col-span-12 lg:col-span-3 2xl:col-span-2 bg-slate-50 border border-slate-200/80 rounded-2xl p-4 flex flex-col items-center shadow-sm h-full overflow-y-auto">
          <div className="w-full text-xs font-bold text-slate-400 uppercase tracking-wider pb-2 border-b border-slate-200 mb-3 flex items-center gap-1.5">
            <FiPackage className="text-slate-500" size={14} />
            <span>Product Inspector</span>
          </div>

          {Object.keys(product).length <= 0 ? (
            <div className="w-full flex-1 bg-white rounded-2xl border border-dashed border-slate-200 p-6 flex flex-col justify-center items-center text-center text-slate-400 gap-2">
              <FiPackage size={36} className="text-slate-300" />
              <p className="text-xs font-semibold text-slate-600">Select a product row</p>
              <p className="text-[11px] text-slate-400">Click any product row in the table to view details</p>
            </div>
          ) : (
            <div className="w-full flex flex-col items-center space-y-4">
              {/* Product Image Box */}
              <div className="w-full h-44 rounded-2xl bg-white border border-slate-200 p-2 relative overflow-hidden flex items-center justify-center shadow-sm">
                <img
                  src={product?.imageBase641 || imageObj.noimage}
                  alt="Product Image"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = imageObj.noimage;
                  }}
                />
                <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-slate-900 text-white font-bold text-[10px] shadow-sm">
                  Stock: {product?.stock}
                </span>

                {!product?.availability && (
                  <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 font-bold text-[10px]">
                    Unavailable
                  </span>
                )}
              </div>

              {/* Product Info List */}
              <div className="w-full space-y-3 text-xs bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Product Name</span>
                  <h4 className="font-bold text-slate-800 text-sm mt-0.5">{product?.productName}</h4>
                </div>

                {product?.productCategory && (
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Category</span>
                    <p className="font-semibold text-slate-700">{product.productCategory}</p>
                  </div>
                )}

                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Unit Spec</span>
                  <p className="font-semibold text-slate-700">
                    {product?.quantity} {product?.productUnit}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Unit Price</span>
                  <div className="text-xl font-black text-emerald-600 mt-0.5">
                    ₹{(product?.price || 0).toFixed(2)}/-
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* -------------------- 4. BOTTOM TOTAL & CHECKOUT FOOTER -------------------- */}
      <footer className="w-full bg-white border-t border-slate-200 px-6 py-3 flex items-center justify-between shadow-lg shrink-0 z-20">
        <div className="flex items-center gap-4 text-xs text-slate-400 font-medium">
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded text-[10px] text-slate-600 font-mono">F2</kbd>
            <span>Scan Barcode</span>
          </span>
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded text-[10px] text-slate-600 font-mono">Esc</kbd>
            <span>Clear Bill</span>
          </span>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-bold text-slate-500 uppercase">Total Amount:</span>
            <span className="text-2xl font-black text-emerald-700">
              ₹{totalGlobalPrice.toLocaleString("en-IN")}.00/-
            </span>
          </div>

          <button
            onClick={() => {
              if (billingdata.length <= 0) {
                toast.error("No Product Available");
                return;
              }
              setCalculate(true);
            }}
            className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-xs rounded-xl shadow-lg shadow-emerald-950/20 transition-all hover:scale-105 active:scale-95 cursor-pointer uppercase tracking-wider flex items-center gap-2"
          >
            <FiCheckCircle size={16} />
            <span>Confirm Order</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
