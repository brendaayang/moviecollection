/**
 * Removes black/dark borders: makes near-black pixels and transparent pixels
 * use white (255,255,255) for RGB so they don't composite as a black edge.
 */
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const publicDir = path.join(root, "public");

const files = process.argv.slice(2).length
  ? process.argv.slice(2)
  : ["rabbit-lamp.png", "teapot.png", "tea-cup.png", "coffee-cup.png"];

for (const filename of files) {
  const input = path.join(publicDir, filename);
  const image = sharp(input);
  const { data, info } = await image.raw().ensureAlpha().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;

  for (let i = 0; i < data.length; i += channels) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const a = data[i + 3];
    // Transparent or near-transparent pixels with dark RGB show as black border; fix to clean transparent
    if (a === 0 && (r < 250 || g < 250 || b < 250)) {
      data[i] = 255;
      data[i + 1] = 255;
      data[i + 2] = 255;
      data[i + 3] = 0;
    } else if (a < 128 && r < 20 && g < 20 && b < 20) {
      data[i] = 255;
      data[i + 1] = 255;
      data[i + 2] = 255;
      data[i + 3] = 0;
    }
  }

  await sharp(data, { raw: { width, height, channels } })
    .png()
    .toFile(input);
  console.log("Done:", filename);
}
