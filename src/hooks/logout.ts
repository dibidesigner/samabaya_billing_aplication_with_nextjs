
"use client";

import { toast } from "react-toastify";
import axiosInstance from "../apiinstance/apiUrl";
import { useNavigate } from "react-router-dom"


export const useLogout = () => {
  const navigate = useNavigate()

  const logout = async () => {
    try {
      await axiosInstance.post("/authentication/logout");
      navigate("/");
    } catch (error) {
      toast.error("Something Went Wrong")
    }
  };

  return logout;
};