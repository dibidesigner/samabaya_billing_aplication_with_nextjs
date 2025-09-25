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

    const websiteorder = report.filter((state)=>state.ordermode == "online")
    const storeorder = report.filter((state)=>state.ordermode == "offline ")

    
    return(
        <>
        <div className="w-full">
            <div className="ml-5 font-semibold">Website Sales Report</div>
            <SalesChart report={websiteorder}/>
        </div>

        <div className="w-full">
            <div className="ml-5 font-semibold">Store Sales Report</div>
            <SalesChart report={storeorder}/>
        </div>
          
        </>
    )
}