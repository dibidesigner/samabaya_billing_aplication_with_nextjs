import { Routes, Route } from 'react-router-dom';
import SidebarLayout from './layout/SidebarLayout';
import Dashboard from './Home/Dashboard';
import Products from './pages/Products';
import Setting from './pages/Setting';
import Orders from './pages/Orders';
import Users from './pages/Users';
import AddProduct from './pages/product/AddProduct';



export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SidebarLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="products" element={<Products />} />
        <Route path="setting" element={<Setting />} />
        <Route path="orders" element={<Orders />} />
        <Route path="user" element={<Users />} />
        <Route path="addproduct" element={<AddProduct />} />
      </Route>
    </Routes>
  );
}
