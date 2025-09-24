import React from 'react';
import ReactApexChart from 'react-apexcharts';

const SalesChart = (props: any) => {
  console.log(props.report);

  const seriesData = props.report?.map((state: any) => ({
    x: new Date(state.date).getTime(),
    y: state.totalprice,
  })) ?? [];

  const series = [
    {
      name: "Sales",
      data: seriesData,
    },
  ];

  const options = {
    chart: {
      type: 'area',
      height: 350,
    },
    xaxis: {
      type: 'datetime',
      labels: {
        format: 'dd MMM yyyy',
      },
    },
    yaxis: {
      title: {
        text: 'Total Sales (₹)',
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: 'smooth',
    },
    tooltip: {
      x: {
        format: 'dd MMM yyyy',
      },
    },
  };

  return (
    <div>
      <ReactApexChart options={options} series={series} type="area" height={350} />
    </div>
  );
};

export default SalesChart;
