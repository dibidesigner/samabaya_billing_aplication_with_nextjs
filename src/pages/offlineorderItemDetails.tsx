import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../apiinstance/apiUrl";
import imageObj from "../imageObj";

/* ================= TYPES ================= */

interface ProductType {
  imageBase641?: string;
  productName?: string;
  discountPercent:number;
  stock?: number;
  price?: number;
}

interface OrderDataType {
  _id: string;
  product?: ProductType;
  quantity: number;
  productUnit?: string;
  discountPercent:number,
  price: number;
  totalPrice: number;
  finalPrice?:number,
  weight?: number;
}

/* ================= COMPONENT ================= */

const OfflineOrderItemDetails = () => {
  const { itemid } = useParams();

  const [orderData, setOrderData] = useState<OrderDataType[]>([]);
  const [loading, setLoading] = useState(true);

  /* ================= API CALL ================= */

  useEffect(() => {
    if (!itemid) return;

    const fetchData = async () => {
      try {
        setLoading(true);

        const res = await axiosInstance.get<{
          data: {
            product: OrderDataType[];
          };
        }>(`/admin/offlineorderproductdetails/${itemid}`);



        setOrderData(res?.data?.data?.product || []);
      } catch (error) {
        toast.error("Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [itemid]);

  /* ================= HELPERS ================= */

  const formatPrice = (price?: number) => {
    return price != null ? `₹${price.toFixed(2)}` : "-";
  };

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
            <th className="px-6 py-3">Discount</th>
            <th className="px-6 py-3">Unit Price</th>
            <th className="px-6 py-3">Quantity</th>
            <th className="px-6 py-3">Total Price</th>
          </tr>
        </thead>

        {/* ================= TABLE BODY ================= */}
        <tbody>
        
          {loading ? (
            <tr>
              <td colSpan={6} className="text-center p-6">
                <span className="animate-pulse text-gray-500">
                  Loading Please Wait...
                </span>
              </td>
            </tr>
          ) : orderData.length > 0 ? (
            orderData.map((item, index) => {
              const product = item.product;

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
                      <span className="text-red-500 text-xs">
                        Product may be deleted
                      </span>
                    )}
                  </td>

                  {/* STOCK */}
                  <td className="px-6 py-4">
                    {product?.stock ?? "-"}
                  </td>

                  <td className="px-6 py-4">
                    {item?.discountPercent ? item?.discountPercent + "%" : <div className="text-gray-400 text-xs">No Discount</div>}
                  </td>

                  {/* UNIT PRICE */}
                  <td className="px-6 py-4">
                    {formatPrice(product?.price)}
                  </td>

                  {/* QUANTITY / WEIGHT */}
                  <td className="px-6 py-4">
                    {
                      item.finalPrice ? 
                              
                            item.finalPrice 
                            
                            :
                            
                            (item.weight
                              ? `${item.weight} g`
                              : `${item.quantity} ${item.productUnit || ""}`)
                    }
                  </td>

                  {/* TOTAL PRICE */}
                  <td className="px-6 py-4 text-green-600 font-semibold">
                    {formatPrice(item.totalPrice)}
                  </td>
                </tr>
              );
            })
          ) : (
            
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

export default OfflineOrderItemDetails;