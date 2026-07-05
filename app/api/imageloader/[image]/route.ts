import path from "path";

export async function GET(
  request: Request,
  { params }: { params: { image: string } }
) {
  const { image } = params;

  const filePath = path.join(process.cwd(), "imageloader", image);

  return Response.json({ image, filePath });
}