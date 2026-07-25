import React, { useEffect,useCallback, useState, useRef } from "react";
import SearchProduct from "./SearchProduct";
import { useLiveDateTime } from "./DateTime";
import { useAppDispatch, useAppSelector } from "../redux/store";
import { IoCloseCircle, IoSearchSharp } from "react-icons/io5";
import { toast } from 'react-toastify';
import { FiMinus } from "react-icons/fi";
import { 
  removeProductFromBilling,
  clearBillingData,
  callbilling,
  quantityIncrement,
  quantityDecrement,
  setQuantity,
  setWeight,
  addDiscount
} from "../redux/billing/addproductgetproduct";
import imageObj from "../imageObj";
import { GoScreenFull } from "react-icons/go";
import { GoScreenNormal } from "react-icons/go";
import BillingScanner from "./Scanner/BarcodeScanner";
import TypeSearch from "./TypeSearch";
import ScanningAnimation from "./ScanningAnimation";
import { toggleSearch } from "../redux/toggleSearch";
import SuccessAnimation from "./SuccessAnimation";
import { LuFilePlus } from "react-icons/lu";
import ReactIcons from "../ReactIcons";
import { Link, useNavigate } from "react-router-dom";
import Typebarcodescanner from "./Scanner/Typebarcodescanner";
import axiosInstance from "../apiinstance/apiUrl";
import Apilist from "../apiinstance/Apilist";
import { useLogout } from "../hooks/logout";




type ProductType={
  _id?:string,
  imageBase641?:string,
  barcode?:number,
  availability:boolean,
  productName?:string,
  productType?:string,
  productCategory?:string,
  quantity:number,
  productUnit?:number,
  price?:number,
  stock?:number,
  
}

type CustomerDetailsType ={
   fullname?:string
}


