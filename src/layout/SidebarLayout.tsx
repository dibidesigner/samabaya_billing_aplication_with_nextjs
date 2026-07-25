import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import imageObj from '../imageObj';
import ReactIcons from '../ReactIcons';
import HeaderLine from '../pages/HeaderLine';
import { useAppSelector } from "../redux/store";




const SidebarLayout = () => {

  const { pathname } = useLocation();

  const {themecolor} = useAppSelector((state)=>state.colorToggle)
 
  
  const activeClass = (path:any) =>{
    return pathname === path
      ? 'bg-blue-600 text-white'
      : 'hover:text-green-700 text-white';

  }




  return (
    <div className="flex h-screen">

      <aside className={`2xl:w-72 lg:w-20   border-r  shadow-sm lg:block hidden`} style={{ backgroundColor: themecolor }}>
        <div className="text-2xl font-bold p-4 border-b border-[#3A6F43] text-white bg-[#edffc7] relative flex py-4">
          <Link to="/dashboard" className='2xl:block hidden'><img src={imageObj.orginallogo} className='w-auto h-20 my-4' alt='Logo'/></Link>
          <Link to='/billingmodule' className='absolute top-5 2xl:right-5 right-1 text-sm font-normal  px-7 py-1 bg-green-900 rounded-full cursor-pointer hover:shadow-md shadow-green-700 transition-all duration-500'>Sales</Link>
        </div>
        <nav className="flex flex-col gap-2 p-4">
          <Link to="/dashboard" title='Dashboard' className={`p-2 rounded text-white ${activeClass('/dashboard')} flex flex-row justify-start items-center 2xl:mt-0 lg:mt-4 gap-2 2xl:text-base lg:text-2xl`}>
            <ReactIcons.dashboard /><div className='2xl:block hidden'>Dashboard</div>
          </Link>

          <Link to="/dashboard/reports" title='Analytics Report' className={`p-2 rounded text-white ${activeClass('/dashboard/reports')} flex flex-row justify-start items-center gap-2 2xl:text-base lg:text-2xl`}>
            <ReactIcons.graph /><div className='2xl:block hidden'>Analytics Reports</div>
          </Link>

          <Link to="/dashboard/staffmanagement" title='Staff Management' className={`p-2 rounded text-white ${activeClass('/dashboard/staffmanagement')} flex flex-row justify-start items-center gap-2 2xl:text-base lg:text-2xl`}>
            <ReactIcons.groupUsers /><div className='2xl:block hidden'>Staff Management</div>
          </Link>
          <Link to="/dashboard/products" title='Products' className={`p-2 rounded text-white ${activeClass('/dashboard/products')} flex flex-row justify-start items-center gap-2 2xl:text-base lg:text-2xl`}>
            <ReactIcons.bag /><div className='2xl:block hidden'>Products</div>
          </Link>
          <Link to="/dashboard/orders" title='Orders' className={`p-2 rounded text-white ${activeClass('/dashboard/orders')} flex flex-row justify-start items-center gap-2 2xl:text-base lg:text-2xl`}>
           <ReactIcons.cart /><div className='2xl:block hidden'>Online Orders</div>
          </Link>
          <Link to="/dashboard/storesales" title='Orders' className={`p-2 rounded text-white ${activeClass('/dashboard/storesales')} flex flex-row justify-start items-center gap-2 2xl:text-base lg:text-2xl`}>
           <ReactIcons.cart /><div className='2xl:block hidden'>Store Sales</div>
          </Link>
          <Link to="/dashboard/user" title='Users' className={`p-2 rounded text-white ${activeClass('/dashboard/user')} flex flex-row justify-start items-center gap-2 2xl:text-base lg:text-2xl`}>
            <ReactIcons.twouser /><div className='2xl:block hidden'>Users</div>
          </Link>
          <Link to="/dashboard/categorylist" title='Category & Unit'  className={`p-2 rounded text-white ${activeClass('/dashboard/categorylist')} flex flex-row justify-start items-center gap-2 2xl:text-base lg:text-2xl`}>
            <ReactIcons.category /><div className='2xl:block hidden'>Category & Unit</div>
          </Link>
          <Link to="/dashboard/setting" title='Settings' className={`p-2 rounded text-white ${activeClass('/dashboard/setting')} flex flex-row justify-start items-center gap-2 2xl:text-base lg:text-2xl`}>
            <ReactIcons.setting /><div className='2xl:block hidden'>Setting</div>
          </Link>
          <Link to="/dashboard/websitemanage" title='Settings' className={`p-2 rounded text-white ${activeClass('/dashboard/websitemanage')} flex flex-row justify-start items-center gap-2 2xl:text-base lg:text-2xl`}>
            <ReactIcons.website /><div className='2xl:block hidden'>Website Manage</div>
          </Link>

        </nav>
      </aside>

     
      <main className="flex-1 2xl:p-4 lg:p-2  overflow-y-auto bg-gray-50">
        <HeaderLine />

        <Outlet />
      </main>
    </div>
  );
};

export default SidebarLayout;
