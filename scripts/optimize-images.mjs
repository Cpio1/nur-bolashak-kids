/**
 * Конвертирует JPG/PNG из public/images в WebP (рядом с оригиналом, макс. 1920px)
 * и печатает размеры — их удобно вставить в lib/site-config.ts (width/height).
 * Запуск: npm run images
 */
import { readdir, stat } from "node:fs/promises";
import { join, extname } from "node:path";
import sharp from "sharp";

const root = new URL("../public/images/", import.meta.url).pathname;

async function walk(dir) {
  for (const name of await readdir(dir)) {
    const full = join(dir, name);
    if ((await stat(full)).isDirectory()) { await walk(full); continue; }
    const ext = extname(name).toLowerCase();
    if (![".jpg", ".jpeg", ".png"].includes(ext)) continue;
    const outPath = full.slice(0, -ext.length) + ".webp";
    const info = await sharp(full).rotate().resize({ width: 1920, height: 1920, fit: "inside", withoutEnlargement: true }).webp({ quality: 80 }).toFile(outPath);
    console.log(`${outPath.replace(root, "/images/")}  width: ${info.width}, height: ${info.height}`);
  }
}
await walk(root);
