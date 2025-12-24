import React from 'react'

const SideBarButtons = ({ Icon, routeName }) => {
  return (
    <div className="flex items-center gap-3 py-3 px-4 text-white cursor-pointer">
      <Icon className="text-2xl" />
      <span>{routeName}</span>
    </div>
  );
};

export default SideBarButtons;

