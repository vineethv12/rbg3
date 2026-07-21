import sharp from "sharp";
import { readdir, stat, mkdir } from "fs/promises";
import { existsSync } from "fs";
import path from "path";

const IMAGES_DIR = "public/images";
const QUALITY = 80;
const MAX_PX = 1400;

// Extensions to convert
const CONVERT_EXTS = new Set([".png"]);
// Extensions to re-compress in-place as webp (skip if already webp)
const ALSO_JPEG = new Set([".jpg", ".jpeg"]);

// Skip these paths (already small icons, logos, etc.)
const SKIP_DIRS = new Set(["icons"]);

let converted = 0;
let skipped = 0;
let saved = 0;

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) await walk(full);
    } else {
      await processFile(full);
    }
  }
}

async function processFile(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (!CONVERT_EXTS.has(ext) && !ALSO_JPEG.has(ext)) return;

  const webpPath = filePath.replace(/\.(png|jpe?g)$/i, ".webp");

  // Skip if webp already exists and is newer
  if (existsSync(webpPath)) {
    const srcStat = await stat(filePath);
    const dstStat = await stat(webpPath);
    if (dstStat.mtimeMs >= srcStat.mtimeMs) {
      skipped++;
      return;
    }
  }

  try {
    const img = sharp(filePath);
    const meta = await img.metadata();

    let pipeline = img;
    if ((meta.width || 0) > MAX_PX || (meta.height || 0) > MAX_PX) {
      pipeline = pipeline.resize(MAX_PX, MAX_PX, { fit: "inside", withoutEnlargement: true });
    }

    const before = (await stat(filePath)).size;
    await pipeline.webp({ quality: QUALITY }).toFile(webpPath);
    const after = (await stat(webpPath)).size;

    const saving = before - after;
    saved += saving;
    converted++;
    console.log(`✓ ${path.relative("public", filePath)} → .webp  ${(before/1024).toFixed(0)}KB → ${(after/1024).toFixed(0)}KB  (−${(saving/1024).toFixed(0)}KB)`);
  } catch (e) {
    console.error(`✗ ${filePath}: ${e.message}`);
  }
}

console.log("Starting image compression…\n");
await walk(IMAGES_DIR);
console.log(`\nDone: ${converted} converted, ${skipped} skipped.`);
console.log(`Total saved: ${(saved / 1024 / 1024).toFixed(1)} MB`);
