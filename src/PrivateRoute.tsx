import { Navigate, Outlet } from "react-router-dom";
import { useEffect } from "react";
import { tokenSliceapicall } from "./redux/tokenSlice";
import { useAppDispatch, useAppSelector } from "./redux/store";

export default function PrivateRoute() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(tokenSliceapicall());
  }, [dispatch]);

  const tokendata = useAppSelector((state) => state.tokenSlice) || {};
  const token = tokendata?.token;
  
  const userRole = token?.userRole;
  const isActive = token?.active; 


  return token ? <Outlet /> : <Navigate to="/" replace />;
}