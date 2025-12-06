
import { Link, Navigate, Outlet, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { tokenSliceapicall } from "../redux/tokenSlice";
import { useAppDispatch, useAppSelector } from "../redux/store"
import axiosInstance from "../redux/api/apiUrl";
import { orderrecordFetch } from "../redux/stafflist/deliveryrecord";
import Apilist from "../redux/api/Apilist";
import { toast, ToastContainer } from 'react-toastify';





export default function DeliveryAgent() {
    const dispatch = useAppDispatch();

    const [orderPending, setOrderPending] = useState<any[]>([]);

    const [orderdelivered,setOrderDelivered] = useState<any[]>([]);

    const [ordercancel,setOrderCancel] = useState<any[]>([]);

    const [duty,setDuty] = useState(false)

    
    const logoutFunction=async()=>{
        await axiosInstance.post("/authentication/logout")
        navigate("/")
    }
    

    useEffect(() => {
        dispatch(tokenSliceapicall())
        dispatch(orderrecordFetch())
      }, [dispatch]);

      const navigate = useNavigate()

      const tokendata = useAppSelector((state) => state.tokenSlice) || {};
      
      useEffect(() => {
          if (!tokendata || !tokendata.token) {
            navigate("/");
          }
        }, [tokendata, navigate]);
      


      const { orderrecord,orderrecordloading } = useAppSelector((state)=>state.orderrecordList)
      const logedadminuser = useAppSelector((state)=>state.tokenSlice) 

      console.log(logedadminuser?.token?.duty)
      useEffect(()=>{
         if(logedadminuser?.token){
            setDuty(logedadminuser?.token?.duty)
          }
      },[logedadminuser?.token, duty])
      
 

      useEffect(() => {
          if (!orderrecordloading && orderrecord) {
            const pending = orderrecord.filter(
              (state) => state.status === "pending"
            );
            setOrderPending(pending)

            const canceled = orderrecord.filter(
              (state) => state.status === "cancelled"
            );
            setOrderCancel(canceled)

            const delivered = orderrecord.filter(
              (state) => state.status === "delivered"
            );
            setOrderDelivered(delivered)
          }
        }, [orderrecordloading, orderrecord]);




       const dutyOn=async()=>{
        try {
          await axiosInstance.post(Apilist.duty, {active:"on"})
          toast.success("Welcome! On Duty")
        } catch (error) {
         toast.error("Failed to on Duty")
        }
       } 


       const dutyOff=async()=>{
        try {
          await axiosInstance.post(Apilist.duty, {active:"off"})
          toast.success(" Off Duty")
        } catch (error) {
         toast.error("Failed to on Duty")
        }
       } 

       // delivery status by delivery staff
       const deliveryStatus=async(itemid:any)=>{
        try {
          await axiosInstance.post(Apilist.deliverystatus, {deliveryid:itemid})
          toast.success(" Successfully Delivered")
        } catch (error) {
         toast.error("Failed to Delivered")
        }
       } 






     




 
      


  return (
    <div className="w-full  flex flex-col justify-start items-center text-black">
      <ToastContainer />
      <div className="w-full flex flex-row justify-between items-center bg-[#667423] px-5 py-4 text-white">
       <div>Samabaya Smart Bazar</div>
       <div className="px-5 py-1 bg-red-600 text-sm rounded-sm cursor-pointer" onClick={logoutFunction}>Logout</div>
      </div>

      <div className="w-full flex flex-row justify-between items-center bg-[#667423] px-5 py-4 text-white">
           <div className="flex flex-row justify-center items-center gap-3">
             <Link to="/profilepage" className="w-14 h-14 rounded-full bg-green-500" ></Link>
             <div className="flex flex-col items-start justify-center">
               <div>{tokendata?.token?.fullname}</div>
               {
                !duty ? 
                <div className="px-7 py-1 bg-yellow-200 text-black rounded-lg text-xs" onClick={dutyOn}>On</div>
                :
                <div className="px-7 py-1 bg-red-500 text-white rounded-lg text-xs" onClick={dutyOff}>OFF</div>
               }
               
               

             </div>
             

           </div>
           <div>
                <div className="text-sm">Total Order Value(₹)</div>
                <div className="text-3xl font-semibold">1546.00/-</div>
           </div>
           
           
      </div>
      {
        orderrecordloading ? 

        <div className="w-full grid grid-cols-3 h-[130px] items-center  px-3 py-3 gap-2">
            <div className="col-span-1 h-full  bg-red-200 animate-pulse rounded-sm flex flex-col gap-2 justify-center items-center">
                <div className="w-[70%] h-5 bg-red-100 rounded-md"></div>
                <div className="w-[60%] h-5 bg-red-100 rounded-md"></div>
            </div>
            <div className="col-span-1 h-full  bg-orange-200 animate-pulse rounded-sm flex flex-col gap-2 justify-center items-center">
                <div className="w-[70%] h-5 bg-orange-100 rounded-md"></div>
                <div className="w-[60%] h-5 bg-orange-100 rounded-md"></div>
            </div>
            <div className="col-span-1 h-full  bg-green-200 animate-pulse rounded-sm flex flex-col gap-2 justify-center items-center">
                <div className="w-[70%] h-5 bg-green-100 rounded-md"></div>
                <div className="w-[60%] h-5 bg-green-100 rounded-md"></div>
            </div>

      </div>

      :

      <div className="w-full grid grid-cols-3 h-[130px] items-center  px-3 py-3 gap-2">
            <div className="col-span-1 h-full border border-red-100 bg-red-100 rounded-sm  flex flex-col justify-center items-center">
                <div className="text-sm">Canceled</div>
                <div className="text-xl font-semibold">{ordercancel?.length || 0}</div>
            </div>
            <div className="col-span-1 h-full border border-orange-100 bg-orange-100 rounded-sm flex flex-col justify-center items-center">
                <div className="text-sm">Pending</div>
                <div className="text-xl font-semibold">{orderPending?.length || 0}</div>
            </div>
            <div className="col-span-1 h-full border border-green-100 bg-green-100 rounded-sm flex flex-col justify-center items-center">
                <div className="text-sm">Delivered</div>
                <div className="text-xl font-semibold">{orderdelivered?.length || 0}</div>
            </div>

      </div>

      }

      


      <div className="w-full grid grid-cols-2 h-[40px] items-center  px-3  gap-2 text-sm">
            <div className="col-span-1 h-full border border-[#B3E8B1] rounded-sm flex justify-center items-center px-3">
                <input type="date" className="w-full h-full focus:outline-none"/>
            </div>
            <div className="col-span-1 h-full border border-[#B3E8B1] rounded-sm flex justify-center items-center px-3">
                <select className="w-full focus:outline-none">
                    <option>Pending</option>
                    <option>Delivered</option>
                    <option>Canceled</option>

                </select>
            </div>

      </div>

      <div className="w-full flex flex-row justify-start  items-center  px-3 py-3 gap-2">
        <div className="font-semibold">Order List</div>
      </div>

      <div className="w-full flex flex-col justify-center  items-start px-3  gap-2">
           {
            orderrecord.map((item,idx)=>(
                <div key={item._id} className="w-full py-5 flex flex-col justify-start items-center bg-orange-100 rounded-md">
                  <div className="w-full">

                      <div className="w-full flex flex-row justify-between items-center text-sm py-2 px-4">
                        <div>OrderID : {item?.orderid}</div>
                        <div>{item?.status}</div>
                      </div>

                      <div className="w-full flex flex-row justify-between items-center text-center pt-2 pb-1 px-4">
                        <div>Name : {item?.address?.fullname}</div>
                        <div>No : {item?.address?.mobileno}</div>
                      </div>

                      <div className="w-full flex justify-center items-center text-center">
                        {item?.address?.address}{item?.address?.landmark}{item?.address?.city}
                      </div>

                  </div>
                 

                 {
                  item?.status !== "delivered" && 
                  <div className="flex justify-center items-center mt-5"> 
                    <div className="px-20 py-2 bg-green-700 text-white rounded-sm" onClick={()=>deliveryStatus(item._id)}>Delivery</div>
                  </div>
                  
                 }

                  
                </div>
            ))
           }
      </div> 

    </div>
  );
}
