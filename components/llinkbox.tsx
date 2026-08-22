import { cookies } from "next/headers";



export default async function SteamLinkBox() {
    const cookieStore = await cookies();

    const cookieValue = cookieStore.get("selectedImages")?.value

    console.log("COOKIE:", cookieValue);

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
        return image.replace("/weaponcase/", "")
            .replaceAll(".", ":")
            .replace(":webp", "");
    })

    const params = new URLSearchParams();

    itemNames.forEach((itemName) =>{
        params.append("items[]", itemName);
    })

    const linkStart = "https://steamcommunity.com/market/multisell?appid=730&contextid=2&items%5B%5D="




    console.log("Filtered:", itemNames);

    return <div></div>
}