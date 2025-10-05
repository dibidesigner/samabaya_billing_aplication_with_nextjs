import { useEffect, useState } from 'react';
import { productListApi } from '../../redux/dashboardslice/productList';
import axiosInstance from '../../redux/api/apiUrl';
import { RiDeleteBin6Line } from "react-icons/ri";
import { HiMiniMagnifyingGlass } from "react-icons/hi2";
import { Link } from 'react-router-dom'
import { LuPlus } from "react-icons/lu";
import { useAppDispatch, useAppSelector } from '../../redux/store';


interface Product {
  _id: string;
  productName: string;
  imageBase641: string;
  quantity: number;
  productUnit: string;
  stock: number;
  price: number;
  description: string;
  availability: boolean;
}


const ProductTableSkeleton = () => {
  return (
    <>
      {[...Array(8)].map((_, index) => (
        <tr key={index} className="border-b border-gray-200 animate-pulse">
          <td className="w-4 p-4">
            <div className="h-4 bg-gray-200 rounded w-6"></div>
          </td>
          <td className="px-6 py-4 text-center">
            <div className="w-24 h-24 bg-gray-200 rounded mx-auto"></div>
          </td>
          <td className="px-6 py-4">
            <div className="h-4 bg-gray-200 rounded w-32"></div>
          </td>
          <td className="px-6 py-4 text-center">
            <div className="h-4 bg-gray-200 rounded w-20 mx-auto"></div>
          </td>
          <td className="px-6 py-4 text-center">
            <div className="h-4 bg-gray-200 rounded w-16 mx-auto"></div>
          </td>
          <td className="px-6 py-4">
            <div className="h-4 bg-gray-200 rounded w-20"></div>
          </td>
          <td className="px-6 py-4">
            <div className="h-4 bg-gray-200 rounded w-40"></div>
          </td>
          <td className="px-6 py-4">
            <div className="h-6 bg-gray-200 rounded-full w-11"></div>
          </td>
          <td className="px-6 py-4 text-center">
            <div className="flex items-center justify-center gap-5">
              <div className="h-4 bg-gray-200 rounded w-8"></div>
              <div className="h-4 bg-gray-200 rounded w-8"></div>
            </div>
          </td>
        </tr>
      ))}
    </>
  );
};


const SearchSkeleton = () => {
  return (
    <div className="flex p-4 w-full justify-between items-center">
      <div className='relative'>
        <div className="w-[400px] h-10 bg-gray-200 rounded-md animate-pulse"></div>
        <div className='absolute top-1/2 -translate-y-1/2 left-3'>
          <div className="w-5 h-5 bg-gray-300 rounded"></div>
        </div>
      </div>
      <div className='flex flex-row items-center gap-2'>
        {[...Array(3)].map((_, index) => (
          <div 
            key={index}
            className="w-48 h-10 bg-gray-200 rounded-sm animate-pulse"
          ></div>
        ))}
      </div>
    </div>
  );
};

