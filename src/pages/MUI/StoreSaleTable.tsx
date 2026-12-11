import * as React from "react";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import { useNavigate } from "react-router-dom";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import { offlineorderFetchData } from "../../redux/billing/offlineOrderList";
import { toast } from "react-toastify";
import axiosInstance from "../../apiinstance/apiUrl";
import Apilist from "../../apiinstance/Apilist";
import {
  FiPrinter,
  FiTrash2,
  FiExternalLink,
  FiUserCheck,
  FiCalendar,
  FiPhone,
  FiShoppingBag,
  FiCheck,
  FiX,
} from "react-icons/fi";

interface Column {
  id:
  | "#"
  | "orderId"
  | "customer"
  | "mobile"
  | "Membership"
  | "amount"
  | "billedBy"
  | "billDate"
  | "action";
  label: string;
  minWidth?: number;
  align?: "left" | "right" | "center";
}

const columns: readonly Column[] = [
  { id: "#", label: "#", minWidth: 40, align: "center" },
  { id: "orderId", label: "Order ID", minWidth: 140, align: "left" },
  { id: "customer", label: "Customer", minWidth: 150, align: "left" },
  { id: "mobile", label: "Mobile No", minWidth: 130, align: "left" },
  { id: "Membership", label: "Member", minWidth: 90, align: "center" },
  { id: "amount", label: "Amount", minWidth: 110, align: "right" },
  { id: "billedBy", label: "Billed By", minWidth: 140, align: "left" },
  { id: "billDate", label: "Bill Date & Time", minWidth: 170, align: "left" },
  { id: "action", label: "Actions", minWidth: 100, align: "center" },
];

