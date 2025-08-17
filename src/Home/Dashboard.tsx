import ordericon from "../assets/images/shopping-bag.png";
import products from "../assets/images/products.png";
import group from "../assets/images/group.png";
import Orderslist from "../pages/Orderslist";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { fetchDashboardData } from "../redux/dashboardslice/dashboardSlice";
import { useNavigate, Link } from "react-router-dom";
import ApexChart from "./OrderChart";

function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [logeduser, setlogeduser] = useState<{ email: string; name?: string } | null>(null);
  const [dbdata, setDbdata] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(true);

  // Redirect if user not logged in
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      navigate("/");
    }
  }, [navigate]);

  // Set user from localStorage
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      try {
        setlogeduser(JSON.parse(user));
      } catch (error) {
        console.error("Invalid user data in localStorage");
        navigate("/");
      }
    }
  }, [navigate]);

  // Fetch dashboard data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const resdata = await dispatch(fetchDashboardData());
      if (fetchDashboardData.fulfilled.match(resdata)) {
        setDbdata(resdata.payload);
      } else {
        console.error("Dashboard data fetch failed:", resdata.error);
      }
      setLoading(false);
    };
    fetchData();
  }, [dispatch]);

  if (loading) {
    return (
      <div className="w-full flex justify-center items-center h-screen text-lg font-semibold">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col justify-start items-center px-4">
      <header className="w-full flex justify-end items-center my-5">
        <h1 className="text-xl font-semibold">Welcome, {logeduser?.email} </h1>
      </header>

      <div className="w-full grid grid-cols-1 xl:grid-cols-5 gap-4">
        {/* Left Grid: Cards */}
        <div className="col-span-2 grid grid-cols-2 gap-4 h-[400px]">
          {/* Card 1 */}
          <div className="bg-[#E3F9E7] h-[200px] rounded shadow grid grid-cols-3 px-6">
            <div className="col-span-1 flex justify-center items-center">
              <img src={ordericon} className="size-16" />
            </div>
            <Link to="/dashboard/orders" className="col-span-2 flex flex-col justify-center items-center">
              <div className="text-sm">Total Orders</div>
              <div className="text-4xl">{dbdata?.totalOrders || 0}</div>
            </Link>
          </div>

          {/* Card 2 */}
          <Link to="/dashboard/products"  className="bg-[#F9F9E3] h-[200px] rounded shadow grid grid-cols-3 px-6">
            <div className="col-span-1 flex justify-center items-center">
              <img src={products} className="size-16" />
            </div>
            <div className="col-span-2 flex flex-col justify-center items-center">
              <div className="text-sm">Total Products</div>
              <div className="text-4xl">{dbdata?.totalProducts || 0}</div>
            </div>
          </Link>

          {/* Card 3 */}
          <Link to="/dashboard/user" className="bg-[#E3F7F9] h-[200px] rounded shadow grid grid-cols-3 px-6">
            <div className="col-span-1 flex justify-center items-center">
              <img src={group} className="size-16" />
            </div>
            <div className="col-span-2 flex flex-col justify-center items-center">
              <div className="text-sm">Total Users</div>
              <div className="text-4xl">{dbdata?.totalUsers || 0}</div>
            </div>
          </Link>

          {/* Card 4 */}
          <div className="bg-[#FEF0FF] h-[200px] rounded shadow grid grid-cols-3 px-6">
            <div className="col-span-1 flex justify-center items-center">
              <img src={ordericon} className="size-16" />
            </div>
            <div className="col-span-2 flex flex-col justify-center items-center">
              <div className="text-sm">Total Earned</div>
              <div className="text-4xl">12454</div>
            </div>
          </div>
        </div>

        {/* Right Box */}
        <div className="col-span-3 bg-[#EFFBE2] h-[415px] rounded shadow flex items-center justify-center text-lg font-bold">
         <ApexChart />
        </div>
      </div>

      {/* Orders List */}
      
      <Orderslist />
    </div>
  );
}

export default Dashboard;
