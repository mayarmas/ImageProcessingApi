"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.resizeImage = resizeImage;
const sharp_1 = __importDefault(require("sharp"));
const path_1 = __importDefault(require("path"));
const utils_1 = require("./utils");
const fullImagesFolder = path_1.default.resolve(__dirname, "../public/full");
const thumbsFolder = path_1.default.resolve(__dirname, "../public/thumbs");
/**
 * Resize an image and save it in /public/thumbs
 * Returns the absolute path to the resized image.
 */
async function resizeImage(nameWithoutExt, width, height) {
    const sourcePath = path_1.default.join(fullImagesFolder, `${nameWithoutExt}.jpg`);
    const savedName = `${nameWithoutExt}_w${width}_h${height}.jpg`;
    const savedPath = path_1.default.join(thumbsFolder, savedName);
    // make sure the source exists
    if (!(await (0, utils_1.fileExists)(sourcePath))) {
        throw new Error(`Source image not found: ${nameWithoutExt}.jpg`);
    }
    // return cached version if we already created it
    if (await (0, utils_1.fileExists)(savedPath)) {
        return savedPath;
    }
    // make the output folder and create the resized file
    await (0, utils_1.makeFolder)(thumbsFolder);
    await (0, sharp_1.default)(sourcePath).resize(width, height).jpeg({ quality: 85 }).toFile(savedPath);
    return savedPath;
}
