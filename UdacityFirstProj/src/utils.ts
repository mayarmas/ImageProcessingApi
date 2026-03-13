import { promises as fs } from "fs";

/** Check if a file or folder exists */
export async function fileExists(targetPath: string): Promise<boolean> {
  try {
    await fs.access(targetPath);
    return true;
  } catch {
    return false;
  }
}

/** Create a folder if it doesn’t already exist */
export async function makeFolder(targetPath: string): Promise<void> {
  await fs.mkdir(targetPath, { recursive: true });
}
