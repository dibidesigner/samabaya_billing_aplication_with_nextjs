import { useEffect } from "react";
import SalesChart from "./BasicLineCharts";
import { websiteSalesreport } from "../redux/charts/websiteSalesReportSlice";
import { useAppDispatch, useAppSelector } from "../redux/store";


export default function Analytics(){  
    
    const dispatch= useAppDispatch()

    useEffect(()=>{
      dispatch(websiteSalesreport())
    },[])
    
    const {report} = useAppSelector((state)=>state.websitesalesreport)

    const websiteorder = report.filter((state)=>state.ordermode == "online")
    const storeorder = report.filter((state)=>state.ordermode == "offline ")

   

    
    return(
        <>
        <div className="w-full">
            <div className="ml-5 font-semibold">Website Sales Report</div>
            <SalesChart report={report}/>
        </div>

        <div className="w-full">
            <div className="ml-5 font-semibold">Store Sales Report</div>
            <SalesChart report={report}/>
        </div>
          
        </>
    )
}