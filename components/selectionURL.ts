"use client";

import { useRouter, useSearchParams } from "next/navigation";

export function useSelectedImages() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const selectedImages =
        searchParams.get("selected")?.split(",") ?? [];

    const toggleImage = (image: string) => {
        let updatedImages: string[];

        if (selectedImages.includes(image)) {
            updatedImages = selectedImages.filter(
                (item) => item !== image
            );
        } else {
            updatedImages = [...selectedImages, image];
        }

        const params = new URLSearchParams(searchParams.toString());

        if (updatedImages.length > 0) {
            params.set("selected", updatedImages.join(","));
        } else {
            params.delete("selected");
        }

        router.push(`?${params.toString()}`);
    };

    return {
        selectedImages,
        toggleImage,
    };
}