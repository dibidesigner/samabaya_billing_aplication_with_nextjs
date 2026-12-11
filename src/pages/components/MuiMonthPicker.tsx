import * as React from "react";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs, { Dayjs } from "dayjs";

interface MuiMonthPickerProps {
  value: Dayjs | null;
  onChange: (value: Dayjs | null) => void;
  label?: string;
}

const MuiMonthPicker: React.FC<MuiMonthPickerProps> = ({
  value,
  onChange,
  label = "Filter Month",
}) => {
  const maxDate = dayjs();

  return (
    <DatePicker
      views={["year", "month"]}
      label={label}
      value={value}
      onChange={onChange}
      format="MMMM YYYY"
      maxDate={maxDate}
      slotProps={{
        textField: {
          size: "small",
          fullWidth: true,
          sx: {
            "& .MuiOutlinedInput-root": {
              fontSize: "0.75rem",
              borderRadius: "0.75rem",
              backgroundColor: "#f8fafc",
              "& fieldset": {
                borderColor: "#e2e8f0",
              },
              "&:hover fieldset": {
                borderColor: "#cbd5e1",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#059669",
              },
            },
            "& .MuiInputLabel-root": {
              fontSize: "0.75rem",
              color: "#64748b",
              "&.Mui-focused": {
                color: "#059669",
              },
              "&.MuiInputLabel-shrink": {
                transform: "translate(14px, -8px) scale(0.85)",
                backgroundColor: "#ffffff",
                padding: "0 4px",
                borderRadius: "4px",
              },
            },
            "& .MuiInputBase-input": {
              fontSize: "0.75rem",
              padding: "8.5px 12px",
              fontWeight: 500,
              color: "#1e293b",
            },
          },
        },
      }}
    />
  );
};

export default MuiMonthPicker;

