import React, { useEffect, useState } from "react";
import { categorydata } from "../../redux/product/productCategorySlice";
import { weightunit } from "../../redux/product/weightunitSlice";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import { productListApi } from "../../redux/dashboardslice/productList";
import axiosInstance from "../../apiinstance/apiUrl";
import {
  FiArrowLeft,
  FiEdit3,
  FiUploadCloud,
  FiTrash2,
  FiSave,
  FiTag,
  FiDollarSign,
  FiFileText,
  FiInfo,
  FiLoader,
  FiAlertCircle,
  FiCheck,
} from "react-icons/fi";
import { PiBarcode } from "react-icons/pi";
import Apilist from "../../apiinstance/Apilist";

const EditProduct = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadingProduct, setLoadingProduct] = useState(true);

  // Form State
  const [productname, setProductname] = useState("");
  const [productCode, setProductCode] = useState("");
  const [productType, setProductType] = useState("");
  const [category, setSelectedCategory] = useState("");
  const [benifit, setBenefit] = useState("");
  const [description, setDescription] = useState("");
  const [weight, setWeightUnit] = useState("");
  const [stock, setStock] = useState<string | number>("");
  const [price, setPrice] = useState<string | number>("");
  const [purchasePrice, setPurchasePrice] = useState<string | number>("");
  const [quantity, setQuantity] = useState<string | number>("");
  const [available, setAvailable] = useState(false);
  const [images, setImage] = useState<string[]>(["", "", "", "", ""]);
  const [barcode, setBarcode] = useState("");

  // Redux data
  const { productCategory } = useAppSelector((state) => state.productcategory);
  const { weightunitdata } = useAppSelector((state) => state.weightunit);

  useEffect(() => {
    if (!productCategory || Object.keys(productCategory).length === 0) {
      dispatch(categorydata());
    }

    if (!weightunitdata || Object.keys(weightunitdata).length === 0) {
      dispatch(weightunit());
    }
  }, [dispatch, productCategory, weightunitdata]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Only image files are allowed.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const updatedImages = [...images];
      updatedImages[index] = reader.result as string;
      setImage(updatedImages);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = (index: number) => {
    const updatedImages = [...images];
    updatedImages[index] = "";
    setImage(updatedImages);
  };

  const ApiCallforProduct = async () => {
    try {
      setLoadingProduct(true);
      const singleproductdata = await axiosInstance.post(
        `/products/getproductdetails`,
        id
      );
      const data = singleproductdata?.data?.responsedata;
      if (!data) {
        toast.error("Product details not found.");
        return;
      }

      setProductname(data.productName || "");
      setProductCode(data.productCode || "");
      setProductType(data.productType || "");
      setSelectedCategory(data.productCategory || "");
      setPrice(data.price ?? "");
      setQuantity(data.quantity ?? "");
      setStock(data.stock ?? "");
      setWeightUnit(data.productUnit || "");
      setAvailable(data.availability ?? false);
      setBenefit(data.benifit || "");
      setDescription(data.description || "");
      setBarcode(data.barcode || "");
      setPurchasePrice(data.purchasePrice ?? "");

      const imagedata: string[] = [
        data.imageBase641,
        data.imageBase642,
        data.imageBase643,
        data.imageBase644,
        data.imageBase645,
      ].filter(Boolean);

      while (imagedata.length < 5) {
        imagedata.push("");
      }

      setImage(imagedata);
    } catch (error) {
      toast.error("Something went wrong while fetching product details.");
    } finally {
      setLoadingProduct(false);
    }
  };

  useEffect(() => {
    ApiCallforProduct();
  }, [id]);

  const validateForm = () => {
    if (!String(barcode).trim()) {
      toast.error("Product barcode is required.");
      return false;
    }
    if (!String(productCode).trim()) {
      toast.error("Product code is required.");
      return false;
    }
    if (!String(productname).trim()) {
      toast.error("Product name is required.");
      return false;
    }
    if (!category) {
      toast.error("Please select a category.");
      return false;
    }

    const numericPrice = Number(price);
    if (price === "" || isNaN(numericPrice) || numericPrice <= 0) {
      toast.error("Sale price must be greater than 0.");
      return false;
    }

    const numericPurchase = Number(purchasePrice);
    if (purchasePrice === "" || isNaN(numericPurchase) || numericPurchase <= 0) {
      toast.error("Purchase price must be greater than 0.");
      return false;
    }

    if (!productType) {
      toast.error("Please select a product type.");
      return false;
    }

    if (productType === "weight") {
      const numericQty = Number(quantity);
      if (quantity === "" || isNaN(numericQty) || numericQty <= 0) {
        toast.error("Quantity must be greater than 0 for weight products.");
        return false;
      }
      if (!weight) {
        toast.error("Please select a weight unit.");
        return false;
      }
    }

    const numericStock = Number(stock);
    if (stock === "" || isNaN(numericStock) || numericStock <= 0) {
      toast.error("Stock must be greater than 0.");
      return false;
    }

    if (images.every((img) => img === "")) {
      toast.error("Please upload at least one image.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;
    setIsSubmitting(true);

    try {
      const payload = {
        id,
        productName: productname.trim(),
        productType: productType.trim(),
        productCode: productCode.trim(),
        barcode: String(barcode).trim(),
        productCategory: category,
        price: Number(price),
        purchasePrice: Number(purchasePrice),
        quantity: productType === "weight" ? Number(quantity) : 0,
        stock: Number(stock),
        weightUnit: weight,
        availability: available,
        benifit,
        description,
        imageBase641: images[0] || "",
        imageBase642: images[1] || "",
        imageBase643: images[2] || "",
        imageBase644: images[3] || "",
        imageBase645: images[4] || "",
      };

      await axiosInstance.put(`${Apilist.updateproduct}/${id}`, payload);

      dispatch(productListApi({ page: 1, limit: 10 }));
      toast.success("Product updated successfully!");
      navigate("/dashboard/products");
    } catch (error: any) {
      toast.error(
        "Failed to update product details."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loadingProduct) {
    return (
      <div className="w-full max-w-7xl mx-auto p-8 flex flex-col items-center justify-center min-h-[400px]">
        <FiLoader className="animate-spin text-teal-600 mb-3" size={32} />
        <p className="text-xs text-slate-500 font-medium">Loading product details...</p>
      </div>
    );
  }

  return (
    <div className="w-full mx-auto p-3 space-y-3">
      {/* Top Bar Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/dashboard/products")}
            className="w-10 h-10 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-600 transition-all shadow-sm cursor-pointer hover:border-slate-300"
            title="Back to products"
          >
            <FiArrowLeft size={18} />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-teal-50 text-teal-600">
                <FiEdit3 size={18} />
              </span>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                Edit Product
              </h1>
              {productCode && (
                <span className="text-xs font-mono font-bold bg-slate-100 text-slate-700 border border-slate-200 px-2.5 py-0.5 rounded-md">
                  {productCode}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Update inventory settings, pricing, stock levels and images for this item.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/dashboard/products")}
            className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-xl transition-all cursor-pointer shadow-sm"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="edit-product-form"
            disabled={isSubmitting}
            className={`px-5 py-2.5 rounded-xl text-white text-xs font-bold transition-all shadow-md flex items-center gap-2 cursor-pointer ${isSubmitting
              ? "bg-slate-400 cursor-not-allowed"
              : "bg-teal-600 hover:bg-teal-700 active:scale-95 shadow-teal-600/20"
              }`}
          >
            {isSubmitting ? (
              <>
                <FiLoader className="animate-spin" size={16} />
                <span>Saving Changes...</span>
              </>
            ) : (
              <>
                <FiSave size={16} />
                <span>Save Changes</span>
              </>
            )}
          </button>
        </div>
      </div>

      <form id="edit-product-form" onSubmit={handleSubmit} className="space-y-3">
        {/* SECTION 1: Basic Information */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-5 sm:p-6 space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <span className="p-2 rounded-lg bg-teal-50 text-teal-600">
              <FiTag size={16} />
            </span>
            <div>
              <h2 className="text-sm font-bold text-slate-800">Basic Information</h2>
              <p className="text-xs text-slate-400">Core identifier and category settings</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {/* Product Code */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                  <span>Product Code</span>
                  <span className="text-rose-500">*</span>
                </label>
                <span className="text-[10px] font-medium text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                  Non-Editable
                </span>
              </div>
              <input
                type="text"
                value={productCode}
                readOnly
                disabled
                className="w-full h-10 px-3 text-xs bg-slate-100/80 border border-slate-200 rounded-xl text-slate-500 cursor-not-allowed font-mono"
              />
            </div>

            {/* Barcode */}
            <div>
              <label className="text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
                <span>Product Barcode</span>
                <span className="text-rose-500">*</span>
              </label>
              <div className="relative flex items-center">
                <div className="absolute left-3 text-slate-400">
                  <PiBarcode size={18} />
                </div>
                <input
                  type="text"
                  value={barcode}
                  onChange={(e) => setBarcode(e.target.value)}
                  placeholder="Scan or enter barcode"
                  className="w-full h-10 pl-9 pr-3 text-xs bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all font-mono"
                  required
                />
              </div>
            </div>

            {/* Product Name */}
            <div>
              <label className="text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
                <span>Product Name</span>
                <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={productname}
                onChange={(e) => setProductname(e.target.value)}
                placeholder="Enter Product Name"
                className="w-full h-10 px-3 text-xs bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all"
                required
              />
            </div>

            {/* Product Category */}
            <div>
              <label className="text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
                <span>Product Category</span>
                <span className="text-rose-500">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full h-10 px-3 text-xs bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800"
                required
              >
                <option value="">Select category</option>
                {productCategory?.map((item: any, index: number) => {
                  const catVal = item.productCategory || item.prouctCategory;
                  return (
                    <option key={index} value={catVal}>
                      {catVal}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>
        </div>

        {/* SECTION 2: Pricing & Inventory */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-5 sm:p-6 space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <span className="p-2 rounded-lg bg-teal-50 text-teal-600">
              <FiDollarSign size={16} />
            </span>
            <div>
              <h2 className="text-sm font-bold text-slate-800">Pricing & Inventory</h2>
              <p className="text-xs text-slate-400">Manage cost, selling prices, types and stock units</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {/* Sale Price */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                  <span>Sale Price (₹)</span>
                  <span className="text-rose-500">*</span>
                </label>
                {productType === "open" && (
                  <span className="text-[10px] text-amber-600 font-medium bg-amber-50 px-1.5 py-0.5 rounded">
                    Price per Kg
                  </span>
                )}
              </div>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-xs text-slate-400 font-bold">₹</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="0.00"
                  className="w-full h-10 pl-7 pr-3 text-xs bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all font-mono"
                  required
                />
              </div>
            </div>

            {/* Purchase Price */}
            <div>
              <label className="text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
                <span>Purchase Price (₹)</span>
                <span className="text-rose-500">*</span>
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-xs text-slate-400 font-bold">₹</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={purchasePrice}
                  onChange={(e) => setPurchasePrice(e.target.value)}
                  placeholder="0.00"
                  className="w-full h-10 pl-7 pr-3 text-xs bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all font-mono"
                  required
                />
              </div>
            </div>

            {/* Product Type */}
            <div>
              <label className="text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
                <span>Product Type</span>
                <span className="text-rose-500">*</span>
              </label>
              <select
                value={productType}
                onChange={(e) => setProductType(e.target.value)}
                className="w-full h-10 px-3 text-xs bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800"
                required
              >
                <option value="">Select Product Type</option>
                <option value="weight">Weight Product</option>
                <option value="open">Open Product</option>
              </select>
            </div>

            {/* Weight Product Specific Fields */}
            {productType === "weight" && (
              <>
                <div>
                  <label className="text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
                    <span>Quantity</span>
                    <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="e.g. 1"
                    className="w-full h-10 px-3 text-xs bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
                    <span>Weight Unit</span>
                    <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={weight}
                    onChange={(e) => setWeightUnit(e.target.value)}
                    className="w-full h-10 px-3 text-xs bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800"
                    required
                  >
                    <option value="">Select unit</option>
                    {weightunitdata?.map((item: any, index: number) => (
                      <option key={index} value={item.weightunit}>
                        {item.weightunit}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}

            {/* Stock */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                  <span>Stock Quantity</span>
                  <span className="text-rose-500">*</span>
                </label>
              </div>
              <input
                type="number"
                min="0"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                placeholder="0"
                className="w-full h-10 px-3 text-xs bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all font-mono"
                required
              />
              {productType === "open" && (
                <p className="text-[11px] text-amber-600 mt-1 flex items-center gap-1">
                  <FiAlertCircle size={12} className="shrink-0" />
                  <span>Stock for open product must be entered in grams (e.g. 1000 for 1kg)</span>
                </p>
              )}
            </div>

            {/* Availability Toggle */}
            <div className="flex flex-col justify-center">
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Availability Status
              </label>
              <button
                type="button"
                onClick={() => setAvailable(!available)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border transition-all cursor-pointer ${available
                  ? "bg-teal-50/60 border-teal-200 text-teal-700"
                  : "bg-slate-50 border-slate-200 text-slate-500"
                  }`}
              >
                <div
                  className={`w-9 h-5 rounded-full p-0.5 transition-colors relative ${available ? "bg-teal-600" : "bg-slate-300"
                    }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white transition-transform ${available ? "translate-x-4" : "translate-x-0"
                      }`}
                  />
                </div>
                <span className="text-xs font-semibold">
                  {available ? "Available for Sale" : "Hidden / Unavailable"}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* SECTION 3: Description & Benefits */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-5 sm:p-6 space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <span className="p-2 rounded-lg bg-teal-50 text-teal-600">
              <FiFileText size={16} />
            </span>
            <div>
              <h2 className="text-sm font-bold text-slate-800">Product Details</h2>
              <p className="text-xs text-slate-400">Add benefits and customer-facing descriptions</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Key Benefits
              </label>
              <textarea
                rows={3}
                value={benifit}
                onChange={(e) => setBenefit(e.target.value)}
                placeholder="Enter key benefits, highlights, or health features..."
                className="w-full p-3 text-xs bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Description
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter detailed description of the product..."
                className="w-full p-3 text-xs bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all resize-none"
              />
            </div>
          </div>
        </div>

        {/* SECTION 4: Images */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-teal-50 text-teal-600">
                <FiUploadCloud size={16} />
              </span>
              <div>
                <h2 className="text-sm font-bold text-slate-800">
                  Product Images <span className="text-rose-500">*</span>
                </h2>
                <p className="text-xs text-slate-400">
                  Upload up to 5 images. At least 1 image is required.
                </p>
              </div>
            </div>
            <span className="text-[11px] font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
              {images.filter((img) => img !== "").length}/5 Uploaded
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {images.map((img, idx) => (
              <div
                key={idx}
                className={`relative flex flex-col items-center justify-center h-48 rounded-2xl border-2 border-dashed transition-all group overflow-hidden bg-slate-50/60 ${img
                  ? "border-teal-300 bg-white"
                  : "border-slate-200 hover:border-teal-400 hover:bg-teal-50/20"
                  }`}
              >
                {/* Main Badge for 1st Image */}
                {idx === 0 && (
                  <span className="absolute top-2 left-2 z-10 text-[10px] font-bold bg-teal-600 text-white px-2 py-0.5 rounded-md shadow-sm">
                    Main Photo
                  </span>
                )}

                {img ? (
                  <>
                    <img
                      src={img}
                      alt={`Product preview ${idx + 1}`}
                      className="w-full h-full object-cover rounded-xl"
                    />

                    {/* Action Overlay */}
                    <div className="absolute inset-0 bg-slate-900/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 z-20">
                      <label
                        className="p-2 rounded-xl bg-white/90 hover:bg-white text-slate-700 transition-all cursor-pointer shadow-md"
                        title="Change Image"
                      >
                        <FiUploadCloud size={16} />
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleImageChange(e, idx)}
                        />
                      </label>

                      <button
                        type="button"
                        onClick={() => handleRemoveImage(idx)}
                        className="p-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white transition-all shadow-md cursor-pointer"
                        title="Remove Image"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </>
                ) : (
                  <label className="cursor-pointer flex flex-col items-center justify-center w-full h-full p-4 text-center group-hover:scale-105 transition-transform">
                    <div className="w-10 h-10 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center mb-2 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                      <FiUploadCloud size={18} />
                    </div>
                    <span className="text-xs font-semibold text-slate-700">Upload Image</span>
                    <span className="text-[10px] text-slate-400 mt-0.5">PNG, JPG, WEBP</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageChange(e, idx)}
                    />
                  </label>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
          <button
            type="button"
            onClick={() => navigate("/dashboard/products")}
            className="px-5 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-xl transition-all cursor-pointer shadow-sm"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className={`px-6 py-2.5 rounded-xl text-white text-xs font-bold transition-all shadow-md flex items-center gap-2 cursor-pointer ${isSubmitting
              ? "bg-slate-400 cursor-not-allowed"
              : "bg-teal-600 hover:bg-teal-700 active:scale-95 shadow-teal-600/20"
              }`}
          >
            {isSubmitting ? (
              <>
                <FiLoader className="animate-spin" size={16} />
                <span>Saving Changes...</span>
              </>
            ) : (
              <>
                <FiSave size={16} />
                <span>Save Changes</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProduct;
