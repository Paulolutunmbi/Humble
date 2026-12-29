// Generates responsive images in public/images from the originals in images-src.
// Run with `npm run images` after adding or replacing an original.
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const OUT = "public/images";
const WIDTHS = [640, 1080, 1600];
const shots = ["nomi", "cryptovault", "glimpse", "aminatstudio", "velocitygarage", "bookdiverse"];

await mkdir(OUT, { recursive: true });

async function write(image, name, widths) {
  await Promise.all(
    widths.flatMap((width) => {
      const resized = image.clone().resize({ width });
      return [
        resized.clone().avif({ quality: 55 }).toFile(`${OUT}/${name}-${width}.avif`),
        resized.clone().webp({ quality: 78 }).toFile(`${OUT}/${name}-${width}.webp`),
      ];
    }),
  );
}

async function processShot(name) {
  const source = sharp(`images-src/${name}.png`);
  const { width, height } = await source.metadata();
  // Trim the browser edge, scrollbar and OS border left in the captures, then settle on 16:8.
  const w = width - 24;
  const h = Math.min(height - 20, Math.round(w / 2));
  const trimmed = await source
    .extract({ left: 0, top: 10, width: w, height: h })
    .flatten({ background: "#ffffff" })
    .toBuffer();
  await write(sharp(trimmed), name, WIDTHS);
}

await Promise.all(shots.map(processShot));

// Portrait: 4:5 crop, black and white.
const portrait = await sharp("images-src/portrait.jpg")
  .extract({ left: 212, top: 190, width: 1000, height: 1250 })
  .grayscale()
  .toBuffer();
await write(sharp(portrait), "portrait", [480, 960]);
