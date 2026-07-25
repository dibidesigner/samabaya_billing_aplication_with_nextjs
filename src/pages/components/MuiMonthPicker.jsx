import * as React from "react";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";

const MuiMonthPicker = ({
  value,
  onChange,
  label = "Select Month",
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
        },
      }}
    />
  );
};

export default MuiMonthPicker;
