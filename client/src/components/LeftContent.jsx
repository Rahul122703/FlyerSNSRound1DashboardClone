import React from "react";

import SearchBar from "./SearchBar";
import LeftTopBar from "./LeftTopBar";
import Analytics from "./Analytics";
import Visitors from "./Visitors";
import DonutChart from "./DonutChart";
import VerticalChartsContainer from "./VerticalChartsContainer";

const LeftContent = () => {
  return (
    <div className="shadow-xs border border-none rounded-l-[2rem]  bg-[#F2F2F4] p-[2rem] w-[85%] z-[100]">
      <LeftTopBar />
      <div className="border border-none flex justify-between">
        <div className="border border-none w-[65%]">
          <Analytics />
          <Visitors />
          <DonutChart />
        </div>

        <div className="w-[35%] ml-3">
          <VerticalChartsContainer />
        </div>
      </div>
    </div>
  );
};

export default LeftContent;
