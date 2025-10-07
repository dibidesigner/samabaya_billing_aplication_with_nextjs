import { useEffect, useState, useRef } from "react";
import axiosInstance from "../redux/api/apiUrl";
import { useNavigate } from "react-router-dom";
import { CiSearch } from "react-icons/ci";
import { useAppDispatch } from "../redux/store";
import { callbilling } from "../redux/billing/addproductgetproduct";


export default function SearchProduct() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch()



  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [searchedProduct, setSearchProduct] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);
  const [productId, setProductId] = useState("");

  

  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedQuery(query), 500);
    return () => clearTimeout(handler);
  }, [query]);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setSearchProduct([]);
      setOpenDropdown(false);
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await axiosInstance.get(
          `/productsearch?q=${debouncedQuery}`
        );
        setSearchProduct(response.data);
        setOpenDropdown(true);
      } catch (error) {
        console.error("Error fetching products:", error);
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

  const handleSearch = () => {
    if (productId) {
      navigate(`/pages/ProductDetails/${productId}`);
    } else if (query.trim()) {
      navigate(`/pages/Search?query=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className="relative" ref={wrapperRef}>
      
      <div className="w-60 h-9 bg-white pl-4 ml-8 placeholder:text-xs rounded-md border border-gray-300 focus:ring-1 focus:ring-green-500 focus:outline-none relative">
            <input
            type="text"
            value={query}
            onChange={(e) => {
            setQuery(e.target.value);
            setProductId("");
            }}
            onFocus={() => query && setOpenDropdown(true)}
            onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch();
            }}
            placeholder="Search Product "
            className="w-full focus:outline-none text-sm h-full"
            
        />
        <div className="absolute -translate-y-1/2 top-1/2 right-4 text-gray-500" >
          add
        </div>
      </div>
      

      {openDropdown && (
        <div className="absolute w-full mt-1 max-h-64 overflow-y-auto z-50 bg-white px-4 text-sm shadow-lg rounded-md border border-gray-200">
          {loading ? (
            <div className="py-3 text-center text-gray-500">Searching...</div>
          ) : searchedProduct.length > 0 ? (
            searchedProduct.map((item, index) => (
              <div
                key={item._id || index}
                className="w-full border-b border-gray-100 py-2 hover:bg-gray-50 cursor-pointer flex justify-between"
                onClick={() => {
                  setQuery(item.productName);
                  setProductId(item._id);
                  setOpenDropdown(false);
                }}
              >
                <span>{item.productName}</span>
                <span
                  className={`text-xs ml-2 ${
                    item.stock <= 0 ? "text-red-500" : "text-gray-500"
                  }`}
                >
                  {item.stock <= 0 ? "Out of Stock" : `${item.stock}`}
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
