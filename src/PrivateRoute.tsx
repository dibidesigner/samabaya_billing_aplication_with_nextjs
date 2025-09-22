// components/PrivateRoute.jsx
import { Navigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { tokenSliceapicall } from "./redux/tokenSlice";
import { useDispatch, useSelector } from "react-redux";

export default function PrivateRoute() {
  const dispatch = useDispatch();
  const tokendata = useSelector((state) => state.tokenSlice);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkToken = async () => {
      await dispatch(tokenSliceapicall());
      setLoading(false);
    };
    checkToken();
  }, [dispatch]);

  // Show loading until token check is complete
  if (loading) {
    return <div>Loading...</div>; // or spinner
  }

  // Safely check token
  const isActive = tokendata?.token?.active;

  return isActive ? <Outlet /> : <Navigate to="/" replace />;
}
