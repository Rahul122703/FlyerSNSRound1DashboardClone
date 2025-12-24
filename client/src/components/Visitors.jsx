import React from "react";
import { LineChart } from "@mui/x-charts/LineChart";
import { FaCaretUp } from "react-icons/fa";

const VisitorsLineGraph = () => {
  return (
    <div className="flex flex-col gap-6 w-[55%] border border-none">
      <div className="flex items-center justify-between border border-none">
        <div className="flex flex-col border border-none">
          <div className="text-[#2d7f68] font-semibold text-xl">12.9K</div>
          <div className="text-xs">Lorem ipsum</div>
        </div>

        <div className="border border-none">
          <LineChart
            xAxis={[
              {
                data: [1, 2, 3, 4, 5, 6],
                disableLine: true,
                disableTicks: true,
              },
            ]}
            yAxis={[
              {
                disableLine: true,
                disableTicks: true,
              },
            ]}
            series={[
              {
                data: [10, 14, 12, 16, 15, 18],
                color: "#9BBF6A",
                curve: "monotoneX",
                showMark: false,
                strokeWidth: 3,
              },
            ]}
            width={130}
            height={50}
            margin={{ top: 8, bottom: 8, left: 0, right: 0 }}
            grid={{ horizontal: false, vertical: false }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between border border-none">
        <div className="flex flex-col border border-none">
          <div className="text-[#2d7f68] font-semibold text-xl">212.9K</div>
          <div className="text-xs">Lorem ipsum</div>
        </div>

        <div className="border border-none">
          <LineChart
            xAxis={[
              {
                data: [1, 2, 3, 4, 5, 6],
                disableLine: true,
                disableTicks: true,
              },
            ]}
            yAxis={[
              {
                disableLine: true,
                disableTicks: true,
              },
            ]}
            series={[
              {
                data: [8, 11, 9, 13, 12, 15],
                color: "#6CAFB4",
                curve: "monotoneX",
                showMark: false,
                strokeWidth: 3,
              },
            ]}
            width={130}
            height={50}
            margin={{ top: 8, bottom: 8, left: 0, right: 0 }}
            grid={{ horizontal: false, vertical: false }}
          />
        </div>
      </div>
    </div>
  );
};

const VisitorsNonLine = () => {
  return (
    <div className="flex flex-col gap-[1rem] w-[45%] border border-none">
      <div className="flex justify-between items-center border border-none">
        <div className="border border-none">
          <div className="text-[#2d7f68] font-semibold text-xl">65%</div>
          <div className="text-xs">Lorem ipsum</div>
        </div>
        <div className="flex items-center gap-[0.2rem] px-3 py-1 rounded-full bg-[#A8CAC4] text-xs text-white border border-none">
          Up
          <FaCaretUp className="text-green-600" />
        </div>
      </div>

      <div className="flex justify-between items-center border border-none">
        <div className="border border-none">
          <div className="text-[#2d7f68] font-semibold text-xl">1m 45s</div>
          <div className="text-xs">Lorem ipsum</div>
        </div>
        <div className="flex items-center gap-[0.2rem] px-3 py-1 rounded-full bg-[#A8CAC4] text-xs text-white border border-none">
          Up
          <FaCaretUp className="text-green-600" />
        </div>
      </div>
    </div>
  );
};

const Visitors = () => {
  return (
    <div className="bg-white p-3 rounded-2xl shadow-sm w-full border border-none mb-2 h-[12rem]">
      <div className="flex justify-between items-center mb-4 border border-none">
        <div className="font-semibold text-sm border border-none">Visitors</div>
        <div className="px-3 py-1 rounded-full text-xs text-white bg-white border border-none">
          a
        </div>
      </div>

      <div className="flex gap-[1rem] border border-none">
        <VisitorsLineGraph />
        <VisitorsNonLine />
      </div>
    </div>
  );
};

export default Visitors;
