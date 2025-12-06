import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { LuPlus } from "react-icons/lu";
import { staffListFetch } from "../redux/stafflist/staffListSlice";
import axiosInstance from "../redux/api/apiUrl";
import Apilist from "../redux/api/Apilist";
import { toast } from 'react-toastify';
import axios from "axios";
import { useAppDispatch } from "../redux/store";


interface Staff {
  _id: string;
  username: string;
  fullname: string;
  email: string;
  mobile: string;
  gender: string;
  active: boolean;
  duty: boolean;
  createdAt: string;
}

interface StaffListState {
  stafflist: Staff[];
  loading: boolean;
  error: string | null;
}

interface RootState {
  stafflistSlice: StaffListState;
}


const StaffSkeleton: React.FC = () => {
  return (
    <>
      {Array.from({ length: 5 }).map((_, index) => (
        <tr
          key={index}
          className="bg-white border-b border-gray-300 animate-pulse"
        >
          <td className="p-4">
            <div className="h-4 bg-gray-200 rounded w-6"></div>
          </td>
          <td className="px-6 py-4">
            <div className="h-4 bg-gray-200 rounded w-20"></div>
          </td>
          <td className="px-6 py-4">
            <div className="h-4 bg-gray-200 rounded w-32"></div>
          </td>
          <td className="px-6 py-4">
            <div className="h-4 bg-gray-200 rounded w-16"></div>
          </td>
          <td className="px-6 py-4">
            <div className="h-4 bg-gray-200 rounded w-40"></div>
          </td>
          <td className="px-6 py-4">
            <div className="h-4 bg-gray-200 rounded w-24"></div>
          </td>
          <td className="px-6 py-4">
            <div className="h-4 bg-gray-200 rounded w-36"></div>
          </td>
          <td className="px-6 py-4">
            <div className="h-6 bg-gray-200 rounded w-16"></div>
          </td>
          <td className="px-6 py-4">
            <div className="h-4 bg-gray-200 rounded w-4 mx-auto"></div>
          </td>
        </tr>
      ))}
    </>
  );
};

function StaffManagement() {
  const dispatch = useAppDispatch();



  // Fetch staff on mount
  useEffect(() => {
    dispatch(staffListFetch());
  }, [dispatch]);

  const [showForm, setShowForm] = useState<boolean>(false);
  const [fullname, setFullname] = useState<string>("");
  const [newemail, setNewEmail] = useState<string>("");
  const [mobile, setMobile] = useState<string>("");
  const [gender, setGender] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const addEmployee = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!fullname || !newemail || !mobile || !gender) {
      toast.error("Please fill all fields");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        fullname,
        newemail,
        mobile,
        gender
      };

      const res = await axiosInstance.post(Apilist.staffList, payload);
      console.log(res?.data)
      
      if (res.status === 201) {
        toast.success("Successfully Saved Employee");
        setFullname("");
        setNewEmail("");
        setMobile("");
        setGender("");
        setShowForm(false);
      } else {
            if (axios.isAxiosError(error)) {
            if (error.response) {
              toast.error(error.response.data?.message || "Server Error");
            } else if (error.request) {
              toast.error("No response from server. Please try again.");
            } else {
              toast.error(error.message);
            }
          } else {
            toast.error("Unexpected error occurred");
          }
      }
      
      dispatch(staffListFetch());
    } catch (error: any) {
      console.error("Error adding employee:", error);
      toast.error(error?.data?.message || "Failed to add employee");
    } finally {
      setIsSubmitting(false);
    }
  };
 
  

  // Get staff list state from Redux
  const { stafflist, loading, error } = useSelector(
    (state: RootState) => state.stafflistSlice
  );

  const formatDateTime = (isoString: string): string => {
    const date = new Date(isoString);
    
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    };

    return date.toLocaleString("en-US", options);
  };

  return (
    <>
      <div className="w-full pt-1 pb-2 flex flex-row justify-between items-center font-bold mt-3 relative">
        <div>Staff Management :</div>
        <div 
          onClick={() => setShowForm(true)} 
          className="font-normal mr-5 cursor-pointer flex flex-row justify-center items-center gap-1 text-green-700 hover:text-green-900 transition-colors duration-500"
        >
          <LuPlus /> Add Employee
        </div>
      </div>

      
      {error && (
        <div className="text-red-500 bg-red-50 p-3 rounded mb-4">
          Error: {error}
        </div>
      )}

      <div className="w-full overflow-x-auto">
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
              <th className="px-6 py-3">Action</th>
              <th className="px-6 py-3">On Duty</th>
            </tr>
          </thead>

          <tbody>
          {loading ? (
                <tr>
                  <td colSpan={9} className="w-full text-center py-8 text-gray-400">
                    Loading Staff Details
                  </td>
                </tr>
              ) : (
                // FIX: Change stafflist.length >= 0 to stafflist.length > 0
                stafflist.length > 0 ? (
                  stafflist.map((staff: Staff, index: number) => (
                    <tr
                      key={staff._id}
                      className="bg-white border-b hover:bg-green-100 border-gray-300 transition-colors"
                    >
                      <td className="p-4">{index + 1}</td>
                      <td className="px-6 py-4 font-mono">{staff.username}</td>
                      <td className="px-6 py-4 text-black font-medium">{staff.fullname}</td>
                      <td className="px-6 py-4 text-black">{staff.gender}</td>
                      <td className="px-6 py-4 text-gray-600">
                        {formatDateTime(staff.createdAt)}
                      </td>
                      <td className="px-6 py-4">+91 {staff.mobile}</td>
                      <td className="px-6 py-4">{staff.email}</td>
                      <td className="px-6 py-4 text-xs">
                        {staff.active ? (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            Active
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                            Inactive
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-red-600 cursor-pointer">Deactive</td>
                      <td className="px-6 py-4">
                        {staff.duty ? (
                          <div className="w-3 h-3 rounded-full bg-green-600 mx-auto" title="On Duty" />
                        ) : (
                          <div className="w-3 h-3 rounded-full bg-red-600 mx-auto" title="Off Duty" />
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={9} className="w-full text-center py-8 text-gray-400">
                      No staff members found
                    </td>
                  </tr>
              )
            )}
          </tbody>
        </table>
      </div>

 
      {showForm && (
        <div className="fixed inset-0 flex justify-center items-center bg-black  z-50">
          <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-lg relative mx-4">
            <button
              onClick={() => !isSubmitting && setShowForm(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 font-bold disabled:opacity-50"
              disabled={isSubmitting}
            >
              ✕
            </button>
            <h2 className="text-xl font-bold mb-6 text-gray-800">Add Employee</h2>
            <form className="flex flex-col gap-4" onSubmit={addEmployee}>
              <div>
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  value={fullname}
                  onChange={(e) => setFullname(e.target.value)}
                  disabled={isSubmitting}
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  value={newemail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  disabled={isSubmitting}
                />
              </div>
              <div>
                <input
                  type="tel"
                  placeholder="Mobile Number"
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  disabled={isSubmitting}
                  maxLength={10}
                />
              </div>
              <div>
                <select
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  disabled={isSubmitting}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-green-700 text-white py-3 rounded-lg hover:bg-green-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              >
                {isSubmitting ? "Adding..." : "Add Employee"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default StaffManagement;