export default function BillingBase(){

  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const logout = useLogout()
  const { time12h, date } = useLiveDateTime();



  const [product,setProduct] = useState<ProductType>({})
  const [customerDetails, setCustomerDetails] = useState<CustomerDetailsType >({})
  const [buyerName,setBuyerName] = React.useState("")
  const [buyerMo,setBuyerMo] = useState("")
  const [clientMoney,setClientMoney] = useState("")
  const [returnAmount,setReturnAmount] = useState(0)
  const [calculate,setCalculate] = useState(false)
  const [orderSuccess,setOrderSuccess] = useState(false)
  const [QRCode,setQRCode] = useState(false)
  const [scan,setScan] = useState(false)
  const [fullscreen,setFullscreen] = useState(false)
  const [weightPopup,setWeightPopup] = React.useState(false)


  

  useEffect(()=>{
    setBuyerName(customerDetails?.fullname)
  },[customerDetails])
  
  


  useEffect(()=>{
      setReturnAmount(
       Number(clientMoney) - Number(totalGlobalPrice)
      ) 
  },[clientMoney])
  
  



  const {token} = useAppSelector((state)=>state.tokenSlice) 
  const {barcodeSearch} = useAppSelector((state)=>state.SearchSwitch) 
  const [recentbillid,setRecentBillId] = useState("")
  const [weightQty, setWeightQty] = useState(0)



  const handleF2Press = useCallback((event: KeyboardEvent) => {
    if (event.key === "F2") {
      event.preventDefault();
      setScan((prev) => !prev); 
    }

    if (event.key === "Escape") {
      event.preventDefault();
      cancelBilling()
    }
  }, []);

    useEffect(() => {
      window.addEventListener("keydown", handleF2Press);
      return () => {
        window.removeEventListener("keydown", handleF2Press);
      };
  }, [handleF2Press]);

  const { billingdata, totalGlobalPrice } = useAppSelector(
  (state) => state.billingsearchdata
);


const ChangeWeight = (
  id: string,
  price: number,
  slno: number,
  stock: number
) => {

  setWeightSet({
    productid: id,
    productPrice: price,
    billSlNo: slno,
    stock: stock
  });

  setWeightPopup(true);
};



const viewProduct=async(itemid:any)=>{
       try {
        if (!itemid) return;
  
        const { data } = await axiosInstance.post(`${Apilist.singleProduct}`,itemid);
        setProduct(data?.singleoproduct);
      
     } catch (error) {
          toast.error("Internal Error, please try later....")
       }
  }

const getCustomerInformation=async()=>{
    try {
      if(!buyerMo){
        toast.error('Please enter mobile no');
        return;
      }
      const res = await axiosInstance.post(Apilist.customerinformation, buyerMo)
      setCustomerDetails(res?.data?.customerinformation)
    } catch (error:unknown) {
      toast.error("Details Not Found");
    }
  }


  const handleRemoveProduct = (productId: string) => {
    dispatch(removeProductFromBilling(productId));
  };


  const cancelBilling=()=>{
    dispatch(clearBillingData())
    setCustomerDetails({})
    setProduct({})
    setBuyerMo("")
    setBuyerName("")
  }


  const handleFullScreen = () => {
        const element = document.documentElement; 

        if (!document.fullscreenElement) {
          element.requestFullscreen().catch((err) => {
            toast.error("Failed to fullscreen Mode")
          });
          setFullscreen(true)
        } else {
          document.exitFullscreen();
          setFullscreen(false)
        }
      };


  const adddiscount=(itemid:string,discount:number)=>{
    if(discount > 100){
      toast.error("Please Provide number between 1-100")
      return;
    }
    dispatch(addDiscount({itemid, discount: discount }))
  }    



  const CashBillNow = async () => {
        try {
          const billby = token?.logeduser?.fullname;

          const customerinformation = {
            buyerName,
            buyerMo,
            billby,
            billingdata,
            totalMoney: totalGlobalPrice
          };

          const recentbill = await axiosInstance.post(
            Apilist.offlineorder,
            customerinformation
          );

          const newBillId = recentbill.data.offlineorderstatus._id;

          setRecentBillId(newBillId);

          setCalculate(false);
          setOrderSuccess(true);

        } catch (error) {
          toast.error("Something went Wrong");
        }
      };

    


    const [weightSet,setWeightSet] = React.useState({
         productid:"",
         productPrice:0,
         billSlNo:0,
         stock:0
    })
            
          const WeightChange = () => {
                const qtyGram = Number(weightQty);

                if (!qtyGram || qtyGram <= 0) {
                  toast.error("Enter valid weight");
                  return;
                }

                if (weightQty > weightSet.stock) {
                  toast.error("Stock not available");
                  return;
                }

                dispatch(setWeight({
                  itemid: weightSet.productid,
                  weight: qtyGram
                }));

                setWeightPopup(false);
        };


      const printBill = async (id: string) => {

        try {

          const res = await axiosInstance.post(
            Apilist.billinglist,
            { id },
            {
              responseType: "blob"
            }
          );

          const blob = new Blob([res.data], { type: "application/pdf" });

          const url = window.URL.createObjectURL(blob);

          const printWindow = window.open(url);

          if (printWindow) {
            printWindow.onload = () => {
              printWindow.focus();
              printWindow.print();
            };
          }

          setOrderSuccess(false);
          cancelBilling()

        } catch (error) {

          toast.error("Failed to Print Bill");

        }

  }; 






return(
        <div className="w-full flex flex-col justify-start h-screen items-centers bg-[#F0E4D3] relative">
         
          
          {
            barcodeSearch == "barcode" &&

            <div className="absolute left-[30%] bottom-[50%] flex justify-center items-center z-50">
              <BillingScanner />
              <div className="w-[500px] h-[70px]  flex flex-col justify-center items-center gap-5">
                   <div className="w-64">
                        <ScanningAnimation width="w-96" height="h-16" />
                    </div>
              </div>
              <div className="absolute -right-5 -top-6 cursor-pointer" onClick={()=>dispatch(toggleSearch())}>
                             <IoCloseCircle size={24} color="red"/>
              </div>
            </div>

          }

          {
            barcodeSearch == "typesearch" &&

            <div className="absolute left-[30%] top-[20%] flex justify-center items-center z-50">
              <TypeSearch />
            </div>

          }

          {
            barcodeSearch == "bartypesearch" &&

            <div className="absolute left-[30%] top-[20%] flex justify-center items-center z-50">
              <Typebarcodescanner />
            </div>

          }


          {
            weightPopup &&
        
            <div className="absolute left-[30%] top-[20%] flex flex-col justify-center items-center z-50 bg-white p-10 border border-gray-300 ">
              <div className="w-full inline-flex justify-start text-sm mb-1"><span className="font-semibold mr-2">Note:</span> Enter in Gram<span className="text-red-600 ml-1">*</span></div>
              <div className="relative">
                  <input type="text" placeholder="Set Weight" className="w-72 h-12 border border-gray-300 placeholder:text-sm bg-white shadow rounded-sm pl-4 focus:outline-gray-500" 
                     onChange={(e)=>setWeightQty(Number(e.target.value))}
                  />
                  <div className="absolute -top-6 -right-4">
                    <ReactIcons.close size={22} color="red" className="cursor-pointer" onClick={()=>setWeightPopup(false)}/>
                  </div>
              </div>
              <div className="px-10 py-2 bg-blue-700 hover:bg-blue-800 duration-300 transition-colors cursor-pointer mt-2 text-white rounded-sm" onClick={WeightChange}>Confirm</div>
            </div>
           

          }



          {
            orderSuccess &&

            <div className="absolute left-[30%] bottom-[30%] flex justify-center items-center z-50">
              
                  <div className="w-[500px] h-[400px] bg-white shadow flex flex-col justify-center items-center gap-4">
                    <div className="flex flex-col justify-center items-center">
                      <SuccessAnimation />
                      <div>Order Successfully Completed</div>
                    </div>
                      
                      <div className="text-3xl text-green-700 font-bold">Rs.{totalGlobalPrice}/-</div>
                      <div className="flex flex-row justify-center items-center gap-10 mt-2">
                        <div className="text-xs cursor-pointer hover:underline flex flex-row justify-center items-center gap-1 duration-300 transition-colors hover:text-green-700 font-extralight" 
                          onClick={()=>
                            {
                            setOrderSuccess(false),
                            cancelBilling()
                            }}><LuFilePlus size={17}/> <div>Generate a New Bill</div>
                        </div>
                        <div className="text-xs cursor-pointer hover:underline flex flex-row justify-center items-center gap-1 duration-300 transition-colors hover:text-green-700 font-extralight" 
                              onClick={() => {
                                printBill(recentbillid);
                              }}><ReactIcons.printer size={18}/> <div>Print Bill</div>
                        </div>

                      </div>
                      
                  </div>
              </div>

            }


         

          {
            calculate &&

            <div className="absolute left-[30%] bottom-[30%] flex justify-center items-center z-50">
              <div className="flex flex-col justify-center items-center gap-5 py-5 px-20 bg-[#273F4F] shadow-md text-white">
                <div className="w-full flex flex-row justify-center items-center gap-6">
                  <div className="w-32 h-10 border border-gray-500 rounded-sm">
                     <input type="text" placeholder="00.00/-" value={clientMoney} onChange={(e)=>setClientMoney(e.target.value)} className="w-full h-full  rounded-sm pl-5 focus:outline-none focus:border-none"/>
                  </div>
                  <div><FiMinus /></div>
                  <div>{totalGlobalPrice}.00/-</div>
                  <div>=</div>
                  <div className="text-2xl">{returnAmount}.00/-</div>
                </div>
                <div className="flex flex-row justify-center items-center gap-3">
                   <div className="px-6 py-2 bg-[#7B4019] rounded-sm inline-flex justify-center items-center text-white cursor-pointer" onClick={()=>setCalculate(false)}>Close</div>
                   <div className="px-6 py-2 bg-[#FFECC0] rounded-sm inline-flex justify-center items-center text-black cursor-pointer" onClick={CashBillNow}>Sale Now</div>
                </div>
              </div>
              
            </div>

          }

          {
            scan &&

            <div className="absolute left-[35%] top-[30%] flex justify-center items-center z-50">
              <div className="flex flex-col justify-center items-center gap-5 py-6 px-20 bg-[#273F4F] shadow-md text-white">
                 <div>
                  <input type="text" placeholder="XX X XX XXXX XX" className="bg-white w-76 h-10 focus:outline-none text-black placeholder:text-sm pl-5"/>
                 </div>
              </div>
              
            </div>

          }


          {
            QRCode &&

            <div className="absolute left-[30%] bottom-[30%] flex justify-center items-center z-50">
              <div className="flex flex-col justify-center items-center w-[400px] h-[400px] bg-white shadow-md ">
                 <img src={imageObj.qrcode} alt="QR Code" className=""/>
                 <div onClick={()=>setQRCode(false)} className="cursor-pointer">Close</div>
              </div>
              
            </div>

          }
          
          <div className="w-full py-2 bg-[#273F4F] text-white flex flex-row justify-between px-3 text-sm gap-10 pr-12">
            <div className="flex flex-row justify-center items-center gap-3">
              <div>Customer Name :</div>
              <div>
                  <input type="text" placeholder="Enter Customer Name" value={buyerName || ""} onChange={(e)=>setBuyerName(e.target.value)}  className="w-56 h-7 focus:outline-none pl-4 placeholder:text-xs bg-white text-black rounded-sm"/>
              </div>
              
            </div>

            <div className="flex flex-row justify-center items-center gap-2 relative">
             <div>Mobile No :</div>
             <div>
                <input type="text" placeholder="Enter mobile no" value={buyerMo} onChange={(e)=>setBuyerMo(e.target.value)}  className="w-56 h-7   focus:outline-none pl-4 placeholder:text-xs bg-white text-black rounded-sm"/>
             </div>
             <div className="w-8 h-full bg-white rounded-sm text-green-600 flex justify-center items-center cursor-pointer" onClick={()=>getCustomerInformation()}>
              <IoSearchSharp />
             </div>

           
           </div>

           <div className="flex flex-row justify-center items-center gap-2">
             <div>Customer Type :</div>
             <div>
                <div className="font-semibold  text-[#D2C1B6]">Regular</div>
             </div>
           </div>


           <div className="flex flex-row justify-center items-center gap-2">
             <div>Membership :</div>
             <div>
                <div className="font-semibold  text-[#D2C1B6]">Yes</div>
             </div>
           </div>

           <div className="flex flex-row justify-center items-center gap-2">
             <div>Date :</div>
             <div>
                <div className="font-semibold  text-[#D2C1B6] w-50">{date},{time12h}</div>
             </div>
           </div>

           <div className="flex flex-row justify-center items-center gap-2">
             <div>Billing By :</div>
             <div>
                <div className="font-semibold  text-[#D2C1B6]">{token?.logeduser?.fullname}</div>
             </div>
           </div>

           <div className="flex flex-row justify-center items-center gap-2 text-lg">
             <div className="cursor-pointer" onClick={handleFullScreen}>
              {
                fullscreen ? <GoScreenNormal /> : <GoScreenFull />
              }  
             </div>
           </div>

          </div>
          <div className="w-full grid grid-cols-12 py-2 justify-center items-center">
            <div className="col-span-4 pl-10 justify-center">
              <Link to="/dashboard" className='2xl:block hidden'><img src={imageObj.cutlogo} className='w-auto h-12 ' alt='Logo'/></Link>
            </div> 
            <div className="col-span-6 flex flex-row justify-end items-center pr-2">
              
              <div className="px-6 py-2 bg-[#FDAAAA] hover:bg-[#ec8686] duration-500 transition-colors mr-5 text-xs rounded-md text-black cursor-pointer flex flex-row justify-center items-center gap-2" onClick={cancelBilling}>Cancel<span className="px-2 py-1 bg-[#eb9c9c]">Esc</span></div>

              <div className="px-6 py-3 bg-[#4FB7B3] hover:bg-[#389794] duration-500 transition-colors mr-5 text-xs rounded-md text-black cursor-pointer flex flex-row justify-center items-center gap-2" onClick={cancelBilling}>Create New Bill</div>
              
              <SearchProduct />
            </div>
            <div className="col-span-2 flex flex-row justify-center items-center gap-8" >
              <div className="text-sm font-normal hover:font-semibold text-green-600 hover:text-green-700 duration-300 transition-all cursor-pointer" onClick={()=>navigate("/dashboard")}>Go to Dashboard</div>
              <div className="flex flex-row justify-center items-center gap-1 text-red-600 hover:text-red-700 duration-300 transition-colors cursor-pointer" onClick={logout}>
                 <ReactIcons.logout /><div className="text-sm">Log out</div>
              </div>
              
            </div>
          </div>
          <div className="w-full grid grid-cols-12 h-[80%] p-1 ">
            <div className="2xl:col-span-10 lg:col-span-9 h-full border max-h-[800px] bg-white border-gray-200 overflow-y-auto overflow-hidden  relative" onClick={()=>setProduct({})}>   

              <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 z-20 absolute" >
                        <thead className="w-full text-xs text-white   bg-gradient-to-r from-[#064232] to-[#0a6f52]">
                          <tr className="text-xs">
                            <th scope="col" className="p-2">#</th>
                            <th className="px-6 py-2">Barcode Id</th>
                            <th className="px-6 py-2">Product Name</th>
                            <th className="px-6 py-2">Stock</th>
                            <th className="px-6 py-2">Unit</th>
                            <th className="px-6 py-2">Product Price(₹)</th>
                            <th className="px-6 py-2">Quantity</th>
                            <th className="px-6 py-2">Discount</th>
                            <th className="px-6 py-2">Total Price(₹)</th>
                            <th className="px-6 py-2">Action</th>
                     
                          </tr>
                        </thead>
              
                        <tbody className="w-full py-4  overflow-hidden overflow-y-auto">
                              {

                                  billingdata.map((item:any,index:number)=>(

                                    
                                      <tr key={index} 
                                        className={` h-10 hover:bg-green-100 bg-opacity-80  ${index % 2 == 0? "bg-[#F9F5F0]" : "bg-[#D9E9CF]"} ${item?._id == product._id && "border border-green-400 bg-green-100"} `}
                                      >
                                        <td className="w-4 2xl:py-2 lg:py-1 flex justify-center items-center">{index + 1}</td>
                                        <th
                                          scope="row" onClick={()=>viewProduct(item?._id)}
                                          className="px-6 2xl:py-2 lg:py-1 font-medium whitespace-nowrap  text-black hover:text-green-700 cursor-pointer  relative group"
                                          
                                        >
                                        {item?.barcode ? item?.barcode : <div className="text-xs text-gray-400 font-normal">Not Available</div>}
                                        </th>
                                        <td className="px-6 2xl:py-2 lg:py-1 text-black relative group hover:text-green-700 cursor-pointer" onClick={()=>viewProduct(item?._id)}>
                                          {item?.productName} 
                                        </td>
                                        <td className="px-6 2xl:py-2 lg:py-1 text-red-500">{item?.stock}</td>
                                        
                                        <td className="px-6 2xl:py-2 lg:py-1 font-semibold ">{
                                          item.productType == "open" ||
                                        <div>{item?.quantity} {item?.productUnit}</div>
                                        
                                        }</td>
                                       
                                       
                                          
                                        <td className="px-6 2xl:py-2 lg:py-1 text-gray-700">
                                          {item.price.toFixed(2)}/-
                                        </td>
                                        
                                        <td className="px-6 py-2">
                                                    {
                                                      (item.productType == "open" || item.productType == "" ) ? (

                                                        // ✅ WEIGHT PRODUCT
                                                        <div className="flex flex-row gap-4">
                                                          <div className="text-sm font-semibold">
                                                            {item.weightQty || 0} gm
                                                          </div>

                                                          <div
                                                            className="text-green-700 cursor-pointer"
                                                            onClick={() =>
                                                              ChangeWeight(item._id, item.price, index + 1, item.stock)
                                                            }
                                                          >
                                                            Set Weight
                                                          </div>
                                                        </div>

                                                      ) : (

                                                        // ✅ PACK PRODUCT
                                                        <div className="flex gap-6 items-center">
                                                          <div onClick={() => dispatch(quantityDecrement(item._id))}>
                                                            <ReactIcons.minus />
                                                          </div>

                                                          <div>{item.cartQuantity}</div>

                                                          <div onClick={() => dispatch(quantityIncrement(item._id))}>
                                                            <ReactIcons.Add />
                                                          </div>
                                                        </div>

                                                      )
                                                    }
                                        </td>


                                        <td className="px-6 2xl:py-2 lg:py-1 text-gray-700 flex flex-row gap-2 justify-start items-center">
                                          <div>
                                          <input type="text" className="w-20 h-full bg-white border border-gray-200 focus:outline-none pl-2" onChange={(e)=>adddiscount(item._id,Number(e.target.value))}/> 
                                          
                                          </div>
                                         
                                        </td>

                                        {/* <td className="px-6 py-2 font-bold text-green-700">
                                            

                                            {

                                              (item.productType == "open" || item.productType == "" ) ? (item.price / 1000) * (item.weightQty || 0) - item.finalPrice :

                                               ((item.price * item.cartQuantity ) - item.finalPrice )
                                            }

                                           
                                           
                                        </td> */}
                                        <td className="px-6 py-2 font-bold text-green-700">
                                          {
                                            (() => {
                                              const baseTotal =
                                                (item.productType === "open" || item.productType === "")
                                                  ? (item.price / 1000) * (item.weightQty || 0)
                                                  : item.price * (item.cartQuantity || 0);

                                              const discountAmount = (item.discount || 0) / 100 * baseTotal;

                                              return baseTotal - discountAmount;
                                            })()
                                          }
                                        </td>
                                        {/* (item.price * item.cartQuantity - (item.disount/item.price)*100).toFixed(2) */}
                                        <td className="px-6 2xl:py-2 lg:py-1   duration-500 transition-colors cursor-pointer flex flex-row justify-between items-center ">

                                          <div className="text-red-500 text-xs hover:text-red-600" onClick={()=>handleRemoveProduct(item._id)}>Remove </div>
                                       
                                        </td>
                                      
                                      </tr>
                                      ))

                                }
               
                        </tbody>

             
              </table>
                        
              <div className="absolute  z-0 opacity-15 pointer-events-none">

                
                <img
                  src={imageObj.billingbgImage}
                  alt="Billing bg Image"
                  className="w-full h-auto object-cover"
                />
              </div>
                    
            </div>
            <div className="2xl:col-span-2 lg:col-span-3 h-full bg-[#F9F5F0] flex flex-col justify-start items-center">
              <div className="mt-5 lg:hidden 2xl:block mb-3">Product Details</div>
              {
                (Object.keys(product).length) <= 0 ? 
                <div className="w-[90%] h-[310px] bg-[#FFF0DD] flex flex-col justify-center items-center">
                  <div>Select a Product to </div>
                  <div>View Details</div>
                </div> 
                : 
              

          (
              <div className="w-full flex flex-col justify-center items-center">
                <div className="w-[90%] h-[270px] flex justify-center items-center bg-yellow-500 lg:mt-4 2xl:mt-0 relative overflow-hidden">
                  <img src={product?.imageBase641} alt="Product Image" className="z-32 "/>
                  <div className="absolute z-40 top-4 left-3">
                    <div className="px-3 py-3 rounded-full bg-gray-200 inline-flex justify-center items-center">{product?.stock}</div>
                    
                  </div>
                  <div className="absolute z-40 top-4 right-4">
                   
                    <div>
                      {
                        !product?.availability && <div>Not Available</div> 
                      }
                    </div>
                  </div>
              </div>
              <div className="w-full flex flex-col justify-center items-start px-10 mt-9 py-2">
                    <div>Product Name : </div>
                    <div className="font-semibold">{product?.productName}</div>
              </div>

              <div className="w-full flex flex-col justify-center items-start px-10 py-3">
                    <div>Product Category : </div>
                    <div className="font-semibold">{product?.productCategory}</div>
              </div>
              <div className="w-full flex flex-row justify-start items-center px-10">
                    Quantity : <span className="font-semibold">{product?.quantity} {product?.productUnit}</span>
              </div>
              <div className="w-full flex flex-row justify-center text-2xl font-semibold text-green-600 items-center px-10 mt-7">
                    {product?.price}.00/-
              </div>
              </div>
          )

          }
              
            </div>
          </div>
          

          <div className="w-full grid grid-cols-12 mt-3">
            <div className="col-span-6 flex flex-row justify-end items-center gap-3 text-sm text-white">
            

              <div className="px-7 py-2 bg-[#064232] hover:bg-[#032c21] duration-500 transition-colors rounded-sm cursor-pointer inline-flex flex-row justify-center items-center gap-2 " onClick={()=>{
                if(billingdata.length <= 0){
                  toast.error('No Product Available');
                  return;
                }
                setCalculate(true)}}>Confirm Order</div>
             
              
            </div>
            <div className="col-span-4 flex flex-row justify-end items-center pr-7 gap-2">Total Amount : <span className="font-semibold text-xl text-green-900">{totalGlobalPrice}.00/-</span></div>
            <div className="col-span-2 flex flex-row justify-end items-center gap-2 pr-20">
              
            </div>
          </div>
        </div>
        
        
    )
}