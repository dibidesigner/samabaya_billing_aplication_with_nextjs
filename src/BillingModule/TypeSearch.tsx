import React, { useEffect, useState } from "react";
import { useAppDispatch } from "../redux/store";
import { callbilling } from "../redux/billing/addproductgetproduct";
import { useNavigate } from "react-router-dom";
import { toggleSearch } from "../redux/toggleSearch";
import { toast } from "react-toastify";
import { FiSearch, FiPlus, FiX } from "react-icons/fi";
import axiosInstance from "../apiinstance/apiUrl";

interface Product {
  _id: string;
  productName: string;
  stock: number;
}

const TypeSearch: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [searchedProduct, setSearchProduct] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const handleProductSelect = (product: Product) => {
    setQuery(product.productName);
    setSelectedProductId(product._id);
    setSelectedProduct(product);
    setOpenDropdown(false);
  };

  const handleSearch = () => {
    if (selectedProductId) {
      navigate(`/pages/ProductDetails/${selectedProductId}`);
    } else if (query.trim()) {
      navigate(`/pages/Search?query=${encodeURIComponent(query)}`);
    }
    setOpenDropdown(false);
  };

  const handleAddToBilling = () => {
    if (selectedProductId) {
      dispatch(callbilling(selectedProductId));
      setQuery("");
      setSelectedProductId(null);
      setSelectedProduct(null);
      setSearchProduct([]);
      setOpenDropdown(false);
    } else {
      toast.error("Please select a product from the dropdown or perform a search.");
    }
  };

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedQuery(query), 400);
    return () => clearTimeout(handler);
  }, [query]);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setOpenDropdown(false);
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await axiosInstance.get<Product[]>(
          `/productsearch?q=${debouncedQuery}`
        );
        setSearchProduct(response.data);
        setOpenDropdown(true);
      } catch (error) {
        setSearchProduct([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [debouncedQuery]);

  return (
    <div className="relative w-[440px] bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 space-y-3 animate-in fade-in zoom-in-95 duration-150">
      <div className="flex justify-between items-center pb-2 border-b border-slate-100">
        <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
          <FiSearch className="text-emerald-600" size={16} />
          <span>Search Product Catalogue</span>
        </div>
        <button
          onClick={() => dispatch(toggleSearch())}
          className="w-7 h-7 rounded-full bg-slate-100 hover:bg-rose-50 text-slate-400 hover:text-rose-600 flex items-center justify-center transition-colors cursor-pointer"
          title="Close Search"
        >
          <FiX size={15} />
        </button>
      </div>

      <div className="relative flex items-center">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelectedProductId(null);
            setSelectedProduct(null);
          }}
          onFocus={() => query && searchedProduct.length > 0 && setOpenDropdown(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch();
          }}
          placeholder="Type product name to search..."
          className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-14 text-xs text-slate-800 placeholder:text-slate-400 outline-none focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
        />

        <button
          onClick={handleAddToBilling}
          disabled={!selectedProductId}
          className={`absolute right-1 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${selectedProductId
              ? "bg-emerald-600 hover:bg-emerald-500 text-white shadow-md active:scale-95"
              : "bg-slate-200 text-slate-400 cursor-not-allowed"
            }`}
          title={selectedProductId ? `Add ${selectedProduct?.productName} to bill` : "Select a product first"}
        >
          <FiPlus size={14} />
          <span>Add</span>
        </button>
      </div>

      {openDropdown && (
        <div className="w-full max-h-56 overflow-y-auto bg-white rounded-xl border border-slate-200 shadow-xl divide-y divide-slate-100 text-xs">
          {loading ? (
            <div className="py-4 text-center text-slate-400 font-medium">Searching inventory...</div>
          ) : searchedProduct.length > 0 ? (
            searchedProduct.map((item, index) => (
              <div
                key={item._id || index}
                className={`w-full px-3.5 py-2.5 hover:bg-emerald-50/70 transition-colors flex justify-between items-center cursor-pointer ${item.stock <= 0 ? "opacity-50 pointer-events-none" : ""
                  }`}
                onClick={() => handleProductSelect(item)}
              >
                <span className="font-semibold text-slate-800 truncate pr-2">{item.productName}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${item.stock <= 0
                      ? "bg-rose-100 text-rose-700"
                      : "bg-slate-100 text-slate-600"
                    }`}
                >
                  {item.stock <= 0 ? "Out of Stock" : `Stock: ${item.stock}`}
                </span>
              </div>
            ))
          ) : (
            <div className="py-4 text-center text-slate-400 font-medium">No matching products found</div>
          )}
        </div>
      )}
    </div>
  );
};

export default TypeSearch;









