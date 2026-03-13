"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fileExists = fileExists;
exports.makeFolder = makeFolder;
const fs_1 = require("fs");
/** Check if a file or folder exists */
async function fileExists(targetPath) {
    try {
        await fs_1.promises.access(targetPath);
        return true;
    }
    catch {
        return false;
    }
}
/** Create a folder if it doesn’t already exist */
async function makeFolder(targetPath) {
    await fs_1.promises.mkdir(targetPath, { recursive: true });
}
