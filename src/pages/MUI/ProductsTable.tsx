import { useEffect, useState } from "react";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Switch,
  TextField,
  Box,
  Typography,
  Button,
  MenuItem,
  InputAdornment,
} from "@mui/material";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import { productListApi } from "../../redux/dashboardslice/productList";
import axiosInstance from "../../apiinstance/apiUrl";
import Apilist from "../../apiinstance/Apilist";
import ProductsExcel from "../Excelgenerate/ProductsExcel";
import {
  FiSearch,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiFolderPlus,
  FiAlertTriangle,
  FiPackage,
} from "react-icons/fi";

interface Product {
  _id: string;
  productName: string;
  imageBase641: string;
  quantity: number;
  productUnit: string;
  purchasePrice: number;
  productCode: string;
  stock: number;
  price: number;
  description: string;
  availability: boolean;
  updatedAt?: string;
}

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

export default function ProductsTable() {
  const dispatch = useAppDispatch();

  const { productList, productloading, total } = useAppSelector(
    (state) => state.productListStore
  );

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [search, setSearch] = useState("");
  const [availability, setAvailability] = useState("");
  const [lowStock, setLowStock] = useState(false);

  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    dispatch(
      productListApi({
        page: page + 1,
        limit: rowsPerPage,
        search,
        availability:
          availability === "" ? undefined : availability === "true",
        lowStock,
      })
    );
  }, [page, rowsPerPage, search, availability, lowStock, dispatch]);

  // 🔁 TOGGLE
  const handleToggle = async (status: boolean, id: string) => {
    try {
      await axiosInstance.post(Apilist.activetoggle, {
        availability: status,
        productid: id,
      });
      dispatch(
        productListApi({
          page: page + 1,
          limit: rowsPerPage,
          search,
          availability:
            availability === "" ? undefined : availability === "true",
          lowStock,
        })
      );
    } catch {
      toast.error("Toggle failed");
    }
  };

  const deleteProduct = async () => {
    if (!deleteId) return;

    try {
      await axiosInstance.post(Apilist.deleteproduct, {
        productId: deleteId,
      });
      toast.success("Product deleted successfully");
    } catch {
      toast.error("Delete failed");
    } finally {
      setDeleteId(null);
      dispatch(
        productListApi({
          page: page + 1,
          limit: rowsPerPage,
          search,
          availability:
            availability === "" ? undefined : availability === "true",
          lowStock,
        })
      );
    }
  };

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
      {/* 🔥 FILTER BAR */}
      <Box p={2.5} display="flex" gap={2} alignItems="center" flexWrap="wrap" className="bg-slate-50/50 border-b border-slate-200">
        <TextField
          size="small"
          placeholder="Search product..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(0);
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <FiSearch className="text-slate-400" />
              </InputAdornment>
            ),
          }}
          sx={{
            width: 260,
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
              backgroundColor: "#ffffff",
            },
          }}
        />

        <TextField
          select
          size="small"
          label="Availability"
          value={availability}
          onChange={(e) => {
            setAvailability(e.target.value);
            setPage(0);
          }}
          sx={{
            minWidth: 140,
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
              backgroundColor: "#ffffff",
            },
          }}
        >
          <MenuItem value="">All Status</MenuItem>
          <MenuItem value="true">Active</MenuItem>
          <MenuItem value="false">Inactive</MenuItem>
        </TextField>

        <TextField
          select
          size="small"
          label="Stock Filter"
          value={lowStock ? "low" : ""}
          onChange={(e) => {
            setLowStock(e.target.value === "low");
            setPage(0);
          }}
          sx={{
            minWidth: 140,
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
              backgroundColor: "#ffffff",
            },
          }}
        >
          <MenuItem value="">All Stock</MenuItem>
          <MenuItem value="low">Low Stock</MenuItem>
        </TextField>

        <ProductsExcel />

        <Box flexGrow={1} />

        <div className="flex items-center gap-2">
          <Link
            to="/dashboard/categorylist"
            className="px-3.5 py-2 inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-xl shadow-xs transition-all"
          >
            <FiFolderPlus size={15} />
            <span>Category & Unit</span>
          </Link>

          <Link to="/dashboard/addproduct">
            <Button
              variant="contained"
              startIcon={<FiPlus />}
              sx={{
                borderRadius: "12px",
                textTransform: "none",
                fontWeight: 600,
                fontSize: "0.8125rem",
                backgroundColor: "#059669",
                boxShadow: "0 2px 8px rgba(5, 150, 105, 0.25)",
                "&:hover": {
                  backgroundColor: "#047857",
                },
              }}
            >
              Add Product
            </Button>
          </Link>
        </div>
      </Box>

      {/* 📊 TABLE */}
      <TableContainer sx={{ maxHeight: 600 }}>
        <Table stickyHeader aria-label="Products table">
          <TableHead>
            <TableRow>
              {["#", "Image", "Name", "Code", "Qty", "Stock", "P. Price", "S. Price", "Available", "Updated Date", "Action"].map(
                (head, idx) => (
                  <TableCell
                    key={head}
                    align={idx === 10 ? "center" : idx >= 6 && idx <= 7 ? "right" : "left"}
                    style={{
                      backgroundColor: "#f8fafc",
                      color: "#475569",
                      fontWeight: 700,
                      fontSize: "0.75rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      borderBottom: "1px solid #e2e8f0",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {head}
                  </TableCell>
                )
              )}
            </TableRow>
          </TableHead>

          <TableBody>
            {productloading ? (
              <TableRow>
                <TableCell colSpan={11} align="center" sx={{ py: 6 }}>
                  <div className="flex flex-col items-center justify-center gap-2 text-slate-400 text-sm font-medium">
                    <div className="w-6 h-6 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" />
                    <span>Loading products catalog...</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : productList.length === 0 ? (
              <TableRow>
                <TableCell colSpan={11} align="center" sx={{ py: 8 }}>
                  <div className="flex flex-col items-center justify-center gap-2 text-slate-400">
                    <FiPackage size={36} className="text-slate-300" />
                    <span className="text-base font-semibold text-slate-600">No Products Found</span>
                    <span className="text-xs text-slate-400">Try refining your search query or filters</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              productList.map((item: Product, index: number) => {
                const isLowStock = item.stock < 10;
                return (
                  <TableRow
                    key={item._id}
                    hover
                    sx={{
                      "&:hover": { backgroundColor: "#f8fafc" },
                      transition: "background-color 0.2s ease",
                    }}
                  >
                    {/* Index */}
                    <TableCell align="left">
                      <span className="text-xs font-semibold text-slate-400">
                        {page * rowsPerPage + index + 1}
                      </span>
                    </TableCell>

                    {/* Image Thumbnail */}
                    <TableCell align="left">
                      <div className="w-11 h-11 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center shadow-xs">
                        {item.imageBase641 ? (
                          <img
                            src={item.imageBase641}
                            alt={item.productName}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <FiPackage className="text-slate-400" size={20} />
                        )}
                      </div>
                    </TableCell>

                    {/* Name */}
                    <TableCell align="left">
                      <div className="font-bold text-xs text-slate-800 line-clamp-1 max-w-[200px]">
                        {item.productName}
                      </div>
                    </TableCell>

                    {/* Code */}
                    <TableCell align="left">
                      {item.productCode ? (
                        <span className="text-xs font-mono font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
                          {item.productCode}
                        </span>
                      ) : (
                        <span className="text-[11px] text-slate-400 italic">N/A</span>
                      )}
                    </TableCell>

                    {/* Quantity */}
                    <TableCell align="left">
                      <span className="text-xs font-medium text-slate-600">
                        {item.quantity} {item.productUnit}
                      </span>
                    </TableCell>

                    {/* Stock Badge */}
                    <TableCell align="left">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                          isLowStock
                            ? "bg-red-50 text-red-700 border-red-200"
                            : "bg-emerald-50 text-emerald-700 border-emerald-200"
                        }`}
                      >
                        {isLowStock && <FiAlertTriangle size={11} />}
                        {item.stock} {item.stock === 1 ? "unit" : "units"}
                      </span>
                    </TableCell>

                    {/* Purchase Price */}
                    <TableCell align="right">
                      {item.purchasePrice ? (
                        <span className="text-xs font-semibold text-slate-500">
                          ₹{item.purchasePrice}
                        </span>
                      ) : (
                        <span className="text-[11px] text-slate-400 italic">N/A</span>
                      )}
                    </TableCell>

                    {/* Selling Price */}
                    <TableCell align="right">
                      <span className="font-extrabold text-xs text-slate-900 bg-slate-100 px-2 py-0.5 rounded-md">
                        ₹{item.price}
                      </span>
                    </TableCell>

                    {/* Availability Switch */}
                    <TableCell align="left">
                      <Switch
                        size="small"
                        checked={item.availability}
                        onChange={() =>
                          handleToggle(!item.availability, item._id)
                        }
                        sx={{
                          "& .MuiSwitch-switchBase.Mui-checked": {
                            color: "#059669",
                          },
                          "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                            backgroundColor: "#059669",
                          },
                        }}
                      />
                    </TableCell>

                    {/* Updated Date */}
                    <TableCell align="left">
                      <span className="text-xs font-medium text-slate-500 whitespace-nowrap">
                        {formatDateTime(item.updatedAt)}
                      </span>
                    </TableCell>

                    {/* Action Buttons */}
                    <TableCell align="center">
                      <div className="flex items-center justify-center gap-2">
                        <Link
                          to={`/dashboard/editproduct/${item._id}`}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 border border-transparent hover:border-emerald-200 transition-all"
                          title="Edit product"
                        >
                          <FiEdit2 size={15} />
                        </Link>

                        <button
                          onClick={() => setDeleteId(item._id)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-red-700 hover:bg-red-50 border border-transparent hover:border-red-200 transition-all cursor-pointer"
                          title="Delete product"
                        >
                          <FiTrash2 size={15} />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* 📄 PAGINATION */}
      <TablePagination
        component="div"
        count={total || 0}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={(_e, newPage) => setPage(newPage)}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(+e.target.value);
          setPage(0);
        }}
        sx={{
          borderTop: "1px solid #e2e8f0",
          backgroundColor: "#f8fafc",
          ".MuiTablePagination-selectLabel, .MuiTablePagination-displayedRows": {
            fontSize: "0.75rem",
            color: "#64748b",
          },
        }}
      />

      {/* ❌ DELETE CONFIRMATION POPUP */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <Paper
            elevation={10}
            sx={{
              p: 3.5,
              borderRadius: "20px",
              maxWidth: 400,
              width: "100%",
              textAlign: "center",
            }}
          >
            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-3">
              <FiAlertTriangle size={24} />
            </div>
            <Typography variant="h6" fontWeight={700} color="slate.900" mb={1}>
              Delete Product?
            </Typography>
            <Typography variant="body2" color="slate.500" mb={3}>
              Are you sure you want to delete this product? This action cannot be undone.
            </Typography>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="flex-1 py-2.5 px-4 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={deleteProduct}
                className="flex-1 py-2.5 px-4 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-md transition-all cursor-pointer"
              >
                Delete Product
              </button>
            </div>
          </Paper>
        </div>
      )}
    </Paper>
  );
}