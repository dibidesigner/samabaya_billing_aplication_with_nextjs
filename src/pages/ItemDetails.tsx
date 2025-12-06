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
        setOrderData(res?.data?.data?.products || []); // ✅ default to empty array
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
    <thead className="text-xs text-white uppercase bg-gradient-to-r from-[#064232] to-[#0a6f52]">
      <tr>
        <th scope="col" className="px-6 py-3">Order ID</th>
        <th scope="col" className="px-6 py-3">Product Name</th>
        <th scope="col" className="px-6 py-3">Product Stock</th>
        <th scope="col" className="px-6 py-3">Product Price</th>
        <th scope="col" className="px-6 py-3">Stock</th>
        <th scope="col" className="px-6 py-3">Price</th>
      </tr>
    </thead>

    <tbody className="w-full py-3 overflow-hidden overflow-y-auto">
      {orderData.length > 0 ? (
        orderData.map((item, index) => (
          <tr key={item?._id} className="bg-white border-b border-gray-200 hover:bg-gray-50 text-black">
            <td className="px-6 py-4">
              <img src={item?.productId?.imageBase641} alt={item?.productId?.productName} className='w-16 h-auto'/>
            </td>
            <td className="px-6 py-4">{item?.productId?.productName}</td>
            <td className="px-6 py-4">{item?.productId?.stock}</td>
            <td className="px-6 py-4">{item?.productId?.price}.00/-</td>
            <td className="px-6 py-4">{item?.quantity}{item?.productUnit}</td>
            <td className="px-6 py-4 text-green-600 font-semibold">{item.price}.00/-</td>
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
