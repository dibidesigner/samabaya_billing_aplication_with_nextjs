import { fetchUserList } from '../redux/auth/userList';
import { useEffect, useState } from 'react';
import Dropdown from './components/Dropdown';
import { useAppDispatch} from '../redux/store';
import { CiSearch } from "react-icons/ci";
import { useNavigate } from 'react-router-dom';
import UsersTable from './MUI/UsersTable';

const Users = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate()

  const [searchTerm, setSearchTerm] = useState('');
  
  useEffect(()=>{
     dispatch(fetchUserList({designation:"All",searchName:""}));
  },[])


  const searchUserFunction=()=>{
    dispatch(fetchUserList({designation:"All",searchName:searchTerm}));
  }


  const AddUsers=()=>{
     navigate(`/dashboard/adduser`)
  }



  return (
    <>
     <div className="w-full flex items-center justify-between flex-column flex-wrap md:flex-row space-y-4 md:space-y-0 py-4 pl-8 bg-gradient-to-r from-[#064232] to-[#0a6f52]">
        
        <div className="relative">
          <div className="absolute inset-y-0 right-5 flex items-center">
            <div className='cursor-point' onClick={searchUserFunction}>
               <CiSearch />
            </div>
            
          </div>
          <input
            type="text"
            className="block p-2 ps-5 text-sm text-gray-900 border border-gray-300 w-80 bg-white focus:ring-blue-500 focus:border-blue-500 "
            placeholder="Search users"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          
          
        </div>
        
        <div className='flex flex-row justify-center items-center gap-4'>
           <div className='bg-yellow-200 hover:bg-yellow-300 duration-300 transition-colors cursor-pointer text-black py-2 px-8 text-center rounded-sm' onClick={AddUsers}>Add User</div>
           <Dropdown />
        </div>
       
      </div>

      <UsersTable />
    </>
  );
};

export default Users;
