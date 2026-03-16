import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const publicDir = path.join(root, "public");
const src = path.join(publicDir, "cups-source.png");

const image = sharp(src);
const meta = await image.metadata();
const { width = 0, height = 0 } = meta;
const half = Math.floor(width / 2);

// Left cup = Tea, Right cup = Coffee
await sharp(src)
  .extract({ left: 0, top: 0, width: half, height })
  .toFile(path.join(publicDir, "tea-cup.png"));
await sharp(src)
  .extract({ left: half, top: 0, width: width - half, height })
  .toFile(path.join(publicDir, "coffee-cup.png"));

console.log("Split: tea-cup.png (left), coffee-cup.png (right)");
