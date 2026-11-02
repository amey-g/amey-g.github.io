// Turns the generated illustrations in art/ into transparent, trimmed WebP layers in public/scene/.
// Usage: node scripts/cutout.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const SRC = "art";
const OUT = "public/scene";

// width is the output width at 2x density; holes are extra flood-fill seeds (source pixel coords)
// for enclosed background areas such as the inside of the mug handle.
const cutouts = {
  "amey-character": { width: 640 },
  desk: { width: 1800 },
  laptop: { width: 520 },
  board: { width: 760 },
  cube: { width: 220 },
  sketchbook: { width: 400 },
  football: { width: 260 },
  mug: { width: 220, holes: [[800, 560]] },
  lamp: { width: 360 },
  "cricket-bat": { width: 200 },
  momos: { width: 300 },
  "chole-bhature": { width: 320 },
  camera: { width: 300 },
  "quiz-buzzer": { width: 220 },
  cards: { width: 200 },
  "contrib-frame": { width: 440, holes: [[640, 64]] },
};

const views = ["pittsburgh", "pune", "bangalore", "pilani", "delhi"].flatMap((place) => [
  `view-${place}-day`,
  `view-${place}-night`,
]);

const isBackground = (r, g, b) =>
  r >= 226 && g >= 226 && b >= 222 && Math.max(r, g, b) - Math.min(r, g, b) <= 28;

async function cutout(name, { width, holes = [] }) {
  const { data, info } = await sharp(`${SRC}/${name}.jpg`)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const removed = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const seed = (x, y) => {
    const i = y * w + x;
    if (removed[i]) return;
    const p = i * 4;
    if (!isBackground(data[p], data[p + 1], data[p + 2])) return;
    removed[i] = 1;
    queue[tail++] = i;
  };

  for (let x = 0; x < w; x++) {
    seed(x, 0);
    seed(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    seed(0, y);
    seed(w - 1, y);
  }
  for (const [x, y] of holes) seed(x, y);
  while (head < tail) {
    const i = queue[head++];
    const x = i % w;
    const y = (i - x) / w;
    if (x > 0) seed(x - 1, y);
    if (x < w - 1) seed(x + 1, y);
    if (y > 0) seed(x, y - 1);
    if (y < h - 1) seed(x, y + 1);
  }

  // Feather the two-pixel band of light anti-aliased pixels around the cutout and
  // remove the white matte from their colour so no halo shows on dark backgrounds.
  for (let ring = 1; ring <= 2; ring++) {
    const band = [];
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        if (removed[i]) continue;
        if (removed[i - 1] === ring || removed[i + 1] === ring || removed[i - w] === ring || removed[i + w] === ring) {
          band.push(i);
        }
      }
    }
    for (const i of band) {
      removed[i] = ring + 1;
      const p = i * 4;
      const lum = 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2];
      if (lum <= 150) continue;
      const a = Math.max(0, Math.min(1, (255 - lum) / 105));
      for (let c = 0; c < 3; c++) {
        data[p + c] = a > 0 ? Math.max(0, Math.min(255, Math.round((data[p + c] - 255 * (1 - a)) / a))) : 0;
      }
      data[p + 3] = Math.round(a * 255);
    }
  }

  let minX = w;
  let minY = h;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const p = i * 4;
      if (removed[i] === 1) {
        data[p + 3] = 0;
        continue;
      }
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }

  const pad = 2;
  const left = Math.max(0, minX - pad);
  const top = Math.max(0, minY - pad);
  const cropW = Math.min(w, maxX + pad + 1) - left;
  const cropH = Math.min(h, maxY + pad + 1) - top;

  const out = await sharp(data, { raw: { width: w, height: h, channels: 4 } })
    .extract({ left, top, width: cropW, height: cropH })
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 88, alphaQuality: 95 })
    .toFile(`${OUT}/${name}.webp`);
  console.log(`${name}.webp ${out.width}x${out.height}`);
}

await mkdir(OUT, { recursive: true });
for (const [name, opts] of Object.entries(cutouts)) await cutout(name, opts);
for (const name of views) {
  const out = await sharp(`${SRC}/${name}.jpg`)
    .resize({ width: 800 })
    .webp({ quality: 82 })
    .toFile(`${OUT}/${name}.webp`);
  console.log(`${name}.webp ${out.width}x${out.height}`);
}
