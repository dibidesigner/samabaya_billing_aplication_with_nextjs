import Apilist from "../../apiinstance/Apilist";
import axiosInstance from "../../apiinstance/apiUrl";


export async function getHostingerServerHealth() {
    try {
        const response = await axiosInstance.post(Apilist.serverhealth);
        return response.data;
    } catch (error) {

        throw error;
    }
}