const ProductTable = () => {
  const dispatch = useAppDispatch();

  const [data, setData] = useState<Product[]>([]);
  const [activeid, setActiveId] = useState(false);
  const [deleteId, setDeleteId] = useState(false);
  const [productId, setProductId] = useState("");
  const [apistatuscode, setApistatus] = useState(0);
  const [popup, setPopup] = useState(false);
  const [filteredData, setFilteredData] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  const { productList, productloading } = useAppSelector((state) => state.productListStore);

  useEffect(() => {
    dispatch(productListApi());
  }, []);

  useEffect(() => {
    if (productList) {
      setData(productList as Product[]);
    }
  }, [productList]);

  useEffect(() => {
    if (!productloading && data.length > 0) {
      const resdata = data.filter((item) =>
        item.productName?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredData(resdata);
    } else {
      setFilteredData([]);
    }
  }, [searchTerm, data, productloading]);

  const handleToggle = async (productstatus: boolean, productid: string) => {
    try {
      if (productstatus === undefined || !productid) {
        return;
      }

      const payload = {
        availability: productstatus,
        productid,
      };

      await axiosInstance.post("/admin/product/activeproduct", payload);
      setActiveId(!activeid);
      dispatch(productListApi());
    } catch (error) {
      
    }
  };

  const deleteOption = (id: string) => {
    setDeleteId(true);
    setProductId(id);
  };

  const deleteProduct = async (prodId: string) => {
    try {
      const res = await axiosInstance.post("/admin/product/deleteProduct", { productId: prodId });
      setApistatus(res.status);
      setPopup(true);
      setTimeout(() => setPopup(false), 2000);
      setDeleteId(false);
      dispatch(productListApi());
    } catch (error) {
      console.error("Delete failed:", error);
      setApistatus(500);
      setPopup(true);
      setTimeout(() => setPopup(false), 2000);
    }
  };

  return (
    <div className="relative overflow-x-auto shadow-md sm:rounded-lg">

      <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50">
        {popup && (
          apistatuscode === 200 ? (
            <div className="px-20 py-5 bg-white rounded-sm text-green-700 border border-green-200 shadow-lg">
              Successfully Deleted
            </div>
          ) : (
            <div className="px-20 py-5 bg-white rounded-sm text-red-700 border border-red-200 shadow-lg">
              Failed to Delete product
            </div>
          )
        )}
      </div>

      {deleteId && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="px-8 py-8 bg-white border rounded-sm flex flex-col justify-center items-center gap-5 min-w-80">
            <div className="text-lg font-semibold">Are you sure to Delete?</div>
            <div className="flex flex-row justify-center items-center gap-5">
              <div 
                className="px-4 py-2 border border-gray-300 rounded cursor-pointer hover:bg-gray-50"
                onClick={() => setDeleteId(false)}
              >
                Close
              </div>
              <div
                className="px-7 py-2 bg-green-600 hover:bg-green-700 transition-colors text-white rounded-sm cursor-pointer"
                onClick={() => deleteProduct(productId)}
              >
                Confirm
              </div>
            </div>
          </div>
        </div>
      )}


      {productloading ? (
        <SearchSkeleton />
      ) : (
        <div className="flex p-4 w-full justify-between items-center">
          <div className='relative'>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-md w-[400px] pl-10 focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-transparent"
            />
            <div className='absolute top-1/2 -translate-y-1/2 left-3'>
              <HiMiniMagnifyingGlass className="text-gray-400" />
            </div>
          </div>
          <div className='flex flex-row items-center gap-2'>
            <Link 
              to="/dashboard/categorylist" 
              className='px-4 py-2 inline-flex justify-center items-center text-green-600 rounded-sm cursor-pointer gap-2 border border-green-200 hover:bg-green-50 transition-colors'
            >
              <LuPlus /> Product Category & Weight Unit
            </Link>
            <Link 
              to="/dashboard/addproduct" 
              className='px-4 py-2 inline-flex justify-center items-center text-green-600 rounded-sm cursor-pointer gap-2 border border-green-200 hover:bg-green-50 transition-colors'
            >
              <LuPlus /> Update Stock
            </Link>
            <Link 
              to="/dashboard/addproduct" 
              className='px-4 py-2 inline-flex justify-center items-center text-green-600 rounded-sm cursor-pointer gap-2 border border-green-200 hover:bg-green-50 transition-colors'
            >
              <LuPlus /> Add New Product
            </Link>
          </div>
        </div>
      )}

  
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
          {productloading ? (
            <ProductTableSkeleton />
          ) : filteredData.length > 0 ? (
            filteredData.map((item, index) => (
              <tr 
                key={item._id} 
                className={`border-b border-gray-200 text-black transition-colors ${
                  item.stock < 10 ? "bg-red-50" : "bg-white hover:bg-gray-50"
                }`}
              >
                <td className="w-4 p-4 font-medium">{index + 1}</td>
                <td className="px-6 py-4 text-center">
                  <img 
                    src={item.imageBase641} 
                    alt="product" 
                    className="w-24 h-auto mx-auto rounded object-cover" 
                  />
                </td>
                <td className="px-6 py-4 font-medium whitespace-nowrap">
                  {item.productName}
                </td>
                <td className="px-6 py-4 text-center">
                  <span className='font-bold mr-2'>{item.quantity}</span>
                  {item.productUnit}
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`font-bold ${item.stock < 10 ? 'text-red-600' : 'text-green-600'}`}>
                    {item.stock}
                  </span> P
                </td>
                <td className="px-6 py-4 font-semibold text-green-600">
                  ₹{item.price}.00
                </td>
                <td className="px-6 py-4 max-w-xs">
                  <div className="truncate" title={item.description}>
                    {item.description}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <label className="inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={item.availability} 
                      onChange={() => handleToggle(!item.availability, item._id)}
                    />
                    <div className="relative w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                  </label>
                </td>
                <td className="px-6 py-4 text-center">
                  <div className="flex items-center justify-center gap-5">
                    <button className="text-blue-600 hover:text-blue-800 hover:underline transition-colors">
                      Edit
                    </button>
                    <button
                      className="text-red-600 hover:text-red-800 transition-colors"
                      onClick={() => deleteOption(item._id)}
                    >
                      <RiDeleteBin6Line size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr className="bg-white border-b">
              <td colSpan={9} className="text-center py-8 text-gray-500">
                <div className="flex flex-col items-center justify-center gap-2">
                  <div className="text-lg">No products found</div>
                  {searchTerm && (
                    <div className="text-sm text-gray-400">
                      No results for "{searchTerm}"
                    </div>
                  )}
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;