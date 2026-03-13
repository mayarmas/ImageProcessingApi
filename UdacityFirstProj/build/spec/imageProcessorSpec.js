"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const path_1 = __importDefault(require("path"));
const fs_1 = require("fs");
const imageProcessor_1 = require("../src/imageProcessor");
const utils_1 = require("../src/utils");
describe('resizeImage() (beginner tests)', () => {
    it('creates a resized image in public/thumbs', async () => {
        // use a size that you probably didn't use before (to avoid cache confusion)
        const outPath = await (0, imageProcessor_1.resizeImage)('image', 123, 77);
        // the function should return the full path to the saved file
        expect(typeof outPath).toBe('string');
        // the file should exist on disk now
        const exists = await (0, utils_1.fileExists)(outPath);
        expect(exists).toBeTrue();
        const fileName = path_1.default.basename(outPath);
        expect(fileName).toBe('image_w123_h77.jpg');
    });
    it('returns the same file on the second call (uses cache)', async () => {
        // first call (should create the file if not there)
        const firstPath = await (0, imageProcessor_1.resizeImage)('image', 140, 99);
        // get its last modified time
        const firstStat = await fs_1.promises.stat(firstPath);
        const secondPath = await (0, imageProcessor_1.resizeImage)('image', 140, 99);
        const secondStat = await fs_1.promises.stat(secondPath);
        // paths should be exactly the same
        expect(secondPath).toBe(firstPath);
        // since we returned cached file, mtime should be unchanged
        expect(secondStat.mtimeMs).toBe(firstStat.mtimeMs);
    });
    it('throws an error when the source image is missing', async () => {
        let gotError = null;
        try {
            await (0, imageProcessor_1.resizeImage)('does_not_exist', 100, 100);
        }
        catch (e) {
            gotError = e;
        }
        expect(gotError).toBeTruthy();
    });
});
