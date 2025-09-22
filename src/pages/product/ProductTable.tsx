import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { resdata } from '../../redux/dashboardslice/productList';
import axiosInstance from '../../redux/api/apiUrl';
import { RiDeleteBin6Line } from "react-icons/ri";
import { HiMiniMagnifyingGlass } from "react-icons/hi2";
import { Link } from 'react-router-dom'
import { LuPlus } from "react-icons/lu";

const ProductTable = () => {
  const dispatch = useDispatch();

  const [data, setData] = useState([]);
  const [activeid, setActiveId] = useState(false);
  const [deleteId, setDeleteId] = useState(false);
  const [productId, setProductId] = useState("");
  const [apistatuscode, setApistatus] = useState(0);
  const [popup, setPopup] = useState(false);

  // ✅ NEW: Search state
  const [searchTerm, setSearchTerm] = useState("");

  // ✅ NEW: Filtered data
  const filteredData = data.filter((item) =>
    item.productName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    const fetchdata = async () => {
      try {
        const res = await dispatch(resdata());
        setData(res?.payload?.products);
      } catch (error) {
        console.log(error);
      }
    };
    fetchdata();
  }, [apistatuscode, activeid]);

  const handleToggle = async (productstatus, productid) => {
    try {
      if (productstatus === undefined || !productid) {
        console.log("Please provide product id & status");
        return;
      }

      const payload = {
        availability: productstatus,
        productid,
      };

      await axiosInstance.post("/admin/product/activeproduct", payload);
      setActiveId(!activeid);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteOption = (id) => {
    setDeleteId(true);
    setProductId(id);
  };

  const deleteProduct = async (prodId) => {
    try {
      const res = await axiosInstance.post("/admin/product/deleteProduct", { productId: prodId });
      setApistatus(res.status);
      setPopup(true);
      setTimeout(() => setPopup(false), 2000);
    } catch (error) {
      console.error("Delete failed:", error);
      setApistatus(500);
      setPopup(true);
      setTimeout(() => setPopup(false), 2000);
    }
  };

  return (
    <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
      {/* ✅ NEW: Success/Error Popup */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2">
        {popup && (
          apistatuscode === 200 ? (
            <div className="px-20 py-5 bg-white rounded-sm text-green-700">Successfully Deleted</div>
          ) : (
            <div className="px-20 py-5 bg-white rounded-sm text-red-700">Failed to Delete product</div>
          )
        )}
      </div>

      {/* ✅ NEW: Delete Confirmation Modal */}
      <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2">
        {deleteId && (
          <div className="px-32 py-8 bg-white border rounded-sm flex flex-col justify-center items-center gap-5">
            <div className="text-lg" onClick={() => setDeleteId(false)}>Are you sure to Delete</div>
            <div onClick={() => setDeleteId(false)} className="flex flex-row justify-center items-center gap-5">
              <div className="text-red-700 cursor-pointer hover:text-red-800">Close</div>
              <div
                className="px-7 py-2 bg-green-600 hover:bg-green-800 transition-colors text-white rounded-sm cursor-pointer"
                onClick={() => deleteProduct(productId)}
              >
                Confirm
              </div>
            </div>
          </div>
        )}
      </div>

      
      {/* ✅ NEW: Search Input */}
      <div className="flex  p-4  w-full justify-between items-center">
        

        <div className='relative' >
           <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-md w-[400px] pl-10"
              />
              <div className='absolute top-1/2 -translate-1/2 left-5'>
                <HiMiniMagnifyingGlass />
              </div>
        </div>
        <div className='flex flex-row jus items-center gap-2'>
            <Link to="/dashboard/categorylist" className='px-4 py-2 inline-flex justify-center items-center text-green-600 rounded-sm cursor-pointer gap-2'><LuPlus /> Product Category & Weight Unit</Link>
            <Link to="/dashboard/addproduct" className='px-4 py-2 inline-flex justify-center items-center text-green-600 rounded-sm cursor-pointer gap-2'><LuPlus /> Update Stock</Link>
            <Link to="/dashboard/addproduct" className='px-4 py-2 inline-flex justify-center items-center text-green-600 rounded-sm cursor-pointer gap-2'><LuPlus /> Add New Product</Link>
        </div>
         
        
      </div>

      {/* Table */}
      <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-white uppercase bg-gradient-to-r from-[#064232] to-[#0a6f52]">
          <tr>
            <th className="p-4">SL. No.</th>
            <th className="px-6 py-3 text-center">Image</th>
            <th className="px-6 py-3">Product name</th>
            <th className="px-6 py-3 text-center">Quantity</th>
             <th className="px-6 py-3 text-center">Stock</th>
            <th className="px-6 py-3">Price</th>
            <th className="px-6 py-3">Description</th>
            <th className="px-6 py-3">Available</th>
            <th className="px-6 py-3 text-center">Action</th>
          </tr>
        </thead>
        <tbody className='w-full'>
          {filteredData.length > 0 ? (
            filteredData.map((item, index) => (
              <tr key={item._id} className={` border-b border-gray-200  ${item.stock < 10 ? "bg-red-600 text-white" : "bg-white hover:bg-gray-50 text-black" }`}>
                <td className="w-4 p-4">{index + 1}</td>
                <td className="px-6 py-4 text-center">
                  <img src={item.imageBase641} alt="product" className="w-24 h-auto mx-auto" />
                </td>
                <td className="px-6 py-4 font-medium whitespace-nowrap">{item.productName}</td>
                <td className="px-6 py-4 text-center "><span className='font-bold mr-2'>{item.quantity}</span>{item.productUnit}</td>
                <td className="px-6 py-4 text-center "><span className='font-bold'>{item.stock} </span>P</td>
                <td className="px-6 py-4font-semibold">₹{item.price}.00</td>
                <td className="px-6 py-4">{item.description}</td>
                <td className="px-6 py-4">
                  <label className="inline-flex items-center cursor-pointer">
                    <input type="checkbox" value="" className="sr-only peer" checked={item.availability} onChange={()=>handleToggle(!item.availability,item._id)}/>
                    <div className="relative w-11 h-6 bg-gray-200 rounded-full peer  dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600"></div>
                  </label>
                </td>
                <td className="px-6 py-4 text-center">
                  <div className="flex items-center justify-center gap-5">
                    <a href="#" className={`${item.stock < 10 ? "text-white" : "text-blue-600"} hover:underline`}>Edit</a>
                    <div
                      className={`${item.stock < 10 ? "text-white" : "text-red-600" } hover:underline cursor-pointer`}
                      onClick={() => deleteOption(item._id)}
                    >
                      <RiDeleteBin6Line size={17} />
                    </div>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr className="bg-white border-b">
              <td colSpan={8} className="text-center py-6 text-black">No matching products found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
