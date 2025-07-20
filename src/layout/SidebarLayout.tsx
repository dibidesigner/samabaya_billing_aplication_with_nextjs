import { Link, Outlet, useLocation } from 'react-router-dom';

const SidebarLayout = () => {
  const { pathname } = useLocation();
  const activeClass = (path:any) =>
    pathname === path
      ? 'bg-blue-600 text-white'
      : 'hover:text-green-500 text-white';

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-72 bg-[#262d34] border-r shadow-sm lg:block hidden">
        <div className="text-2xl font-bold p-4 border-b text-white">Co-Operative</div>
        <nav className="flex flex-col gap-2 p-4">
          <Link to="/" className={`p-2 rounded text-white ${activeClass('/')}`}>
            Dashboard
          </Link>
          <Link to="/products" className={`p-2 rounded ${activeClass('/products')}`}>
            Products
          </Link>
          <Link to="/orders" className={`p-2 rounded text-white ${activeClass('/orders')}`}>
            Orders
          </Link>
          <Link to="/user" className={`p-2 rounded text-white ${activeClass('/user')}`}>
            Users
          </Link>
          <Link to="/setting" className={`p-2 rounded text-white ${activeClass('/setting')}`}>
            Settings
          </Link>


         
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
