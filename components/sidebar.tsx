import React from "react";

const Sidebar: React.FC = () => {
  return (
    <aside className = "h-screen w-1/6">
      <h2>Menu</h2>
      <div className="flex flex-col">
        <div className="flex justify-center items-center overflow-hidden border-t border-black transition-all duration-300 ease-in-out h-12 hover:h-16">
          Home
        </div>
        <div className="flex justify-center items-center overflow-hidden border-t border-black transition-all duration-300 ease-in-out h-12 hover:h-16">
          Dashboard
        </div>
        <div className="flex justify-center items-center overflow-hidden border-t border-black transition-all duration-300 ease-in-out h-12 hover:h-16">
          Settings
        </div>
      </div>
    </aside>
  );
};


export default Sidebar;