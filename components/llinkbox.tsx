"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function SteamLinkBox() {
    const [cookieValue, setCookieValue] = useState<string | null>(null);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const value = document.cookie
            .split("; ")
            .find((row) => row.startsWith("selectedImages="))
            ?.split("=")[1];

        setCookieValue(value ?? null);
        setLoaded(true);
    }, []);

    if (!loaded) {
        return <div>HI</div>;
    }

    if (!cookieValue) {
        return <div>No images selected</div>;
    }

    let currentImages: string[] = [];

    try {
        currentImages = JSON.parse(decodeURIComponent(cookieValue));
    } catch {
        currentImages = [];
    }

    const itemNames = currentImages.map((image) => {
        return image
            .replace("/weaponcase/", "")
            .replace("/sticker/sticker-capsules/", "")
            .replaceAll(".", ":")
            .replace(":webp", "");
    });

    const params = new URLSearchParams();

    itemNames.forEach((itemName) => {
        params.append("items[]", itemName);
    });

    const link =
        "https://steamcommunity.com/market/multisell?appid=730&contextid=2&" +
        params.toString();

    return (
        <Link href={link} target="_blank" rel="noopener noreferrer">
            Multisell Link
        </Link>
    );
}