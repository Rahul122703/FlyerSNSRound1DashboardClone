import React from "react";

import { SlCalender } from "react-icons/sl";

import { BarChart } from "@mui/x-charts/BarChart";

const Analytics = () => {
  return (
    <div className="border border-none flex-col bg-white p-3 rounded-2xl mb-2">
      <div className="border border-none flex justify-between">
        Analytics
        <div className="px-4 rounded-[1.3rem] border border-none place-items-center text-white bg-[#2d7f68] flex justify-around">
          <SlCalender className="mx-2" /> 3 Months
        </div>
      </div>
      <BarChart
        xAxis={[{ data: ["October", "November", "December"] }]}
        series={[
          { data: [4, 3, 5, 5, 6, 7] },
          { data: [1, 6, 3, 3, 5, 6] },
          { data: [2, 5, 6, 3, 6, 3] },
        ]}
        height={150}
      />
    </div>
  );
};

export default Analytics;
