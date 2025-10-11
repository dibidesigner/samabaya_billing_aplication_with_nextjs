import { useEffect, useState, useRef } from "react";
import axiosInstance from "../redux/api/apiUrl";
import { useNavigate } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import { useAppDispatch } from "../redux/store";
import { callbilling } from "../redux/billing/addproductgetproduct";


interface Product {
  _id: string;
  productName: string;
  stock: number;
}

export default function SearchProduct() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();


  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [searchedProduct, setSearchProduct] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);

  
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedQuery(query), 500);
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





  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  const handleProductSelect = (product: Product) => {
    setQuery(product.productName); 
    setSelectedProductId(product._id); 
    setSelectedProduct(product); 
    setOpenDropdown(false); 
  };


  const handleSearch = () => {
    if (selectedProductId) {
      navigate(`/pages/ProductDetails/${selectedProductId}`);
    } 
 
    else if (query.trim()) {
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
      alert("Please select a product from the dropdown or perform a search.");
    }
  };

  
  // --- Render ---
  return (
    <div className="relative" ref={wrapperRef}>
      {/* Search Input Container */}
      <div className={`w-60 h-9 bg-white pl-4 ml-8 rounded-md border focus:ring-1 focus:ring-green-500 focus:outline-none relative ${selectedProductId ? 'border-green-500' : 'border-gray-300'}`}>
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelectedProductId(null); 
            setSelectedProduct(null);
          }}
          // Open dropdown only if there is a query on focus
          onFocus={() => query && searchedProduct.length > 0 && setOpenDropdown(true)}
          onKeyDown={(e) => {
            // Perform search action on Enter key press
            if (e.key === "Enter") handleSearch();
          }}
          placeholder="Search Product "
          className="w-[calc(100%-35px)] focus:outline-none  text-sm h-full placeholder:text-xs"
        />
        
        {/* Action Button/Icon Container */}
        <div className="absolute -translate-y-1/2 top-1/2 right-0 flex items-center h-full">
          {/* Add to Billing Button/Icon */}
          <button
            onClick={handleAddToBilling}
            // Only enable the button if a product has been selected
            disabled={!selectedProductId}
            className={`w-9 h-full flex items-center justify-center transition-colors duration-200 ${
              selectedProductId 
                ? "text-white bg-green-500 hover:bg-green-600 rounded-r-md cursor-pointer" 
                : "text-gray-400 bg-gray-100 cursor-not-allowed rounded-r-md"
            }`}
            title={selectedProductId ? `Add ${selectedProduct?.productName} to billing` : "Select a product to add"}
          >
            <FaPlus size={14} />
          </button>
        </div>
      </div>
      
      {/* Dropdown Container */}
      {openDropdown && (
        <div 
          className="absolute w-60 mt-1 max-h-64 overflow-y-auto z-50 bg-white ml-8 text-sm shadow-lg rounded-md border border-gray-200"
        >
          {loading ? (
            <div className="py-3 text-center text-gray-500">Searching...</div>
          ) : searchedProduct.length > 0 ? (
            searchedProduct.map((item, index) => (
              <div
                key={item._id || index}
                className={`w-full border-b border-gray-100 px-4 py-2 hover:bg-gray-50 cursor-pointer flex justify-between items-center ${item.stock <= 0 ? "pointer-events-none opacity-40" : "pointer-events-auto opacity-100"}`}
                onClick={() => handleProductSelect(item)}
              >
                <span className="truncate pr-2">{item.productName}</span>
                <span
                  className={`text-xs flex-shrink-0 ${
                    item.stock <= 0 ? "text-red-500 font-medium" : "text-gray-500"
                  }`}
                >
                  {item.stock <= 0 ? "Out of Stock" : `Stock: ${item.stock}`}
                </span>
              </div>
            ))
          ) : (
            <div className="py-3 text-center text-gray-500">
              No results found
            </div>
          )}
        </div>
      )}
    </div>
  );
}