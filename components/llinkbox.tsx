"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useState } from "react";


export default function SteamLinkBox() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return null;
    }

    const cookieValue = document.cookie
        .split("; ")
        .find((row) => row.startsWith("selectedImages="))
        ?.split("=")[1];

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
