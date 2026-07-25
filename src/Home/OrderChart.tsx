import React from "react";
import ReactApexChart from "react-apexcharts";

const dates = [
  { x: new Date("2023-07-19").getTime(), y: 3100000 },
  { x: new Date("2023-07-20").getTime(), y: 4200000 },
  { x: new Date("2023-07-21").getTime(), y: 3500000 },
  { x: new Date("2023-07-22").getTime(), y: 4800000 },
  { x: new Date("2023-07-23").getTime(), y: 5200000 },
];

const ApexChart = () => {
  const [state] = React.useState({
    series: [
      {
        name: "XYZ MOTORS",
        data: dates,
      },
    ],
    options: {
      chart: {
        type: "area",
        stacked: false,
        height: 350,
        zoom: {
          type: "x",
          enabled: true,
          autoScaleYaxis: true,
        },
        toolbar: {
          autoSelected: "zoom",
        },
      },
      dataLabels: {
        enabled: false,
      },
      markers: {
        size: 0,
      },
      title: {
        text: "Stock Price Movement",
        align: "left",
      },
      fill: {
        type: "gradient",
        gradient: {
          shadeIntensity: 1,
          inverseColors: false,
          opacityFrom: 0.5,
          opacityTo: 0,
          stops: [0, 90, 100],
        },
      },
      yaxis: {
        labels: {
          formatter: function (val:any) {
            return (val / 1000000).toFixed(0);
          },
        },
        title: {
          text: "Price",
        },
      },
      xaxis: {
        type: "datetime",
      },
      tooltip: {
        shared: false,
        y: {
          formatter: function (val:any) {
            return (val / 1000000).toFixed(0);
          },
        },
      },
    },
  });

  return (
    <section className="w-full flex justify-center items-center">
        <div id="chart" className="w-[70%]">
        <ReactApexChart
            options={state.options}
            series={state.series}
            type="area"
        width={"100%"}
        />
        </div>
    </section>
    
  );
};

export default ApexChart;
