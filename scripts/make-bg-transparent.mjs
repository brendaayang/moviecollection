/**
 * Makes background pixels transparent so images have no dark border on light mode.
 * Replaces: (1) pixels close to #1a202c, (2) black/dark pixels.
 */
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const publicDir = path.join(root, "public");

const TARGET_R = 26, TARGET_G = 32, TARGET_B = 44;
const TOLERANCE = 25; // treat pixels within this distance of target as background

const files = process.argv.slice(2).length
  ? process.argv.slice(2)
  : ["rabbit-lamp.png", "teapot.png", "tea-cup.png", "coffee-cup.png"];

function isBackground(pr, pg, pb) {
  const dr = Math.abs(pr - TARGET_R);
  const dg = Math.abs(pg - TARGET_G);
  const db = Math.abs(pb - TARGET_B);
  if (dr <= TOLERANCE && dg <= TOLERANCE && db <= TOLERANCE) return true;
  if (pr < 35 && pg < 35 && pb < 35) return true; // black/dark
  return false;
}

for (const filename of files) {
  const input = path.join(publicDir, filename);
  const image = sharp(input);
  const { data, info } = await image.raw().ensureAlpha().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;

  for (let i = 0; i < data.length; i += channels) {
    const pr = data[i];
    const pg = data[i + 1];
    const pb = data[i + 2];
    if (isBackground(pr, pg, pb)) {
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
