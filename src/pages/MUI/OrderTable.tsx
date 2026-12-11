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
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../apiinstance/apiUrl";
import Apilist from "../../apiinstance/Apilist";
import { toast } from "react-toastify";
import { orderhistory } from "../../redux/product/orderhistory";
import {
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiUserCheck,
  FiMapPin,
  FiExternalLink,
} from "react-icons/fi";

interface Column {
  id: "#" | "Order ID" | "Customer" | "Ordered On" | "Delivery Address" | "Price" | "Delivery Status" | "Delivery Staff";
  label: string;
  minWidth?: number;
  align?: "left" | "right" | "center";
}

const columns: readonly Column[] = [
  { id: "#", label: "#", minWidth: 40, align: "center" },
  { id: "Order ID", label: "Order ID", minWidth: 120, align: "left" },
  { id: "Customer", label: "Customer", minWidth: 160, align: "left" },
  { id: "Ordered On", label: "Ordered On", minWidth: 160, align: "left" },
  { id: "Delivery Address", label: "Delivery Address", minWidth: 200, align: "left" },
  { id: "Price", label: "Price", minWidth: 100, align: "right" },
  { id: "Delivery Status", label: "Status", minWidth: 120, align: "center" },
  { id: "Delivery Staff", label: "Delivery Staff", minWidth: 160, align: "left" },
];

export default function OrderTable() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { orderList = [], orderloading = false } = useAppSelector(
    (state) => state.orderlistReducer
  ) || {};

  const { stafflist = [] } = useAppSelector((state) => state.stafflistSlice) || {};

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

  const paginatedRows = orderList.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const asingdelivery = async (e: React.ChangeEvent<HTMLSelectElement>, itemid: string) => {
    try {
      const deliveryagent = e.target.value;
      if (!deliveryagent) return;
      const payload = { deliveryagent, itemid };
      await axiosInstance.post(Apilist.asigndelivery, payload);
      toast.success(`Assigned delivery agent to ${deliveryagent}`);
      dispatch(orderhistory({}));
    } catch (error) {
      toast.error("Failed to assign delivery staff");
    }
  };

  const itemDetails = (itemid: string) => {
    navigate(`/dashboard/itemdetails/${itemid}`);
  };

  function formatDateTime(isoString?: string) {
    if (!isoString) return "-";
    const date = new Date(isoString);
    if (isNaN(date.getTime())) return isoString;

    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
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
      }}
    >
      <TableContainer sx={{ maxHeight: 600 }}>
        <Table stickyHeader aria-label="Orders table">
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
            {orderloading && (
              <TableRow>
                <TableCell colSpan={columns.length} align="center" sx={{ py: 6 }}>
                  <div className="flex flex-col items-center justify-center gap-2 text-slate-400 text-sm font-medium">
                    <div className="w-6 h-6 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" />
                    <span>Loading orders data...</span>
                  </div>
                </TableCell>
              </TableRow>
            )}

            {/* Empty State */}
            {!orderloading && paginatedRows.length === 0 && (
              <TableRow>
                <TableCell colSpan={columns.length} align="center" sx={{ py: 8 }}>
                  <div className="flex flex-col items-center justify-center gap-2 text-slate-400">
                    <span className="text-base font-semibold text-slate-600">No Orders Available</span>
                    <span className="text-xs text-slate-400">Try adjusting your date or status filters</span>
                  </div>
                </TableCell>
              </TableRow>
            )}

            {/* Data Rows */}
            {!orderloading &&
              paginatedRows.map((row: any, index: number) => {
                const rowKey = row._id || `order-row-${index}`;
                const itemCount = row?.products?.length || 0;
                const status = (row?.status || "").toLowerCase();

                return (
                  <TableRow
                    hover
                    key={rowKey}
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

                    {/* Order ID & Items Badge */}
                    <TableCell align="left">
                      <div
                        onClick={() => itemDetails(row._id)}
                        className="group inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <span className="font-bold text-xs text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-2.5 py-1 rounded-lg transition-all group-hover:scale-105 flex items-center gap-1">
                          {row.orderid}
                          <FiExternalLink size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </span>
                        <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded-full">
                          {itemCount} {itemCount === 1 ? "item" : "items"}
                        </span>
                      </div>
                    </TableCell>

                    {/* Customer Name */}
                    <TableCell align="left">
                      <div className="font-semibold text-xs text-slate-800">
                        {row?.address?.fullname || "Guest Customer"}
                      </div>
                    </TableCell>

                    {/* Ordered On */}
                    <TableCell align="left">
                      <span className="text-xs text-slate-600 font-medium">
                        {formatDateTime(row.createdAt || row.created_at || row.date || row.orderDate)}
                      </span>
                    </TableCell>

                    {/* Delivery Address */}
                    <TableCell align="left">
                      <div className="flex items-start gap-1 text-xs text-slate-600 max-w-[220px]">
                        <FiMapPin className="text-slate-400 mt-0.5 shrink-0" size={12} />
                        <span className="line-clamp-2">
                          {[row?.address?.address, row?.address?.landmark, row?.address?.pincode]
                            .filter(Boolean)
                            .join(", ") || "No address provided"}
                        </span>
                      </div>
                    </TableCell>

                    {/* Price */}
                    <TableCell align="right">
                      <span className="font-extrabold text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                        ₹{(row?.totalprice || 0).toLocaleString("en-IN")}
                      </span>
                    </TableCell>

                    {/* Delivery Status Badge */}
                    <TableCell align="center">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold capitalize border ${status === "delivered"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : status === "cancelled" || status === "canceled"
                            ? "bg-red-50 text-red-700 border-red-200"
                            : "bg-amber-50 text-amber-700 border-amber-200"
                          }`}
                      >
                        {status === "delivered" ? (
                          <FiCheckCircle size={12} />
                        ) : status === "cancelled" || status === "canceled" ? (
                          <FiXCircle size={12} />
                        ) : (
                          <FiClock size={12} />
                        )}
                        {row.status}
                      </span>
                    </TableCell>

                    {/* Delivery Staff Selection / Display */}
                    <TableCell align="left">
                      {status === "pending" ? (
                        <select
                          onChange={(e) => asingdelivery(e, row._id)}
                          value={row.deliveryby || ""}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-xs font-medium text-slate-700 outline-none focus:border-emerald-500 focus:bg-white cursor-pointer transition-all"
                        >
                          {row.deliveryby ? (
                            <option value={row.deliveryby} className="text-emerald-700 font-semibold">
                              {row.deliveryby}
                            </option>
                          ) : (
                            <option value="" disabled>
                              Assign Staff...
                            </option>
                          )}
                          {stafflist && stafflist.length > 0 ? (
                            stafflist.map((agent: any, idx: number) => (
                              <option
                                key={agent._id || idx}
                                value={agent.fullname}
                                disabled={!agent.active}
                              >
                                {agent.fullname} {!agent.active ? "(Inactive)" : ""}
                              </option>
                            ))
                          ) : (
                            <option disabled>No staff available</option>
                          )}
                        </select>
                      ) : (
                        <div className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">
                          <FiUserCheck className="text-slate-500" size={12} />
                          <span>{row.deliveryby || "Not Assigned"}</span>
                        </div>
                      )}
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
        count={orderList.length}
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
