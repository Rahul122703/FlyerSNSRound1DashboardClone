import React from "react";
import { IoIosNotifications } from "react-icons/io";
import { FaPlus } from "react-icons/fa6";
import SearchBar from "./SearchBar";

const LeftTopBar = () => {
  return (
    <div className="flex items-center justify-between w-full border border-none mb-2">
      <SearchBar />

      <div className="flex items-center justify-around w-[25%] rounded-[3rem] p-1 bg-[#2d7f68] text-white border border-none">
        <div className="flex items-center gap-1 cursor-pointer rounded-xl px-2 py-1 border-dashed border-2 border-white">
          <FaPlus className="h-[0.5rem] aspect-square" />
          text
        </div>

        <IoIosNotifications className="cursor-pointer text-[2rem] aspect-square" />

        <div className="flex items-center justify-center cursor-pointer mr-[2px] p-3 bg-white rounded-full aspect-square font-black text-[#2d7f68] border border-none">
          RS
        </div>
      </div>
    </div>
  );
};

export default LeftTopBar;
