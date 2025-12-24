import React from "react";
import squareIcon from "../assets/icons/squareIcon.png";

import { IoMdHome } from "react-icons/io";
import { MdMessage } from "react-icons/md";
import { IoDocumentText } from "react-icons/io5";
import { CiSettings } from "react-icons/ci";
import { FaLock } from "react-icons/fa";
import { IoIosLogOut } from "react-icons/io";

import SideBarButtons from "./SideBarButtons";

const SideBar = () => {
  return (
    <div className="flex flex-col justify-between bg-[#2d7f68] text-white p-[2rem] h-full w-[15%]">
      <div className="flex justify-around mt-[3rem]">
        <img
          src={squareIcon}
          alt="Dashboard"
          className="h-[2rem] aspect-square"
        />
        Logo Here
      </div>

      <div className="flex flex-col mt-[5rem]">
        <SideBarButtons Icon={IoMdHome} routeName="Dashboard" />
        <SideBarButtons Icon={MdMessage} routeName="Message" />
        <SideBarButtons Icon={IoDocumentText} routeName="Report" />
        <SideBarButtons Icon={CiSettings} routeName="Settings" />
        <SideBarButtons Icon={FaLock} routeName="Privacy" />
      </div>

      <div className="cursor-pointer mt-[6rem] flex items-center gap-3 py-3 px-4 text-black border border-none bg-white rounded-[1.3rem]">
        <IoIosLogOut className="text-2xl" />
        Logout
      </div>
    </div>
  );
};

export default SideBar;
