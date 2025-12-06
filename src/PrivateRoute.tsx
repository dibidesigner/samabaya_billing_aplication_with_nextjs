import { Navigate, Outlet, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { tokenSliceapicall } from "./redux/tokenSlice";
import { useAppDispatch, useAppSelector } from "./redux/store";
import axiosInstance from "./redux/api/apiUrl";

export default function PrivateRoute() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dispatch(tokenSliceapicall())
      .finally(() => setLoading(false));
  }, [dispatch]);


  const { token } = useAppSelector((state) => state.tokenSlice) || {};

  const logoutFunction = async () => {
    try {
      await axiosInstance.post("/authentication/logout");
    } catch (error) {

    } finally {
      localStorage.removeItem("token");
      navigate("/", { replace: true });
    }
  };

  
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-600">
        Loading...
      </div>
    );
  }

  const userRole = token?.userRole;
  const isActive = token?.active;


  if (!isActive || !userRole) {
    logoutFunction();
    return <Navigate to="/" replace />;
  }

  switch (userRole) {
    case "admin":
      return <Outlet />;
    case "staff":
      return <Navigate to="/deliveryscreen" replace />;
    default:
      logoutFunction();
      return <Navigate to="/" replace />;
  }
}
