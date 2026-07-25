import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { AxiosError } from "axios";
import axiosInstance from "../apiinstance/apiUrl";
import imageObj from "../imageObj";

/* ================= TYPES ================= */

interface ProductType {
  imageBase641?: string;
  productName?: string;
  stock?: number;
  price?: number;
}

interface OrderDataType {
  _id: string;
  productId?: ProductType;
  quantity: number;
  productUnit?: string;
  price: number;
}

/* ================= COMPONENT ================= */

const ItemDetails = () => {
  const { itemid } = useParams();

  const [orderData, setOrderData] = useState<OrderDataType[]>([]);
  const [itemLoading, setItemLoading] = useState(true);

  /* ================= API CALL ================= */

  useEffect(() => {
    if (!itemid) return;

    const fetchData = async () => {
      try {
        setItemLoading(true);

        const res = await axiosInstance.get(
          `/admin/adminitemdetails/${itemid}`
        );

        setOrderData(res?.data?.data?.products || []);
      } catch (error) {
        const err = error as AxiosError<any>;
        toast.error(
          err?.response?.data?.message || "Something went wrong"
        );
      } finally {
        setItemLoading(false);
      }
    };

    fetchData();
  }, [itemid]);

  /* ================= RENDER ================= */

  return (
    <main className="flex-1 p-4 overflow-y-auto bg-gray-50">
      <table className="w-full text-sm text-left text-gray-500 border rounded-lg overflow-hidden">
        {/* ================= TABLE HEAD ================= */}
        <thead className="text-xs text-white uppercase bg-gradient-to-r from-[#064232] to-[#0a6f52]">
          <tr>
            <th className="px-6 py-3">Product Image</th>
            <th className="px-6 py-3">Product Name</th>
            <th className="px-6 py-3">Stock</th>
            <th className="px-6 py-3">Unit Price</th>
            <th className="px-6 py-3">Quantity</th>
            <th className="px-6 py-3">Total Price</th>
          </tr>
        </thead>

        {/* ================= TABLE BODY ================= */}
        <tbody>
          {/* 🔄 Loading State */}
          {itemLoading ? (
            <tr>
              <td colSpan={6} className="text-center p-6">
                <span className="animate-pulse text-gray-500">
                  Loading Please wait...
                </span>
              </td>
            </tr>
          ) : orderData.length > 0 ? (
            orderData.map((item, index) => {
              const product = item.productId;

              return (
                <tr
                  key={item._id || index}
                  className="bg-white border-b border-gray-200 hover:bg-gray-50 text-black"
                >
                  {/* IMAGE */}
                  <td className="px-6 py-4">
                    <img
                      src={product?.imageBase641 || imageObj.noimage}
                      alt={product?.productName || "No Image"}
                      className="w-10 h-10 object-cover rounded"
                    />
                  </td>

                  {/* NAME */}
                  <td className="px-6 py-4">
                    {product?.productName || (
                      <span className="text-xs text-gray-400">
                        Product Deleted
                      </span>
                    )}
                  </td>

                  {/* STOCK */}
                  <td className="px-6 py-4">
                    {product?.stock ?? "-"}
                  </td>

                  {/* UNIT PRICE */}
                  <td className="px-6 py-4">
                    {product?.price != null
                      ? `₹${product.price.toFixed(2)}`
                      : "-"}
                  </td>

                  {/* QUANTITY */}
                  <td className="px-6 py-4">
                    {item.quantity} {item.productUnit || ""}
                  </td>

                  {/* TOTAL PRICE */}
                  <td className="px-6 py-4 text-green-600 font-semibold">
                    ₹{item.price.toFixed(2)}
                  </td>
                </tr>
              );
            })
          ) : (
            /* ❌ Empty State */
            <tr>
              <td
                colSpan={6}
                className="text-center p-6 font-semibold text-gray-600"
              >
                No orders found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </main>
  );
};

export default ItemDetails;