import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginUser } from '../redux/auth/authSlice';
import { logout } from '../redux/auth/authSlice';
import { useEffect } from 'react';



const SidebarLayout = () => {
  const { pathname } = useLocation();

  const dispatch = useDispatch()
  const navigate = useNavigate()


  const activeClass = (path:any) =>
    pathname === path
      ? 'bg-blue-600 text-white'
      : 'hover:text-green-500 text-white';


  const logouthandle =async () =>{
    dispatch(logout())
    navigate("/")
  }    

  useEffect(()=>{
    const user =localStorage.getItem("user")

    if (!user){
      navigate("/")
    }
  })

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-72 bg-[#262d34] border-r shadow-sm lg:block hidden">
        <div className="text-2xl font-bold p-4 border-b text-white">
          <Link to="/dashboard">Co-Operative</Link></div>
        <nav className="flex flex-col gap-2 p-4">
          <Link to="/dashboard" className={`p-2 rounded text-white ${activeClass('/')}`}>
            Dashboard
          </Link>
          <Link to="/dashboard/products" className={`p-2 rounded ${activeClass('/products')}`}>
            Products
          </Link>
          <Link to="/dashboard/orders" className={`p-2 rounded text-white ${activeClass('/orders')}`}>
            Orders
          </Link>
          <Link to="/dashboard/user" className={`p-2 rounded text-white ${activeClass('/user')}`}>
            Users
          </Link>
          <Link to="/dashboard/categorylist"  className={`p-2 rounded text-white ${activeClass('/user')}`}>
            Category & Unit
          </Link>
          <Link to="/dashboard/setting" className={`p-2 rounded text-white ${activeClass('/setting')}`}>
            Settings
          </Link>

          <div onClick={logouthandle} className='px-10 py-2 bg-red-700 rounded-sm text-white cursor-pointer'>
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
