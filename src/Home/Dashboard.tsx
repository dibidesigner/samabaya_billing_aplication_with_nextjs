import Orderslist from "../pages/Orderslist";
import { useEffect } from "react";
import { fetchDashboardData } from "../redux/dashboardslice/dashboardSlice";
import { Link } from "react-router-dom";
import { staffListFetch } from "../redux/stafflist/staffListSlice";
import { useAppDispatch, useAppSelector } from "../redux/store";
import RingLoader from "../pages/components/RingLoader";
import imageObj from "../imageObj";

function Dashboard() {
  const dispatch = useAppDispatch();


  const {totalOrders,totalUsers,totalProducts,staff,totalWeightStock,totalOpenStock,totalOfflineOrder,dashboardloading} = useAppSelector((state)=>state.dashboard)


  useEffect(()=>{
   dispatch(staffListFetch())
  },[dispatch])

  

  useEffect(() => {
    if(totalUsers == 0){
      dispatch(fetchDashboardData());
    }
  }, [dispatch]);




  return (
    <div className="w-full flex flex-col justify-start items-center ">
      
      {
        dashboardloading ? 

        <div className="w-full flex flex-row justify-center items-center gap-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="w-full h-[100px] bg-gray-200 rounded-sm animate-pulse flex justify-center items-center"
            >
               
                <RingLoader size={8} color="border-gray-300" />
              </div>
          ))}
        </div>
        

        :
      
            <div className="w-full grid grid-cols-3 gap-4">
                
                  
                

                <Link to="/dashboard/orders"  className="bg-[#E3F9E7] col-span-1 h-[100px] rounded shadow grid grid-cols-3 px-6">
                  <div className="col-span-1 flex justify-center items-center">
                       <img src={imageObj?.orderlisticon} className="size-16" />
                  </div>
                  <div className="col-span-2 flex flex-col justify-center items-center">
                    <div className="text-sm">Total Orders</div>
                    <div className="text-3xl">{totalOrders+totalOfflineOrder || 0}</div>
                    <div className="text-xs flex flex-row justify-center items-center gap-4">
                      <div>
                           <div >Online: <span className="font-semibold ml-2">{totalOrders || 0}</span></div>
                      </div>
                      <div>|</div>
                      <div>
                          <div >Store: <span className="font-semibold ml-2">{totalOfflineOrder || 0}</span></div>
                      </div>
                     
                    </div>
                   
                  </div>
                </Link>


                <Link to="/dashboard/products"  className="bg-[#F9F9E3] col-span-1 h-[100px] rounded shadow grid grid-cols-3 px-6">
                  <div className="col-span-1 flex justify-center items-center">
                    <img src={imageObj?.products} className="size-16" />
                  </div>
                  <div className="col-span-2 flex flex-col justify-center items-center">
                    <div className="text-sm">Total Products</div>
                    <div className="text-3xl">{totalProducts || 0}</div>
                    <div className="text-xs flex flex-row justify-center items-center gap-4">
                      <div>
                      
                          <div >Packate: <span className="font-semibold ml-2">{totalWeightStock || 0} p</span></div>
                      </div>
                      <div>|</div>
                      <div>
                          <div >Open Product: <span className="font-semibold ml-2">{totalOpenStock} g</span></div>
                      </div>
                     
                    </div>
                   
                  </div>
                </Link>


                <Link to="/dashboard/user" className="bg-[#E3F7F9] col-span-1 h-[100px] rounded shadow grid grid-cols-3 px-6">
                  <div className="col-span-1 flex justify-center items-center">
                    <img src={imageObj?.group} className="size-16" />
                  </div>
                  <div className="col-span-2 flex flex-col justify-center items-center">
                      <div className="text-sm">Total Users</div>
                      <div className="text-3xl">{totalUsers + staff || 0}</div>
                      <div className="text-xs flex flex-row justify-center items-center gap-4">
                        <div>
                            <div >Users: <span className="font-semibold ml-2">{totalUsers || 0}</span></div>
                        </div>
                        <div>|</div>
                        <div>
                            <div >Staff: <span className="font-semibold ml-2">{staff || 0}</span></div>
                        </div>
                      
                      </div>
                    
                    </div>
                </Link>


                
              
          
              
            </div>
            }

      <Orderslist />
    </div>
  );
}

export default Dashboard;
