import React, { useEffect,useCallback } from "react";
import { RiQrScan2Line } from "react-icons/ri";
import SearchProduct from "./SearchProduct";
import { tokenSliceapicall } from "../redux/tokenSlice";
import { useLiveDateTime } from "./DateTime";
import { useAppDispatch, useAppSelector } from "../redux/store";





export default function BillingBase(){

  const dispatch = useAppDispatch()
  const { time12h, date } = useLiveDateTime();

  useEffect(()=>{
         dispatch(tokenSliceapicall())
    },[])

  const logedadminuser = useAppSelector((state)=>state.tokenSlice)  
 
  const handleF2Press = useCallback((event:any) => {
        if (event.key === 'F2') {
          event.preventDefault(); 
          alert('F2 Key Pressed!'); 
        }
      }, []); 

      
      useEffect(() => {
        window.addEventListener('keydown', handleF2Press);
        return () => {
          window.removeEventListener('keydown', handleF2Press);
        };
  }, [handleF2Press]); 





 

    return(
        <div className="w-full flex flex-col justify-start h-screen items-centers bg-[#F0E4D3]">
         
          <div className="w-full py-2 bg-[#273F4F] text-white flex flex-row justify-start px-3 text-sm gap-10">
            <div className="flex flex-row justify-center items-center gap-3">
              <div>Customer Name :</div>
              <div>
                  <input type="text" placeholder="Enter Customer Name"  className="w-56 h-7 focus:outline-none pl-4 placeholder:text-xs bg-white text-black rounded-sm"/>
              </div>
            </div>

            <div className="flex flex-row justify-center items-center gap-2 ">
             <div>Mobile No :</div>
             <div>
                <input type="text" placeholder="Enter mobile no"  className="w-56 h-7   focus:outline-none pl-4 placeholder:text-xs bg-white text-black rounded-sm"/>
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

          </div>
          <div className="w-full grid grid-cols-12 py-2">
            <div className="col-span-10 flex flex-row justify-end items-center">
              <div className="px-6 py-2 bg-[#FDAAAA] mr-5 text-xs rounded-md text-black cursor-pointer flex flex-row justify-center items-center gap-2">Cancel</div>

              <div className="px-6 py-2 bg-[#4FB7B3] mr-5 text-xs rounded-md text-black cursor-pointer flex flex-row justify-center items-center gap-2">Create New Bill</div>

              <div className="px-6 py-2 bg-[#B6CEB4] text-xs rounded-md text-black cursor-pointer flex flex-row justify-center items-center gap-2"><RiQrScan2Line size={18}/>Scan Product</div>
              <SearchProduct />
            </div>
            <div className="col-span-2"></div>
          </div>
          <div className="w-full grid grid-cols-12 h-[80%] p-1">
            <div className="2xl:col-span-10 lg:col-span-9 h-full border bg-white border-gray-200">


              <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                        <thead className="w-full text-xs text-white   bg-gradient-to-r from-[#064232] to-[#0a6f52]">
                          <tr className="text-xs">
                            <th scope="col" className="p-2">#</th>
                            <th className="px-6 py-2">Product Id</th>
                            <th className="px-6 py-2">Product Name</th>
                            <th className="px-6 py-2">Stock</th>
                            <th className="px-6 py-2">Product Price(₹)</th>
                            <th className="px-6 py-2">Quantity</th>
                            <th className="px-6 py-2">Bill Price</th>
                            <th className="px-6 py-2">Discount</th>
                           
                            
                          </tr>
                        </thead>
              
                        <tbody className="w-full py-4 overflow-hidden overflow-y-auto">
                  {

                      [2,34,34,3,43,44].map((item,index)=>(

                        
                          <tr key={index}
                            className={` h-10 hover:bg-green-100  ${index % 2 == 0? "bg-[#F9F5F0]" : "bg-[#D9E9CF]"}`}
                          >
                            <td className="w-4 2xl:py-2 lg:py-1">1</td>
                            <th
                              scope="row"
                              className="px-6 2xl:py-2 lg:py-1 font-medium whitespace-nowrap hover:text-green-700 text-black hover:underline cursor-pointer transition-all duration-300 relative group"
                              
                            >
                            ORD-132
                            </th>
                            <td className="px-6 2xl:py-2 lg:py-1 text-black relative group">
                              Besan
                            </td>
                            <td className="px-6 2xl:py-2 lg:py-1 text-red-500">iuhujb</td>
                            <td className="px-6 2xl:py-2 lg:py-1 text-gray-700 relative group">
                              <div>dspkf</div>
                            
                            </td>
                            <td className="px-6 2xl:py-2 lg:py-1 font-semibold text-green-800">2</td>
                            <td className="px-6 2xl:py-2 lg:py-1 font-semibold text-green-800">345.00/-</td>
                            <td className="px-6 2xl:py-2 lg:py-1 font-semibold text-green-800">00.00/-</td>

                          
                          
                          
                          </tr>
                          ))

                    }
               
              </tbody>
                      </table>

            </div>
            <div className="2xl:col-span-2 lg:col-span-3 h-full bg-[#F9F5F0] flex flex-col justify-start items-center">
              <div className="mt-2 lg:hidden 2xl:block">Product Details</div>
              <div className="w-[90%] h-[300px] bg-yellow-500 lg:mt-4 2xl:mt-0">

              </div>
            </div>
          </div>
          

          <div className="w-full grid grid-cols-12 mt-3">
            <div className="col-span-6 flex flex-row justify-end items-center gap-3 text-sm text-white">
              <div className="px-7 py-2 bg-[#064232] rounded-sm cursor-pointer ">Pay Cash</div>
              <div className="px-7 py-2 bg-[#154D71] rounded-sm cursor-pointer">UPI/QR/Payment Request</div>
            </div>
            <div className="col-span-4 flex flex-row justify-end items-center pr-7">Total Amount :<span className="font-semibold text-xl text-green-900">₹5426.00/-</span></div>
            <div className="col-span-2"></div>
          </div>
        </div>
        
        
    )
}