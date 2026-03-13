"use strict";
// Very simple image resize API (no placeholder)
// Beginner style: clear names, basic checks, plus DEBUG logs
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const promises_1 = __importDefault(require("fs/promises"));
const sharp_1 = __importDefault(require("sharp"));
const app = (0, express_1.default)();
const serverPort = 3000;
// folders
const projectFolder = process.cwd();
const publicFolder = path_1.default.join(projectFolder, 'public');
const bigImagesFolder = path_1.default.join(publicFolder, 'full'); // original images
const smallImagesFolder = path_1.default.join(publicFolder, 'thumbs'); // cached resized images
// make sure thumbs folder exists
async function makeSmallImagesFolder() {
    await promises_1.default.mkdir(smallImagesFolder, { recursive: true });
}
// check if a file exists
async function doesFileExist(filePath) {
    try {
        await promises_1.default.access(filePath);
        return true;
    }
    catch {
        return false;
    }
}
// (optional helper) try common image extensions so you don't get stuck on only ".jpg"
async function findSourcePath(baseName) {
    const tryExts = ['.jpg', '.jpeg', '.png', '.JPG', '.JPEG', '.PNG'];
    for (const ext of tryExts) {
        const p = path_1.default.join(bigImagesFolder, baseName + ext);
        if (await doesFileExist(p)) {
            return p;
        }
    }
    return null;
}
// GET /api/images?filename=image&width=400&height=300
app.get('/api/images', async (req, res) => {
    // read query values in a very simple way
    let fileName = '';
    let widthText = '';
    let heightText = '';
    if (req.query.filename)
        fileName = String(req.query.filename);
    if (req.query.width)
        widthText = String(req.query.width);
    if (req.query.height)
        heightText = String(req.query.height);
    // basic validation
    if (fileName === '') {
        res.status(400).json({ error: 'please provide filename (without extension)' });
        return;
    }
    if (widthText === '' || heightText === '') {
        res.status(400).json({ error: 'please provide both width and height' });
        return;
    }
    const widthNumber = Number(widthText);
    const heightNumber = Number(heightText);
    if (!Number.isInteger(widthNumber) || widthNumber <= 0) {
        res.status(400).json({ error: 'width must be a positive whole number' });
        return;
    }
    if (!Number.isInteger(heightNumber) || heightNumber <= 0) {
        res.status(400).json({ error: 'height must be a positive whole number' });
        return;
    }
    try {
        // ensure cache folder exists
        await makeSmallImagesFolder();
        // cache file name like: image_w400_h300.jpg (always .jpg output)
        const smallFileName = fileName + '_w' + widthNumber + '_h' + heightNumber + '.jpg';
        const smallFilePath = path_1.default.join(smallImagesFolder, smallFileName);
        // DEBUG: where will the resized file go?
        console.log('DEBUG small path:', smallFilePath);
        // if we already resized this image, return it
        const alreadyMade = await doesFileExist(smallFilePath);
        if (alreadyMade) {
            console.log('DEBUG cache hit -> sending:', smallFilePath);
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
            res.type('jpg').sendFile(path_1.default.resolve(smallFilePath));
            return;
        }
        // find a real source image (accept .jpg/.jpeg/.png)
        const bigFilePath = await findSourcePath(fileName);
        // DEBUG: what source path are we trying?
        console.log('DEBUG big path:', bigFilePath);
        if (!bigFilePath) {
            res.status(404).json({ error: 'source image not found (.jpg/.jpeg/.png): ' + fileName });
            return;
        }
        // resize and save to cache
        await (0, sharp_1.default)(bigFilePath)
            .resize(widthNumber, heightNumber, { fit: 'cover' })
            .jpeg({ quality: 85 })
            .toFile(smallFilePath);
        // DEBUG: confirm save
        console.log('DEBUG saved ->', smallFilePath);
        // send the new image
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        res.type('jpg').sendFile(path_1.default.resolve(smallFilePath));
    }
    catch (err) {
        console.error('DEBUG error while processing:', err);
        res.status(500).json({ error: 'something went wrong while processing the image' });
    }
});
// home page
app.get('/', (_req, res) => {
    const msg = 'Image API is running (no placeholder)\n' +
        'Use:\n' +
        '  /api/images?filename=<name>&width=<w>&height=<h>\n' +
        'Put source images in public\\full (example: image.jpg)\n' +
        'Resized images will be saved to public\\thumbs\n';
    res.type('text').send(msg);
});
// start server
app.listen(serverPort, () => {
    console.log('Server running at http://localhost:' + serverPort);
    console.log('Project folder:', projectFolder);
    console.log('Big images:', bigImagesFolder);
    console.log('Small images:', smallImagesFolder);
});
