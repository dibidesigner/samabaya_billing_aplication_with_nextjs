import { useState } from "react";
import { toast } from "react-toastify";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import axiosInstance from "../../apiinstance/apiUrl";
import Apilist from "../../apiinstance/Apilist";
import type { Dayjs } from "dayjs";



export default function ProductsExcel() {
  const [startDate, setStartDate] = useState<Dayjs | null>(null);
  const [endDate, setEndDate] = useState<Dayjs | null>(null);
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    if (!startDate?.isValid() || !endDate?.isValid() || endDate.isBefore(startDate, "day")) {
      toast.error("Select a valid date range with the end date on or after the start date.");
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

      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement("a");

      link.href = url;
      link.download = `Product Sales and Inventory_${startDate.format("YYYY-MM-DD")}_${endDate.format("YYYY-MM-DD")}.xlsx`;

      document.body.appendChild(link);
      link.click();

      link.remove();
      window.setTimeout(() => window.URL.revokeObjectURL(url), 1000);
    } catch {
      toast.error("Error downloading Excel");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-wrap gap-4 justify-center items-center py-2">
      <LocalizationProvider dateAdapter={AdapterDayjs} >
        

        <DatePicker
            label="Start Date"
            value={startDate}
            onChange={setStartDate}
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
            minDate={startDate ?? undefined}
            onChange={setEndDate}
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
        {loading ? "Downloading..." : "Export Excel"}
      </button>
    </div>
  );
}
