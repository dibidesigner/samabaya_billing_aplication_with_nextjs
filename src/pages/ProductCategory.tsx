import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axiosInstance from "../redux/api/apiUrl";
import { categorydata } from "../redux/product/productCategorySlice";
import { weightunit } from "../redux/product/weightunitSlice";
import { RiDeleteBin6Line } from "react-icons/ri";

export default function ProductCategory() {
  const dispatch = useDispatch();

  const { productCategory } = useSelector((state: any) => state.productcategory);
  const { weightunitdata } = useSelector((state: any) => state.weightunit);

  const [category, setCategory] = useState("");
  const [weightunitnew, setWeightUnitnew] = useState("");
  const [weightUnits, setWeightUnits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [weightLoading, setWeightLoading] = useState(false);

  // Add category
  const addingCategory = async () => {
    if (!category.trim()) return;
    try {
      setLoading(true);
      await axiosInstance.post("/admin/category", { categoryname: category.trim() });
      await dispatch(categorydata());
      setCategory("");
    } catch (error) {
      console.error("Error adding category:", error);
    } finally {
      setLoading(false);
    }
  };

  // Delete category
  const categoryDelete = async (itemId: string) => {
    try {
      setLoading(true);
      await axiosInstance.delete(`/admin/category/${itemId}`);
      await dispatch(categorydata());
    } catch (error) {
      console.error("Error deleting category:", error);
    } finally {
      setLoading(false);
    }
  };

  // Add weight unit
  const addingWeightunit = async () => {
    if (!weightunitnew.trim()) return;
    try {
      setWeightLoading(true);
      await axiosInstance.post("/products/addunit", { weightunitname: weightunitnew.trim() });
      await dispatch(weightunit());
      setWeightUnitnew("");
    } catch (error) {
      console.error("Error adding weight unit:", error);
    } finally {
      setWeightLoading(false);
    }
  };

  // Delete weight unit
  const weightUnitDelete = async (itemId: string) => {
    try {
      setWeightLoading(true);
      await axiosInstance.delete(`/products/addunit/${itemId}`);
      await dispatch(weightunit());
    } catch (error) {
      console.error("Error deleting weight unit:", error);
    } finally {
      setWeightLoading(false);
    }
  };

  // Sync Redux weight unit data to local state
  useEffect(() => {
    setWeightUnits(weightunitdata || []);
  }, [weightunitdata]);

  // Fetch categories and weight units on mount
  useEffect(() => {
    dispatch(categorydata());
    dispatch(weightunit());
  }, [dispatch]);

  return (
    <div className="w-full flex flex-col justify-start items-start px-10">

      {/* Category Section */}
      <div className="w-full flex justify-end mb-6">
        <div className="flex">
          <input
            type="text"
            placeholder="Enter Category Name"
            className="w-[500px] h-12 border border-gray-200 rounded-l-xl pl-6 outline-none"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            disabled={loading}
          />
          <button
            className="px-7 h-12 bg-[#D6D85D] rounded-r-xl text-black"
            onClick={addingCategory}
            disabled={loading}
          >
            {loading ? "Processing..." : "Add Now"}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto w-full mb-10">
        <table className="w-full  rounded-lg table-fixed">
          <thead className="bg-gray-100 text-white w-full bg-gradient-to-r from-[#064232] to-[#0a6f52]">
            <tr>
              <th className="py-3 px-4 w-[80px] text-left">Sl. No.</th>
              <th className="py-3 px-4 w-[250px] text-left">Category Name</th>
              <th className="py-3 px-4 w-[150px] text-left">Added On</th>
              <th className="py-3 px-4 w-[100px] text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {productCategory?.length > 0 ? (
              productCategory.map((item: any, index: number) => (
                <tr
                  key={item._id}
                  className="border-t border-gray-200 text-black  transition-colors"
                >
                  <td className="py-3 px-4 text-left">{index + 1}</td>
                  <td className="py-3 px-4 text-left">{item.prouctCategory}</td>
                  <td className="py-3 px-4 text-left">
                    {new Date(item.updatedAt).toLocaleDateString()}
                  </td>
                  <td
                    className="py-3 px-4 text-center text-red-500 cursor-pointer"
                    onClick={() => categoryDelete(item._id)}
                  >
                    <RiDeleteBin6Line />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="py-4 text-center text-gray-400">
                  No categories found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Weight Unit Section */}
      <div className="w-full flex justify-end mb-6">
        <div className="flex">
          <input
            type="text"
            placeholder="Enter Weight Unit Name"
            className="w-[500px] h-12 border border-gray-200 rounded-l-xl pl-6 outline-none"
            value={weightunitnew}
            onChange={(e) => setWeightUnitnew(e.target.value)}
            disabled={weightLoading}
          />
          <button
            className="px-7 h-12 bg-[#D6D85D] rounded-r-xl text-black"
            onClick={addingWeightunit}
            disabled={weightLoading}
          >
            {weightLoading ? "Processing..." : "Add Now"}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto w-full ">
        <table className="w-full  rounded-lg table-fixed">
          <thead className="text-white w-full bg-gradient-to-r from-[#064232] to-[#0a6f52]">
            <tr>
              <th className="py-3 px-4 w-[80px] text-left">Sl. No.</th>
              <th className="py-3 px-4 w-[200px] text-left">Unit Name</th>
              <th className="py-3 px-4 w-[150px] text-left">Added On</th>
              <th className="py-3 px-4 w-[100px] text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {weightUnits.length > 0 ? (
              weightUnits.map((item: any, index: number) => (
                <tr
                  key={item._id}
                  className="border-t border-gray-200 text-black transition-colors"
                >
                  <td className="py-3 px-4 text-left">{index + 1}</td>
                  <td className="py-3 px-4 text-left">{item.weightunit}</td>
                  <td className="py-3 px-4 text-left">
                    {new Date(item.updatedAt).toLocaleDateString()}
                  </td>
                  <td
                    className="py-3 px-4 text-center text-red-500 cursor-pointer"
                    onClick={()=>weightUnitDelete(item._id)}
                  >
                    <RiDeleteBin6Line />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="py-4 text-center text-gray-500">
                  No weight units found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}
