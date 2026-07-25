import {  useState } from "react";
import { useAppDispatch } from "../../redux/store";
import { callbilling } from "../../redux/billing/addproductgetproduct";
import ReactIcons from "../../ReactIcons";
import { toggleSearch } from "../../redux/toggleSearch";


export default function Typebarcodescanner() {

  const dispatch = useAppDispatch();
    
  const [barcode, setBarcode] = useState("");

  const requestgetproductname=()=>{
    dispatch(callbilling(barcode));
  }

  const closethesearch=()=>{
    dispatch(toggleSearch());
  }




  return (
    <div className="flex flex-row justify-center items-center relative">
    <input className="w-80  h-12 border border-gray-300 rounded-l-sm bg-white focus:outline-gray-400 pl-4 placeholder:text-xs" 
      type="text"
      value={barcode}
      placeholder="Enter Barcode Number"
      onChange={(e) => setBarcode(e.target.value)}
      autoComplete="off"
     
    />
    <div className="px-8 py-3 bg-green-600 text-white rounded-r-sm cursor-pointer" onClick={requestgetproductname}>Search & Add</div>
    <div className="absolute -top-4 -right-4 cursor-pointer" onClick={closethesearch}><ReactIcons.close color="red"/></div> 
    </div>
  );
}
