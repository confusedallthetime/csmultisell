import React from "react";
import Link from "next/link";

const Sidebar: React.FC = () => {
  return (
    <aside className="h-screen w-1/6 max-w-[290px] border-r border-[#B5C2D8] bg-[#151B26] text-[#B5C2D8]">
      <div className="flex flex-col">

        {/* Home */}
        <div
          className="
            group relative
            flex flex-col
            h-12
            justify-center
            px-6
            transition-all
            duration-300
            ease-in-out
            hover:h-16
            hover:bg-[#B5C2D8]/10
            hover:text-white
          "
        >
          <Link href="/">Home</Link>

          <div
            className="
              max-h-0
              text-sm
              text-[#B5C2D8]/70
              opacity-0
              transition-all
              duration-300
              group-hover:max-h-10
              group-hover:opacity-100
            "
          >
            Armory Items
          </div>
        </div>

        {/* Weaponcases */}
        <div
          className="
            group relative
            flex flex-col
            h-12
            justify-center
            px-6
            transition-all
            duration-300
            ease-in-out
            hover:h-16
            hover:bg-[#B5C2D8]/10
            hover:text-white
          "
        >
          <Link href="/weaponcase">Weaponcases</Link>

          <div
            className="
              max-h-0             
              text-sm
              text-[#B5C2D8]/70
              opacity-0
              transition-all
              duration-300
              group-hover:max-h-10
              group-hover:opacity-100
            "
          >
            Weapon Cases
          </div>
        </div>

        {/* Sticker Capsules */}
        <div
          className="
            group relative
            flex flex-col
            h-12
            justify-center
            px-6
            transition-all
            duration-300
            ease-in-out
            hover:h-16
            hover:bg-[#B5C2D8]/10
            hover:text-white
          "
        >
          <Link href="/stickercapsules">Sticker Capsules</Link>

          <div
            className="
              max-h-0
              
              text-sm
              text-[#B5C2D8]/70
              opacity-0
              transition-all
              duration-300
              group-hover:max-h-10
              group-hover:opacity-100
            "
          >
            Sticker Collections
          </div>
        </div>

        {/* Autograph Capsules */}
        <div
          className="
            group relative
            flex flex-col
            h-12
            justify-center
            px-6
            transition-all
            duration-300
            ease-in-out
            hover:h-16
            hover:bg-[#B5C2D8]/10
            hover:text-white
          "
        >
          <Link href="/autographcapsules">Autograph Capsules</Link>

          <div
            className="
              max-h-0
              
              text-sm
              text-[#B5C2D8]/70
              opacity-0
              transition-all
              duration-300
              group-hover:max-h-10
              group-hover:opacity-100
            "
          >
            Player Autographs
          </div>
        </div>

        {/* All Stickers */}
        <div
          className="
            group relative
            flex flex-col
            h-12
            justify-center
            px-6
            transition-all
            duration-300
            ease-in-out
            hover:h-16
            hover:bg-[#B5C2D8]/10
            hover:text-white
          "
        >
          <Link href="/stickers">All Stickers</Link>

          <div
            className="
              max-h-0
              text-sm
              text-[#B5C2D8]/70
              opacity-0
              transition-all
              duration-300
              group-hover:max-h-10
              group-hover:opacity-100
            "
          >
            Browse All Stickers
          </div>
        </div>

      </div>
    </aside>
  );
};

export default Sidebar;
