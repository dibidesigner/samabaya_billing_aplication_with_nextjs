import ordericon from "../assets/images/shopping-bag.png"
import products from "../assets/images/products.png"
import group from "../assets/images/group.png"
import Orderslist from "../pages/Orderslist";
import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from "../redux/store"
import { fetchDashboardData } from "../redux/dashboardslice/dashboardSlice"
import { useEffect } from 'react'



function Dashboard() {



  const dispatch = useDispatch<AppDispatch>()

  const {
    totalOrders,
    totalUsers,
    totalProducts,
    graphData,
    loading,
    error,
  } = useSelector((state: RootState) => state.dashboard)

  console.log(totalOrders,totalProducts,totalUsers,graphData)

  useEffect(() => {
    dispatch(fetchDashboardData())
  }, [dispatch])


  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error}</p>




  return (
    <div className="w-full flex flex-col justify-start items-center px-4">
      <header className="w-full flex justify-end items-center my-5">
        <h1 className="text-xl font-semibold">Welcome, Dibi Hembram (Admin)</h1>
      </header>

      <div className="w-full grid grid-cols-1 xl:grid-cols-5 gap-4">
        {/* Left Grid: 4 Red Boxes */}
        <div className="col-span-2 grid grid-cols-2 gap-4 h-[400px]">
          <div className="bg-[#E3F9E7] h-[200px] rounded shadow-sm grid grid-cols-3 px-6">
             <div className='col-span-1 h-full flex justify-center items-center'>
              <img src={ordericon} className='size-16'/>
             </div>
             <div className='col-span-2 h-full flex flex-col justify-center items-center'>
                <div className='text-sm'>Total Orders</div>
                <div className=' text-4xl'>{totalOrders}</div>
             </div>
          </div>
          <div className="bg-[#F9F9E3] h-[200px] rounded shadow-sm grid grid-cols-3 px-6">
            <div className='col-span-1 h-full flex justify-center items-center'>
              <img src={products} className='size-16'/>
             </div>
             <div className='col-span-2 h-full flex flex-col justify-center items-center'>
                <div className='text-sm'>Total Products</div>
                <div className=' text-4xl'>{totalProducts}</div>
             </div>
          </div>
          <div className="bg-[#E3F7F9] h-[200px] rounded shadow-sm grid grid-cols-3 px-6">
            <div className='col-span-1 h-full flex justify-center items-center'>
              <img src={group} className='size-16'/>
             </div>
             <div className='col-span-2 h-full flex flex-col justify-center items-center'>
                <div className='text-sm'>Total Users</div>
                <div className=' text-4xl'>{totalUsers}</div>
             </div>
          </div>
          <div className="bg-[#FEF0FF] h-[200px] rounded shadow-sm grid grid-cols-3 px-6">
            <div className='col-span-1 h-full flex justify-center items-center'>
              <img src={ordericon} className='size-16'/>
             </div>
             <div className='col-span-2 h-full flex flex-col justify-center items-center'>
                <div className='text-sm'>Total Orders</div>
                <div className=' text-4xl'>12454</div>
             </div>
          </div>
        </div>

        {/* Right Side Box */}
        <div className="col-span-3 bg-[#EFFBE2] h-[415px] rounded shadow-sm flex items-center justify-center text-lg font-bold">
           
        </div>
      </div>


      <Orderslist />
    </div>
  );
}

export default Dashboard;
