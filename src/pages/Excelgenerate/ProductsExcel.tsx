import { useState } from "react";
import { toast } from "react-toastify";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import axiosInstance from "../../apiinstance/apiUrl";
import Apilist from "../../apiinstance/Apilist";
import dayjs, { Dayjs } from "dayjs";



export default function ProductsExcel() {
  const [startDate, setStartDate] = useState<Dayjs | null>(null);
  const [endDate, setEndDate] = useState<Dayjs | null>(null);
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    if (!startDate || !endDate) {
      toast.error("Please select Date Range");
      return;
    }

    try {
      setLoading(true);

      const response = await axiosInstance.post(
        Apilist.productexcel,
        {
          startDate: startDate.format("YYYY-MM-DD"),
          endDate: endDate.format("YYYY-MM-DD"),
        },
        {
          responseType: "blob",
        }
      );

      const blob = new Blob([response.data]);

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "Product Selling Report.xlsx";

      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      toast.error("Error downloading Excel");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-row h-10 gap-4 justify-center items-center p-5">
      <LocalizationProvider dateAdapter={AdapterDayjs} >
        

        <DatePicker
            label="Start Date"
            value={startDate}
            onChange={(newValue:any) => setStartDate(newValue)}
            slotProps={{
                textField: {
                size: "small", 
                sx: {
                    "& .MuiInputBase-root": {
                    height: 40, 
                    },
                },
                },
            }}
            />

        <DatePicker
            label="End Date"
            value={endDate}
            onChange={(newValue:any) => setEndDate(newValue)}
             slotProps={{
                textField: {
                size: "small",
                sx: {
                    "& .MuiInputBase-root": {
                    height: 40, 
                    },
                },
                },
            }}
            />

      </LocalizationProvider>

      <button
        onClick={handleDownload}
        disabled={loading}
        className="bg-blue-500 hover:bg-blue-600 duration-300 transition-colors text-white w-40 py-2 rounded cursor-pointer"
      >
        {loading ? "Downloading..." : "Download Excel"}
      </button>
    </div>
  );
}