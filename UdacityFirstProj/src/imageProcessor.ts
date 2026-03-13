import sharp from "sharp";
import path from "path";
import { fileExists, makeFolder } from "./utils";

const fullImagesFolder = path.resolve(__dirname, "../public/full");
const thumbsFolder = path.resolve(__dirname, "../public/thumbs");


export async function resizeImage(
  nameWithoutExt: string,
  width: number,
  height: number
): Promise<string> {
  const sourcePath = path.join(fullImagesFolder, `${nameWithoutExt}.jpg`);
  const savedName = `${nameWithoutExt}_w${width}_h${height}.jpg`;
  const savedPath = path.join(thumbsFolder, savedName);

  // make sure the source exists
  if (!(await fileExists(sourcePath))) {
    throw new Error(`Source image not found: ${nameWithoutExt}.jpg`);
  }

  // return cached version if we already created it
  if (await fileExists(savedPath)) {
    return savedPath;
  }

  // make the output folder and create the resized file
  await makeFolder(thumbsFolder);
  await sharp(sourcePath).resize(width, height).jpeg({ quality: 85 }).toFile(savedPath);

  return savedPath;
}
