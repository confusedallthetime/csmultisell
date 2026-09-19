import React from "react";
import DeleteCookies from "./cookiedelete";
import Link from "next/link";


const Sidebar: React.FC = () => {
  return (
    <aside className = "h-screen w-1/6 max-w-[290px]">
      <h2>Menu</h2>
      <div className="flex flex-col">
        <div className="flex justify-center items-center border-t border-black transition-all duration-300 ease-in-out h-12 hover:h-16">
          <Link href="/">Home</Link>
        </div>
        <div className="flex justify-center items-center border-t border-black transition-all duration-300 ease-in-out h-12 hover:h-16">
          <Link href="/weaponcase">Weaponcases</Link>
        </div>
        <div className="flex justify-center items-center overflow-hidden border-t border-black transition-all duration-300 ease-in-out h-12 hover:h-16">
          <Link href="/stickercapsules">Sticker Capsules</Link>
        </div>
        <div className="flex justify-center items-center overflow-hidden border-t border-black transition-all duration-300 ease-in-out h-12 hover:h-16">
          <Link href="/autographcapsules">Autograph Capsules</Link>
        </div>
        <div className="flex justify-center items-center overflow-hidden border-t border-black transition-all duration-300 ease-in-out h-12 hover:h-16">
          <Link href="/stickers">All Stickers</Link>
        </div>
      </div>
    </aside>
  );
};


export default Sidebar;