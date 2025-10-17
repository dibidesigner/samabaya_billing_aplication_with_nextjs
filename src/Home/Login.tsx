import React, { useState,useEffect } from 'react';
import { useDispatch,useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { loginUser } from '../redux/auth/authSlice'; 
import { tokenSliceapicall } from '../redux/tokenSlice';
import { MdOutlineEmail } from "react-icons/md";
import { CiLock } from "react-icons/ci";
import imageObj from '../imageObj';


const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [emailOrMobile, setEmailOrMobile] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  

  useEffect(() => {
      const checkToken = async () => {
            await dispatch(tokenSliceapicall());
            setLoading(false);
          };
          checkToken();
        }, [dispatch]);

      const tokendata = useSelector((state) => state?.tokenSlice); 
      const isActive = tokendata?.token?.active;  

      useEffect(()=>{
          if(isActive){
            navigate('/dashboard');
          }
      },[tokendata])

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

      const result = await dispatch(loginUser(payload) as any);
      console.log(result)
      if (result.meta.requestStatus === 'fulfilled') {
        const res = result.payload;

        if (res.success) {
          // Check for 'staff' role first
          if (res.user?.role === 'staff') {
            toast.success('Login successful! Redirecting to Delivery Screen.');
            navigate('/deliveryscreen');
            return; // <-- ESSENTIAL: Stop execution for staff users
          } 
          
          // If NOT staff (e.g., admin or regular user), navigate to dashboard
          toast.success('Login successful!');
          navigate('/dashboard'); // Change route as needed

        } else {
          toast.error(res.message || 'Login failed');
        }
      } else {
        // Handle failed request status (e.g., API error)
        toast.error(result.payload?.error || 'Login failed');
      }

    } catch (error) {
      toast.error('Something went wrong');
    } finally {
      setLoading(false);
    }
};

  return (
    <div className="flex justify-center items-center  bg-gray-100 relative">
      <ToastContainer />
      <div className='absolute z-40 h-full'>
        <img src={imageObj.loginbgimage} alt='Login Background Image' />
      </div>
      <form
        onSubmit={handleLogin}
        className=" p-6  w-96 z-50 "
      >
      

        <div className="mb-4 mt-[25%]">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Email or Mobile
          </label>
          <div  className="w-full px-3 py-2 border-b border-gray-500 relative">
                <input
                type="text"
                value={emailOrMobile}
                onChange={(e) => setEmailOrMobile(e.target.value)}
                className="w-full pl-7 focus:outline-none placeholder:text-sm"
                placeholder="Enter email or mobile"
              />
            <div className='absolute -translate-y-1/2 top-1/2 left-1'><MdOutlineEmail /></div>
          </div>
         
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Password
          </label>
          <div  className="w-full px-3 py-2 border-b border-gray-500 relative">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-7 focus:outline-none placeholder:text-sm"
              placeholder="Enter password"
            />
            <div className='absolute -translate-y-1/2 top-1/2 left-0'><CiLock size={20}/></div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 cursor-pointer"
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div>
  );
};

export default Login;