export default function StoreSaleTable() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { orderlist = [], offlineorderlistloading = false } = useAppSelector(
    (state) => state.offlineorderlist
  );

  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
    dispatch(offlineorderFetchData({ page: newPage + 1, rowsPerPage }));
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const newRows = +event.target.value;
    setRowsPerPage(newRows);
    setPage(0);
    dispatch(
      offlineorderFetchData({
        page: 1,
        rowsPerPage: newRows,
      })
    );
  };

  const itemDetails = (itemid: any) => {
    navigate(`/dashboard/OfflineOrderItemDetails/${itemid}`);
  };

  const printBill = async (id: string) => {
    try {
      const res = await axiosInstance.post(
        Apilist.billinglist,
        { id },
        {
          responseType: "blob",
        }
      );

      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const printWindow = window.open(url);

      if (printWindow) {
        printWindow.onload = () => {
          printWindow.focus();
          printWindow.print();
        };
      }
    } catch (error) {
      toast.error("Failed to Print Bill");
    }
  };

  const deleterecord = async (id: string) => {
    try {
      if (!id) {
        toast.error("Order id Missing");
        return;
      }
      const res = await axiosInstance.post(Apilist.deletebill, { id });

      if (!res) {
        toast.error("Failed to Delete");
        return;
      }

      toast.success("Successfully Deleted");
      dispatch(offlineorderFetchData({}));
    } catch (error) {
      toast.error("Failed to Delete");
    }
  };

  function formatDateTime(date: string | Date) {
    if (!date) return "-";
    const d = new Date(date);
    if (isNaN(d.getTime())) return String(date);

    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "Asia/Kolkata",
    }).format(d);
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
        <Table stickyHeader aria-label="Store sales table">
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
            {/* Loading */}
            {offlineorderlistloading && (
              <TableRow>
                <TableCell colSpan={columns.length} align="center" sx={{ py: 6 }}>
                  <div className="flex flex-col items-center justify-center gap-2 text-slate-400 text-sm font-medium">
                    <div className="w-6 h-6 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" />
                    <span>Loading store sales records...</span>
                  </div>
                </TableCell>
              </TableRow>
            )}

            {/* No Data */}
            {!offlineorderlistloading && orderlist.length === 0 && (
              <TableRow>
                <TableCell colSpan={columns.length} align="center" sx={{ py: 8 }}>
                  <div className="flex flex-col items-center justify-center gap-2 text-slate-400">
                    <FiShoppingBag size={36} className="text-slate-300" />
                    <span className="text-base font-semibold text-slate-600">No Store Sales Found</span>
                    <span className="text-xs text-slate-400">Offline store transactions will appear here</span>
                  </div>
                </TableCell>
              </TableRow>
            )}

            {/* Data Rows */}
            {!offlineorderlistloading &&
              orderlist.map((item: any, index: number) => {
                const productCount = item.product?.length || 0;
                return (
                  <TableRow
                    hover
                    key={item._id}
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

                    {/* Order ID Badge */}
                    <TableCell align="left">
                      <div
                        onClick={() => itemDetails(item._id)}
                        className="group inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <span className="font-bold text-xs text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-2.5 py-1 rounded-lg transition-all group-hover:scale-105 flex items-center gap-1">
                          {item.orderid ? item.orderid : item._id?.substring(0, 10)}
                          <FiExternalLink size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </span>
                        <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded-full">
                          {productCount} {productCount === 1 ? "item" : "items"}
                        </span>
                      </div>
                    </TableCell>

                    {/* Customer */}
                    <TableCell align="left">
                      <span className={` text-xs ${item.customername && item.customername !== "Non Provided" ? "text-slate-800 font-semibold" : "text-slate-400"}`}>
                        {item.customername && item.customername !== "Non Provided"
                          ? item.customername
                          : "Walk-in Customer"}
                      </span>

                    </TableCell>

                    {/* Mobile */}
                    <TableCell align="left">
                      <div className="flex items-center gap-1 text-xs font-medium text-slate-600">
                        {item.cutomermobileno ? (
                          <>
                            <FiPhone size={12} className="text-slate-400" />
                            <span>+91 {item.cutomermobileno}</span>
                          </>
                        ) : (
                          <span className="text-[11px] text-slate-400 italic">N/A</span>
                        )}
                      </div>
                    </TableCell>

                    {/* Membership */}
                    <TableCell align="center">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold border ${item.customermembership
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-slate-100 text-slate-500 border-slate-200"
                          }`}
                      >
                        {item.customermembership ? <FiCheck size={11} /> : <FiX size={11} />}
                        {item.customermembership ? "Member" : "Standard"}
                      </span>
                    </TableCell>

                    {/* Amount */}
                    <TableCell align="right">
                      <span className="font-extrabold text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                        ₹{Number(item.totalPrice || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                      </span>
                    </TableCell>

                    {/* Billed By */}
                    <TableCell align="left">
                      <div className="flex items-center gap-1 text-xs font-semibold text-slate-700">
                        <FiUserCheck size={13} className="text-slate-400" />
                        <span>{item.billingProcessby || "POS Agent"}</span>
                      </div>
                    </TableCell>

                    {/* Bill Date */}
                    <TableCell align="left">
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                        <FiCalendar size={13} className="text-slate-400" />
                        <span>{formatDateTime(item.createdAt)}</span>
                      </div>
                    </TableCell>

                    {/* Actions */}
                    <TableCell align="center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => printBill(item._id)}
                          className="p-1.5 rounded-lg text-emerald-700 hover:bg-emerald-50 border border-emerald-200 hover:border-emerald-300 transition-all cursor-pointer flex items-center gap-1 text-xs font-semibold"
                          title="Print Receipt"
                        >
                          <FiPrinter size={15} />
                          <span className="hidden sm:inline">Print</span>
                        </button>

                        <button
                          onClick={() => deleterecord(item._id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-700 hover:bg-red-50 border border-transparent hover:border-red-200 transition-all cursor-pointer"
                          title="Delete sale record"
                        >
                          <FiTrash2 size={15} />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        rowsPerPageOptions={[10, 25, 50, 100]}
        component="div"
        count={orderlist.length}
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
