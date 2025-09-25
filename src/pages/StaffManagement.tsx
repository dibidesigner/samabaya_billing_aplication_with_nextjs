import React, { useEffect,useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { LuPlus } from "react-icons/lu";
import { staffListFetch } from "../redux/stafflist/staffListSlice";
import axiosInstance from "../redux/api/apiUrl";
import Apilist from "../redux/api/Apilist";
import { toast, ToastContainer } from 'react-toastify';

function StaffManagement() {
  const dispatch = useDispatch();

  const [showForm, setShowForm] = useState(false);

  const [fullname,setFullname] = useState("")
  const [newemail,setNewEmail]= useState("")
  const [mobile,setMobile] = useState("")
  const [gender,setGender] = useState("")

  const addEmployee=async(e:any)=>{
    e.preventDefault();
      try {
         if(!fullname || !newemail || !mobile || !gender){
           toast.error("Please Add Input")
           return;
         }

         const payload = {
            fullname,newemail,mobile,gender
         }

         const res = await axiosInstance.post(Apilist.staffList, payload)
         if(res.status == 201){
           toast.success("Successfully Saved Exployee")
         }
         else{
          toast.error("Email or Mobile No already Exist")
         }
         dispatch(staffListFetch());
         setShowForm(false)
      } catch (error) {
        console.log(error)
      }
  }

  // Fetch staff on mount
  useEffect(() => {
    dispatch(staffListFetch());
  }, [dispatch]);

  // Get staff list state from Redux
  const { staff = [], loading, error } = useSelector(
    (state) => state.stafflistSlice
  );


  function formatDateTime(isoString:any) {
  const date = new Date(isoString);

  
 
  
  const options = {
    year: "numeric",
    month: "short",   // e.g. Sep
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  };

  return date.toLocaleString("en-US", options);
}




  return (
    <>
      <div className="w-full pt-1 pb-2 flex flex-row justify-between items-center font-bold mt-3 relative">
        <div>Staff Management :</div>
        <div  onClick={() => setShowForm(true)} className="font-normal mr-5 cursor-pointer flex flex-row justify-center items-center gap-1 text-green-700 hover:text-green-900 transition-colors duration-500">
          <LuPlus /> Add Employee
        </div>
      </div>

      {/* Loading & Error */}
      {loading && <div className="text-gray-500">Loading staff...</div>}
      {error && <div className="text-red-500">{error}</div>}

      <div className=" w-full overflow-x-auto ">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead className="w-full text-xs text-white uppercase bg-gradient-to-r from-[#064232] to-[#0a6f52]">
            <tr>
              <th className="p-4">#</th>
              <th className="px-6 py-3">Employee ID</th>
              <th className="px-6 py-3">Full Name</th>
              <th className="px-6 py-3">Gender</th>
              <th className="px-6 py-3">Join On</th>
              <th className="px-6 py-3">Contact</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">On Duty</th>
            </tr>
          </thead>

          <tbody>
            {staff?.stafflist?.length === 0 ? (
              <tr>
                <td  className="w-full text-center py-4 text-gray-400">
                  No staff members found
                </td>
              </tr>
            ) : (
              staff?.stafflist?.map((staff:any, index:any) => (
                <tr
                  key={staff._id}
                  className="bg-white border-b hover:bg-green-100 border-gray-300"
                >
                  <td className="p-4">{index + 1}</td>
                  <td className="px-6 py-4">{staff.username}</td>
                  <td className="px-6 py-4 text-black">{staff.fullname}</td>
                  <td className="px-6 py-4 text-black">{staff.gender}</td>
                  <td className="px-6 py-4 text-gray-400">
                   {formatDateTime(staff.createdAt)}
                  </td>
                  <td className="px-6 py-4">+91 {staff.mobile}</td>
                  
                  <td className="px-6 py-4 flex items-center gap-2">
                  
                    {staff.email}
                  </td>
                  <td className="px-6 py-4">
                    {staff.active == true ? (
                      <span className="text-green-600">Active</span>
                    ) : (
                      <span className="text-red-500">Inactive</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {staff.duty == true ? (
                      <span className="text-green-600">
                        <div className="w-2 h-2 rounded-full bg-green-600"></div>
                      </span>
                    ) : (
                      <span className="text-red-500">
                        <div className="w-2 h-2 rounded-full bg-red-600"></div>
                      </span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
         
        </table>

      {/* Modal Form for Add Employee */}
      {showForm && (
        <div className="fixed inset-0 flex justify-center items-center  bg-opacity-50 z-50">
          <div className="w-[40%] p-8 bg-white rounded shadow-lg relative">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-3 right-3 text-red-500 font-bold"
            >
              X
            </button>
            <h2 className="text-lg font-bold mb-4">Add Employee</h2>
            {/* Add your form fields here */}
            <form className="flex flex-col gap-4" onSubmit={addEmployee}>
              <input
                type="text"
                placeholder="Full Name"
                className="border p-2 rounded" onChange={(e)=>setFullname(e.target.value)}
              />
              <input
                type="email"
                placeholder="Email"
                className="border p-2 rounded" onChange={(e)=>setNewEmail(e.target.value)}
              />
              <input
                type="text"
                placeholder="Mobile Number"
                className="border p-2 rounded" onChange={(e)=>setMobile(e.target.value)}
              />

              <select
                  className="border p-2 rounded"
                  onChange={(e) => setGender(e.target.value)}
                  defaultValue=""
                >
                  <option value="" disabled>Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              <button
                type="submit"
                className="bg-green-700 text-white py-2 rounded hover:bg-green-900 transition-colors cursor-pointer"
              >
                Add Now
              </button>
            </form>
          </div>
        </div>
      )}
      </div>
    </>
  );
}

export default StaffManagement;
