import React, { useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { tokenSliceapicall } from '../redux/tokenSlice';
import { MdOutlineEmail } from "react-icons/md";
import { CiLock } from "react-icons/ci";
import imageObj from '../imageObj';
import { useAppDispatch } from '../redux/store';
import ReactIcons from '../ReactIcons';
import axiosInstance from '../apiinstance/apiUrl';
import Apilist from '../apiinstance/Apilist';

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch()

  const [emailOrMobile, setEmailOrMobile] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const [passwordVisible,setPasswordVisible]= useState(false)


  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!emailOrMobile || !password) {
      toast.error('Email/Mobile and Password are required');
      return;
    }

    setLoading(true);

    try {
      const payload = {
        email: emailOrMobile,
        mobile: emailOrMobile,
        password,
      };

      const result = await axiosInstance.post(Apilist.login, payload);

        if(!result?.data?.success){
          toast.error("Failed to Login")
        }

        await dispatch(tokenSliceapicall())

        
     
        if (result?.data?.user?.role =='staff') {
          navigate('/deliveryscreen');
          return;
        } else{
          navigate('/dashboard'); 
        }
          
       

    } catch (error) {
      toast.error('Something went wrong');
    } finally {
      setLoading(false);
    }
};

  return (
    <div className="flex justify-end items-center h-full   bg-gray-100 relative">
      <div className='absolute z-40 h-full lg:block hidden'>
        <img src={imageObj.loginbgimage} alt='Login Background Image' />
      </div>
      <form
        onSubmit={handleLogin}
        className=" mr-[10%] mt-[12%] lg:w-[19%] md:w-[30%] w-[100%]  bg-white py-20 px-10 z-50 flex  flex-col gap-4 rounded-lg"
      >
      

        <div className="flex flex-col w-full">
          <label className="block text-sm font-medium text-gray-600 ">
            Email or Mobile
          </label>
          <div  className="w-full px-3 py-2 border-b border-gray-500 relative">
                <input
                type="text"
                value={emailOrMobile}
                onChange={(e) => setEmailOrMobile(e.target.value)}
                className="w-full pl-7 focus:outline-none placeholder:text-xs"
                placeholder="Enter email or mobile"
              />
            <div className='absolute -translate-y-1/2 top-1/2 left-1 text-gray-500 opacity-70'><MdOutlineEmail /></div>
          </div>
         
        </div>

        <div className="mb-4 w-full">
          <label className="block text-sm font-medium text-gray-600">
            Password
          </label>
          <div  className="w-full px-3 py-2 border-b border-gray-500 relative">
            <input
              type={passwordVisible ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-7 focus:outline-none placeholder:text-xs"
              placeholder="Enter password"
            />
            <div className='absolute -translate-y-1/2 top-1/2 left-0 text-gray-500 opacity-70'><CiLock size={20}/></div>
            {
              passwordVisible ?
              <div className='absolute -translate-y-1/2 top-1/2 right-3 cursor-pointer' onClick={()=>setPasswordVisible(!passwordVisible)}><ReactIcons.openeye size={18}/></div>
              :
              <div className='absolute -translate-y-1/2 top-1/2 right-3 cursor-pointer' onClick={()=>setPasswordVisible(!passwordVisible)}><ReactIcons.closeeye size={18}/></div>
            }
            
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 cursor-pointer"
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div>
  );
};

export default Login;
