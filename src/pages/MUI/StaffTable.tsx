import * as React from "react";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import { toast } from "react-toastify";
import { staffListFetch } from "../../redux/stafflist/staffListSlice";
import axiosInstance from "../../apiinstance/apiUrl";
import ReactIcons from "../../ReactIcons";
import { useDeleteUser } from "../../hooks/userDelete";


interface Column {
  id: "#" | "Full Name" | "Employee ID" | "Gender" | "Join On" | "Mobile No" | "Email ID" | "Service Status" | "Action";
  label: string;
  minWidth?: number;
  align?: "right";
  format?: (value: number) => string;
}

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


const columns: readonly Column[] = [
  { id: "#", label: "#", minWidth: 50 },
  { id: "Employee ID", label: "Employee ID", minWidth: 100 },
  { id: "Full Name", label: "Full Name", minWidth: 170, align: "right" },
  { id: "Gender", label: "Gender", minWidth: 170, align: "right" },
  { id: "Join On", label: "Join On", minWidth: 170, align: "right" },
  { id: "Mobile No", label: "Mobile No", minWidth: 170, align: "right" },
  { id: "Email ID", label: "Email ID", minWidth: 70, align: "right" },
  { id: "Service Status", label: "Service Status", minWidth: 60, align: "right" },
  { id: "Action", label: "Action", minWidth: 100, align: "right" },


];

export default function StaffTable() {

  const dispatch = useAppDispatch()
  const deleteuser = useDeleteUser()

  const { stafflist = [], stafflistloading } = useAppSelector(
    (state: RootState) => state.stafflistSlice
  );



  const blockUser = async (userid:string, currentStatus:string) => {
        const newStatus = !currentStatus;
        try {
          await axiosInstance.put(`/authentication/blockUser/${userid}`, { active: newStatus });
          dispatch(staffListFetch());
          toast.success("Successfully Updated Status")
        } catch (error) {
          toast.error("Something went Wrong")
        }
  };


  //Delete User
  const userDelete=async(id:string)=>{
      await deleteuser(id)
      dispatch(staffListFetch());
  }




  



  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const paginatedRows = stafflist.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );


 
function formatDateTime(isoString:any) {
        const date = new Date(isoString);
        
        const options:Intl.DateTimeFormatOptions = {
            year: "numeric",
            month: "short",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
        };

        return date.toLocaleString("en-US", options);
        }

 
  return (
    <Paper sx={{ width: "100%", overflow: "hidden" }}>
      <TableContainer sx={{ maxHeight: 440 }}>
        <Table stickyHeader>

          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  style={{ minWidth: column.minWidth }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
        

          <TableBody>

                {/* Loading State */}
                {stafflistloading && (
                    <TableRow>
                    <TableCell colSpan={columns.length} align="center">
                        Staff List Loading...
                    </TableCell>
                    </TableRow>
                )}

                { !stafflistloading && stafflist.length == 0  && (
                    <TableRow>
                    <TableCell colSpan={columns.length} align="center">
                        No staff members found
                    </TableCell>
                    </TableRow>
                )}

                {/* Data Rows */}
                {!stafflistloading &&
                    paginatedRows.map((row: any, index: number) => (
                    <TableRow hover key={row._id | index}>
                        <TableCell><span className="text-gray-400">{index + 1}</span></TableCell>
                        <TableCell>{row.username}</TableCell>
                        <TableCell align="right">{row.fullname}</TableCell>
                        <TableCell align="right">{row.gender}</TableCell>
                        <TableCell align="right">{formatDateTime(row.createdAt)}</TableCell>
                        <TableCell align="right" >{row.mobile}</TableCell>
                        <TableCell align="right" >{row.email} </TableCell>
                        <TableCell align="right" >
                           <span className="px-6 py-4 text-xs">
                                {row.active ? (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                    Active
                                </span>
                                ) : (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                    Inactive
                                </span>
                                    )}
                            </span>
                        </TableCell>

                        <TableCell align="right" >
                          <div className="flex flex-row justify-center items-center gap-4">

                            <div onClick={()=>blockUser(row._id,row.active)}>
                                {row.active ? (
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium text-red-500 cursor-pointer">
                                        Deactive
                                    </span>
                                    ) : (
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium text-green-500 cursor-pointer">
                                        Active
                                    </span>
                                        )}
                            </div>          

                             <div className="text-red-600 cursor-pointer" onClick={()=>userDelete(row._id)}><ReactIcons.delete /></div>       

                          </div>          
                        </TableCell>
                    </TableRow>
                    ))}

         </TableBody>

        </Table>
      </TableContainer>

      <TablePagination
        rowsPerPageOptions={[10, 25,50, 100]}
        component="div"
        count={stafflist.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />

    </Paper>
  );
}