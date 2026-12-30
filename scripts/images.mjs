// Generates responsive images in public/images from the originals in images-src.
// Run with `npm run images` after adding or replacing an original.
import { existsSync } from "node:fs";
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

// Portrait: 4:5 crop, original colours.
const portrait = await sharp("images-src/portrait.jpg")
  .extract({ left: 212, top: 190, width: 1000, height: 1250 })
  .toBuffer();
await write(sharp(portrait), "portrait", [480, 960]);

// Photos of people. The originals are kept out of Git, so skip any that aren't on this machine.
// sharp drops metadata, including location, unless told to keep it.
const photos = [
  { file: "siwesselfie.jpg", name: "siwes", widths: [240, 480] },
  { file: "teamwepay.jpg", name: "wepay-team", widths: [240, 480] },
  // Only empty wall is trimmed from the top. Everyone stays fully in frame.
  { file: "Acomsinauguration.jpg", name: "acoms", widths: [640, 1280], trimTop: 240 },
];

await Promise.all(
  photos.map(async ({ file, name, widths, trimTop = 0 }) => {
    const path = `new-photos/${file}`;
    if (!existsSync(path)) return;
    const upright = await sharp(path).rotate().toBuffer({ resolveWithObject: true });
    const { width, height } = upright.info;
    const image = await sharp(upright.data)
      .extract({ left: 0, top: trimTop, width, height: height - trimTop })
      .png()
      .toBuffer();
    await write(sharp(image), name, widths);
  }),
);
