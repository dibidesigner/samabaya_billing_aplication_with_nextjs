import React from 'react';
import ReactApexChart from 'react-apexcharts';

const SalesChart = () => {
  // Your data should be an array of objects
  // with a timestamp for the x-axis and a value for the y-axis.
  const seriesData = [{
    x: new Date('2023-01-01').getTime(),
    y: 540
  }, {
    x: new Date('2023-01-02').getTime(),
    y: 670
  }, {
    x: new Date('2023-01-03').getTime(),
    y: 890
  }, {
    x: new Date('2023-01-04').getTime(),
    y: 750
  }, {
    x: new Date('2023-01-05').getTime(),
    y: 910
  }, {
    x: new Date('2023-01-06').getTime(),
    y: 1100
  }];

  const series = [{
    name: "Sales",
    data: seriesData
  }];

  const options = {
    chart: {
      type: 'area', // or 'line'
      height: 350
    },
    xaxis: {
      type: 'datetime',
      labels: {
        format: 'dd MMM' // Formats the date to show Day and Month
      }
    },
    yaxis: {
      title: {
        text: 'Total Sales (₹)'
      }
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'smooth'
    },
    tooltip: {
      x: {
        format: 'dd MMM yyyy' // Formats the tooltip date
      }
    }
  };

  return (
    <div>
      <ReactApexChart options={options} series={series} type="area" height={350} />
    </div>
  );
};

export default SalesChart;