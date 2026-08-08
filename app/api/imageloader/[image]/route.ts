import fs from "fs/promises";
import path from "path";

export async function GET(
  request: Request,
  { params }: { params: { image: string } }
) {
  const { image } = params;

  const dirPath = path.join(process.cwd(), "public", image);

  const files = await fs.readdir(dirPath);

  const filePath = files.map((file) => {
    return path.join(dirPath, file);
  });

  const imageObj = {
    name: files,
    path: filePath,
  };
  return Response.json(imageObj)
}