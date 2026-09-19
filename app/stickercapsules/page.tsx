import fs from "fs/promises";
import path from "path";
import Gallery from "@/components/gallery";
import MainBox from "@/components/mainbox";

export default async function Page() {
  const dirPath = path.join(process.cwd(), "public", "sticker", "sticker-capsules");

  const entries = await fs.readdir(dirPath, { withFileTypes: true });

  const images = entries
    .map((entry) => `/sticker/sticker-capsules/${entry.name}`);

  //console.log("Directory path:", dirPath); 
  //console.log("Entries:", entries); 
  //console.log("Images:", images);

  return (<MainBox 
    content={<Gallery images={images} />}
    topcontent = {<div></div>}
    />);
}