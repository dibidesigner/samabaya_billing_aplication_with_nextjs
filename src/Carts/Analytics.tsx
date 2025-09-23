import SalesChart from "./BasicLineCharts";


export default function Analytics(){
    return(
        <>
        <div className="w-full">
            <div className="ml-5 font-semibold">Sales Report</div>
            <SalesChart />
        </div>
          
        </>
    )
}