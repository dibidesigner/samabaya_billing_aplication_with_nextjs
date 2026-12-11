import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
  FiAlertCircle,
  FiArrowLeft,
  FiDollarSign,
  FiLayers,
  FiPackage,
  FiShoppingBag,
  FiTag,
} from "react-icons/fi";

import axiosInstance from "../apiinstance/apiUrl";
import imageObj from "../imageObj";

/* ================= TYPES ================= */

interface ProductType {
  imageBase641?: string;
  productName?: string;
  discountPercent?: number;
  stock?: number;
  price?: number;
}

interface OrderDataType {
  _id: string;

  product?: ProductType;

  quantity: number;
  productUnit?: string;

  discountPercent?: number;

  price: number;
  totalPrice: number;

  finalPrice?: number;
  weight?: number;
}

interface OrderDetailsApiResponse {
  product: OrderDataType[];
  orderid: string | number;
}

/* ================= COMPONENT ================= */

const OfflineOrderItemDetails = () => {
  const { itemid } = useParams<{ itemid: string }>();
  const navigate = useNavigate();

  const [orderData, setOrderData] = useState<OrderDataType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [orderidNumber, setOrderidNumber] = useState<string>("");

  /* ================= API CALL ================= */

  useEffect(() => {
    if (!itemid) {
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);

        const res = await axiosInstance.get<{
          data: OrderDetailsApiResponse;
        }>(`/admin/offlineorderproductdetails/${itemid}`);

        const responseData = res?.data?.data;

        setOrderidNumber(
          responseData?.orderid !== undefined &&
            responseData?.orderid !== null
            ? String(responseData.orderid)
            : ""
        );

        setOrderData(responseData?.product ?? []);
      } catch (error) {
        console.error("Failed to load order product details:", error);

        toast.error("Failed to load order product details");

        setOrderData([]);
        setOrderidNumber("");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [itemid]);

  /* ================= HELPERS ================= */

  const formatPrice = (price?: number | null): string => {
    if (price === undefined || price === null || Number.isNaN(price)) {
      return "-";
    }

    return `₹${price.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const getQuantityOrWeight = (item: OrderDataType): string => {
    if (item.finalPrice !== undefined && item.finalPrice !== null) {
      return String(item.finalPrice);
    }

    if (item.weight !== undefined && item.weight !== null) {
      return `${item.weight} g`;
    }

    return `${item.quantity} ${item.productUnit ?? ""}`.trim();
  };

  const grandTotal = orderData.reduce(
    (sum, item) => sum + (Number(item.totalPrice) || 0),
    0
  );

  /* ================= RENDER ================= */

  return (
    <div className="w-full mx-auto p-3 space-y-3">
      {/* ================= HEADER ================= */}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-600 transition-all shadow-sm cursor-pointer hover:border-slate-300"
            title="Go Back"
          >
            <FiArrowLeft size={18} />
          </button>

          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Item List
            </h1>

            <p className="text-xs text-slate-500 mt-0.5">
              Order ID:{" "}
              <span className="font-semibold text-slate-700 font-mono">
                {orderidNumber || "N/A"}
              </span>
            </p>
          </div>
        </div>
      </div>



      {/* ================= TABLE ================= */}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Table Header */}
        <div className="px-5 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FiLayers size={16} className="text-slate-500" />

            <h2 className="text-sm font-bold text-slate-800">
              Purchased Products List
            </h2>
          </div>

          <span className="text-xs font-semibold text-slate-500 bg-white px-4 py-1 rounded-full border border-slate-200 shadow-sm">
            Total Items: <span className="text-emerald-700"> {orderData.length}</span>
          </span>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100/70 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                <th className="px-5 py-3.5 text-center w-12">#</th>
                <th className="px-5 py-3.5">Product Image</th>
                <th className="px-5 py-3.5">Product Name</th>
                <th className="px-5 py-3.5 text-center">
                  Available Stock
                </th>
                <th className="px-5 py-3.5 text-center">Discount</th>
                <th className="px-5 py-3.5 text-right">Unit Price</th>
                <th className="px-5 py-3.5 text-center">
                  Quantity / Weight
                </th>
                <th className="px-5 py-3.5 text-right">Total Price</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-xs">
              {/* ================= LOADING ================= */}

              {loading ? (
                [...Array(4)].map((_, index) => (
                  <tr key={index} className="animate-pulse">
                    <td className="px-5 py-4 text-center">
                      <div className="h-4 w-4 bg-slate-200 rounded mx-auto" />
                    </td>

                    <td className="px-5 py-4">
                      <div className="w-10 h-10 bg-slate-200 rounded-lg" />
                    </td>

                    <td className="px-5 py-4">
                      <div className="h-4 bg-slate-200 rounded w-40 mb-1" />
                      <div className="h-3 bg-slate-100 rounded w-24" />
                    </td>

                    <td className="px-5 py-4 text-center">
                      <div className="h-5 w-14 bg-slate-200 rounded-full mx-auto" />
                    </td>

                    <td className="px-5 py-4 text-center">
                      <div className="h-5 w-16 bg-slate-200 rounded-full mx-auto" />
                    </td>

                    <td className="px-5 py-4 text-right">
                      <div className="h-4 w-16 bg-slate-200 rounded ml-auto" />
                    </td>

                    <td className="px-5 py-4 text-center">
                      <div className="h-5 w-16 bg-slate-200 rounded-full mx-auto" />
                    </td>

                    <td className="px-5 py-4 text-right">
                      <div className="h-4 w-20 bg-slate-200 rounded ml-auto" />
                    </td>
                  </tr>
                ))
              ) : orderData.length > 0 ? (
                /* ================= DATA ================= */

                orderData.map((item, index) => {
                  const product = item.product;

                  const discount =
                    item.discountPercent ??
                    product?.discountPercent;

                  const stock = product?.stock;

                  const unitPrice =
                    product?.price ?? item.price ?? 0;

                  return (
                    <tr
                      key={item._id || index}
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      {/* INDEX */}
                      <td className="px-5 py-4 text-center font-semibold text-slate-400">
                        {index + 1}
                      </td>

                      {/* IMAGE */}
                      <td className="px-5 py-4">
                        <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center shrink-0">
                          <img
                            src={
                              product?.imageBase641 ||
                              imageObj.noimage
                            }
                            alt={
                              product?.productName ||
                              "Product"
                            }
                            className="w-full h-full object-cover"
                            onError={(event) => {
                              const image =
                                event.currentTarget;

                              if (
                                image.src !==
                                imageObj.noimage
                              ) {
                                image.src =
                                  imageObj.noimage;
                              }
                            }}
                          />
                        </div>
                      </td>

                      {/* PRODUCT NAME */}
                      <td className="px-5 py-4">
                        {product?.productName ? (
                          <span className="font-semibold text-slate-800 text-xs">
                            {product.productName}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-rose-600 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded text-[11px] font-medium">
                            <FiAlertCircle size={12} />
                            Product deleted from store
                          </span>
                        )}
                      </td>

                      {/* STOCK */}
                      <td className="px-5 py-4 text-center">
                        {stock !== undefined &&
                          stock !== null ? (
                          <span
                            className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold border ${stock > 10
                              ? "bg-slate-100 text-slate-700 border-slate-200"
                              : stock > 0
                                ? "bg-amber-50 text-amber-700 border-amber-200"
                                : "bg-rose-50 text-rose-700 border-rose-200"
                              }`}
                          >
                            {stock}{" "}
                            {stock === 1
                              ? "unit"
                              : "units"}
                          </span>
                        ) : (
                          <span className="text-slate-400 text-xs">
                            -
                          </span>
                        )}
                      </td>

                      {/* DISCOUNT */}
                      <td className="px-5 py-4 text-center">
                        {discount !== undefined &&
                          discount !== null &&
                          discount > 0 ? (
                          <span className="inline-block bg-amber-50 text-amber-700 border border-amber-200 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                            {discount}% OFF
                          </span>
                        ) : (
                          <span className="text-slate-400 text-xs">
                            No Discount
                          </span>
                        )}
                      </td>

                      {/* UNIT PRICE */}
                      <td className="px-5 py-4 text-right font-medium text-slate-700 font-mono">
                        {formatPrice(unitPrice)}
                      </td>

                      {/* QUANTITY / WEIGHT */}
                      <td className="px-5 py-4 text-center">
                        <span className="inline-block bg-slate-100 text-slate-800 border border-slate-200 text-xs font-semibold px-2.5 py-1 rounded-lg">
                          {getQuantityOrWeight(item)}
                        </span>
                      </td>

                      {/* TOTAL */}
                      <td className="px-5 py-4 text-right">
                        <span className="font-extrabold text-emerald-700 text-xs font-mono bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                          {formatPrice(item.totalPrice)}
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                /* ================= EMPTY ================= */

                <tr>
                  <td
                    colSpan={8}
                    className="text-center py-12 px-4"
                  >
                    <div className="flex flex-col items-center justify-center text-slate-400 gap-2">
                      <FiShoppingBag
                        size={32}
                        className="text-slate-300"
                      />

                      <p className="text-sm font-semibold text-slate-700">
                        No product items found for this
                        order
                      </p>

                      <p className="text-xs text-slate-400">
                        The order record might be empty or
                        invalid.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* ================= FOOTER ================= */}

        {!loading && orderData.length > 0 && (
          <div className="bg-slate-50/80 px-6 py-4 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-3">
            <span className="text-xs text-slate-500 font-medium">
              Showing total{" "}
              <strong className="text-slate-800">
                {orderData.length}
              </strong>{" "}
              items in this offline order
            </span>

            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-slate-600">
                Grand Total:
              </span>

              <span className="text-sm font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-xl font-mono">
                {formatPrice(grandTotal)}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OfflineOrderItemDetails;