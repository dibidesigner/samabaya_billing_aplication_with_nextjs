import React, { useEffect, useState } from "react";
import axiosInstance from "../../redux/api/apiUrl";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { categorydata } from "../../redux/product/productCategorySlice";
import { weightunit } from "../../redux/product/weightunitSlice";

const AddProduct = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Form state
  const [productname, setProductname] = useState("");
  const [benefit, setBenefit] = useState("");
  const [price, setPrice] = useState(0);
  const [quantity, setQuantity] = useState(0);
  const [description, setDescription] = useState("");
  const [stock, setStock] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [available, setAvailable] = useState(false);
  const [weightUnit, setWeightUnit] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
 
  // Images
  const [images, setImages] = useState(["", "", "", "", ""]);

  // Redux data
  const loggedUser = useSelector((state) => state?.authSlice?.user?._id || state?.authSlice?.user?.id);
  const category = useSelector((state) => state.productcategory);
  const { weightunitdata } = useSelector((state) => state.weightunit);

  // Fetch categories & weight units
  useEffect(() => {
    dispatch(categorydata());
    dispatch(weightunit());
  }, [dispatch]);



  // Image handler
  const handleImageChange = (e, index) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const updatedImages = [...images];
      updatedImages[index] = reader.result;
      setImages(updatedImages);
    };
    reader.readAsDataURL(file);
  };

  // Validation
  const validateForm = () => {
    if (!productname.trim() || price <= 0 || stock <= 0 || !selectedCategory || !weightUnit || quantity <= 0 ) {
      setError("All required fields must be filled correctly.");
      return false;
    }
    setError("");
    return true;
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    const payload = {
      user: loggedUser,
      productname,
      benefit,
      price,
      quantity,
      stock,
      category: selectedCategory,
      availability: available,
      weightunit: weightUnit,
      imageBase641: images[0],
      imageBase642: images[1],
      imageBase643: images[2],
      imageBase644: images[3],
      imageBase645: images[4],
      description,
    };

    try {
      await axiosInstance.post("/admin/product/addProducts", payload, {
        headers: { "Content-Type": "application/json" },
      });
      alert("Product added successfully!");
      navigate("/dashboard/products");
    } catch (err) {
      console.error(err);
      alert("Something went wrong while adding the product.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold mb-6 text-center">Add New Product</h2>

      {error && <div className="mb-4 text-red-500 text-sm text-center">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Product Name */}
          <div>
            <label className="block mb-2 font-medium">Product Name*</label>
            <input
              type="text"
              value={productname}
              onChange={(e) => setProductname(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-md"
              placeholder="Enter Product Name"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="block mb-2 font-medium">Product Category*</label>
            <select
              className="w-full px-4 py-2 border border-gray-200 rounded-md"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              required
            >
              <option value="">Select a category</option>
              {category?.productCategory?.map((item, index) => (
                <option key={index} value={item.productCategory || item.prouctCategory}>
                  {item.productCategory || item.prouctCategory}
                </option>
              ))}
            </select>
          </div>

          {/* Price */}
          <div>
            <label className="block mb-2 font-medium">Price ($)*</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(parseFloat(e.target.value))}
              className="w-full px-4 py-2 border border-gray-200 rounded-md"
              placeholder="2999.99"
              required
            />
          </div>

          {/* Quantity + Unit */}
          <div className="flex flex-row gap-5">
            <div>
              <label className="block mb-2 font-medium">Quantity*</label>
              <input
                type="number"
                min="0"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
                className="w-[150px] py-2 border border-gray-200 rounded-sm pl-4"
                placeholder="0"
                required
              />
            </div>
            <div>
              <label className="block mb-2 font-medium">Unit*</label>
              <select
                className="w-[150px] py-2 border border-gray-200 rounded-sm pl-4"
                value={weightUnit}
                onChange={(e) => setWeightUnit(e.target.value)}
                required
              >
                <option value="">Select unit</option>
                {weightunitdata.map((item, index) => (
                  <option key={index} value={item.weightunit}>
                    {item.weightunit}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Stock */}
          <div>
            <label className="block mb-2 font-medium">Stock*</label>
            <input
              type="number"
              min="0"
              value={stock}
              onChange={(e) => setStock(parseInt(e.target.value))}
              className="w-full px-4 py-2 border border-gray-200 rounded-md"
              placeholder="10"
              required
            />
          </div>

          {/* Availability */}
          <div>
            <label className="block mb-2 font-medium">Available</label>
            <input
              type="checkbox"
              checked={available}
              onChange={() => setAvailable(!available)}
            />
          </div>
        </div>

        {/* Benefits */}
        <div>
          <label className="block mb-2 font-medium">Key Benefits</label>
          <textarea
            value={benefit}
            onChange={(e) => setBenefit(e.target.value)}
            className="w-full px-4 py-2 border border-gray-200 rounded-md"
            placeholder="Enter benifit of the product..."
          />
        </div>

        {/* Description */}
        <div>
          <label className="block mb-2 font-medium">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-2 border border-gray-200 rounded-md"
            placeholder="Enter product description..."
          />
        </div>

        {/* Images */}
        <div>
          <label className="block mb-2 font-medium">Upload Product Images</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {images.map((img, idx) => (
              <div
                key={idx}
                className="relative flex items-center justify-center w-full aspect-square bg-gray-100  border border-gray-200 border-dashed rounded-lg overflow-hidden group"
              >
                {img ? (
                  <img
                    src={img}
                    alt={`preview-${idx}`}
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <label className="cursor-pointer flex items-center justify-center w-full h-full text-gray-500 group-hover:text-blue-600 text-sm">
                    <span>Click to upload</span>
                    <input
                      type="file"
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      onChange={(e) => handleImageChange(e, idx)}
                    />
                  </label>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="flex flex-row gap-4 justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`px-6 py-2 rounded-md text-white cursor-pointer ${
              isSubmitting ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {isSubmitting ? "Adding..." : "+ Add Now"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
