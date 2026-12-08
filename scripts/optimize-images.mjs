// Re-encode the full-resolution originals in assets-src/images into web-sized
// files in public/images. next/image then serves AVIF/WebP at the right width.
// Run with: node scripts/optimize-images.mjs
import { mkdir, readdir, rm, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "assets-src/images";
const OUT = "public/images";

// Longest-edge limits per folder.
const LIMITS = {
  leads: 900,
  sponsors: 800,
  branding: 1200,
  default: 2400,
};

// Folders whose images need transparency (keep PNG / lossless WebP).
const KEEP_ALPHA = new Set(["sponsors", "branding"]);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else if (/\.(png|jpe?g|webp)$/i.test(entry.name)) yield p;
  }
}

await rm(OUT, { recursive: true, force: true });
let before = 0;
let after = 0;
for await (const file of walk(SRC)) {
  const rel = path.relative(SRC, file);
  const folder = rel.split(path.sep)[0];
  const limit = LIMITS[folder] ?? LIMITS.default;
  const base = rel.replace(/\.[^.]+$/, "").toLowerCase().replace(/[\s_]+/g, "-");
  const img = sharp(file).rotate().resize({ width: limit, height: limit, fit: "inside", withoutEnlargement: true });
  const meta = await sharp(file).metadata();
  let outRel;
  if (KEEP_ALPHA.has(folder) && meta.hasAlpha) {
    outRel = `${base}.png`;
    await mkdir(path.dirname(path.join(OUT, outRel)), { recursive: true });
    await img.png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(path.join(OUT, outRel));
  } else {
    outRel = `${base}.jpg`;
    await mkdir(path.dirname(path.join(OUT, outRel)), { recursive: true });
    await img.flatten({ background: "#121212" }).jpeg({ quality: 84, mozjpeg: true }).toFile(path.join(OUT, outRel));
  }
  // Sponsor logos get two dark-site versions, both with near-white backgrounds
  // knocked out: "-color" keeps the brand colours, "-mono" turns every pixel
  // light grey (for logos whose black lettering would vanish on dark).
  if (folder === "sponsors") {
    const { data, info } = await sharp(file)
      .rotate()
      .resize({ width: limit, height: limit, fit: "inside", withoutEnlargement: true })
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    for (let p = 0; p < data.length; p += 4) {
      if (Math.min(data[p], data[p + 1], data[p + 2]) > 235) data[p + 3] = 0;
    }
    await sharp(Buffer.from(data), { raw: info }).trim().png({ compressionLevel: 9 }).toFile(path.join(OUT, `${base}-color.png`));
    for (let p = 0; p < data.length; p += 4) data[p] = data[p + 1] = data[p + 2] = 237;
    await sharp(data, { raw: info }).trim().png({ compressionLevel: 9 }).toFile(path.join(OUT, `${base}-mono.png`));
  }
  const a = (await stat(file)).size;
  const b = (await stat(path.join(OUT, outRel))).size;
  before += a;
  after += b;
  console.log(`${(a / 1e6).toFixed(1).padStart(6)} MB → ${(b / 1e3).toFixed(0).padStart(5)} KB  ${outRel}`);
}
console.log(`\nTotal: ${(before / 1e6).toFixed(1)} MB → ${(after / 1e6).toFixed(2)} MB`);
