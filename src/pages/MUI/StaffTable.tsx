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
import { useDeleteUser } from "../../hooks/userDelete";
import {
  FiMail,
  FiPhone,
  FiCalendar,
  FiCheckCircle,
  FiXCircle,
  FiTrash2,
  FiPower,
  FiUsers,
} from "react-icons/fi";

interface Column {
  id: "#" | "Employee ID" | "Full Name" | "Gender" | "Join On" | "Mobile No" | "Email ID" | "Service Status" | "Action";
  label: string;
  minWidth?: number;
  align?: "left" | "right" | "center";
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
  { id: "#", label: "#", minWidth: 40, align: "center" },
  { id: "Employee ID", label: "Employee ID", minWidth: 120, align: "left" },
  { id: "Full Name", label: "Full Name", minWidth: 160, align: "left" },
  { id: "Gender", label: "Gender", minWidth: 100, align: "center" },
  { id: "Join On", label: "Joined Date", minWidth: 150, align: "left" },
  { id: "Mobile No", label: "Mobile No", minWidth: 130, align: "left" },
  { id: "Email ID", label: "Email ID", minWidth: 180, align: "left" },
  { id: "Service Status", label: "Status", minWidth: 110, align: "center" },
  { id: "Action", label: "Actions", minWidth: 130, align: "center" },
];

export default function StaffTable() {
  const dispatch = useAppDispatch();
  const deleteuser = useDeleteUser();

  const { stafflist = [], stafflistloading } = useAppSelector(
    (state: RootState) => state.stafflistSlice
  );

  const blockUser = async (userid: string, currentStatus: boolean) => {
    const newStatus = !currentStatus;
    try {
      await axiosInstance.put(`/authentication/blockUser/${userid}`, { active: newStatus });
      dispatch(staffListFetch());
      toast.success("Successfully updated staff status");
    } catch (error) {
      toast.error("Failed to update staff status");
    }
  };

  // Delete User
  const userDelete = async (id: string) => {
    await deleteuser(id);
    dispatch(staffListFetch());
  };

  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (_event: unknown, newPage: number) => {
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

  function formatDateTime(isoString: any) {
    if (!isoString) return "-";
    const date = new Date(isoString);
    if (isNaN(date.getTime())) return isoString;

    return date.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "2-digit",
    });
  }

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
        <Table stickyHeader aria-label="Staff management table">
          <TableHead>
            <TableRow>
              {columns.map((column) => (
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
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {/* Loading State */}
            {stafflistloading && (
              <TableRow>
                <TableCell colSpan={columns.length} align="center" sx={{ py: 6 }}>
                  <div className="flex flex-col items-center justify-center gap-2 text-slate-400 text-sm font-medium">
                    <div className="w-6 h-6 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" />
                    <span>Loading staff directory...</span>
                  </div>
                </TableCell>
              </TableRow>
            )}

            {/* Empty State */}
            {!stafflistloading && stafflist.length === 0 && (
              <TableRow>
                <TableCell colSpan={columns.length} align="center" sx={{ py: 8 }}>
                  <div className="flex flex-col items-center justify-center gap-2 text-slate-400">
                    <FiUsers size={36} className="text-slate-300" />
                    <span className="text-base font-semibold text-slate-600">No Staff Members Found</span>
                    <span className="text-xs text-slate-400">Add new staff members to manage roles and access</span>
                  </div>
                </TableCell>
              </TableRow>
            )}

            {/* Data Rows */}
            {!stafflistloading &&
              paginatedRows.map((row: any, index: number) => (
                <TableRow
                  hover
                  key={row._id || index}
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

                  {/* Employee ID */}
                  <TableCell align="left">
                    <span className="text-xs font-mono font-bold text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-md">
                      {row.username || row._id?.substring(0, 8)}
                    </span>
                  </TableCell>

                  {/* Full Name */}
                  <TableCell align="left">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center border border-emerald-200 shrink-0">
                        {(row.fullname || "S")[0].toUpperCase()}
                      </div>
                      <span className="font-bold text-xs text-slate-800">
                        {row.fullname}
                      </span>
                    </div>
                  </TableCell>

                  {/* Gender */}
                  <TableCell align="center">
                    <span className="text-xs font-medium text-slate-600 capitalize bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200">
                      {row.gender || "Unspecified"}
                    </span>
                  </TableCell>

                  {/* Joined Date */}
                  <TableCell align="left">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                      <FiCalendar size={13} className="text-slate-400" />
                      <span>{formatDateTime(row.createdAt)}</span>
                    </div>
                  </TableCell>

                  {/* Mobile No */}
                  <TableCell align="left">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-700">
                      <FiPhone size={13} className="text-slate-400" />
                      <span>{row.mobile ? `+91 ${row.mobile}` : "N/A"}</span>
                    </div>
                  </TableCell>

                  {/* Email ID */}
                  <TableCell align="left">
                    <div className="flex items-center gap-1.5 text-xs text-slate-600 max-w-[180px] truncate">
                      <FiMail size={13} className="text-slate-400 shrink-0" />
                      <span className="truncate">{row.email || "No email"}</span>
                    </div>
                  </TableCell>

                  {/* Service Status Badge */}
                  <TableCell align="center">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border ${
                        row.active
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-red-50 text-red-700 border-red-200"
                      }`}
                    >
                      {row.active ? <FiCheckCircle size={12} /> : <FiXCircle size={12} />}
                      {row.active ? "Active" : "Inactive"}
                    </span>
                  </TableCell>

                  {/* Action */}
                  <TableCell align="center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => blockUser(row._id, row.active)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                          row.active
                            ? "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100"
                            : "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                        }`}
                        title={row.active ? "Deactivate staff" : "Activate staff"}
                      >
                        <FiPower size={12} />
                        <span>{row.active ? "Deactivate" : "Activate"}</span>
                      </button>

                      <button
                        onClick={() => userDelete(row._id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-700 hover:bg-red-50 border border-transparent hover:border-red-200 transition-all cursor-pointer"
                        title="Delete staff"
                      >
                        <FiTrash2 size={15} />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        rowsPerPageOptions={[10, 25, 50, 100]}
        component="div"
        count={stafflist.length}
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