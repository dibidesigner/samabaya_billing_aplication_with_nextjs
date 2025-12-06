import { useDispatch, useSelector } from 'react-redux';
import { fetchUserList } from '../redux/auth/userList';
import { useEffect, useState } from 'react';
import { MdBlock } from 'react-icons/md';
import axiosInstance from '../redux/api/apiUrl';
import imageObj from '../imageObj';
import { RiDeleteBin6Line } from "react-icons/ri";

const Users = () => {
  const dispatch = useDispatch();

  const [userlist, setUserlist] = useState([]);
  const [update, setUpdate] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');


  const token = useSelector((state)=>state.tokenSlice) 

 


  useEffect(() => {
    const fetchUsers = async () => {
      const users = await dispatch(fetchUserList());
      setUserlist(users?.payload);
    };
    fetchUsers();
  }, [update]);

  const blockUser = async (userid, currentStatus) => {
    const newStatus = !currentStatus;

    try {
      await  axiosInstance.put(`/authentication/blockUser/${userid}`, { active: newStatus });
      setUpdate(!update);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredUsers = userlist.filter(user =>
    user?.fullname?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user?.mobile?.toLowerCase().includes(searchTerm.toLowerCase())
    

  );



  return (
    <div className="w-full  relative">
      
      <div className="w-full flex items-center justify-between flex-column flex-wrap md:flex-row space-y-4 md:space-y-0 py-4 pl-8 bg-gradient-to-r from-[#064232] to-[#0a6f52]">
        <div className="relative">
          <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
            <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
            </svg>
          </div>
          <input
            type="text"
            className="block p-2 ps-10 text-sm text-gray-900 border border-gray-300 w-80 bg-white focus:ring-blue-500 focus:border-blue-500 "
            placeholder="Search users"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        {/* <div className='mr-10'>
          <div className='px-7 py-2 bg-[#D6D85D] text-black rounded-sm cursor-pointer hover:bg-blue-800 transition-colors duration-300'>Add User</div>
        </div> */}
      </div>

      <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-white uppercase bg-[#2F5249]  ">
          <tr>
            <th className="px-6 py-3">#</th>
            <th className="px-6 py-3">Profile</th>
            <th className="px-6 py-3">Name</th>
            <th className="px-6 py-3">Mobile No</th>
            <th className="px-6 py-3">Email Id</th>
            <th className="px-6 py-3">Status</th>
            <th className="px-6 py-3">Action</th>
            {
                token?.token?.userRole == "developer" &&
                  <th className="px-6 py-4">
                     Admin
                  </th>
                }
          </tr>
        </thead>
        <tbody>
          {filteredUsers.length > 0 &&
            filteredUsers.map((user, index) => (
              <tr key={index} className="bg-white border-b border-gray-200">
                <td className="px-6 py-3">{index + 1}</td>
                <td className="px-6 py-3">
                  <div className='w-12 h-12 rounded-full overflow-hidden'>
                     <img src={user?.profileImage || (user?.gender == "Male" ? imageObj.maleimage : imageObj.femaleimage )} alt={user?.fullname} className='w-full h-full' />
                  </div> 
                </td>
                <th className="flex items-center px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                  <div className="ps-3">
                    <div className="text-base font-semibold text-black">{user.fullname}{"    "}<span className=' text-sm text-gray-500'>({user?.userRole})</span></div>
                  </div>
                </th>
                <td className="text-black">{user.mobile}</td>
                <td className="px-6 py-4 text-black">{user.email}</td>
                <td className={`px-6 py-4 ${user.active ? 'text-green-700' : 'text-red-700'}`}>
                  {user.active ? 'Active' : 'Inactive'}
                </td>
                {
                  user?.userRole == "developer" ? 
                  <td className="px-6 py-4">
                    Not Available
                  </td>

                  :
                  
                  <td className="px-6 py-4">
                  <button
                    className="font-medium flex flex-row justify-start items-center hover:underline cursor-pointer text-red-500 hover:text-red-700"
                    onClick={() => blockUser(user._id, user.active)}
                  >
                    {user.active ? (
                      <div className="flex flex-row justify-center items-center gap-1">
                        <MdBlock />
                        <div>Block</div>
                      </div>
                    ) : (
                      <div className="text-green-700">Unblock</div>
                    )}
                  </button>
                </td>
                }
                
                {
                  token?.token?.userRole == "developer" && 

                  <td className="px-6 py-4 text-red-600 cursor-pointer hover:text-red-800 duration-500 transition-colors">
                     <RiDeleteBin6Line />
                  </td>
                }
                
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default Users;
