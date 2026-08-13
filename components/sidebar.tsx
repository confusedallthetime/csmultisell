import React from "react";
import DeleteCookies from "./cookiedelete";


const Sidebar: React.FC = () => {
  return (
    <aside className = "h-screen w-1/6 max-w-[290px]">
      <h2>Menu</h2>
      <div className="flex flex-col">
        <div className="flex justify-center items-center border-t border-black transition-all duration-300 ease-in-out h-12 hover:h-16">
          Home
        </div>
        <div className="flex justify-center items-center border-t border-black transition-all duration-300 ease-in-out h-12 hover:h-16">
          Dashboard
        </div>
        <div className="flex justify-center items-center overflow-hidden border-t border-black transition-all duration-300 ease-in-out h-12 hover:h-16">
          Settings
        </div>
      </div>
      <DeleteCookies></DeleteCookies>
    </aside>
  );
};


export default Sidebar;