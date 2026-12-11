
import axios from 'axios';

// const baseURL = "https://samabayasmartbazar.com/api"
const baseURL = "http://localhost:3000/api"


const axiosInstance = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true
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
