import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axiosInstance from '../redux/api/apiUrl';

const ItemDetails = () => {
  const { itemid } = useParams();
  const [orderData, setOrderData] = useState([]); // ✅ array, not null

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await axiosInstance.get(`/order/itemdetails/${itemid}`);
        setOrderData(res.data.data || []); // ✅ default to empty array
      } catch (error) {
        console.error('Failed to fetch item details:', error);
      }
    }
    if (itemid) {
      fetchData();
    }
  }, [itemid]);

  console.log(orderData)


  return (
   <main className="flex-1 p-4 overflow-y-auto bg-gray-50">
  <table className="w-full text-sm text-left text-gray-500">
    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
      <tr>
        <th scope="col" className="px-6 py-3">Order ID</th>
        <th scope="col" className="px-6 py-3">Product Name</th>
        <th scope="col" className="px-6 py-3">Quantity</th>
        <th scope="col" className="px-6 py-3">Price</th>
      </tr>
    </thead>

    <tbody className="w-full py-3 overflow-hidden overflow-y-auto">
      {orderData.length > 0 ? (
        orderData.map((item, index) => (
          <tr key={index} className="bg-white border-b hover:bg-gray-50 text-black">
            <td className="px-6 py-4">{item._id}</td>
            <td className="px-6 py-4">{item.itemName}</td>
            <td className="px-6 py-4">{item.quantity}</td>
            <td className="px-6 py-4">{item.price}.00</td>
          </tr>
        ))
      ) : (
        <tr>
          <td colSpan="4" className="text-center p-4 font-semibold text-gray-600">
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
