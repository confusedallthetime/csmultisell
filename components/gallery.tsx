"use client";

import { useState } from "react";
import { useSelectedImages } from "@/components/selectionCookie";
import DeleteCookies from "./cookiedelete";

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

    const filteredImages = images.filter((item) =>
        item.toLowerCase().includes(searchBar.toLowerCase())
    );

    return (
        <>  <div className="flex">
                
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
                <div className="                        
                        mb-4
                        ml-[5px]
                        w-[20%]
                        rounded-lg
                        border
                        border-[#B5C2D8]
                        bg-[#B94A48]
                        p-2
                        text-white" onClick={clearImages}></div>
            </div>
            <div className="overflow-y-scroll max-h-[90%] min-h-0 grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-4 justify-items-center">
                {filteredImages.map((filteredImage) => {
                    const isSelected =
                        selectedImages.includes(filteredImage);

                    const name = filteredImage
                        .split("/")
                        .pop()
                        ?.replace(/\.[^/.]+$/, "")
                        .replace(/\./g, ":");

                    return (
                        <div
                            key={filteredImage}
                            onClick={() =>
                                toggleImage(filteredImage)
                            }
                            className={`
                                relative
                                cursor-pointer
                                overflow-hidden
                                border-2
                                border-[#B5C2D8]
                                bg-gray-800
                                rounded-lg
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
                            <div className="p-[3px]">
                                <img
                                    draggable={false}
                                    src={filteredImage}
                                    className="max-h-[150px] w-auto"
                                />
                            </div>

                            {/* Name */}
                            <div className="bg-gray-600 text-center">
                                <p className="m-0 text-sm text-white">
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

