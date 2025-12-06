
import axios from 'axios';


// const baseURL = 'http://192.168.3.95:3000/api';
// const baseURL = 'http://10.76.228.250:3000/api';
// const baseURL = 'http://192.168.3.99:3000/api';
// const baseURL = 'http://192.168.29.78:3000/api';
// const baseURL = 'http://10.227.13.250:3000/api';
// const baseURL = 'http://192.168.29.78:3000/api';
const baseURL = 'http://192.168.29.78:3000/api';
// const baseURL = 'http://samabayasmartbazar.com/api';






const axiosInstance = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials:true
});


axiosInstance.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;
