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

  if(userRole != "admin" && isActive != "staff"){
     return <Navigate to="/" replace />
  }

  if(!isActive){
     return <Navigate to="/" replace />
  }


  return token?.active ? <Outlet /> : <Navigate to="/" replace />;
}