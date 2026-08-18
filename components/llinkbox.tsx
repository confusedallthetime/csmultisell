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
            .replace(".", ":")
            .split(".")[0];
    })

    

    console.log("Filtered:", itemNames);

    return <div></div>
}