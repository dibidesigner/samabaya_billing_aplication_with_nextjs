import ordericon from "../assets/images/shopping-bag.png";
import products from "../assets/images/products.png";
import group from "../assets/images/group.png";
import Orderslist from "../pages/Orderslist";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDashboardData } from "../redux/dashboardslice/dashboardSlice";
import { useNavigate, Link } from "react-router-dom";
import { staffListFetch } from "../redux/stafflist/staffListSlice";

function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [logeduser, setlogeduser] = useState<{ email: string; name?: string } | null>(null);
  const [dbdata, setDbdata] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(true);

  const {staff} = useSelector((state)=>state.stafflistSlice)

  useEffect(()=>{
   dispatch(staffListFetch())
  },[staff])

  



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
    <div className="w-full flex flex-col justify-start items-center ">
      
      <div className="w-full grid grid-cols-12 xl:grid-cols-5 gap-4">
        {/* Left Grid: Cards */}
        <div className="col-span-12 grid lg:grid-cols-12 grid-cols-6 lg:gap-4 gap-2 ">
          {/* Card 1 */}
          <div className="col-span-3 bg-[#E3F9E7] h-[100px] rounded shadow grid grid-cols-3 px-6">
            <div className="col-span-1 flex justify-center items-center">
              <img src={ordericon} className="size-16" />
            </div>
            <Link to="/dashboard/orders" className="col-span-2 flex flex-col justify-center items-center">
              <div className="text-sm">Total Orders</div>
              <div className="text-3xl">{dbdata?.totalOrders || 0}</div>
            </Link>
          </div>

          {/* Card 2 */}
          <Link to="/dashboard/products"  className="bg-[#F9F9E3] col-span-3 h-[100px] rounded shadow grid grid-cols-3 px-6">
            <div className="col-span-1 flex justify-center items-center">
              <img src={products} className="size-16" />
            </div>
            <div className="col-span-2 flex flex-col justify-center items-center">
              <div className="text-sm">Total Products</div>
              <div className="text-3xl">{dbdata?.totalProducts || 0}</div>
            </div>
          </Link>

          {/* Card 3 */}
          <Link to="/dashboard/user" className="bg-[#E3F7F9] col-span-3 h-[100px] rounded shadow grid grid-cols-3 px-6">
            <div className="col-span-1 flex justify-center items-center">
              <img src={group} className="size-16" />
            </div>
            <div className="col-span-2 flex flex-col justify-center items-center">
              <div className="text-sm">Total Users</div>
              <div className="text-3xl">{dbdata?.totalUsers || 0}</div>
            </div>
          </Link>

          <Link to="/dashboard/user" className="bg-[#E3F7F9] col-span-3 h-[100px] rounded shadow grid grid-cols-3 px-6">
            <div className="col-span-1 flex justify-center items-center">
              <img src={group} className="size-16" />
            </div>
            <div className="col-span-2 flex flex-col justify-center items-center">
              <div className="text-sm">Total Staff</div>
              <div className="text-3xl">{dbdata?.staff || 0}</div>
            </div>
          </Link>

          
        </div>

        {/* Right Box */}
        
      </div>

      {/* Orders List */}

      {/* <div className="w-full bg-[#EFFBE2] h-[400px] rounded shadow flex items-center justify-center text-lg font-bold">
         <ApexChart /> 
        </div> */}
      
      <Orderslist />
    </div>
  );
}

export default Dashboard;
