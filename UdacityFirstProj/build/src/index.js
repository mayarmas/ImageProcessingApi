"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const imageProcessor_1 = require("./imageProcessor");
const app = (0, express_1.default)();
const port = Number(process.env.PORT) || 3000;
/**
 * GET /api/images?filename=image&width=400&height=300
 * - filename: name of JPG in public/full (without .jpg)
 * - width, height: positive integers
 */
app.get("/api/images", async (req, res) => {
    const fileName = req.query.filename ? String(req.query.filename) : "";
    const widthText = req.query.width ? String(req.query.width) : "";
    const heightText = req.query.height ? String(req.query.height) : "";
    // basic checks
    if (!fileName) {
        res.status(400).json({ error: "please provide filename (without extension)" });
        return;
    }
    if (!widthText || !heightText) {
        res.status(400).json({ error: "please provide both width and height" });
        return;
    }
    const width = Number(widthText);
    const height = Number(heightText);
    if (!Number.isInteger(width) || width <= 0) {
        res.status(400).json({ error: "width must be a positive whole number" });
        return;
    }
    if (!Number.isInteger(height) || height <= 0) {
        res.status(400).json({ error: "height must be a positive whole number" });
        return;
    }
    try {
        const outputPath = await (0, imageProcessor_1.resizeImage)(fileName, width, height);
        res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        res.type("jpg").sendFile(path_1.default.resolve(outputPath));
    }
    catch (err) {
        if (err?.message?.includes("Source image not found")) {
            res.status(404).json({ error: `source image not found: ${fileName}.jpg (put it in public/full)` });
        }
        else {
            res.status(500).json({ error: "something went wrong while processing the image" });
        }
    }
});
/** Simple home page */
app.get("/", (_req, res) => {
    const text = "Image API is running\n" +
        "Try:\n" +
        "  /api/images?filename=image&width=400&height=300\n" +
        "Put JPGs in public/full (example: image.jpg)\n" +
        "Resized images are saved in public/thumbs\n";
    res.type("text").send(text);
});
/** Start server when run directly (not during tests) */
if (require.main === module) {
    app.listen(port, () => {
        console.log(`Server running at http://localhost:${port}`);
    });
}
exports.default = app;
