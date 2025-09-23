import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import axiosInstance from '../redux/api/apiUrl';
import imageObj from '../imageObj';
import { BiSolidDashboard } from "react-icons/bi";
import { TbReportSearch } from "react-icons/tb";
import { CiBag1 } from "react-icons/ci";
import { BiSolidShoppingBags } from "react-icons/bi";
import { LuUsers } from "react-icons/lu";
import { MdOutlineCategory } from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5";
import { useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { tokenSliceapicall } from '../redux/tokenSlice';
import { LuPower } from "react-icons/lu";




const SidebarLayout = () => {

  
  const dispatch = useDispatch()
  const { pathname } = useLocation();

  const navigate = useNavigate()

  const logoutFunction=async()=>{
     await axiosInstance.post("/authentication/logout")
     navigate("/")
  }
  
  const activeClass = (path:any) =>
    pathname === path
      ? 'bg-blue-600 text-white'
      : 'hover:text-green-500 text-white';


  useEffect(()=>{
         dispatch(tokenSliceapicall())
    },[])
  
  const logedadminuser = useSelector((state)=>state.tokenSlice)    


  


  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="2xl:w-72 lg:w-20  bg-gradient-to-br from-[#1C352D] to-[#1C352D] border-r  shadow-sm lg:block hidden">
        <div className="text-2xl font-bold p-4 border-b border-[#3A6F43] text-white relative">
          <Link to="/dashboard" className='2xl:block hidden'><img src={imageObj.logo} className='w-auto h-20' alt='Logo'/><span className='text-lg'>Samabaya Smart Bazar</span></Link>
          <div className='absolute top-5 2xl:right-5 right-1 text-sm font-normal  px-7 py-1 bg-green-900 rounded-full cursor-pointer hover:shadow-md shadow-green-700 transition-all duration-500'>Sales</div>
        </div>
        <nav className="flex flex-col gap-2 p-4">
          <Link to="/dashboard" className={`p-2 rounded text-white ${activeClass('/')} flex flex-row justify-start items-center 2xl:mt-0 lg:mt-4 gap-2 2xl:text-base lg:text-2xl`}>
            <BiSolidDashboard /><div className='2xl:block hidden'>Dashboard</div>
          </Link>

          <Link to="/dashboard/products" className={`p-2 rounded ${activeClass('/products')} flex flex-row justify-start items-center gap-2 2xl:text-base lg:text-2xl`}>
            <TbReportSearch /><div className='2xl:block hidden'>Analytics Reports</div>
          </Link>

          <Link to="/dashboard/staffmanagement" className={`p-2 rounded ${activeClass('/products')} flex flex-row justify-start items-center gap-2 2xl:text-base lg:text-2xl`}>
            <TbReportSearch /><div className='2xl:block hidden'>Staff Management</div>
          </Link>
          <Link to="/dashboard/products" className={`p-2 rounded ${activeClass('/products')} flex flex-row justify-start items-center gap-2 2xl:text-base lg:text-2xl`}>
            <CiBag1 /><div className='2xl:block hidden'>Products</div>
          </Link>
          <Link to="/dashboard/orders" className={`p-2 rounded text-white ${activeClass('/orders')} flex flex-row justify-start items-center gap-2 2xl:text-base lg:text-2xl`}>
            <BiSolidShoppingBags /><div className='2xl:block hidden'>Orders</div>
          </Link>
          <Link to="/dashboard/user" className={`p-2 rounded text-white ${activeClass('/user')} flex flex-row justify-start items-center gap-2 2xl:text-base lg:text-2xl`}>
            <LuUsers /><div className='2xl:block hidden'>Users</div>
          </Link>
          <Link to="/dashboard/categorylist"  className={`p-2 rounded text-white ${activeClass('/user')} flex flex-row justify-start items-center gap-2 2xl:text-base lg:text-2xl`}>
            <MdOutlineCategory /><div className='2xl:block hidden'>Category & Unit</div>
          </Link>
          <Link to="/dashboard/setting" className={`p-2 rounded text-white ${activeClass('/setting')} flex flex-row justify-start items-center gap-2 2xl:text-base lg:text-2xl`}>
            <IoSettingsOutline /><div className='2xl:block hidden'>Settings</div>
          </Link>

        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-4 overflow-y-auto bg-gray-50">
        <header className="w-full  flex flex-row justify-between items-center mb-4 pr-5 pl-3 text-white py-2 bg-gradient-to-br from-[#1C352D] to-[#1C352D]">
            <div>Dashboard</div>
            <div className='flex flex-row justify-center items-center gap-4'>
               <h1 className="text-sm font-semibold flex flex-row justify-center items-center"><span className='text-xs flex flex-row justify-center items-center'><img src={logedadminuser?.token?.profileImage} className='w-5 h-5 rounded-full overflow-hidden bg-white mr-2' alt='User Profile image' />Welcome,</span> <span className='text-[#D6D85D]'>{logedadminuser?.token?.fullname} </span></h1>
               <div className='text-red-600 hover:text-red-800 duration-500 transition-colors cursor-pointer p-1 rounded-full bg-white' title='Logout' onClick={logoutFunction} ><LuPower /></div>
            </div>
            
        </header>

        <Outlet />
      </main>
    </div>
  );
};

export default SidebarLayout;
