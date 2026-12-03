// Konversi gambar ke WebP dengan Chromium (Playwright), tanpa dependensi tambahan.
// Pakai: node scripts/optimize-images.mjs <input> <output.webp> <lebarMaks> [kualitas 0-1]
import { chromium } from 'playwright';
import { readFileSync, writeFileSync } from 'node:fs';
import { extname } from 'node:path';

const [input, output, maxW = '960', q = '0.82'] = process.argv.slice(2);
if (!input || !output) { console.error('Pakai: node scripts/optimize-images.mjs <input> <output.webp> <lebarMaks> [kualitas]'); process.exit(1); }
const mime = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' }[extname(input).toLowerCase()];
const src = `data:${mime};base64,${readFileSync(input).toString('base64')}`;

const browser = await chromium.launch();
const page = await browser.newPage();
const out = await page.evaluate(async ({ src, maxW, q }) => {
  const img = new Image(); img.src = src; await img.decode();
  const w = Math.min(maxW, img.naturalWidth), h = Math.round(img.naturalHeight * (w / img.naturalWidth));
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d'); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(img, 0, 0, w, h);
  return { data: c.toDataURL('image/webp', q).split(',')[1], w, h };
}, { src, maxW: Number(maxW), q: Number(q) });
await browser.close();
writeFileSync(output, Buffer.from(out.data, 'base64'));
console.log(`${output} ${out.w}x${out.h}`);
