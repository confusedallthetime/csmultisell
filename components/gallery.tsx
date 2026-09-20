"use client";

import { useState } from "react";
import { useSelectedImages } from "@/components/selectionCookie";
import DeleteCookies from "./cookiedelete";
import { usePathname } from "next/navigation";
import SteamLinkBox from "./llinkbox";
import Image from "next/image";


type GalleryProps = {
    images: string[];
};

export default function Gallery({ images }: GalleryProps) {
    const [searchBar, setSearchBar] = useState("");

    const {
        selectedImages,
        toggleImage,
        clearImages,
    } = useSelectedImages();

    const filteredImages = images.filter((item) => {
        const name = item
            .split("/")
            .pop()
            ?.replace(/\.[^/.]+$/, "")
            .replace(/\./g, ":") ?? "";

        return name.toLowerCase().includes(searchBar.toLowerCase())
    });

    const pathname = usePathname();
    const isWeaponCase = pathname.includes("weaponcase")
    const isSticker = pathname.includes("sticker") || pathname.includes("capsules");

    return (
        <>
            <SteamLinkBox></SteamLinkBox>
            <div className="flex">
                <input
                    type="text"
                    value={searchBar}
                    onChange={(e) => setSearchBar(e.target.value)}
                    placeholder="Search images..."
                    className="
                        mb-4
                        w-[80%]
                        rounded-lg
                        border
                        border-[#B5C2D8]
                        bg-gray-800
                        p-2
                        text-white
                    "
                />

                <div
                    className="
                        mb-4
                        ml-[5px]
                        w-[20%]
                        cursor-pointer
                        rounded-lg
                        border
                        border-[#B5C2D8]
                        bg-[#B94A48]
                        p-2
                        text-white
                        transition-all
                        duration-100
                        active:translate-y-[2px]

                    "
                    onClick={clearImages}
                >
                    Clear Selected
                </div>
            </div>

            <div
                className="
                    max-h-[90%]
                    min-h-0
                    overflow-y-scroll
                    grid
                    grid-cols-[repeat(auto-fit,minmax(190px,1fr))]
                    gap-4
                    justify-items-center
                "
            >
                {filteredImages.map((filteredImage) => {
                    let name;

                    if (isSticker){
                        name = filteredImage
                            .split("/")
                            .pop()
                            ?.replace(/\.[^/.]+$/, "")
                            .replace(/\./g, "|") ?? "";
                    }else{
                        name = filteredImage
                            .split("/")
                            .pop()
                            ?.replace(/\.[^/.]+$/, "")
                            .replace(/\./g, ":") ?? "";
                    }


                    const isSelected =
                        selectedImages.includes(name);

                    return (
                        <div
                            key={filteredImage}
                            onClick={() => {
                                //console.log(name);
                                //console.log(filteredImage);
                                toggleImage(name)
                            }}
                            className={`
                                relative
                                flex
                                h-[220px]
                                w-full
                                flex-col
                                cursor-pointer
                                overflow-hidden
                                rounded-lg
                                border-2
                                border-[#B5C2D8]
                                bg-gray-800
                                shadow-md
                                transition-all
                                duration-150
                                ${
                                    isSelected
                                        ? "scale-[0.94]"
                                        : "scale-100"
                                }
                            `}
                        >
                            {/* Image */}
                            <div className="flex flex-1 items-center justify-center p-[3px]">
                                <div className="relative h-[150px] w-full">
                                    <Image
                                        draggable={false}
                                        src={filteredImage}
                                        alt={name}
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                            </div>

                            {/* Name */}
                            <div
                                className={`
                                    flex
                                    items-center
                                    justify-center
                                    bg-gray-600
                                    px-1
                                    ${isWeaponCase ? "min-h-[23px]" : "min-h-[50px]"}
                                `}
                            >
                                <p className="m-0 text-center text-sm text-white">
                                    {name}
                                </p>
                            </div>

                            {/* Selection corners */}
                            {isSelected && (
                                <>
                                    <span className="absolute top-0 left-0 h-5 w-5 border-t-2 border-l-2 border-red-500" />

                                    <span className="absolute top-0 right-0 h-5 w-5 border-t-2 border-r-2 border-red-500" />

                                    <span className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-red-500" />

                                    <span className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-red-500" />
                                </>
                            )}
                        </div>
                    );
                })}
            </div>
        </>
    );
}
