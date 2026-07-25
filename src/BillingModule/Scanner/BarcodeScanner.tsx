import { useEffect, useRef, useState } from "react";
import { useAppDispatch } from "../../redux/store";
import { callbilling } from "../../redux/billing/addproductgetproduct";


export default function BillingScanner() {

  const dispatch = useAppDispatch();
    


  const inputRef = useRef(null);
  const [barcode, setBarcode] = useState("");




  useEffect(() => {
    inputRef.current.focus();

    const handleClick = () => {
      inputRef.current.focus();
    };

    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      if (!barcode.trim()) return;

      dispatch(callbilling(barcode));

      setBarcode("");
    }
  };

  return (
    <input
      ref={inputRef}
      type="text"
      value={barcode}
      onChange={(e) => setBarcode(e.target.value)}
      onKeyDown={handleKeyDown}
      autoComplete="off"
      style={{
        position: "absolute",
        opacity: 0,
        pointerEvents: "none",
      }}
    />
  );
}
