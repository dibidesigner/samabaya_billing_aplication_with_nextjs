import {useSelector } from "react-redux";
import {useNavigate } from 'react-router-dom';
import { useAppSelector } from "../redux/store";
import ReactIcons from "../ReactIcons";
import { useLogout } from "../hooks/logout";





export default function HeaderLine(){
  const navigate = useNavigate()
  const {themecolor} = useAppSelector((state)=>state.colorToggle)

  const logout = useLogout()
  

  const goToDashboard=()=>{
    navigate("/dashboard")
  }
  
  const {token,tokenloading} = useSelector((state:any)=>state.tokenSlice) 
  
  
  return(
        <header className="w-full  flex flex-row justify-between items-center  pr-5 pl-3 text-white py-2 bg-gradient-to-br lg:mb-4" style={{ backgroundColor: themecolor }}>
            <div onClick={goToDashboard} className="cursor-pointer">Dashboard</div>
            <div className='flex flex-row justify-center items-center gap-10'>
               <h1 className="text-sm font-semibold flex flex-row justify-center items-center"><span className='text-xs flex flex-row justify-center items-center'><img src={token?.logeduser?.profileImage} className='w-5 h-5 rounded-full overflow-hidden bg-white mr-2' alt='User Profile image' />Welcome,</span> <span className='text-[#D6D85D]'>{token?.logeduser?.fullname} </span></h1>
               <div className='text-red-600 hover:text-red-800 duration-500 transition-colors cursor-pointer p-1 rounded-full bg-white' title='Logout' onClick={logout} ><ReactIcons.logout /></div>
            </div>
            
        </header>
    )
}