/**
 * Fills transparent pixels with the given background color (default #1a202c).
 * Usage: node scripts/fill-bg-color.mjs [hex] [files...]
 */
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const publicDir = path.join(root, "public");

const args = process.argv.slice(2);
const hex = args[0] && args[0].startsWith("#") ? args[0] : "#1a202c";
const files = args[0] && args[0].startsWith("#") ? args.slice(1) : args;
const list = files.length ? files : ["rabbit-lamp.png", "teapot.png", "tea-cup.png", "coffee-cup.png"];

const r = parseInt(hex.slice(1, 3), 16);
const g = parseInt(hex.slice(3, 5), 16);
const b = parseInt(hex.slice(5, 7), 16);

for (const filename of list) {
  const input = path.join(publicDir, filename);
  const image = sharp(input);
  const { data, info } = await image.raw().ensureAlpha().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;

  for (let i = 0; i < data.length; i += channels) {
    const pr = data[i];
    const pg = data[i + 1];
    const pb = data[i + 2];
    const a = data[i + 3];
    const isTransparent = a < 255;
    const isBlackOrDark = pr < 30 && pg < 30 && pb < 30;
    if (isTransparent || isBlackOrDark) {
      data[i] = r;
      data[i + 1] = g;
      data[i + 2] = b;
      data[i + 3] = 255;
    }
  }

  await sharp(data, { raw: { width, height, channels } })
    .png()
    .toFile(input);
  console.log("Done:", filename);
}
