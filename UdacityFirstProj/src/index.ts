import express from "express";
import path from "path";
import { resizeImage } from "./imageProcessor";

const app = express();
const port = Number(process.env.PORT) || 3000;

app.get("/api/images", async (req, res) => {
  const fileName = req.query.filename ? String(req.query.filename) : "";
  const widthText = req.query.width ? String(req.query.width) : "";
  const heightText = req.query.height ? String(req.query.height) : "";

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
    const outputPath = await resizeImage(fileName, width, height);
    res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    res.type("jpg").sendFile(path.resolve(outputPath));
  } catch (err: any) {
    if (err?.message?.includes("Source image not found")) {
      res.status(404).json({ error: `source image not found: ${fileName}.jpg (put it in public/full)` });
    } else {
      res.status(500).json({ error: "something went wrong while processing the image" });
    }
  }
});

app.get("/", (_req, res) => {
  const text =
    "Image API is running\n" +
    "Try:\n" +
    "  /api/images?filename=image&width=400&height=300\n" +
    "Put JPGs in public/full (example: image.jpg)\n" +
    "Resized images are saved in public/thumbs\n";
  res.type("text").send(text);
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });
}

export default app;
