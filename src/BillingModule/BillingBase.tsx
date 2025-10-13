import React, { useEffect,useCallback, useState } from "react";
import { RiQrScan2Line } from "react-icons/ri";
import SearchProduct from "./SearchProduct";
import { tokenSliceapicall } from "../redux/tokenSlice";
import { useLiveDateTime } from "./DateTime";
import { useAppDispatch, useAppSelector } from "../redux/store";
import axiosInstance from "../redux/api/apiUrl";
import Apilist from "../redux/api/Apilist";
import { IoSearchSharp } from "react-icons/io5";
import { toast, ToastContainer } from 'react-toastify';
import { IoMdArrowDropdown } from "react-icons/io";
import { FiMinus } from "react-icons/fi";
import { ImArrowRight } from "react-icons/im";
import { IoDocumentAttachOutline } from "react-icons/io5";
import Loader from "./Loader";
import { IoClose } from "react-icons/io5";
import { removeProductFromBilling,clearBillingData, callbilling }  from "../redux/billing/addproductgetproduct";
import imageObj from "../imageObj";
import { GoScreenFull } from "react-icons/go";
import { IoMdArrowDropup } from "react-icons/io";
import { HiOutlineCurrencyRupee } from "react-icons/hi";
import { MdSmartphone } from "react-icons/md";
import { CiSquarePlus } from "react-icons/ci";
import { GoScreenNormal } from "react-icons/go";






