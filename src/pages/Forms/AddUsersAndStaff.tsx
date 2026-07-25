import React, { useState } from "react";
import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  Grid
} from "@mui/material";
import { toast } from "react-toastify";
import { staffListFetch } from "../../redux/stafflist/staffListSlice";
import { useAppDispatch } from "../../redux/store";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../apiinstance/apiUrl";
import Apilist from "../../apiinstance/Apilist";



export default function AddUsersAndStaff() {
   
  const dispatch = useAppDispatch();  
  const navigate = useNavigate()

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const [formData, setFormData] = React.useState({
            fullname: "",
            newemail: "",
            mobile: "",
            userlevel: "",
            gender: ""
            });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
            const { name, value } = event.target;

            setFormData((prev) => ({
                ...prev,
                [name]: value
            }));
    };    
    
  const handleSelectChange = (event: SelectChangeEvent) => {
            const { name, value } = event.target;

            setFormData((prev) => ({
                ...prev,
                [name]: value
            }));
    };  

  const handleSubmit = async(e: React.FormEvent) => {
        e.preventDefault();
        try {
          setIsSubmitting(true)
          const res = await axiosInstance.post(Apilist.staffList, formData);
          
          if (res.status === 201) {
            toast.success("Successfully Saved Employee");

            setFormData({
                    fullname: "",
                    newemail: "",
                    mobile: "",
                    userlevel: "",
                    gender: ""
               });

            if(formData.userlevel == "staff"){
                navigate(`/dashboard/staffmanagement`)
            }
            else{
                navigate(`/dashboard/user`)
            }
            
           
            
          } else {
                toast.error("Server Error");
          }
          
          dispatch(staffListFetch());
        } catch (error: any) {
          toast.error("Failed to add employee");
        } finally {
          setIsSubmitting(false);
        }
    };



    
      

  return (
    <Box component="form" sx={{ maxWidth: 600, mx: "auto", mt: 4 }} onSubmit={handleSubmit}>
        <div className="w-full flex justify-center items-center py-4 text-xl mb-2">
          <div>User Registration</div>
        </div>
     
        
        
      <Grid container spacing={3}>

        <Grid size={12}>
          <TextField label="Full Name" required fullWidth value={formData.fullname} name="fullname" onChange={handleChange}/>
        </Grid>

        <Grid size={12}>
          <TextField label="Email ID" type="email" required fullWidth value={formData.newemail} name="newemail" onChange={handleChange}/>
        </Grid>

        <Grid size={12}>
          <TextField label="Mobile No" type="tel" required fullWidth  value={formData.mobile} name="mobile" onChange={handleChange}/>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <FormControl fullWidth>
            <InputLabel>User Designation</InputLabel>
            <Select
              value={formData.userlevel} name="userlevel"
              label="User Designation"
              onChange={handleSelectChange}
            >
              <MenuItem value="admin">Admin</MenuItem>
              <MenuItem value="staff">Staff</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <FormControl fullWidth>
            <InputLabel>Select Gender</InputLabel>
            <Select
              value={formData.gender} name="gender"
              label="Select Gender"
              onChange={handleSelectChange}
            >
              <MenuItem value="male">Male</MenuItem>
              <MenuItem value="female">Female</MenuItem>
              <MenuItem value="other">Other</MenuItem>
            </Select>
          </FormControl>
        </Grid>

      </Grid>

      <Grid size={12}>
        <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-blue-700 mt-4 rounded-sm text-white hover:bg-blue-800 duration-300 transition-colors disabled:opacity-50 cursor-pointer"
            >
            {isSubmitting ? "Sending..." : "Register Now"}
        </button>
      </Grid>
    </Box>
  );
}