// Rekam DOM #root di beberapa keadaan untuk membuktikan refactor tidak mengubah tampilan.
// Pakai: node e2e/dom-snapshot.mjs <file-keluaran.json> [URL]
import { chromium } from 'playwright';
import { writeFileSync } from 'node:fs';

const [out, BASE = 'http://localhost:4173'] = process.argv.slice(2);
const browser = await chromium.launch();
const result = {};
for (const [name, viewport] of [['web', { width: 1366, height: 900 }], ['mobile', { width: 440, height: 956 }]]) {
  for (const theme of ['light', 'dark']) {
    const page = await browser.newPage({ viewport });
    await page.addInitScript((t) => localStorage.setItem('gahasa_theme', t), theme);
    await page.goto(BASE, { waitUntil: 'networkidle' });
    const snap = async () => page.evaluate(() => document.documentElement.getAttribute('data-theme') + document.getElementById('root').innerHTML);
    const k = `${name}-${theme}`;
    result[`${k}:awal`] = await snap();
    await page.getByRole('button', { name: /Organizational/ }).click();
    result[`${k}:tab-org`] = await snap();
    for (const cat of ['Fintech & Enterprise', 'Tool & Utility']) {
      await page.getByRole('button', { name: cat, exact: true }).click();
      result[`${k}:filter-${cat}`] = await snap();
    }
    if (name === 'mobile') {
      await page.getByRole('button', { name: /navigation menu/i }).click();
      result[`${k}:menu`] = await snap();
    }
    await page.close();
  }
}
await browser.close();
writeFileSync(out, JSON.stringify(result));
console.log(`${Object.keys(result).length} keadaan direkam ke ${out}`);
