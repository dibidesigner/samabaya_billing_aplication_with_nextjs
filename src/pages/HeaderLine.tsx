import { LuPower } from "react-icons/lu";
import { useEffect } from "react";
import { useDispatch,useSelector } from "react-redux";
import { tokenSliceapicall } from "../redux/tokenSlice";
import axiosInstance from "../redux/api/apiUrl";
import {useNavigate } from 'react-router-dom';








export default function HeaderLine({boton}){
    const dispatch = useDispatch()
    const navigate = useNavigate()

    useEffect(()=>{
         dispatch(tokenSliceapicall())
    },[])

    const logoutFunction=async()=>{
     await axiosInstance.post("/authentication/logout")
     navigate("/")
  }
  
  const logedadminuser = useSelector((state)=>state.tokenSlice)    
    return(
        <header className="w-full  flex flex-row justify-between items-center  pr-5 pl-3 text-white py-2 bg-gradient-to-br from-[#1C352D] to-[#1C352D] lg:mb-4">
            <div onClick={boton}>Dashboard</div>
            <div className='flex flex-row justify-center items-center gap-4'>
               <h1 className="text-sm font-semibold flex flex-row justify-center items-center"><span className='text-xs flex flex-row justify-center items-center'><img src={logedadminuser?.token?.profileImage} className='w-5 h-5 rounded-full overflow-hidden bg-white mr-2' alt='User Profile image' />Welcome,</span> <span className='text-[#D6D85D]'>{logedadminuser?.token?.fullname} </span></h1>
               <div className='text-red-600 hover:text-red-800 duration-500 transition-colors cursor-pointer p-1 rounded-full bg-white' title='Logout' onClick={logoutFunction} ><LuPower /></div>
            </div>
            
        </header>
    )
}