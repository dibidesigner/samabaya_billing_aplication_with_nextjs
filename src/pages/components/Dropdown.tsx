import React,{useEffect} from 'react';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import { useAppDispatch, useAppSelector } from '../../redux/store';
import { fetchUserList } from '../../redux/auth/userList';


export default function Dropdown() {
  const dispatch = useAppDispatch();

  const [ designation, setDesignation] = React.useState("All")



  const handleChange = (event: SelectChangeEvent) => {
    const value = event.target.value;
    setDesignation(value)
    dispatch(fetchUserList({designation:value|| "",}));
  };

  



  return (
    <FormControl sx={{ m: 1, minWidth: 120 }} size="small" className='bg-white w-[200px]'>
      
      <Select
        value={designation}

        onChange={handleChange} className='outline-none focus:opacity-0'
      >
        <MenuItem value={"All"} >All</MenuItem>
        <MenuItem value={"admin"} >Admin</MenuItem>
        <MenuItem value={"staff"} >Staff</MenuItem>
        <MenuItem value={"customer"} >Customer</MenuItem>
      </Select>
    </FormControl>
  );
}
