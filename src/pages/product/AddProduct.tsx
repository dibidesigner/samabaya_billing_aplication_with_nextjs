import React, { useEffect, useState } from "react";
import axiosInstance from "../../apiinstance/apiUrl";
import { useNavigate } from "react-router-dom";
import { categorydata } from "../../redux/product/productCategorySlice";
import { weightunit } from "../../redux/product/weightunitSlice";
import { toast } from "react-toastify";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import { productListApi } from "../../redux/dashboardslice/productList";
import Apilist from "../../apiinstance/Apilist";



const AddProduct = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [barcode, setBarcode] = useState(0);
  const [productCode,setProductCode] = React.useState("")
  const [productname, setProductname] = useState("");
  const [productType, setProductType] = useState("");

  const [benefit, setBenefit] = useState("");
  const [price, setPrice] = useState(0);
  const [purchasePrice, setpurchasePrice] = useState(0);
  
  const [quantity, setQuantity] = useState(0);
  const [description, setDescription] = useState("");
  const [stock, setStock] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [available, setAvailable] = useState(false);
  const [weightUnit, setWeightUnit] = useState("");
  const [images, setImages] = useState(["", "", "", "", ""]);
  const [isSubmitting, setIsSubmitting] = useState(false);


  const [statusType,setStatusType] = React.useState("")

 

  const category = useAppSelector((state) => state.productcategory);
  const { weightunitdata } = useAppSelector((state) => state.weightunit);


  useEffect(() => {
    dispatch(categorydata());
    dispatch(weightunit());
  }, [dispatch]);

 
  const handleImageChange = (e:any, index:number) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Only image files are allowed.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const updatedImages = [...images];
      updatedImages[index] = reader.result as string;
      setImages(updatedImages);
    };
    reader.readAsDataURL(file);
  };


  const validateForm = () => {
    if (!productname.trim()) return toast.error("Product name is required.");
    if (!selectedCategory) return toast.error("Please select a category.");
    if (price <= 0) return toast.error("Price must be greater than 0.");
    if (stock <= 0) return toast.error("Stock must be greater than 0.");
    if (purchasePrice <= 0) return toast.error("Purchase must be greater than 0.");


    if(!barcode) {
      return toast.error("Please Scan Product");
    }

  
    
    if (images.every((img) => img === "")) return toast.error("Please upload at least one image.");
    return true;
  };

  
  const handleSubmit = async (e:any) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    const payload = {
      productname,
      productType,
      productCode,
      barcode,
      benefit,
      price: price,
      purchasePrice,
      quantity: quantity,
      stock: stock,
      category: selectedCategory,
      availability: available,
      weightunit: weightUnit,
      description,
      imageBase641: images[0],
      imageBase642: images[1],
      imageBase643: images[2],
      imageBase644: images[3],
      imageBase645: images[4],
    };

    try {
      const res = await axiosInstance.post(Apilist.addproduct, payload, {
        headers: { "Content-Type": "application/json" },
      });

      if (res.data.success) {
        dispatch(productListApi());
        navigate("/dashboard/products");
        toast.success("Product added successfully!");
      } else {
        toast.error("Something went wrong.");
      }
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full p-4 bg-white rounded-lg shadow-lg">
      <h2 className="text-xl font-bold mb-6 text-center">Add New Product</h2>

      

      <form onSubmit={handleSubmit} className="space-y-6 w-full">

      <div className="flex flex-row gap-4">
          <div className="w-full">
            <label className="block mb-2 font-medium text-xs">Product Barcode*</label>
            <input
              type="text"
              value={barcode}
              onChange={(e) => setBarcode(Number(e.target.value))}
              className="w-full px-4 py-2 border border-gray-200 rounded-md"
              placeholder="000000000000"
              required
            />
          </div>

         <div className="w-full">
            <label className="block mb-2 font-medium text-xs">Product Code*</label>
            <input
              type="text"
              value={productCode}
              onChange={(e) => setProductCode(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-md placeholder:text-sm"
              placeholder="Enter product Code"
              required
            />
         </div>
      </div>
       

        <div className="grid md:grid-cols-2 gap-2">
  
          <div>
            <label className="block mb-2 font-medium text-xs ">Product Name*</label>
            <input
              type="text"
              value={productname}
              onChange={(e) => setProductname(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-md placeholder:text-sm"
              placeholder="Enter Product Name"
              required
            />
          </div>

   
          <div>
            <label className="block mb-2 font-medium text-xs">Product Category*</label>
            <select
              className="w-full py-2 border border-gray-200 rounded-md text-sm pl-4"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              required
            >
              <option value="">Select a category</option>
              {category?.productCategory?.map((item, index) => (
                <option key={index} value={item.prouctCategory}>
                  {item.prouctCategory}
                </option>
              ))}
            </select>
          </div>

          <div className="pt-2">
              <div>
                <label className="block mb-2 font-medium text-xs">Sale Price (₹)* <span className="text-xs text-red-600 font-normal">For Open Product Please Enter Price per Kg</span></label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-200 rounded-md"
                  placeholder="2999.99"
                  required
                />
              </div>

              <div>
                <label className="block mb-2 font-medium mt-4 text-xs">Purchase Price (₹)*</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={purchasePrice}
                  onChange={(e) => setpurchasePrice(Number(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-200 rounded-md"
                  placeholder="2999.99"
                  required
                />
              </div>
          </div>

          <div className="flex flex-row gap-5 pt-2">
            <div>
              <label className="block mb-2 font-medium text-xs">Product Type*</label>
              <select
                className="w-[150px] py-2 border border-gray-200 rounded-sm pl-4 text-sm"
                value={productType}
                onChange={(e) => {setProductType(e.target.value),setStatusType(e.target.value)}}
                required
              >
                <option value="">Type</option>
                <option value="weight">Weight Product</option>
                <option value="open">Open Product</option>

              </select>
            </div>
            {
              statusType == "weight" &&
                  <>
                      <div>
                        <label className="block mb-2 font-medium text-xs">Quantity*</label>
                        <input
                          type="number"
                          min="0"
                          value={quantity}
                          onChange={(e) => setQuantity(Number(e.target.value))}
                          className="w-[150px] py-2 border border-gray-200 rounded-sm pl-4"
                          placeholder="0"
                          required
                        />
                      </div>
                      <div>
                        <label className="block mb-2 font-medium text-xs">Unit*</label>
                        <select
                          className="w-[150px] py-2 border border-gray-200 rounded-sm pl-4 text-sm"
                          value={weightUnit}
                          onChange={(e) => setWeightUnit(e.target.value)}
                          required
                        >
                          <option value="">Select unit</option>
                          {weightunitdata?.map((item, index) => (
                            <option key={index} value={item.weightunit}>
                              {item.weightunit}
                            </option>
                          ))}
                        </select>
                      </div>
                  </>
              }

           
          </div>



          <div>
                <label className="block mb-2 font-medium text-xs">Stock* {statusType == "open" && <span className="text-xs text-red-400">Stock must be entered in grams</span>}</label>
                <input
                  type="number"
                  min="0"
                  value={stock}
                  onChange={(e) => setStock(Number(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-200 rounded-md"
                  placeholder="10"
                  required
                />
          </div>
             
          


          <div className="flex flex-row justify-start items-center gap-2 pl-10">
            <label className="block  font-medium text-xs">Available</label>
            <input
              type="checkbox"
              checked={available}
              onChange={() => setAvailable(!available)}
            />
          </div>
        </div>

  
        <div>
          <label className="block mb-2 font-medium text-xs">Key Benefits</label>
          <textarea
            value={benefit}
            onChange={(e) => setBenefit(e.target.value)}
            className="w-full px-4 py-2 border border-gray-200 rounded-md placeholder:text-sm"
            placeholder="Enter benefit of the product..."
          />
        </div>


        <div>
          <label className="block mb-2 font-medium text-xs">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-2 border border-gray-200 rounded-md placeholder:text-sm"
            placeholder="Enter product description..."
          />
        </div>

     
        <div>
          <label className="block mb-4 font-medium text-xs">Upload Product Images</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {images.map((img, idx) => (
              <div
                key={idx}
                className="relative flex items-center justify-center w-full  h-[200px] bg-gray-100 border border-gray-200 border-dashed rounded-lg overflow-hidden group"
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
                      accept="image/*"
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      onChange={(e) => handleImageChange(e, idx)}
                    />
                  </label>
                )}
              </div>
            ))}
          </div>
        </div>

     
        <div className="flex flex-row gap-4 justify-center">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-32 h-10 rounded-md text-white cursor-pointer ${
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
