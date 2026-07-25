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
} from "@mui/material";
import { toast } from "react-toastify";
import ReactIcons from "../../ReactIcons";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import { productListApi } from "../../redux/dashboardslice/productList";
import axiosInstance from "../../apiinstance/apiUrl";
import Apilist from "../../apiinstance/Apilist";
import ProductsExcel from "../Excelgenerate/ProductsExcel";

interface Product {
  _id: string;
  productName: string;
  imageBase641: string;
  quantity: number;
  productUnit: string;
  purchasePrice:number;
  productCode:string,
  stock: number;
  price: number;
  description: string;
  availability: boolean;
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
      toast.success("Deleted");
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
    <Paper sx={{ width: "100%" }}>
      
      {/* 🔥 FILTER BAR */}
      <Box p={2} display="flex" gap={2} flexWrap="wrap">

        <TextField
          size="small"
          placeholder="Search product..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(0); // reset page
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
          sx={{ minWidth: 150 }}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="true">Active</MenuItem>
          <MenuItem value="false">Inactive</MenuItem>
        </TextField>

        <TextField
          select
          size="small"
          label="Stock"
          value={lowStock ? "low" : ""}
          onChange={(e) => {
            setLowStock(e.target.value === "low");
            setPage(0);
          }}
          sx={{ minWidth: 150 }}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="low">Low Stock</MenuItem>
        </TextField>
        <ProductsExcel />

        <Box flexGrow={1} />
          <Link 
                to="/dashboard/categorylist" 
                className='px-4 py-2 inline-flex justify-center items-center bg-blue-800 hover:bg-blue-900 duration-300 text-white rounded-sm cursor-pointer gap-2  transition-colors'
              >
                Category & Unit
              </Link>

          <Link to="/dashboard/addproduct">
            <Button variant="contained" color="success">
              Add Product
            </Button>
          </Link>
        </Box>

      {/* 📊 TABLE */}
      <TableContainer sx={{ maxHeight: 600 }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell>#</TableCell>
              <TableCell>Image</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Code</TableCell>
              <TableCell>Qty</TableCell>
              <TableCell>Stock</TableCell>
              <TableCell>P Price</TableCell>
              <TableCell>S Price</TableCell>
              <TableCell>Available</TableCell>
              <TableCell align="center">Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {productloading ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  Loading Please Wait...
                </TableCell>
              </TableRow>
            ) : productList.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  No data found
                </TableCell>
              </TableRow>
            ) : (
              productList.map((item: Product, index: number) => (
                <TableRow key={item._id} hover>
                  <TableCell>
                    {page * rowsPerPage + index + 1}
                  </TableCell>

                  <TableCell>
                    <img
                      src={item.imageBase641}
                      width={50}
                      style={{ borderRadius: 6 }}
                    />
                  </TableCell>

                  <TableCell>{item.productName}</TableCell>

                  <TableCell>{item.productCode ? item.productCode : <div className="text-xs text-gray-400">Not Available</div>}</TableCell>

                  <TableCell>
                    {item.quantity} {item.productUnit}
                  </TableCell>

                  <TableCell>
                    <Typography
                      color={item.stock < 10 ? "error" : "green"}
                    >
                      {item.stock}
                    </Typography>
                  </TableCell>


                  <TableCell>{item.purchasePrice ? "₹"+item.purchasePrice : <div className="text-gray-400 text-xs">Not Available</div>}</TableCell>
                   
                  <TableCell>₹{item.price}</TableCell>

                  <TableCell>
                    <Switch
                      checked={item.availability}
                      onChange={() =>
                        handleToggle(!item.availability, item._id)
                      }
                    />
                  </TableCell>

                  <TableCell align="center">
                    <div className="flex gap-3 justify-center">
                      <Link to={`/dashboard/editproduct/${item._id}`}>
                        <ReactIcons.edit />
                      </Link>

                      <div
                        onClick={() => setDeleteId(item._id)}
                        className="cursor-pointer"
                      >
                        <ReactIcons.delete color="red" />
                      </div>
                    </div>
                  </TableCell>
                </TableRow>
              ))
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
        onPageChange={(e, newPage) => setPage(newPage)}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(+e.target.value);
          setPage(0);
        }}
      />

      {/* ❌ DELETE POPUP */}
      {deleteId && (
        <Box
          position="fixed"
          top={0}
          left={0}
          right={0}
          bottom={0}
          display="flex"
          justifyContent="center"
          alignItems="center"
          bgcolor="rgba(0,0,0,0.3)"
        >
          <Paper sx={{ p: 4 }}>
            <Typography mb={2}>Delete this product?</Typography>
            <Box display="flex" gap={2}>
              <Button onClick={() => setDeleteId(null)}>Cancel</Button>
              <Button color="error" onClick={deleteProduct}>
                Delete
              </Button>
            </Box>
          </Paper>
        </Box>
      )}
    </Paper>
  );
}