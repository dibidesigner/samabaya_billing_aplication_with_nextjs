import React, { useEffect} from "react";
import { staffListFetch } from "../redux/stafflist/staffListSlice";
import { useAppDispatch } from "../redux/store";
import { useAppSelector } from "../redux/store";
import StaffTable from "./MUI/StaffTable";
import { useNavigate } from "react-router-dom";


interface Staff {
  _id: string;
  username: string;
  fullname: string;
  email: string;
  mobile: string;
  gender: string;
  active: boolean;
  duty: boolean;
  createdAt: string;
}

interface StaffListState {
  stafflist: Staff[];
  stafflistloading: boolean;
  error: string | null;
}

interface RootState {
  stafflistSlice: StaffListState;
}



function StaffManagement() {
  const dispatch = useAppDispatch();


  const { stafflist, stafflistloading, error } = useAppSelector(
    (state: RootState) => state.stafflistSlice
  ) || [];

  const navigate = useNavigate()


  useEffect(() => {
    if(stafflist.length == 0){
      dispatch(staffListFetch());
    }
  }, [dispatch]);

   const AddUsers=(itemid:any)=>{
     navigate(`/dashboard/adduser`)
  }


  return (
    <>
      <div className="w-full pt-1 pb-2 bg-transparent flex flex-row justify-between items-center font-bold mt-3 relative">
        <div>Staff Management :</div>
        <div onClick={AddUsers} className="px-4 py-2 font-normal text-sm rounded-sm text-white mr-5 cursor-pointer flex flex-row justify-center items-center gap-1  bg-blue-700 hover:bg-blue-800 transition-colors duration-500"
        >
          Register Employee
        </div>
      </div>
      <StaffTable />
      

    </>
  );
}

export default StaffManagement;