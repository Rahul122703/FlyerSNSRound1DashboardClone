import React from "react";
import SideBar from "../components/SideBar";
import LeftContent from "../components/LeftContent";

const Home = () => {
  return (
    <div className="border border-none h-full w-full flex bg-[#2d7f68]">
      <SideBar />
      <LeftContent />
    </div>
  );
};

export default Home;
