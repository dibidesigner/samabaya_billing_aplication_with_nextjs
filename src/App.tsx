import { Routes, Route } from 'react-router-dom';
import Login from './Home/Login';
import SidebarLayout from './layout/SidebarLayout';
import PrivateRoute from './PrivateRoute';
import Dashboard from './Home/Dashboard';
import Products from './pages/Products';
import WebsiteManage from './pages/WebsiteManage';
import Orders from './pages/Orders';
import AddProduct from './pages/product/AddProduct';
import Users from './pages/Users';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import AddOrders from "./pages/orders/AddOrders"
import ItemDetails from './pages/ItemDetails';
import ProductCategory from "./pages/ProductCategory"
import StaffManagement from './pages/StaffManagement';
import Analytics from './Carts/Analytics';
import BillingBase from './BillingModule/BillingBase';
import DeliveryAgent from './deliveryAgent/DeliveryAgent';
import Profilepage from './deliveryAgent/Profilepage';
import Editproduct from "./pages/product/EditProduct"
import '@fontsource/roboto';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import StoreOrder from './pages/StoreOrder';
import Setting from './pages/Setting';
import AddUsersAndStaff from './pages/Forms/AddUsersAndStaff';
import OfflineOrderItemDetails from './pages/offlineorderItemDetails';
import EditProfile from './deliveryAgent/EditProfile';
import ServerHealth from './pages/serverhealth/ServerHealth';





export default function App() {
  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/deliveryscreen" element={<DeliveryAgent />} />
        <Route path="/profilepage" element={<Profilepage />} />
        <Route path="/editprofile" element={<EditProfile />} />

        {/* Protected Routes */}
        <Route element={<PrivateRoute />}>

          <Route path="billingmodule" element={<BillingBase />} />


          <Route path="/dashboard" element={<SidebarLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="products" element={<Products />} />
            <Route path="editproduct/:id" element={<Editproduct />} />
            <Route path="categorylist" element={<ProductCategory />} />
            <Route path="websitemanage" element={<WebsiteManage />} />
            <Route path="orders" element={<Orders />} />
            <Route path="storesales" element={<StoreOrder />} />
            <Route path="user" element={<Users />} />
            <Route path="addproduct" element={<AddProduct />} />
            <Route path="addorders" element={<AddOrders />} />
            <Route path="reports" element={<Analytics />} />
            <Route path="setting" element={<Setting />} />
            <Route path="adduser" element={<AddUsersAndStaff />} />
            <Route path="staffmanagement" element={<StaffManagement />} />
            <Route path="itemdetails/:itemid" element={<ItemDetails />} />
            <Route path="OfflineOrderItemDetails/:itemid" element={<OfflineOrderItemDetails />} />
            <Route path="serverhealth" element={<ServerHealth />} />

          </Route>
        </Route>
      </Routes></>

  );
}
