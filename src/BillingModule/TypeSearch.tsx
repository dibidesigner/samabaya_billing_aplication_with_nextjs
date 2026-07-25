import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../redux/store";
import { callbilling } from "../redux/billing/addproductgetproduct";
import { useNavigate } from "react-router-dom";
import {toggleSearch} from "../redux/toggleSearch"
import { toast } from "react-toastify";
import ReactIcons from "../ReactIcons";
import axiosInstance from "../apiinstance/apiUrl";




const TypeSearch =()=>{

    interface Product {
        _id: string;
        productName: string;
        stock: number;
        }

    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const {barcodeSearch} = useAppSelector((state)=>state.SearchSwitch)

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
          toast.error("Please select a product from the dropdown or perform a search.");
        }
      };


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
        



    return(
        <>

        
     

        <div className={`w-100 h-12 bg-white pl-4 ml-8 rounded-md border focus:ring-1 focus:ring-green-500 focus:outline-none relative ${selectedProductId ? 'border-green-500' : 'border-gray-300'}`}>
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
              placeholder="Search Product "
              className="w-[calc(100%-35px)] focus:outline-none  text-sm h-full placeholder:text-xs"
            />

            <div className="absolute -translate-y-1/2 top-1/2 right-0 flex items-center h-full">
              <button
                onClick={handleAddToBilling}
        
                disabled={!selectedProductId}
                className={`w-12 h-full flex items-center justify-center transition-colors duration-200 ${
                  selectedProductId 
                    ? "text-white bg-green-500 hover:bg-green-600 rounded-r-md cursor-pointer" 
                    : "text-gray-400 bg-gray-100 cursor-not-allowed rounded-r-md"
                }`}
                title={selectedProductId ? `Add ${selectedProduct?.productName} to billing` : "Select a product to add"}
              >
                <ReactIcons.Add size={14} />
              </button>
              
            </div>

            <div className="absolute -right-5 -top-6 cursor-pointer" onClick={()=>dispatch(toggleSearch())}>
               <ReactIcons.close size={24} color="red"/>
            </div>
            
      </div>




      
  
      {openDropdown && (
        <div 
          className="absolute w-100 mt-80 max-h-64 overflow-y-auto z-50 bg-white ml-8 text-sm shadow-lg rounded-md border border-gray-200"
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
        
        </>
    )
}

export default TypeSearch;








