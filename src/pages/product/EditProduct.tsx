import React, { use, useEffect, useState } from "react";
import { categorydata } from "../../redux/product/productCategorySlice";
import { weightunit } from "../../redux/product/weightunitSlice";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import { productListApi } from "../../redux/dashboardslice/productList";
import axiosInstance from "../../apiinstance/apiUrl";


const EditProduct = () => {

    const {id} = useParams()
    const dispatch = useAppDispatch()

    const [isSubmitting,setSubmiting] = useState(false)

  
    //newlist

    const [productname, setProductname] = useState("");

    const [productCode,setProductCode] = React.useState("")

    const [productType, setProductType] = useState("");
    const [category,setSelectedCategory] = useState("")
    const [benifit,setBenefit] = useState("")
    const [description,setDescription] = useState("")
    const [weight,setWeightUnit] = useState("")
    const [stock,setStock]= useState(0)
    const [price,setPrice] = useState(0)
    const [purchasePrice, setpurchasePrice] = useState(0);
    const [quantity,setQuantity]= useState(0)
    const [available,setAvailable] = useState(false)
    const [images,setImage] = useState<string[]>([])
    const [statusType,setStatusType] = React.useState("")

    const [barcode,setBarcode] = React.useState("")

    //redux data
    const {productCategory} = useAppSelector((state) => state.productcategory);
    const { weightunitdata } = useAppSelector((state) => state.weightunit);

    useEffect(() => {
        if (!productCategory || Object.keys(productCategory).length === 0) {
            dispatch(categorydata());
        }

        if (!weightunitdata || Object.keys(weightunitdata).length === 0) {
            dispatch(weightunit());
        }
    }, [dispatch, productCategory, weightunitdata]);


    const handleImageChange = (e: any, index: number) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onloadend = () => {
                const updatedImages = [...images];
                updatedImages[index] = reader.result as string;
                setImage(updatedImages);
            };
            reader.readAsDataURL(file);
            };

   




    const ApiCallforProduct=async()=>{
        try {
            const singleproductdata = await axiosInstance.post(`/products/getproductdetails` ,id)
            const data = singleproductdata?.data?.responsedata
            setProductname(data.productName);
            setProductCode(data.productCode)
            setProductType(data.productType)
            setSelectedCategory(data.productCategory);
            setPrice(data.price);
            setQuantity(data.quantity);
            setStock(data.stock);
            setWeightUnit(data.productUnit);
            setAvailable(data.availability);
            setBenefit(data.benifit);
            setDescription(data.description);
            setBarcode(data.barcode)
            setpurchasePrice(data.purchasePrice)

           const imagedata:string[]  = [
                data.imageBase641,
                data.imageBase642,
                data.imageBase643,
                data.imageBase644,
                data.imageBase645,
                ].filter(Boolean);

                // Always show 5 boxes
                while (imagedata.length < 5) {
                imagedata.push("");
                }

            setImage(imagedata);
            
        } catch (error) {
           toast.error("Something went Wrong")
        }
    }

    

    useEffect(()=>{
        ApiCallforProduct()
    },[])





    const handleSubmit = async (e: any) => {
            e.preventDefault();
            setSubmiting(true);

            try {
                const payload = {
                productName: productname,
                productType,
                productCode,
                barcode,
                productCategory: category,
                price,
                purchasePrice,
                quantity,
                stock,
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

                await axiosInstance.put(
                `/products/updateProduct/${id}`,
                payload
                );

                dispatch(productListApi());
                toast.success("Product updated successfully ");
            } catch (error: any) {
            } finally {
                setSubmiting(false);
            }
            };

  

  return (
    <div className="w-full p-4 bg-white rounded-lg shadow-lg">
      <h2 className="text-xl font-bold mb-4 text-center">Edit Product</h2>
      <div className="inline-flex justify-center items-center py-4 text-xs">Product Code : <span >{productCode ? <div className="font-semibold text-green-900 ml-2 mr-2">{productCode}</div> : <div className="text-gray-400 text-xs ml-3 font-normal">Not Available</div>}</span> <span className="text-xs ml-2 text-red-400">{ productCode && "Non Editable" }</span></div>

      

      <form onSubmit={handleSubmit} className="space-y-6">
         <div className="flex flex-row gap-4">
             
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

              <div className="w-full">
                  <label className="block mb-2 font-medium text-xs">Product Barcode*</label>
                  <input
                    type="text"
                    value={barcode}
                    onChange={(e) => setBarcode(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-200 rounded-md"
                    placeholder="000000000000"
                    required
                  />
                </div>
            </div>

        <div className="grid md:grid-cols-2 gap-2">
           
       
          <div>
            <label className="block mb-2 font-medium text-xs">Product Name*</label>
            <input
              type="text"
              value={productname}
              onChange={(e) => setProductname(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-md"
              placeholder="Enter Product Name"
              required
            />
          </div>


          <div>
            <label className="block mb-2 font-medium text-xs">Product Category*</label>
           <select
                className="w-full py-2 border border-gray-200 rounded-md pl-4 text-sm"
                value={category}
                onChange={(e) => setSelectedCategory(e.target.value)}
                required
                >
                <option value="">Select category</option>
                {productCategory?.map((item:any, index:number) => (
                    <option key={index} value={item.productCategory || item.prouctCategory}>
                    {item.productCategory || item.prouctCategory}
                    </option>
                ))}
                </select>

          </div>

          <div className="pt-2">
            <div>
              <label className="block mb-2 font-medium text-xs">Sale Price (₹)*</label>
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
              <label className="block mb-2 font-medium text-xs pt-2">Purchase Price (₹)*</label>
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
                  <option>--Select--</option>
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
                className="w-[150px] py-2 border border-gray-200 rounded-sm pl-4"
                value={weight}
                onChange={(e) => setWeightUnit(e.target.value)}
                required
                >
                {weightunitdata?.map((item:any, index:number) => (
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
                <label className="block mb-2 font-medium text-xs">Stock*</label>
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
            value={benifit}
            onChange={(e) => setBenefit(e.target.value)}
            className="w-full px-4 py-2 border border-gray-200 rounded-md"
            placeholder="Enter benefit of the product..."
          />
        </div>

    
        <div>
          <label className="block mb-2 font-medium text-xs">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-2 border border-gray-200 rounded-md"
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
                    <div>
                       <img
                            src={img}
                            alt={`preview-${idx}`}
                            className="object-cover w-full h-full"
                       />
                    </div>
                 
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
            className={`px-10 py-2 rounded-md text-white cursor-pointer ${
              isSubmitting ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {isSubmitting ? "Changing..." : "Change Now"}
          </button>
        </div> 
      </form> 
    </div>
  );
};

export default EditProduct;
