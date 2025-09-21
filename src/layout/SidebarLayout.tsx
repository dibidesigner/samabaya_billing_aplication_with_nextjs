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



const SidebarLayout = () => {

  

  const { pathname } = useLocation();

  const navigate = useNavigate()

  const logoutFunction=async()=>{
     const res = await axiosInstance.post("/authentication/logout")
     console.log(res.data)
     navigate("/")
  }
  
  const activeClass = (path:any) =>
    pathname === path
      ? 'bg-blue-600 text-white'
      : 'hover:text-green-500 text-white';


  


  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-72  bg-gradient-to-br from-[#1C352D] to-[#1C352D] border-r  shadow-sm lg:block hidden">
        <div className="text-2xl font-bold p-4 border-b border-[#3A6F43] text-white relative">
          <Link to="/dashboard"><img src={imageObj.logo} className='w-auto h-20' alt='Logo'/><span className='text-lg'>Samabaya Smart Bazar</span></Link>
          <div className='absolute top-5 right-5 text-sm font-normal px-7 py-1 bg-green-900 rounded-full cursor-pointer hover:shadow-md shadow-green-700 transition-all duration-500'>Sales</div>
        </div>
        <nav className="flex flex-col gap-2 p-4">
          <Link to="/dashboard" className={`p-2 rounded text-white ${activeClass('/')} flex flex-row justify-start items-center gap-2`}>
            <BiSolidDashboard /><div>Dashboard</div>
          </Link>

          <Link to="/dashboard/products" className={`p-2 rounded ${activeClass('/products')} flex flex-row justify-start items-center gap-2`}>
            <TbReportSearch /><div>Analytics Reports</div>
          </Link>
          <Link to="/dashboard/products" className={`p-2 rounded ${activeClass('/products')} flex flex-row justify-start items-center gap-2`}>
            <CiBag1 /><div>Products</div>
          </Link>
          <Link to="/dashboard/orders" className={`p-2 rounded text-white ${activeClass('/orders')} flex flex-row justify-start items-center gap-2`}>
            <BiSolidShoppingBags /><div>Orders</div>
          </Link>
          <Link to="/dashboard/user" className={`p-2 rounded text-white ${activeClass('/user')} flex flex-row justify-start items-center gap-2`}>
            <LuUsers /><div>Users</div>
          </Link>
          <Link to="/dashboard/categorylist"  className={`p-2 rounded text-white ${activeClass('/user')} flex flex-row justify-start items-center gap-2`}>
            <MdOutlineCategory /><div>Category & Unit</div>
          </Link>
          <Link to="/dashboard/setting" className={`p-2 rounded text-white ${activeClass('/setting')} flex flex-row justify-start items-center gap-2`}>
            <IoSettingsOutline /><div>Settings</div>
          </Link>

          <div onClick={logoutFunction} className='px-10 py-2 bg-red-700 rounded-sm text-white cursor-pointer'>
             log out
          </div>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-4 overflow-y-auto bg-gray-50">
        <Outlet />
      </main>
    </div>
  );
};

export default SidebarLayout;
