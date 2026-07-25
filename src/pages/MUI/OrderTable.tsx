import * as React from "react";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import { useAppSelector } from "../../redux/store";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../apiinstance/apiUrl";
import Apilist from "../../apiinstance/Apilist";


interface Column {
  id: "#" | "Order ID" | "Customer" | "Ordered On" | "Delivery Address" | "Price" | "Delivery Status" | "Delivery Staff";
  label: string;
  minWidth?: number;
  align?: string;
  format?: (value: number) => string;
}

const columns: readonly Column[] = [
  { id: "#", label: "#", minWidth: 50 },
  { id: "Order ID", label: "Order ID", minWidth: 100 },
  { id: "Customer", label: "Customer", minWidth: 170, align: "left" },
  { id: "Ordered On", label: "Ordered On", minWidth: 170, align: "left" },
  { id: "Delivery Address", label: "Delivery Address", minWidth: 170, align: "left" },
  { id: "Price", label: "Price", minWidth: 70, align: "right" },
  { id: "Delivery Status", label: "Delivery Status", minWidth: 60, align: "left" },
  { id: "Delivery Staff", label: "Delivery Staff", minWidth: 170, align: "left" },

];

export default function OrderTable() {

  const navigate = useNavigate()

  const { orderList = [], orderloading } = useAppSelector(
        (state) => state.orderlistReducer
        );
   
  const {stafflist = []} = useAppSelector((state)=>state.stafflistSlice)      

  console.log(stafflist)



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

  const paginatedRows = orderList.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );


   const asingdelivery=async(e:any,itemid:string)=>{
    
      try {
        const deliveryagent = e.target.value;
        const payload={
           deliveryagent,itemid
        }
        await axiosInstance.post(Apilist.asigndelivery,payload)
      } catch (error) {
        
      }

  }




  const itemDetails=(itemid:any)=>{
     navigate(`/dashboard/itemdetails/${itemid}`)
  }

 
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
                {orderloading && (
                    <TableRow>
                    <TableCell colSpan={columns.length} align="center">
                        Order List Loading...
                    </TableCell>
                    </TableRow>
                )}

                { !orderloading && paginatedRows.length == 0  && (
                    <TableRow>
                    <TableCell colSpan={columns.length} align="center">
                        No Order Available
                    </TableCell>
                    </TableRow>
                )}

                {/* Data Rows */}
                {!orderloading &&
                    paginatedRows.map((row: any, index: number) => (
                    <TableRow hover key={row._id | index}>
                        <TableCell align="left"><span className="text-gray-400">{index + 1}</span></TableCell>
                        <TableCell className="cursor-pointer transition-all duration-300 relative group" align="left">
                            <div onClick={()=>itemDetails(row._id)} className="hover:underline hover:text-green-700 duration-300 transition-colors">
                                {row.orderid}<span className="text-sm text-orange-700 ml-2">
                                            ({row?.products.length})
                                            </span>
                            </div>
                            
                                                                                    
                            {/* <div className="absolute hidden z-90 group-hover:block bg-green-700   gap-3 text-white py-2 px-5 rounded shadow-lg top-10 left-0">
                                {row?.products.map((p:any, idx:number) => (
                                    <div key={idx}>
                                    <span className="font-normal">{idx + 1}</span>{" "}
                                    <span>{p?.productId?.productName}</span>
                                    </div>
                                ))}
                            </div> */}


                        </TableCell>
                        <TableCell align="left">{row.address.fullname}</TableCell>
                        <TableCell align="left">{formatDateTime(row.createdAt)}</TableCell>
                        <TableCell align="left">{row.address.address}, {row.address.landmark}, {row.address.pincode}</TableCell>
                        <TableCell align="right" >
                            <span className="font-bold text-green-600">{row.totalprice}.00/-</span></TableCell>
                        <TableCell align="left" >
                             <span>
                                <div
                                    className={`${
                                    row?.status === "cancelled"
                                        ? "text-red-600"
                                        : row?.status === "pending"
                                        ? "text-yellow-600"
                                        : "text-green-800"
                                    } capitalize`}
                                >
                                    {row?.status}
                                </div>
                                </span>

                        </TableCell>
                        <TableCell align="left" >
                            {row.status === "pending" ? (
                                <select
                                    onChange={(e:any) => asingdelivery(e, row._id)}
                                    value={row.deliveryby || ""}
                                    className="px-2 py-1 rounded cursor-pointer"
                                >
                                    {row.deliveryby && (
                                    <option value={row.deliveryby} className="text-green-600">
                                        {row.deliveryby}
                                    </option>
                                    )}
                                    {!row.deliveryby && (
                                    <option value="" disabled>
                                        Select Staff
                                    </option>
                                    )}
                                    {stafflist.length > 0 ? (
                                    
                                        
                                        stafflist.map((agent, index) => (
                                        <option key={index} value={agent.fullname} disabled={!agent.active}>
                                            {agent.fullname}
                                        </option>
                                        ))
                                    ) : (
                                    <option>No Staff Available</option>
                                    )}
                                </select>
                                ) : (
                                row.deliveryby
                                )}

                        </TableCell>

                    </TableRow>
                    ))}

         </TableBody>

        </Table>
      </TableContainer>

      <TablePagination
        rowsPerPageOptions={[10, 25,50, 100]}
        component="div"
        count={orderList.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />

    </Paper>
  );
}