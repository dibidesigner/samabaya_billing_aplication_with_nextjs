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
import ReactIcons from "../../ReactIcons";
import {offlineorderFetchData} from "../../redux/billing/offlineOrderList"
import { toast } from "react-toastify";
import axiosInstance from "../../apiinstance/apiUrl";
import Apilist from "../../apiinstance/Apilist";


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
  align?: "right" | "center";
}




const columns: readonly Column[] = [
  { id: "#", label: "#", minWidth: 50 },
  { id: "orderId", label: "Order Id", minWidth: 150 },
  { id: "customer", label: "Customer", minWidth: 150 },
  { id: "mobile", label: "Mobile No", minWidth: 120 },
  { id: "Membership", label: "Membership", minWidth: 100, align: "center" },
  { id: "amount", label: "Amount", minWidth: 100, align: "right" },
  { id: "billedBy", label: "Billed By", minWidth: 120 },
  { id: "billDate", label: "Bill Date", minWidth: 150 },
  { id: "action", label: "Action", minWidth: 80, align: "center" }
];

export default function StoreSaleTable() {


const navigate = useNavigate()
const dispatch = useAppDispatch()

const {orderlist,offlineorderlistloading} = useAppSelector((state)=>state.offlineorderlist)


const [page, setPage] = React.useState(0);
const [rowsPerPage, setRowsPerPage] = React.useState(10);


const handleChangePage = (event: unknown, newPage: number) => {
  setPage(newPage)
  dispatch(offlineorderFetchData({page,rowsPerPage}))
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
      rowsPerPage: newRows
    })
  );
};
const paginatedRows = orderlist;

const itemDetails=(itemid:any)=>{
     navigate(`/dashboard/OfflineOrderItemDetails/${itemid}`)
  }



 const printBill = async (id: string) => {

        try {

          const res = await axiosInstance.post(
            Apilist.billinglist,
            { id },
            {
              responseType: "blob"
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


  

const deleterecord=async(id:string)=>{
    try {
        if(!id){
            toast.error("Order id Missing")
            return;
        }
        const res = await axiosInstance.post(Apilist.deletebill,{id})

        if(!res){
            toast.error("Failed to Delete")
            return;
        }

        toast.success("Successfully Deleted")
         dispatch(
            offlineorderFetchData({})
  );

    } catch (error) {
        toast.error("Failed to Delete")
    }
}

function formatDateTime(date: string | Date) {
        const d = new Date(date);

        return new Intl.DateTimeFormat("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
            timeZone: "Asia/Kolkata", 
        }).format(d);
        }
        
  return (
    <Paper sx={{ width: "100%", overflow: "hidden" }}>
        <TableContainer sx={{ maxHeight: 600 }}>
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

                {/* Loading */}
                {offlineorderlistloading && (
                <TableRow>
                    <TableCell colSpan={columns.length} align="center">
                    Orders Loading...
                    </TableCell>
                </TableRow>
                )}

                {/* No Data */}
                {!offlineorderlistloading && orderlist.length === 0 && (
                <TableRow>
                    <TableCell colSpan={columns.length} align="center">
                    No orders found
                    </TableCell>
                </TableRow>
                )}

                {/* Data Rows */}
                {!offlineorderlistloading &&
                paginatedRows.map((item: any, index: number) => (
                    <TableRow hover key={item._id}>

                    <TableCell>
                        {page * rowsPerPage + index + 1}
                    </TableCell>

                    <TableCell
                        sx={{ cursor: "pointer", color: "#064232" }}
                        onClick={() => itemDetails(item._id)}
                    >{
                        item.orderid ? item.orderid : item._id
                    }
                        ({item.product.length})
                    </TableCell>

                    <TableCell>
                        {item.customername !== "Non Provided"
                        ? item.customername
                        : <div className="text-xs text-gray-400 font-thin">No Customer Name</div>}
                    </TableCell>

                    <TableCell>
                        {item.cutomermobileno
                        ? `+91 ${item.cutomermobileno}`
                        : <div className="text-xs text-gray-400 font-thin">No Mobile</div>}
                    </TableCell>

                    <TableCell align="center">
                        {item.customermembership ? (
                        <span className="text-green-600">Yes</span>
                        ) : (
                        <span className="text-red-400 text-xs">No</span>
                        )}
                    </TableCell>

                    <TableCell align="right">
                        <span className="font-bold text-green-600">
                            {`${Number(item.totalPrice).toFixed(2)}/-`}
                        </span>
                    </TableCell>

                    <TableCell>
                        {item.billingProcessby}
                    </TableCell>

                    <TableCell>
                        {formatDateTime(item.createdAt)}
                    </TableCell>

                    <TableCell align="center">
                        <div className="flex flex-row justify-center items-center gap-7">
                            <div
                            className="cursor-pointer flex flex-row justify-center items-center gap-2 text-green-700 hover:text-green-800 duration-300 transition-colors"
                            onClick={() => printBill(item._id)}
                            >
                            <ReactIcons.printer size={15} />
                            </div>
                            <div className="cursor-pointer text-red-600 hover:text-red-700 duration-300 transition-colors" onClick={()=>deleterecord(item._id)}>
                                <ReactIcons.delete />
                            </div>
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
            count={orderlist.length}
            rowsPerPage={10}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
        />
</Paper>
  );
}