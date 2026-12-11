import { useState } from "react";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";

import { useAppDispatch, useAppSelector } from "../../redux/store";
import { fetchUserList } from "../../redux/auth/userList";
import { toast } from "react-toastify";
import imageObj from "../../imageObj";
import axiosInstance from "../../apiinstance/apiUrl";
import { useDeleteUser } from "../../hooks/userDelete";
import {
  FiUsers,
  FiMail,
  FiPhone,
  FiCheckCircle,
  FiXCircle,
  FiSlash,
  FiTrash2,
} from "react-icons/fi";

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

export default function UsersTable() {
  const dispatch = useAppDispatch();

  const token = useAppSelector((state) => state.tokenSlice);
  const { users = [], loading = false } = useAppSelector((state) => state.userList);

  const customers = users.filter(u => u?.userRole.toLowerCase() == "customer")

  const columns: readonly Column[] = [
    { id: "#", label: "#", minWidth: 40, align: "center" },
    { id: "image", label: "User", minWidth: 70, align: "center" },
    { id: "name", label: "Name & Role", minWidth: 180, align: "left" },
    { id: "mobile", label: "Mobile No", minWidth: 130, align: "left" },
    { id: "email", label: "Email ID", minWidth: 180, align: "left" },
    { id: "status", label: "Status", minWidth: 100, align: "center" },
    { id: "action", label: "Actions", minWidth: 140, align: "center" },
    { id: "admin", label: "Admin", minWidth: 80, align: "center" },
  ];

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [update, setUpdate] = useState(false);

  const deleteuser = useDeleteUser();

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const userDelete = async (id: string) => {
    await deleteuser(id);
    dispatch(fetchUserList({ designation: "All", searchName: "" }));
  };

  const blockUser = async (userid: string, currentStatus: boolean) => {
    const newStatus = !currentStatus;
    try {
      await axiosInstance.put(`/authentication/blockUser/${userid}`, {
        active: newStatus,
      });
      dispatch(fetchUserList({ designation: "All", searchName: "" }));
      setUpdate(!update);
      toast.success(`User successfully ${newStatus ? "unblocked" : "blocked"}`);
    } catch (error) {
      toast.error("Failed to update user status");
    }
  };

  const paginatedUsers = users.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        overflow: "hidden",
        borderRadius: "16px",
        border: "1px solid #e2e8f0",
        boxShadow: "0 4px 20px -2px rgba(0, 0, 0, 0.03)",
      }}
    >
      <TableContainer sx={{ maxHeight: 600 }}>
        <Table stickyHeader aria-label="Users management table">
          <TableHead>
            <TableRow>
              {columns.map((column) => {
                if (
                  column.id === "admin" &&
                  token?.token?.userRole !== "developer"
                ) {
                  return null;
                }

                return (
                  <TableCell
                    key={column.id}
                    align={column.align}
                    style={{
                      minWidth: column.minWidth,
                      backgroundColor: "#f8fafc",
                      color: "#475569",
                      fontWeight: 700,
                      fontSize: "0.75rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      borderBottom: "1px solid #e2e8f0",
                    }}
                  >
                    {column.label}
                  </TableCell>
                );
              })}
            </TableRow>
          </TableHead>

          <TableBody>
            {/* Loading */}
            {loading && (
              <TableRow>
                <TableCell colSpan={columns.length} align="center" sx={{ py: 6 }}>
                  <div className="flex flex-col items-center justify-center gap-2 text-slate-400 text-sm font-medium">
                    <div className="w-6 h-6 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" />
                    <span>Loading registered users...</span>
                  </div>
                </TableCell>
              </TableRow>
            )}

            {/* Empty State */}
            {!loading && users.length === 0 && (
              <TableRow>
                <TableCell colSpan={columns.length} align="center" sx={{ py: 8 }}>
                  <div className="flex flex-col items-center justify-center gap-2 text-slate-400">
                    <FiUsers size={36} className="text-slate-300" />
                    <span className="text-base font-semibold text-slate-600">No User Accounts Found</span>
                    <span className="text-xs text-slate-400">Registered store users will appear here</span>
                  </div>
                </TableCell>
              </TableRow>
            )}

            {/* Data Rows */}
            {!loading &&
              customers.map((user: any, index: number) => {
                const isDeveloper = user.userRole === "developer";
                return (
                  <TableRow
                    hover
                    key={user._id}
                    sx={{
                      "&:hover": { backgroundColor: "#f8fafc" },
                      transition: "background-color 0.2s ease",
                    }}
                  >
                    {/* Index */}
                    <TableCell align="center">
                      <span className="text-xs font-semibold text-slate-400">
                        {page * rowsPerPage + index + 1}
                      </span>
                    </TableCell>

                    {/* Image Avatar */}
                    <TableCell align="center">
                      <div className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 overflow-hidden mx-auto shrink-0 shadow-xs">
                        <img
                          src={
                            user?.profileImage ||
                            (user?.gender === "Male"
                              ? imageObj.maleimage
                              : imageObj.femaleimage)
                          }
                          alt={user.fullname}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </TableCell>

                    {/* Name & Role */}
                    <TableCell align="left">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-slate-800">
                          {user.fullname}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-600 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-full capitalize">
                          {user.userRole || "User"}
                        </span>
                      </div>
                    </TableCell>

                    {/* Mobile */}
                    <TableCell align="left">
                      <div className="flex items-center gap-1.5 text-xs font-medium text-slate-700">
                        <FiPhone size={13} className="text-slate-400" />
                        <span>{user.mobile ? `+91 ${user.mobile}` : "N/A"}</span>
                      </div>
                    </TableCell>

                    {/* Email */}
                    <TableCell align="left">
                      <div className="flex items-center gap-1.5 text-xs text-slate-600 max-w-[180px] truncate">
                        <FiMail size={13} className="text-slate-400 shrink-0" />
                        <span className="truncate">{user.email || "No email"}</span>
                      </div>
                    </TableCell>

                    {/* Status Badge */}
                    <TableCell align="center">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border ${user.active
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-red-50 text-red-700 border-red-200"
                          }`}
                      >
                        {user.active ? <FiCheckCircle size={12} /> : <FiXCircle size={12} />}
                        {user.active ? "Active" : "Blocked"}
                      </span>
                    </TableCell>

                    {/* Action Buttons */}
                    <TableCell align="center">
                      <div className="flex items-center justify-center gap-2">
                        {isDeveloper ? (
                          <span className="text-xs font-medium text-slate-400 italic">
                            System Admin
                          </span>
                        ) : (
                          <>
                            <button
                              onClick={() => blockUser(user._id, user.active)}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${user.active
                                ? "bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
                                : "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                                }`}
                              title={user.active ? "Block user" : "Unblock user"}
                            >
                              <FiSlash size={12} />
                              <span>{user.active ? "Block" : "Unblock"}</span>
                            </button>

                            <button
                              onClick={() => userDelete(user._id)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-red-700 hover:bg-red-50 border border-transparent hover:border-red-200 transition-all cursor-pointer"
                              title="Delete user"
                            >
                              <FiTrash2 size={15} />
                            </button>
                          </>
                        )}
                      </div>
                    </TableCell>

                    {/* Admin Column (Developer Only) */}
                    {token?.token?.userRole === "developer" && (
                      <TableCell align="center">
                        <button
                          onClick={() => userDelete(user._id)}
                          className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 border border-red-200 transition-all cursor-pointer"
                          title="Dev Purge"
                        >
                          <FiTrash2 size={15} />
                        </button>
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}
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
        sx={{
          borderTop: "1px solid #e2e8f0",
          backgroundColor: "#f8fafc",
          ".MuiTablePagination-selectLabel, .MuiTablePagination-displayedRows": {
            fontSize: "0.75rem",
            color: "#64748b",
          },
        }}
      />
    </Paper>
  );
}

