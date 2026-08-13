"use client";

import { useSelectedImages } from "@/components/selectionCookie"




export default function DeleteCookies() {
    
    const { clearImages } = useSelectedImages();

    return ( 
        <div
            onClick={clearImages}
            className="border border-black h-[200px]"
        >
            <p>hi</p>
        </div>
    )
}
