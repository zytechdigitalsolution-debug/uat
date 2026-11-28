// Generates favicon, app icons and the Open Graph image from the files in /brand.
// Run with: npm run icons   (re-run whenever the brand files change)
import { copyFile, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const brand = (f) => path.join(root, "brand", f);
const out = (...p) => path.join(root, ...p);

// 1. Copy logos to /public so pages can reference them.
for (const f of ["zytech-logo.svg", "zytech-logo-white.svg", "zytech-mark.svg"]) {
  await copyFile(brand(f), out("public", f));
}

const mark = await readFile(brand("zytech-mark.svg"));
const png = (size) => sharp(mark, { density: 384 }).resize(size, size).png().toBuffer();

// 2. App Router icon files (Next.js wires these into <head> automatically).
await copyFile(brand("zytech-mark.svg"), out("app", "icon.svg"));
await writeFile(out("app", "apple-icon.png"), await png(180));
await writeFile(out("public", "icon-192.png"), await png(192));
await writeFile(out("public", "icon-512.png"), await png(512));

// 3. favicon.ico containing 16, 32 and 48 px PNG images.
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map(png));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const entries = sizes.map((size, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(size, 0);
  e.writeUInt8(size, 1);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(images[i].length, 8);
  e.writeUInt32LE(offset, 12);
  offset += images[i].length;
  return e;
});
await writeFile(out("app", "favicon.ico"), Buffer.concat([header, ...entries, ...images]));

// 4. Open Graph / Twitter image, 1200x630.
const logoWhite = await sharp(await readFile(brand("zytech-logo-white.svg")), { density: 300 })
  .resize({ width: 420 })
  .png()
  .toBuffer();
const bg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0E2A33"/><stop offset="1" stop-color="#16394A"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect x="0" y="0" width="400" height="10" fill="#5AA2F0"/>
  <rect x="400" y="0" width="400" height="10" fill="#FF8A5B"/>
  <rect x="800" y="0" width="400" height="10" fill="#4CC38A"/>
  <text x="80" y="330" font-family="Poppins, 'Segoe UI', Arial, sans-serif" font-size="96" font-weight="700">
    <tspan fill="#5AA2F0">Find.</tspan><tspan fill="#FF8A5B" dx="24">Fix.</tspan><tspan fill="#4CC38A" dx="24">Prove.</tspan>
  </text>
  <text x="80" y="420" font-family="Inter, 'Segoe UI', Arial, sans-serif" font-size="36" fill="#C9D6DA">Cyber security that ends with evidence, not just a report.</text>
  <text x="80" y="540" font-family="Inter, 'Segoe UI', Arial, sans-serif" font-size="28" fill="#C9D6DA">Security as a Service for growing businesses in India</text>
</svg>`;
await sharp(Buffer.from(bg))
  .composite([{ input: logoWhite, top: 90, left: 80 }])
  .png()
  .toFile(out("app", "opengraph-image.png"));
await copyFile(out("app", "opengraph-image.png"), out("app", "twitter-image.png"));

console.log("Icons and Open Graph image generated.");
