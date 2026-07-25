import { useState } from "react";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";

import ReactIcons from "../../ReactIcons";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import { fetchUserList } from "../../redux/auth/userList";
import { toast } from "react-toastify";
import imageObj from '../../imageObj';
import axiosInstance from "../../apiinstance/apiUrl";
import { useDeleteUser } from "../../hooks/userDelete";
import { staffListFetch } from "../../redux/stafflist/staffListSlice";




export default function UsersTable(){


const dispatch = useAppDispatch();



interface Column {
  id:
    | "#"
    | "image"
    | "name"
    | "mobile"
    | "email"
    | "status"
    | "action"
    | "admin";
  label: string;
  minWidth?: number;
  align?: "center" | "right" | "left";
}

const token = useAppSelector((state)=>state.tokenSlice) 

const {users,loading} = useAppSelector((state)=>state.userList) 

const columns: readonly Column[] = [
  { id: "#", label: "#", minWidth: 50 },
  { id: "image", label: "Image", minWidth: 80 },
  { id: "name", label: "Name", minWidth: 200 },
  { id: "mobile", label: "Mobile No", minWidth: 120 },
  { id: "email", label: "Email Id", minWidth: 200 },
  { id: "status", label: "Status", minWidth: 100, align: "center" },
  { id: "action", label: "Action", minWidth: 120, align: "center" },
  { id: "admin", label: "Admin", minWidth: 80, align: "center" }
];

const [page, setPage] = useState(0);
const [rowsPerPage, setRowsPerPage] = useState(10);

const handleChangePage = (event: unknown, newPage: number) => {
  setPage(newPage);
};

const [update, setUpdate] = useState(false);

const deleteuser = useDeleteUser()


//Delete User
const userDelete=async(id:string)=>{
     await deleteuser(id)
     dispatch(fetchUserList({designation : "All",searchName:""}));
}

const handleChangeRowsPerPage = (
  event: React.ChangeEvent<HTMLInputElement>
) => {
  setRowsPerPage(+event.target.value);
  setPage(0);
};

const paginatedUsers = users.slice(
  page * rowsPerPage,
  page * rowsPerPage + rowsPerPage
);

 const blockUser = async (userid:string, currentStatus:string) => {
        const newStatus = !currentStatus;
        try {
          await axiosInstance.put(`/authentication/blockUser/${userid}`, { active: newStatus });
          dispatch(fetchUserList({designation : "All",searchName:""}));
          setUpdate(!update);
        } catch (error) {
          toast.error("Something went Wrong")
        }
  };



  


    return(
        <Paper sx={{ width: "100%", overflow: "hidden" }}>
  <TableContainer sx={{ maxHeight: 600 }}>
    <Table stickyHeader>

      <TableHead>
        <TableRow>
          {columns.map((column) => {
            if (column.id === "admin" && token?.token?.userRole !== "developer") {
              return null;
            }

            return (
              <TableCell
                key={column.id}
                align={column.align}
                style={{ minWidth: column.minWidth }}
              >
                {column.label}
              </TableCell>
            );
          })}
        </TableRow>
      </TableHead>

      <TableBody>

            {loading ? (

              <TableRow>
                <TableCell colSpan={columns.length} align="center">
                  Loading Please wait...
                </TableCell>
              </TableRow>

            ) : users.length === 0 ? (

              <TableRow>
                <TableCell colSpan={columns.length} align="center">
                  No Records Found
                </TableCell>
              </TableRow>

            ) : (

              paginatedUsers.map((user: any, index: number) => (
                <TableRow hover key={user._id}>
                  
                  <TableCell>
                    {page * rowsPerPage + index + 1}
                  </TableCell>

                  <TableCell>
                    <div className="w-10 h-10 rounded-full overflow-hidden">
                      <img
                        src={
                          user?.profileImage ||
                          (user?.gender === "Male"
                            ? imageObj.maleimage
                            : imageObj.femaleimage)
                        }
                        alt={user.fullname}
                        className="w-full h-full"
                      />
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="font-semibold text-black">
                      {user.fullname}
                      <span className="text-sm text-gray-500 capitalize ml-2">
                        ({user.userRole})
                      </span>
                    </div>
                  </TableCell>

                  <TableCell>
                    +91 {user.mobile}
                  </TableCell>

                  <TableCell>
                    {user.email}
                  </TableCell>

                  <TableCell align="center">
                            <span className="px-6 py-4 text-xs">
                                {user.active ? (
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

                  <TableCell align="right">
                    <div className="flex flex-row gap-6">
                    {user.userRole === "developer" ? (
                      "Not Available"
                    ) : (
                      <button
                        className="flex items-center gap-1 text-red-500 hover:text-red-700 cursor-pointer"
                        onClick={() => blockUser(user._id, user.active)}
                      >
                        {user.active ? (
                          <>
                            <ReactIcons.block />
                            Block
                          </>
                        ) : (
                          <span className="text-green-600">Unblock</span>
                        )}
                      </button>
                    )}

                    {user.userRole === "developer" ? (
                      "Not Available"
                    ) : (
                      <button
                        className="flex items-center gap-1 text-red-500 hover:text-red-700 cursor-pointer"
                        onClick={()=>userDelete(user._id)}
                      >
                           <ReactIcons.delete />       
                      </button>
                    )}
                    </div>
                  </TableCell>

                  {token?.token?.userRole === "developer" && (
                    <TableCell align="center">
                      <div className="text-red-600 cursor-pointer hover:text-red-800" >
                        <ReactIcons.delete />
                      </div>
                    </TableCell>
                  )}

                </TableRow>
              ))
            )}

          </TableBody>

    </Table>
  </TableContainer>

  <TablePagination
    rowsPerPageOptions={[10, 25, 50, 100]}
    component="div"
    count={users.length}
    rowsPerPage={rowsPerPage}
    page={page}
    onPageChange={handleChangePage}
    onRowsPerPageChange={handleChangeRowsPerPage}
  />
</Paper>
    )
}
