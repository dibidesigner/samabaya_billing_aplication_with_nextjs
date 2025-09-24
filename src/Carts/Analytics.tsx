import { useEffect } from "react";
import SalesChart from "./BasicLineCharts";
import { useDispatch, useSelector } from "react-redux";
import { websiteSalesreport } from "../redux/charts/websiteSalesReportSlice";


export default function Analytics(){  
    
    const dispatch= useDispatch()

    useEffect(()=>{
      dispatch(websiteSalesreport())
    },[])
    
    const {report} = useSelector((state)=>state.websitesalesreport)

    
    return(
        <>
        <div className="w-full">
            <div className="ml-5 font-semibold">Website Sales Report</div>
            <SalesChart report={report}/>
        </div>

        <div className="w-full">
            <div className="ml-5 font-semibold">Store Sales Report</div>
            <SalesChart />
        </div>
          
        </>
    )
}