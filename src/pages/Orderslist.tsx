import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { orderhistory } from "../redux/product/orderhistory";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../redux/api/apiUrl";

function Orderslist() {
  const dispatch = useDispatch();
  const navigate = useNavigate()

  const [newOrderList, setNewOrderList] = useState([]);

  // Fetch order history on component mount
  useEffect(() => {
    dispatch(orderhistory());
  }, [dispatch]);

  // Update local state when Redux store updates
  const orderList = useSelector((state) => state?.orderlistReducer);
  console.log()

  useEffect(() => {
    if (orderList?.orderList?.Orderlist) {
      setNewOrderList(orderList.orderList.Orderlist);
    }
  }, [orderList]);

  const itemDetails=(itemid:any)=>{
     navigate(`/dashboard/itemdetails/${itemid}`)
  }

  const orderAccept = async (itemid) => {
    try {
      await axiosInstance.post("/order/orderaccept", { itemid });
      dispatch(orderhistory());
    } catch (error) {
      console.error('Failed to accept order:', error);
    }
  };


  return (
    <>
      <div className="w-full pt-8 pb-2 flex flex-row justify-between items-center font-bold px-3">
        <div>Order List :</div>
        <Link
          to="/dashboard/addorders"
          className="px-7 py-2 bg-blue-700 rounded-sm text-white cursor-pointer hover:bg-blue-800 transition-colors duration-300"
        >
          Place a Order
        </Link>
      </div>

      <div className="relative w-full overflow-x-auto">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead className="w-full text-xs text-white uppercase bg-gray-50 dark:bg-[#42864C]">
            <tr>
              <th scope="col" className="p-4">#</th>
              <th className="px-6 py-3">Order Id</th>
              <th className="px-6 py-3">Customer</th>
              <th className="px-6 py-3">Ordered on</th>
              <th className="px-6 py-3">Delivery Address</th>
              <th className="px-6 py-3">Payment Mode</th>
              <th className="px-6 py-3">Price</th>
              <th className="px-6 py-3">No of Item</th>
              <th className="px-6 py-3 pl-10">Delivery Status</th>
              <th className="px-6 py-3 pl-10">Action</th>
            </tr>
          </thead>

          <tbody className="w-full h-[600px] overflow-hidden overflow-y-auto">
            {orderList?.orderList?.orderlist.length > 0 ? (
              (orderList?.orderList?.orderlist).map((item, index) => (
                <tr
                  key={index}
                  className="bg-white border-b hover:bg-gray-50"
                >
                  <td className="w-4 p-4">{index + 1}</td>
                 <th
                    scope="row"
                    className="px-6 py-4 font-medium whitespace-nowrap hover:text-green-700 text-black hover:underline cursor-pointer transition-all duration-300" onClick={()=>itemDetails(item._id)}
                  >
                    {item._id}
                  </th>
                  <td className="px-6 py-4">{item?.address?.fullname}</td>
                  <td className="px-6 py-4">{item.createdAt}</td>
                  <td className="px-6 py-4 text-black">{item?.address?.address}{" "}({item?.address?.mobileno})</td>
                  <td className="px-6 py-4">
                    {item.paymentStatus}
                  </td>
                  <td className="px-6 py-4">{item.totalprice}.00/-</td>
                  <td className="px-6 py-4 text-center text-black"></td>
                  <td className=" px-6 py-4 text-center">
                    <span>{item.status == "Accepted" ? <div className="text-yellow-400">Accepted</div> : <div className="text-red-500">Pending</div>}</span>
                  </td>
                  <td className=" px-6 py-4">
                    {
                      item.status !== "Accepted" ?(
                   
                    <span className="px-7 py-2 bg-yellow-300 hover:bg-yellow-400 transition-colors duration-300 rounded-sm cursor-pointer text-black" onClick={()=>orderAccept(item._id)}>Accept</span> ): (<div className="w-full text-center">Accepted</div>)
                     }
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="9"
                  className="text-center p-4 font-semibold text-gray-600"
                >
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Orderslist;
