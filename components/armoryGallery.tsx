"use client";

import { useState } from "react";
import { useSelectedImages } from "@/components/selectionCookie";
import DeleteCookies from "./cookiedelete";
import SteamLinkBox from "./llinkbox";
import Image from "next/image";


// NEW: accepts 3 separate image arrays
type GalleryProps = {
    images1: string[];
    images2: string[];
    images3: string[];
    images4: string[];
};

export default function armoryGallery({
    images1, 
    images2, 
    images3, 
    images4,
}: GalleryProps) {

    const [searchBar, setSearchBar] = useState("");

    const {
        selectedImages,
        toggleImage,
        clearImages,
    } = useSelectedImages();

    
    const sections = [
        { title: "Amory Cases", images: images1 },
        { title: "Community 2025 Stickers", images: images2 },
        { title: "Fruits And Veggies Stickers", images: images3 },
        { title: "Auto Racing Stickers", images: images4}
    ];

    return (
        <>
            <SteamLinkBox />

           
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
                    p-2
                    custom-scrollbar
                "
            >

                
                {sections.map((section, sectionIndex) => {

                    const filteredImages = section.images.filter((item) => {
                        const name =
                            item
                                .split("/")
                                .pop()
                                ?.replace(/\.[^/.]+$/, "")
                                .replace(/\./g, ":") ?? "";

                        return name
                            .toLowerCase()
                            .includes(searchBar.toLowerCase());
                    });

                    return (
                        <div key={section.title}>

                            {/*section title */}
                            <h2 className="mb-2 mt-4 text-xl font-bold text-white">
                                {section.title}
                            </h2>

                            {/* griod */}
                            <div
                                className="
                                    grid
                                    grid-cols-[repeat(auto-fit,minmax(190px,1fr))]
                                    gap-4
                                    justify-items-center
                                "
                            >
                                {filteredImages.map((filteredImage) => {

                                    const name =
                                        filteredImage
                                            .split("/")
                                            .pop()
                                            ?.replace(/\.[^/.]+$/, "")
                                            .replace(/\./g, "|") ?? "";

                                    const isSelected =
                                        selectedImages.includes(name);

                                    return (
                                        <div
                                            key={filteredImage}
                                            onClick={() => toggleImage(name)}
                                            className={`
                                                relative
                                                flex
                                                h-[220px]
                                                w-full
                                                max-w-[220px]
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

                                            <div className="flex min-h-[50px] items-center justify-center bg-gray-600 px-1">
                                                <p className="m-0 text-center text-sm text-white">
                                                    {name}
                                                </p>
                                            </div>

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


                             {/*divider between sections */}
                            {sectionIndex < sections.length - 1 && (
                                <div className="my-6 h-px w-full bg-[#B5C2D8]" />
                            )}

                        </div>
                    );
                })}
            </div>
        </>
    );
}

