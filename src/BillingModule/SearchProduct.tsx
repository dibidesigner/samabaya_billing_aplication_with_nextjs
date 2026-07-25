import { useAppDispatch} from "../redux/store";
import {activeBarcodeSeach,activeTypeSearch,bartypeSearch} from "../redux/toggleSearch"
import ReactIcons from "../ReactIcons";


export default function SearchProduct() {
  const dispatch = useAppDispatch();


  const toggleToTypeSearch=()=>{
      dispatch(activeTypeSearch())
  }

  const toggleToBarSearch=()=>{
      dispatch(activeBarcodeSeach())
  }

  const toggleToTypebar=()=>{
    dispatch(bartypeSearch())
  }

  

  
 
  return (
    <div className="relative flex flex-row justify-center items-center gap-2">

      <div className="px-4 py-3 bg-green-300 hover:bg-green-400 duration-300 transition-colors rounded-sm cursor-pointer" onClick={toggleToBarSearch}>
        <ReactIcons.barscan size={16}/>
      </div>

      <div className="px-4 py-3 bg-green-300 hover:bg-green-400 duration-300 transition-colors rounded-sm cursor-pointer" onClick={toggleToTypebar}>
        <ReactIcons.keyboard size={16}/>
      </div>
      
      
      <div className="px-4 py-3 bg-green-300 hover:bg-green-400 duration-300 transition-colors rounded-sm cursor-pointer" onClick={toggleToTypeSearch}>
        <ReactIcons.search />
      </div>

     
    </div>
  );
}