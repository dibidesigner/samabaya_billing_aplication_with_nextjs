
import { Link, useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { tokenSliceapicall } from "../redux/tokenSlice";
import { useAppDispatch, useAppSelector } from "../redux/store"
import { orderrecordFetch } from "../redux/stafflist/deliveryrecord";
import { toast} from 'react-toastify';
import imageObj from "../imageObj";
import Icons from "../assets/Icons";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import {
  MenuItem,
  TextField
} from "@mui/material";
import { fetchagentdata } from "../redux/stafflist/agentdata";
import axiosInstance from "../apiinstance/apiUrl";
import Apilist from "../apiinstance/Apilist";






export default function DeliveryAgent() {
  const dispatch = useAppDispatch();

  const tokendata = useAppSelector((state) => state.tokenSlice) || {};

  const {agentresponsedata,agentdataloading} = useAppSelector((state)=>state.agentdataslice)

  console.log(agentresponsedata)

    // Icons
  const Arrowicons = Icons.arrow
  const CallIcon = Icons.call

  useEffect(()=>{
      if(agentresponsedata.length == 0){
        dispatch(fetchagentdata())
      } 
    },[dispatch])


    const [orderPending, setOrderPending] = useState<any[]>([]);

    const [orderdelivered,setOrderDelivered] = useState<any[]>([]);

    const [ordercancel,setOrderCancel] = useState<any[]>([]);

    const [duty,setDuty] = useState(false)



    const [value, setValue] = React.useState(null);
    const [status, setStatus] = React.useState("");



    useEffect(()=>{
       dispatch(orderrecordFetch({timefilter:value?.$d,status:status}))
    },[value,status])

    
    const logoutFunction=async()=>{
        await axiosInstance.post("/authentication/logout")
        navigate("/")
    }
    

    useEffect(() => {
        dispatch(tokenSliceapicall())
        dispatch(orderrecordFetch({}))
      }, [dispatch]);

      const navigate = useNavigate()

      
 


      const { orderrecord,orderrecordloading } = useAppSelector((state)=>state.orderrecordList) || []
      const {token} = useAppSelector((state)=>state.tokenSlice) 



    


      useEffect(()=>{
         if(token?.token){
            setDuty(token?.logeduser?.duty)
          }
      },[token, duty])
      
 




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
       const deliveryStatus=async(itemid:string,orderid:string)=>{
        try {
          await axiosInstance.post(Apilist.deliverystatus, {deliveryid:itemid})
          dispatch(orderrecordFetch({}))
          toast.success(`${orderid} is Successfully Delivered`)
        } catch (error) {
         toast.error("Failed to Delivered")
        }
       } 


       function formatDate(dateString:string) {
          const date = new Date(dateString);

          return date.toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
          });
        }










  return (
<div className="min-h-screen bg-slate-100 pb-24">

  {/* Header */}
  <div className="bg-gradient-to-br from-green-700 via-green-600 to-emerald-500 rounded-b-[35px] px-5 pt-8 pb-20">

    <div className="flex justify-between items-center">

      <div>
        <h1 className="text-2xl font-bold text-white">
          Samabaya Smart Bazar
        </h1>

        <p className="text-green-100">
          Delivery Dashboard
        </p>
      </div>

      <Link to="/profilepage">
        <div className="w-14 h-14 rounded-full bg-white overflow-hidden border-2 border-white shadow-lg">
          <img
            src={imageObj.user}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
      </Link>

    </div>

    {/* User Card */}

    <div className="mt-4 bg-white/20 backdrop-blur-md rounded-3xl p-4 flex justify-between items-center">

      <div>
        <h3 className="text-white font-semibold">
          {agentresponsedata?.userdata?.fullname}
        </h3>

        <p className="text-green-100 text-sm">
          Delivery Executive
        </p>
      </div>

      {/* <button
        onClick={() => {
          duty ? dutyOff() : dutyOn();
          setDuty(!duty);
        }}
        className={`px-5 py-2 rounded-full font-semibold text-sm ${
          duty
            ? "bg-green-400 text-white"
            : "bg-white text-gray-700"
        }`}
      >
        {duty ? "On Duty" : "Off Duty"}
      </button> */}

      <div className="text-sm  text-red-600 bg-white px-4 py-1 rounded-full" onClick={logoutFunction}>
        Log out
      </div>

    </div>

  </div>

  {/* Statistics */}

  <div className="grid grid-cols-3 gap-2 px-4 -mt-14">

    <div className="bg-white rounded-2xl shadow-sm p-4 text-center">
      <h2 className="text-2xl font-bold text-red-500">
        {agentresponsedata?.canceled || 0}
      </h2>

      <p className="text-xs text-gray-500">
        Cancelled
      </p>
    </div>

    <div className="bg-white rounded-2xl shadow-sm p-4 text-center">
      <h2 className="text-2xl font-bold text-orange-500">
        {agentresponsedata?.pending || 0}
      </h2>

      <p className="text-xs text-gray-500">
        Pending
      </p>
    </div>

    <div className="bg-white rounded-2xl shadow-sm p-4 text-center">
      <h2 className="text-2xl font-bold text-green-500">
        {agentresponsedata?.delivered || 0}
      </h2>

      <p className="text-xs text-gray-500">
        Delivered
      </p>
    </div>

  </div>

  {/* Total Orders */}

  <div className="px-4 mt-4">

    <div className="bg-white rounded-3xl shadow-sm p-4 flex justify-between items-center">

      <div>
        <p className="text-sm text-gray-500">
          Total Orders
        </p>

        <h3 className="text-3xl font-bold">
          {agentresponsedata?.totalorder || 0}
        </h3>
      </div>

      <div className="w-16 h-16 rounded-full bg-green-100 flex justify-center items-center">
        📦
      </div>

    </div>

  </div>

  {/* Filters */}

  <div className="px-4 mt-2">

    <div className="bg-white rounded-3xl shadow-sm p-4">

      <h3 className="font-semibold mb-3">
        Filter Orders
      </h3>

      <div className="grid grid-cols-2 gap-3">

        <DatePicker
          label="Date"
          value={value}
          onChange={setValue}
          slotProps={{
            textField: {
              fullWidth: true,
              size: "small",
            },
          }}
        />

        <TextField
          select
          label="Status"
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
          fullWidth
          size="small"
        >
          <MenuItem value="">
            All
          </MenuItem>

          <MenuItem value="pending">
            Pending
          </MenuItem>

          <MenuItem value="delivered">
            Delivered
          </MenuItem>

          <MenuItem value="canceled">
            Cancelled
          </MenuItem>

        </TextField>

      </div>

    </div>

  </div>

  {/* Orders */}

  <div className="px-4 mt-2 flex flex-col gap-2">

    {orderrecord?.length === 0 ? (

      <div className="bg-white rounded-3xl shadow-lg p-4 text-center">
        <h3 className="font-semibold">
          No Orders Found
        </h3>
      </div>

    ) : (

      orderrecord.map((item) => (

        <div
          key={item._id}
          className="bg-white rounded-3xl shadow-sm overflow-hidden"
        >

          <div className="bg-gradient-to-r from-green-50 to-green-100 p-4">

            <div className="flex justify-between">

              <div>

                <h3 className="font-bold">
                  {item.orderid}
                </h3>

                <p className="text-xs text-gray-500">
                  {formatDate(item.createdAt)}
                </p>

              </div>

              <span
                className={`px-3 py-1 rounded-full flex justify-center items-center text-xs font-semibold ${
                  item.status === "delivered"
                    ? "bg-green-100 text-green-700"
                    : item.status === "cancelled"
                    ? " text-red-700"
                    : " text-yellow-700"
                }`}
              >
                {item.status}
              </span>

            </div>

          </div>

          <div className="p-4">

            <h4 className="font-semibold">
              {item?.address?.fullname}
            </h4>

            <p className="text-sm text-gray-500 mt-1">
              {item?.address?.address}
            </p>

            <p className="text-xs text-gray-400">
              {item?.address?.city}
            </p>

            <div className="flex justify-between items-center mt-4">

              <div>
                <p className="text-xs text-gray-400">
                  Total Items
                </p>

                <p className="font-bold">
                  {item.products.length}
                </p>
              </div>

              {item.status === "pending" ? (

                <div className="flex gap-2">

                  <a
                    href={`tel:+91${item?.address?.mobileno}`}
                    className="w-11 h-11 rounded-full bg-green-100 flex justify-center items-center"
                  >
                    <CallIcon
                      size={18}
                      color="#16a34a"
                    />
                  </a>

                  <button
                    onClick={() =>
                      deliveryStatus(
                        item._id,
                        item.orderid
                      )
                    }
                    className="px-5 rounded-full bg-green-600 text-white"
                  >
                    Delivery
                  </button>

                </div>

              ) : item.status === "delivered" ? (

                <div className=" text-green-700 px-4 py-2 rounded-full">
                 
                </div>

              ) : (

                <div className=" text-red-700 px-4 py-2 rounded-full">
                  
                </div>

              )}

            </div>

          </div>

        </div>

      ))

    )}

  </div>

  {/* Floating Logout */}

  <button
    className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-blue-500 text-white shadow-xl text-xl"
  >
    
  </button>

</div>
);
}
