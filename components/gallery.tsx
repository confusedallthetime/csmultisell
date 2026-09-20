"use client";

import { useState } from "react";
import { useSelectedImages } from "@/components/selectionCookie";
import SteamLinkBox from "./llinkbox";
import { usePathname } from "next/navigation";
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

    const pathname = usePathname();

    const isWeaponCase = pathname.includes("weaponcase");
    const isSticker =
        pathname.includes("sticker") || pathname.includes("capsules");

    // Convert filenames/search text into a consistent format.
    // Example:
    // "ninja.in.pyjama.budapest"
    // becomes
    // "ninja in pyjama budapest"
    const normalizeSearch = (text: string) => {
        return text
            .toLowerCase()
            .replace(/[.:_-]+/g, " ")
            .replace(/\s+/g, " ")
            .trim();
    };

    // Get the display/selection name from an image path
    const getImageName = (path: string) => {
        const filename =
            path
                .split("/")
                .pop()
                ?.replace(/\.[^/.]+$/, "") ?? "";

        if (isSticker) {
            return filename.replace(/\./g, "|");
        }

        return filename.replace(/\./g, ":");
    };

    const filteredImages = images.filter((item) => {
        const filename =
            item
                .split("/")
                .pop()
                ?.replace(/\.[^/.]+$/, "") ?? "";

        return normalizeSearch(filename).includes(
            normalizeSearch(searchBar)
        );
    });

    return (
        <>
            <SteamLinkBox />

            {/* Search + Clear */}
            <div className="flex w-full items-center gap-[5px] mb-4">
                <input
                    type="text"
                    value={searchBar}
                    onChange={(e) => setSearchBar(e.target.value)}
                    placeholder="Search images..."
                    className="
                        w-[80%]
                        rounded-lg
                        border
                        border-[#B5C2D8]
                        bg-gray-800
                        p-2
                        text-white
                        placeholder:text-gray-400
                        focus:border-blue-500
                        focus:outline-none
                    "
                />

                <button
                    type="button"
                    onClick={clearImages}
                    className="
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
                >
                    Clear Selected
                </button>
            </div>

            {/* Gallery */}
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
                    const name = getImageName(filteredImage);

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
                                    ${
                                        isWeaponCase
                                            ? "min-h-[23px]"
                                            : "min-h-[50px]"
                                    }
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
