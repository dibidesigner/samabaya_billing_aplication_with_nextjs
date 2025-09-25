import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { orderhistory } from "../redux/product/orderhistory";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../redux/api/apiUrl";
import { IoMdCall } from "react-icons/io";
import { MdOutlineEmail } from "react-icons/md";
import { staffListFetch } from "../redux/stafflist/staffListSlice";
import Apilist from "../redux/api/Apilist";

function Orderslist() {
  const dispatch = useDispatch();
  const navigate = useNavigate()

  const [newOrderList, setNewOrderList] = useState([]);

  const [delivery,setDelivery] = useState(true)



  // Fetch order history on component mount
  useEffect(() => {
    dispatch(orderhistory());
    dispatch(staffListFetch())
  }, [dispatch]);

  // Update local state when Redux store updates
  const orderList = useSelector((state) => state?.orderlistReducer);


  useEffect(() => {
      setNewOrderList(orderList?.orderList?.orderlist);
  }, [orderList]);



  const itemDetails=(itemid:any)=>{
     navigate(`/dashboard/itemdetails/${itemid}`)
  }


  const {stafflist,loading:staffloading} = useSelector((state)=>state.stafflistSlice)



  const asingdelivery=async(e,itemid)=>{
    
      try {
        const deliveryagent = e.target.value;
        const payload={
           deliveryagent,itemid
        }
        await axiosInstance.post(Apilist.asigndelivery,payload)
        dispatch(orderhistory());
      } catch (error) {
         console.log(error)
      }

  }



  function formatDateTime(isoString:any) {
  const date = new Date(isoString);

  
 
  
  const options = {
    year: "numeric",
    month: "short",   // e.g. Sep
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  };

  return date.toLocaleString("en-US", options);
}



  return (
    <>
      <div className="w-full pt-1 pb-2 flex flex-row justify-between items-center font-bold mt-3">
        <div>Order List :</div>
        {/* <Link
          to="/dashboard/addorders"
          className="px-7 py-2 bg-blue-700 rounded-sm text-white cursor-pointer hover:bg-blue-800 transition-colors duration-300"
        >
          Place a Order
        </Link> */}
        <div className="font-normal mr-5 cursor-pointer text-green-700 hover:text-green-900 transition-colors duration-500">Store Sales</div>
      </div>

      <div className="relative w-full overflow-x-auto">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead className="w-full text-xs text-white uppercase  bg-gradient-to-r from-[#064232] to-[#0a6f52]">
            <tr>
              <th scope="col" className="p-4">#</th>
              <th className="px-6 py-3">Order Id</th>
              <th className="px-6 py-3">Customer</th>
              <th className="px-6 py-3">Ordered on</th>
              <th className="px-6 py-3">Delivery Address</th>
              <th className="px-6 py-3">Price</th>
              <th className="px-6 py-3 pl-10">Delivery Status</th>
              <th className="px-6 py-3 pl-10">Delivery Staff</th>
              
            </tr>
          </thead>

          <tbody className="w-full py-4 overflow-hidden overflow-y-auto">
  {(newOrderList || []).map((item, index) => (
    <tr
      key={item._id}
      className="bg-white border-b h-12 hover:bg-green-100 border-gray-300"
    >
      <td className="w-4 2xl:py-4 lg:py-1">{index + 1}</td>
      <th
        scope="row"
        className="px-6 2xl:py-4 lg:py-1 font-medium whitespace-nowrap hover:text-green-700 text-black hover:underline cursor-pointer transition-all duration-300 relative group"
        onClick={() => itemDetails(item?._id)}
      >
        {!item?.orderid ? item?.productId?._id : item?.orderid}<span className="text-sm text-orange-700 ml-2">({item?.products.length})</span>


        <div className="absolute hidden z-50 group-hover:block bg-green-700 flex flex-col justify-start items-center gap-3 text-white py-2 px-5 rounded shadow-lg top-10 left-0">
          {(item?.products).map((item,index)=>(
            <div key={index}>
               <div> <span className="font-normal">{index + 1}</span>{" "}<span >{item?.productId?.productName}</span></div>
            </div>
            ))
          }
        </div>
      </th>
      <td className="px-6 2xl:py-4 lg:py-1 text-black relative group">
        {item?.address?.fullname}
        
         {/* Tooltip */}
        <div className="absolute hidden z-50 group-hover:block bg-green-700 flex flex-col justify-start items-center gap-3 text-white py-2 px-5 rounded shadow-lg top-10 left-0">
          <div className="flex flex-row justify-start items-center gap-2"><IoMdCall /><div>{item?.address?.mobileno}</div></div>
          <div className="flex flex-row justify-start items-center gap-2"><MdOutlineEmail /><div>{item?.address?.emailid}</div></div>
        </div>
      </td>
      <td className="px-6 2xl:py-4 lg:py-1 text-gray-400">{formatDateTime(item.createdAt)}</td>
      <td className="px-6 2xl:py-4 lg:py-1 text-black relative group">
        {item?.address?.address} ({item?.address?.mobileno})
        
        {/* Tooltip */}
        <div className="absolute hidden z-50 group-hover:block bg-green-700 text-white py-2 px-5 rounded shadow-lg top-10 left-0">
          {item?.address?.address}, {item?.address?.landmark}, {item?.address?.city}, , Pincode - {item?.address?.pincode}
        </div>
      </td>
      <td className="px-6 2xl:py-4 lg:py-1 font-semibold text-green-800">{item.totalprice}.00/-</td>
     
      <td className="px-6 2xl:py-4 lg:py-1 text-center">
        <span>
  
            <div className="text-green-800">{item.status }</div>
          
        </span>
      </td>
      <td className="px-6 2xl:py-4 lg:py-1 text-center text-black">
        {
          item.status == "pending" ? 
        
         <select
            onChange={(e) => asingdelivery(e, item._id)}
            value={item.deliveryby || ""}
            className="px-2 py-1 rounded cursor-pointer"
          >
            {/* If deliveryby exists, show as first option */}
            {item.deliveryby && (
              <option value={item.deliveryby} className="text-green-600">{item.deliveryby}</option>
            )}

            {/* Placeholder if nothing assigned */}
            {!item.deliveryby && (
              <option value="" disabled>
                Select Staff
              </option>
            )}

            {/* Render other staff options, skipping current deliveryby */}
            {stafflist
              .filter((agent) => agent.fullname !== item.deliveryby)
              .map((agent, index) => (
                <option key={index} value={agent.fullname}>
                  {agent.fullname}
                </option>
              ))}
          </select>

          : item.deliveryby 
        }            
       
      </td>
     
    </tr>
  ))}
</tbody>
        </table>
      </div>
    </>
  );
}

export default Orderslist;