export default function BillingBase(){

  const dispatch = useAppDispatch()
  const { time12h, date } = useLiveDateTime();

  const [product,setProduct] = useState({})
  
  const [customerDetails, setCustomerDetails] = useState({})

  const [buyerName,setBuyerName] = useState("")
  const [buyerMo,setBuyerMo] = useState("")


  const [clientMoney,setClientMoney] = useState("")
  const [totalMoney,setTotalMoney] = useState(0)
  const [returnAmount,setReturnAmount] = useState(0)
  const [calculate,setCalculate] = useState(false)
  const [todayRecord,setTodayRecord] = useState([])
  const [todayDataLoading,setTodayDataLoading] = useState(false)
  const [todaylist,setTodayList] = useState(false)
  const [QRCode,setQRCode] = useState(false)
  const [scan,setScan] = useState(false)
  const [fullscreen,setFullscreen] = useState(false)


  useEffect(()=>{
    setBuyerName(customerDetails?.fullname)
  },[customerDetails])


  useEffect(()=>{
      setReturnAmount(
       Number(clientMoney) - Number(totalMoney)
      ) 
  },[clientMoney])
  
  


  useEffect(()=>{
         dispatch(tokenSliceapicall())
    },[])

  const logedadminuser = useAppSelector((state)=>state.tokenSlice)  
 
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

  const {billingdata} = useAppSelector((state)=>state?.billingsearchdata) || {}

  


  const totalPrice = billingdata.reduce((accumulator, currentItem) => {
      return accumulator + currentItem.price; 
    }, 0);

  useEffect(()=>{
     setTotalMoney(totalPrice)
  },[billingdata])  

  const viewProduct=async(itemid:any)=>{
       try {
        if (!itemid) return;
  
        const { data } = await axiosInstance.post(`${Apilist.singleProduct}`,itemid);
        setProduct(data?.singleoproduct);
      
     } catch (error) {
          console.log("Internal Error, please try later....")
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
    } catch (error) {
      toast.error('No Data Found');
    }
  }


  const getTodayOrderRecord =async()=>{
    try {
      setTodayDataLoading(true)
      const res = await axiosInstance.get(Apilist.customerinformation)
      setTodayRecord(res?.data?.todayRecords)
      setTodayDataLoading(false)
    } catch (error) {
      toast.error('Internal Error, Please Try later....');
      setTodayDataLoading(false)
    }
    finally{
      setTodayDataLoading(false)
    }
  }

  const handleRemoveProduct = (productIdToRemove:number) => {
    dispatch(removeProductFromBilling(Number(productIdToRemove)));
};

const cancelBilling=()=>{
   dispatch(clearBillingData())
   setCustomerDetails({})
   setProduct({})
   setBuyerMo("")
   setBuyerName("")
}


const separateMoney = (amount:number) => {
  const digits = String(amount).split('');
  const length = digits.length;
  const parts = [];

  for (let i = 0; i < length; i++) {
    const digit = Number(digits[i]);

    if (digit !== 0) {
      const placeValue = digit * Math.pow(10, length - 1 - i);
      parts.push(placeValue);
    }
  }

  return parts;
};

const dropdownfunction =()=>{
  setTodayList(true),
  getTodayOrderRecord();
  const timer = setTimeout(()=>{
       setTodayList(false)
      },4000);
      
}

const handleFullScreen = () => {
    const element = document.documentElement; // full page

    if (!document.fullscreenElement) {
      element.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable full-screen mode: ${err.message}`);
      });
      setFullscreen(true)
    } else {
      document.exitFullscreen();
      setFullscreen(false)
    }
  };



const saveDraft=async()=>{
  try {
    if(billingdata.length <= 0){
      toast.error('No Product Available');
    }
    const billingby = logedadminuser?.token?.fullname
    if(!billingby){
      toast.error('Billing Person Missing');
    }
    const payload = {
      billingdata,billingby
    }
    //call api
    const res =await axiosInstance.post(Apilist.saveDraft, payload)

    console.log(res?.data)
    
    
  } catch (error) {
    toast.error('Internal Error, Please Try later....');
  }
}
 





 

return(
        <div className="w-full flex flex-col justify-start h-screen items-centers bg-[#F0E4D3] relative">
          <ToastContainer />
          {
            calculate &&

            <div className="absolute left-[30%] bottom-[30%] flex justify-center items-center z-50">
              <div className="flex flex-col justify-center items-center gap-5 py-5 px-20 bg-[#273F4F] shadow-md text-white">
                <div className="w-full flex flex-row justify-center items-center gap-6">
                  <div className="w-32 h-10 border border-gray-500 rounded-sm">
                     <input type="text" placeholder="00.00/-" onChange={(e)=>setClientMoney(e.target.value)} className="w-full h-full  rounded-sm pl-5 focus:outline-none focus:border-none"/>
                  </div>
                  <div><FiMinus /></div>
                  <div>{totalMoney}.00/-</div>
                  <div>=</div>
                  <div className="text-2xl">{returnAmount}.00/-</div>
                </div>
                <div className="flex flex-row justify-center items-center gap-3">
                   <div className="px-6 py-2 bg-[#7B4019] rounded-sm inline-flex justify-center items-center text-white cursor-pointer" onClick={()=>setCalculate(false)}>Close</div>
                   <div className="px-6 py-2 bg-[#FFECC0] rounded-sm inline-flex justify-center items-center text-black cursor-pointer">Sale Now</div>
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
                  <input type="text" placeholder="Enter Customer Name" value={buyerName} onChange={(e)=>setBuyerName(e.target.value)}  className="w-56 h-7 focus:outline-none pl-4 placeholder:text-xs bg-white text-black rounded-sm"/>
              </div>
              
            </div>

            <div className="flex flex-row justify-center items-center gap-2 relative">
             <div>Mobile No :</div>
             <div>
                <input type="text" placeholder="Enter mobile no" onChange={(e)=>setBuyerMo(e.target.value)}  className="w-56 h-7   focus:outline-none pl-4 placeholder:text-xs bg-white text-black rounded-sm"/>
             </div>
             <div className="w-8 h-full bg-white rounded-sm text-green-600 flex justify-center items-center cursor-pointer" onClick={getCustomerInformation}>
              <IoSearchSharp />
             </div>

             <div className="w-8 h-full bg-white rounded-sm text-green-600 flex justify-center items-center cursor-pointer" onClick={dropdownfunction}>
              {
                todaylist ? <IoMdArrowDropup /> :
                (
                  todayDataLoading ? <Loader /> : <IoMdArrowDropdown />
                )
              }
                
             </div>
             <div className="w-full py-2 absolute top-[95%] z-50 flex flex-col justify-center items-end"> 
              
                {
                  todaylist && 

                  (
                    todayRecord.length <= 0 ?
                    <div className="w-[79%]   flex flex-row gap-2 justify-center items-center text-black">
                        <div className="w-full h-8 bg-white inline-flex justify-center items-center">No Orders</div>
                    </div>

                    :

                    <div className="w-[79%] h-32 bg-white ">

                    </div>
                  )
                }
                  
                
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
                <div className="font-semibold  text-[#D2C1B6]">{logedadminuser?.token?.fullname}</div>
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
          <div className="w-full grid grid-cols-12 py-2">
            <div className="col-span-10 flex flex-row justify-end items-center pr-2">
              <div className="px-6 py-2 bg-[#FDAAAA] hover:bg-[#ec8686] duration-500 transition-colors mr-5 text-xs rounded-md text-black cursor-pointer flex flex-row justify-center items-center gap-2" onClick={cancelBilling}>Cancel<span className="px-2 py-1 bg-[#eb9c9c]">Esc</span></div>

              <div className="px-6 py-3 bg-[#4FB7B3] hover:bg-[#389794] duration-500 transition-colors mr-5 text-xs rounded-md text-black cursor-pointer flex flex-row justify-center items-center gap-2" onClick={cancelBilling}>Create New Bill</div>

              <div className="px-6 py-2 bg-[#B6CEB4] hover:bg-[#72aa6d] duration-500 transition-colors text-xs rounded-md text-black cursor-pointer flex flex-row justify-center items-center gap-2" onClick={()=>setScan(!scan)}><RiQrScan2Line size={18}/>Scan Product <span className="px-2 py-1 bg-[#96bb92]">F2</span></div>
              <SearchProduct />
            </div>
            <div className="col-span-2"></div>
          </div>
          <div className="w-full grid grid-cols-12 h-[80%] p-1 ">
            <div className="2xl:col-span-10 lg:col-span-9 h-full border bg-white border-gray-200 overflow-hidden  relative" onClick={()=>setProduct({})}>

              

              <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 z-20 absolute" >
                        <thead className="w-full text-xs text-white   bg-gradient-to-r from-[#064232] to-[#0a6f52]">
                          <tr className="text-xs">
                            <th scope="col" className="p-2">#</th>
                            <th className="px-6 py-2">Product Id</th>
                            <th className="px-6 py-2">Product Name</th>
                            <th className="px-6 py-2">Stock</th>
                            <th className="px-6 py-2">Quantity</th>
                            <th className="px-6 py-2">Product Price(₹)</th>
                            <th className="px-6 py-2">Discount</th>
                            <th className="px-6 py-2">Action</th>
                           
                            
                          </tr>
                        </thead>
              
                        <tbody className="w-full py-4 overflow-hidden overflow-y-auto">
                  {

                      billingdata.map((item,index)=>(

                        
                          <tr key={index} 
                            className={` h-10 hover:bg-green-100 bg-opacity-80  ${index % 2 == 0? "bg-[#F9F5F0]" : "bg-[#D9E9CF]"} ${item?._id == product._id && "border border-green-400 bg-green-100"} `}
                          >
                            <td className="w-4 2xl:py-2 lg:py-1 flex justify-center items-center">{index + 1}</td>
                            <th
                              scope="row" onClick={()=>viewProduct(item?._id)}
                              className="px-6 2xl:py-2 lg:py-1 font-medium whitespace-nowrap  text-black hover:text-green-700 cursor-pointer  relative group"
                              
                            >
                            {item?._id}
                            </th>
                            <td className="px-6 2xl:py-2 lg:py-1 text-black relative group hover:text-green-700 cursor-pointer" onClick={()=>viewProduct(item?._id)}>
                              {item?.productName} 
                            </td>
                            <td className="px-6 2xl:py-2 lg:py-1 text-red-500">{item?.stock}</td>
                            
                            <td className="px-6 2xl:py-2 lg:py-1 font-semibold ">{item?.quantity}{"  "}{item?.productUnit}</td>
                            
                            <td className="px-6 2xl:py-2 lg:py-1 text-gray-700 relative group">
                              <div>{item?.price}.00/-</div>
                            </td>
                            <td className="px-6 2xl:py-2 lg:py-1 font-semibold text-green-800">00.00/-</td>

                            <td className="px-6 2xl:py-2 lg:py-1   duration-500 transition-colors cursor-pointer flex flex-row justify-between items-center "><div className="text-red-500 hover:text-red-600" onClick={()=>handleRemoveProduct(index)}>Remove </div><div onClick={()=>dispatch(callbilling(item._id))} title="Add this product more"><CiSquarePlus size={22} color="#4C763B"/></div><div className="w-10">{item?._id == product._id && <ImArrowRight />}</div></td>
                          
                          </tr>
                          ))

                    }
               
              </tbody>

             
              </table>
              

              
              <div className="absolute  z-0 opacity-15 pointer-events-none">
                <img
                  src={imageObj.bilingbgImage}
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
              <div className="px-5 py-2 bg-[#A16D28] hover:bg-[#835417]  duration-500 transition-colors rounded-sm cursor-pointer inline-flex flex-row justify-center items-center gap-2" 
              onClick={()=>{
                if(billingdata.length <= 0){
                    toast.error('No Product Available');
                    return;
                  }
                  saveDraft
              }
              }
              
              
              ><IoDocumentAttachOutline />Save Draft</div>
              <div className="px-7 py-2 bg-[#064232] hover:bg-[#032c21] duration-500 transition-colors rounded-sm cursor-pointer inline-flex flex-row justify-center items-center gap-2 " onClick={()=>{
                if(billingdata.length <= 0){
                  toast.error('No Product Available');
                  return;
                }
                setCalculate(true)}}><HiOutlineCurrencyRupee />Pay Cash</div>
              <div className="px-7 py-2 bg-[#154D71] hover:bg-[#0c3650] duration-500 transition-colors rounded-sm cursor-pointer inline-flex flex-row justify-center items-center gap-2" onClick={()=>
                {
                  if(billingdata.length <= 0){
                      toast.error('No Product Available');
                      return;
                    }
                  setQRCode(true)
                
              }}><MdSmartphone />UPI/QR/Payment Request</div>
              
            </div>
            <div className="col-span-4 flex flex-row justify-end items-center pr-7 gap-2">Total Amount : <span className="font-semibold text-xl text-green-900">{totalMoney}.00/-</span></div>
            <div className="col-span-2"></div>
          </div>
        </div>
        
        
    )
}