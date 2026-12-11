import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { fetchUserList } from "../../redux/auth/userList";
import { productListApi } from "../../redux/dashboardslice/productList";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import { toast } from "react-toastify";
import axiosInstance from "../../apiinstance/apiUrl";
import {
  FiSearch,
  FiShoppingCart,
  FiUser,
  FiMapPin,
  FiMinus,
  FiPlus,
  FiTrash2,
  FiPackage,
  FiLoader,
  FiCheckCircle,
  FiPhone,
  FiHome,
  FiMap,
} from "react-icons/fi";

interface CartItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  image: string;
  unit: string;
  stock: number;
}

const AddOrders = () => {
  // Address & customer fields matching API
  const [fullname, setFullname] = useState("");
  const [mobileno, setMobileno] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [landmark, setLandmark] = useState("");
  const [pincode, setPincode] = useState("");

  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchUserList({ designation: "All", searchName: "" }));
  }, []);

  useEffect(() => {
    dispatch(productListApi({ page: 1, limit: 200 }));
  }, []);

  const userlist = useAppSelector((state) => state.userList?.users ?? []);
  const productList = useAppSelector(
    (state) => state?.productListStore?.productList ?? []
  );
  const productLoading = useAppSelector(
    (state) => state?.productListStore?.productloading
  );

  // Filter products by search
  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) return productList;
    return productList.filter((p: any) =>
      p.productName?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [productList, searchTerm]);

  // Cart helpers
  const getCartQuantity = (productId: string) => {
    const item = cart.find((c) => c.productId === productId);
    return item ? item.quantity : 0;
  };

  const addToCart = (product: any) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.productId === product._id);
      if (existing) {
        if (existing.quantity >= product.stock) {
          toast.warning("Cannot exceed available stock");
          return prev;
        }
        return prev.map((c) =>
          c.productId === product._id
            ? { ...c, quantity: c.quantity + 1 }
            : c
        );
      }
      return [
        ...prev,
        {
          productId: product._id,
          productName: product.productName,
          price: product.price,
          quantity: 1,
          image: product.imageBase641,
          unit: product.productUnit,
          stock: product.stock,
        },
      ];
    });
  };

  const decreaseFromCart = (productId: string) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.productId === productId);
      if (existing && existing.quantity <= 1) {
        return prev.filter((c) => c.productId !== productId);
      }
      return prev.map((c) =>
        c.productId === productId ? { ...c, quantity: c.quantity - 1 } : c
      );
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((c) => c.productId !== productId));
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Auto-fill from selected customer
  const handleCustomerSelect = (userId: string) => {
    const user: any = userlist.find((u: any) => u._id === userId);
    if (user) {
      setFullname(user.fullname || "");
      setMobileno(user.mobile || "");
    }
  };

  const handlePlaceOrder = async () => {
    if (!fullname.trim() || fullname.trim().length < 2) {
      toast.error("Please enter customer's full name (min 2 characters)");
      return;
    }
    if (!mobileno.trim() || !/^[0-9]{10,}$/.test(mobileno.trim())) {
      toast.error("Please enter a valid mobile number");
      return;
    }
    if (!address.trim() || address.trim().length < 5) {
      toast.error("Please enter a delivery address (min 5 characters)");
      return;
    }
    if (!city.trim() || city.trim().length < 2) {
      toast.error("Please enter the city");
      return;
    }
    if (!landmark.trim() || landmark.trim().length < 2) {
      toast.error("Please enter a landmark");
      return;
    }
    if (!pincode.trim() || !/^[0-9]{6}$/.test(pincode.trim())) {
      toast.error("Please enter a valid 6-digit pincode");
      return;
    }
    if (cart.length === 0) {
      toast.error("Please add at least one product to the order");
      return;
    }

    // Build payload matching API's orderSchema
    const payload = {
      totalPrice,
      fullname: fullname.trim(),
      mobileno: mobileno.trim(),
      address: address.trim(),
      city: city.trim(),
      landmark: landmark.trim(),
      pincode: pincode.trim(),
      products: cart.map((c) => ({
        product: { _id: c.productId },
        quantity: c.quantity,
        priceAtAddTime: c.price,
      })),
    };

    try {
      setLoading(true);
      const res = await axiosInstance.post("/order/customerorder", payload);
      if (res?.data?.success) {
        toast.success("Order placed successfully!");
        navigate("/dashboard/orders");
      } else {
        toast.error(res?.data?.message || "Failed to place order");
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Some technical error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex flex-col lg:flex-row gap-6 h-[calc(100vh-100px)] overflow-hidden">
      {/* ===== LEFT: Product Catalogue ===== */}
      <div className="flex-1 flex flex-col gap-5 min-h-0">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <FiPackage size={22} className="text-emerald-600" />
              Place New Order
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Browse products, add to cart, and place an order for a customer.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2">
            <FiShoppingCart size={16} className="text-emerald-700" />
            <span className="text-xs font-bold text-emerald-800">
              {totalItems} items
            </span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <FiSearch
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Search products by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all shadow-xs"
          />
          {searchTerm && (
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
              {filteredProducts.length} found
            </span>
          )}
        </div>

        {/* Product Grid — only this scrolls */}
        <div className="flex-1 overflow-y-auto min-h-0 pr-1">
          {productLoading ? (
            <div className="flex items-center justify-center py-20">
              <FiLoader size={24} className="animate-spin text-emerald-600" />
              <span className="ml-3 text-sm text-slate-500 font-medium">
                Loading products...
              </span>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <FiSearch size={36} className="text-slate-300 mb-3" />
              <p className="text-sm font-semibold text-slate-500">
                No products found
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Try adjusting your search term
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3">
              {filteredProducts.map((product: any) => {
                const qty = getCartQuantity(product._id);
                const isOutOfStock = Number(product.stock) <= 0;

                return (
                  <div
                    key={product._id}
                    className={`bg-white border rounded-2xl overflow-hidden shadow-xs transition-all hover:shadow-md hover:border-slate-200 flex flex-col ${isOutOfStock
                      ? "opacity-50 border-slate-200"
                      : qty > 0
                        ? "border-emerald-300 ring-1 ring-emerald-100"
                        : "border-slate-100"
                      }`}
                  >
                    {/* Product Image */}
                    <div className="relative w-full h-28 bg-slate-50 flex items-center justify-center p-3">
                      <img
                        src={product.imageBase641 || "/faviconsamabaya.png"}
                        alt={product.productName}
                        className="max-w-full max-h-full object-contain"
                      />
                      {qty > 0 && (
                        <span className="absolute top-2 right-2 bg-emerald-600 text-white text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center shadow-md">
                          {qty}
                        </span>
                      )}
                      {isOutOfStock && (
                        <span className="absolute top-2 left-2 bg-rose-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
                          Out of Stock
                        </span>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="p-3 flex flex-col gap-1.5 flex-1">
                      <h4 className="text-xs font-bold text-slate-800 line-clamp-2 leading-snug">
                        {product.productName}
                      </h4>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-400 font-medium">
                          {product.quantity} {product.productUnit}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${product.stock < 10
                            ? "bg-amber-50 text-amber-700 border border-amber-200"
                            : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            }`}
                        >
                          {product.stock} left
                        </span>
                      </div>
                      <div className="text-sm font-extrabold text-emerald-700">
                        ₹{product.price}
                      </div>
                    </div>

                    {/* Add / Stepper Controls */}
                    <div className="px-3 pb-3">
                      {isOutOfStock ? (
                        <div className="w-full py-2 bg-slate-100 rounded-xl text-center text-[10px] font-bold text-slate-400">
                          Unavailable
                        </div>
                      ) : qty === 0 ? (
                        <button
                          onClick={() => addToCart(product)}
                          className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          <FiPlus size={13} className="stroke-[3]" />
                          Add to Order
                        </button>
                      ) : (
                        <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-xl p-1">
                          <button
                            onClick={() => decreaseFromCart(product._id)}
                            className="w-8 h-8 bg-white hover:bg-rose-50 text-slate-700 hover:text-rose-600 rounded-lg flex items-center justify-center transition-colors shadow-xs cursor-pointer"
                          >
                            {qty === 1 ? (
                              <FiTrash2 size={12} />
                            ) : (
                              <FiMinus size={12} />
                            )}
                          </button>
                          <span className="font-extrabold text-sm text-emerald-800">
                            {qty}
                          </span>
                          <button
                            onClick={() => addToCart(product)}
                            className="w-8 h-8 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg flex items-center justify-center transition-colors shadow-xs cursor-pointer"
                          >
                            <FiPlus size={12} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* ===== RIGHT: Order Summary & Cart ===== */}
      <div className="w-full lg:w-[380px] xl:w-[420px] shrink-0 flex flex-col gap-4 min-h-0 overflow-hidden">
        {/* Customer & Address Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3 shrink-0">
          <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <FiUser size={15} className="text-emerald-600" />
            Customer & Delivery Details
          </h3>

          {/* Quick Fill from existing users */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-wider">
              Auto-fill from customer
            </label>
            <select
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:border-emerald-500 transition-all cursor-pointer"
              onChange={(e) => handleCustomerSelect(e.target.value)}
              defaultValue=""
            >
              <option value="">Select to auto-fill name & mobile...</option>
              {userlist.map((user: any, index: number) => (
                <option key={index} value={user._id}>
                  {user.fullname} ({user.mobile || user.email})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {/* Full Name */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-wider">
                Full Name *
              </label>
              <div className="relative">
                <FiUser size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Customer name"
                  value={fullname}
                  onChange={(e) => setFullname(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-7 pr-2.5 py-2 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 transition-all"
                />
              </div>
            </div>

            {/* Mobile */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-wider">
                Mobile No *
              </label>
              <div className="relative">
                <FiPhone size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="10-digit mobile"
                  value={mobileno}
                  onChange={(e) => setMobileno(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-7 pr-2.5 py-2 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-wider">
              <FiHome size={10} className="inline mr-1" />
              Address *
            </label>
            <input
              type="text"
              placeholder="House/Street/Area"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 transition-all"
            />
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {/* City */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-wider">
                City *
              </label>
              <input
                type="text"
                placeholder="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 transition-all"
              />
            </div>

            {/* Landmark */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-wider">
                <FiMap size={10} className="inline mr-0.5" />
                Landmark *
              </label>
              <input
                type="text"
                placeholder="Near..."
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 transition-all"
              />
            </div>

            {/* Pincode */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-wider">
                <FiMapPin size={10} className="inline mr-0.5" />
                Pincode *
              </label>
              <input
                type="text"
                placeholder="6-digit"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                maxLength={6}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Cart Items Card */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-xs flex-1 flex flex-col overflow-hidden min-h-0">
          <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between shrink-0">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <FiShoppingCart size={15} className="text-emerald-600" />
              Order Cart
            </h3>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
              {cart.length} products
            </span>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-3 space-y-3 min-h-0">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <FiShoppingCart size={28} className="text-slate-200 mb-2" />
                <p className="text-xs font-semibold text-slate-400">
                  No items in order
                </p>
                <p className="text-[10px] text-slate-300 mt-0.5">
                  Browse products and add them to the cart
                </p>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.productId}
                  className="flex items-center gap-3 bg-slate-50/70 border border-slate-100 rounded-xl p-2.5 transition-all hover:border-slate-200"
                >
                  <div className="w-11 h-11 bg-white rounded-lg border border-slate-100 p-1 shrink-0 flex items-center justify-center">
                    <img
                      src={item.image || "/faviconsamabaya.png"}
                      alt={item.productName}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-bold text-slate-800 truncate">
                      {item.productName}
                    </p>
                    <p className="text-[10px] text-slate-400 font-medium">
                      ₹{item.price} × {item.quantity} ={" "}
                      <span className="font-bold text-emerald-700">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </span>
                    </p>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => decreaseFromCart(item.productId)}
                      className="w-6 h-6 bg-white border border-slate-200 hover:border-rose-300 hover:bg-rose-50 rounded-md flex items-center justify-center transition-colors cursor-pointer"
                    >
                      {item.quantity === 1 ? (
                        <FiTrash2 size={10} className="text-rose-500" />
                      ) : (
                        <FiMinus size={10} className="text-slate-600" />
                      )}
                    </button>
                    <span className="w-6 text-center text-[11px] font-extrabold text-slate-800">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        addToCart({
                          _id: item.productId,
                          productName: item.productName,
                          price: item.price,
                          imageBase641: item.image,
                          productUnit: item.unit,
                          stock: item.stock,
                        })
                      }
                      className="w-6 h-6 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <FiPlus size={10} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Order Total & Place Order */}
          {cart.length > 0 && (
            <div className="border-t border-slate-100 px-5 py-3 space-y-2.5 bg-slate-50/50 shrink-0">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  Subtotal ({totalItems} items)
                </span>
                <span className="text-lg font-extrabold text-emerald-800">
                  ₹{totalPrice.toFixed(2)}
                </span>
              </div>

              <button
                disabled={loading}
                onClick={handlePlaceOrder}
                className={`w-full py-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer ${loading
                  ? "bg-slate-300 text-slate-500 cursor-not-allowed"
                  : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20 active:scale-[0.98]"
                  }`}
              >
                {loading ? (
                  <>
                    <FiLoader size={15} className="animate-spin" />
                    <span>Placing Order...</span>
                  </>
                ) : (
                  <>
                    <FiCheckCircle size={15} />
                    <span>Place Order — ₹{totalPrice.toFixed(2)}</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddOrders;
