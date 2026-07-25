import { Navigate, Outlet } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "./redux/store";
import { tokenSliceapicall } from "./redux/tokenSlice";
import { useEffect } from "react";
import SecurityCheckingLoader from "./Loader/SecurityCheckingLoader";

export default function PrivateRoute() {

  const dispatch = useAppDispatch();
  useEffect(()=>{
      dispatch(tokenSliceapicall())
  },[dispatch])
   

  const { token, tokenloading } = useAppSelector(
    (state) => state.tokenSlice
  );



  if (tokenloading) {
    return <SecurityCheckingLoader />
  }

  if (!token?.success) {
    return <Navigate to="/" replace />;
  }

  const role = token.logeduser?.userRole;

  if (role === "admin") return <Outlet />;
  if (role === "staff") return <Navigate to="/deliveryscreen" replace />;

  return <Navigate to="/" replace />;
}