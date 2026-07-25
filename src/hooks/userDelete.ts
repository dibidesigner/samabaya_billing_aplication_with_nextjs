import { toast } from "react-toastify"
import Apilist from "../apiinstance/Apilist"
import axiosInstance from "../apiinstance/apiUrl"



export const useDeleteUser=()=>{
    const deleteUser=async (id:string)=>{
           try {
            const res = await axiosInstance.delete(`${Apilist.deleteuser}/${id}`)
            if(res.status == 200){
                toast.success("Successfully Deleted")
            }
            else{
                toast.error("Failed to Delete")
            }
           
           } catch (error) {
              toast.error("Something went wrong")
           }
    }
    return deleteUser
}