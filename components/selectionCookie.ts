"use client";

import { useCallback, useEffect, useState } from "react";

const COOKIE_NAME = "selectedImages";

function getCookieImages(): string[] {
    const cookieValue = document.cookie
        .split("; ")
        .find((row) => row.startsWith(`${COOKIE_NAME}=`))
        ?.split("=")[1];

    if (!cookieValue) return [];

    try {
        return JSON.parse(decodeURIComponent(cookieValue));
    } catch {
        return [];
    }
}

function saveCookieImages(images: string[]) {
    document.cookie = `${COOKIE_NAME}=${encodeURIComponent(
        JSON.stringify(images)
    )}; path=/; max-age=86400`;
}

export function useSelectedImages() {
    const [selectedImages, setSelectedImages] = useState<string[]>([]);

    useEffect(() => {
        setSelectedImages(getCookieImages());
    }, []);

    const toggleImage = useCallback((image: string) => {
        const currentImages = getCookieImages();

        const updatedImages = currentImages.includes(image)
            ? currentImages.filter((item) => item !== image)
            : [...currentImages, image];

        saveCookieImages(updatedImages);
        setSelectedImages(updatedImages);
    }, []);

    const clearImages = useCallback(() => {
        saveCookieImages([]);
        setSelectedImages([]);
    }, []);

    return {
        selectedImages,
        toggleImage,
        clearImages,
    };
}