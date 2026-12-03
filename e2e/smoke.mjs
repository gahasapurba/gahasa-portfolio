// Uji asap UI: 4 matriks (Web/Mobile × Terang/Gelap).
// Pakai: npx vite preview --port 4173 & lalu node e2e/smoke.mjs [URL]  (default http://localhost:4173)
// Screenshot disimpan ke e2e/out/ (diabaikan Git).
import { chromium, devices } from 'playwright';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const BASE = process.argv[2] || 'http://localhost:4173';
const OUT = fileURLToPath(new URL('./out/', import.meta.url));
mkdirSync(OUT, { recursive: true });

const matrices = [
  { name: 'web-light', theme: 'light', ctx: { viewport: { width: 1366, height: 900 } } },
  { name: 'web-dark', theme: 'dark', ctx: { viewport: { width: 1366, height: 900 } } },
  { name: 'mobile-light', theme: 'light', ctx: { ...devices['iPhone 15 Pro Max'], viewport: { width: 440, height: 956 } } },
  { name: 'mobile-dark', theme: 'dark', ctx: { ...devices['iPhone 15 Pro Max'], viewport: { width: 440, height: 956 } } },
];

let failures = 0;
const check = (ok, label) => { console.log(`${ok ? 'LULUS' : 'GAGAL'}  ${label}`); if (!ok) failures++; };

const browser = await chromium.launch();
for (const m of matrices) {
  const context = await browser.newContext({ ...m.ctx, colorScheme: m.theme });
  await context.addInitScript((t) => { try { localStorage.setItem('gahasa_theme', t); } catch { /* penyimpanan diblokir */ } }, m.theme);
  const page = await context.newPage();
  const errors = [];
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('requestfailed', (r) => errors.push(`request gagal: ${r.url()}`));
  page.on('response', (r) => { if (r.status() >= 400) errors.push(`HTTP ${r.status()}: ${r.url()}`); });

  await page.goto(BASE, { waitUntil: 'networkidle' });
  const p = `[${m.name}]`;

  check((await page.getAttribute('html', 'data-theme')) === m.theme, `${p} tema ${m.theme} aktif`);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check(overflow <= 0, `${p} tanpa scroll horizontal (selisih ${overflow}px)`);

  // Elemen yang keluar dari layar (teks/kotak terpotong)
  const offscreen = await page.evaluate(() => [...document.querySelectorAll('main *, footer *, nav *')]
    .filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && (r.right > window.innerWidth + 1 || r.left < -1); })
    .filter((el) => getComputedStyle(el).position !== 'fixed')
    // Abaikan elemen yang dipotong induknya (overflow hidden/clip) yang masih di dalam layar.
    .filter((el) => {
      for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
        const o = getComputedStyle(a).overflowX;
        if (o === 'hidden' || o === 'clip') { const r = a.getBoundingClientRect(); if (r.right <= window.innerWidth + 1 && r.left >= -1) return false; }
      }
      return true;
    })
    .slice(0, 5).map((el) => `${el.tagName}.${el.className}`));
  check(offscreen.length === 0, `${p} tidak ada elemen melewati tepi layar ${offscreen.join(', ')}`);

  const badLinks = await page.evaluate(() => [...document.querySelectorAll('a[href]')]
    .map((a) => a.getAttribute('href')).filter((h) => /localhost|127\.0\.0\.1/.test(h)));
  check(badLinks.length === 0, `${p} tidak ada link ke localhost ${badLinks.join(' ')}`);

  const imgs = await page.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src));
  check(imgs.length === 0, `${p} semua gambar termuat ${imgs.join(' ')}`);

  // Tab pengalaman
  await page.getByRole('tab', { name: /Leadership/ }).click();
  check(await page.getByText('Chairman (Ketua Umum)').isVisible(), `${p} tab Organisasi menampilkan data`);

  // Isi: Bapekkris tampil, tanpa klaim 'Verified', tanpa link proyek palsu ke profil GitHub
  check(await page.getByRole('heading', { name: 'Bapekkris Mandiri Official Web Portal' }).isVisible(), `${p} kartu Bapekkris tampil`);
  check((await page.getByText(/Verified/).count()) === 0, `${p} tidak ada klaim 'Verified'`);
  const profileOnly = await page.evaluate(() => [...document.querySelectorAll('#projects a[href]')].filter((a) => a.getAttribute('href') === 'https://github.com/gahasapurba').length);
  check(profileOnly === 0, `${p} kartu proyek tidak menautkan profil GitHub sebagai repo`);

  // Studi kasus bisa dibuka dan ditutup
  const cs = page.locator('#projects details.case-study').first();
  await cs.locator('summary').click();
  check(await cs.getByRole('heading', { name: 'Outcome' }).isVisible(), `${p} studi kasus terbuka`);
  await cs.locator('summary').click();
  check(!(await cs.getByRole('heading', { name: 'Outcome' }).isVisible()), `${p} studi kasus tertutup lagi`);

  // Filter proyek
  await page.getByRole('tab', { name: 'Tool & Utility', exact: true }).click();
  check(await page.getByText(/QuickDrop/).first().isVisible(), `${p} filter proyek berfungsi`);
  await page.getByRole('tab', { name: 'All', exact: true }).click();
  await page.getByRole('button', { name: /Show all \d+ projects/ }).click();
  check(await page.getByText(/QuickDrop/).first().isVisible(), `${p} tombol tampilkan semua proyek berfungsi`);

  // Menu ponsel
  if (m.name.startsWith('mobile')) {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.getByRole('button', { name: /navigation menu/i }).click();
    const drawer = page.locator('.mobile-drawer');
    check(await drawer.isVisible(), `${p} menu ponsel terbuka`);
    await drawer.getByRole('link', { name: /Projects/ }).click();
    check(!(await drawer.isVisible()), `${p} menu ponsel tertutup setelah memilih link`);
  }

  // Ganti tema bolak-balik
  const toggle = page.locator('nav button[title^="Switch to"]');
  await toggle.click();
  const flipped = await page.getAttribute('html', 'data-theme');
  await toggle.click();
  check(flipped !== m.theme && (await page.getAttribute('html', 'data-theme')) === m.theme, `${p} tombol tema berfungsi`);

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: `${OUT}${m.name}.png`, fullPage: true });
  check(errors.length === 0, `${p} tanpa error konsol/request ${errors.slice(0, 3).join(' | ')}`);
  await context.close();
}
await browser.close();
console.log(failures ? `\n${failures} cek GAGAL` : '\nSemua cek LULUS');
process.exit(failures ? 1 : 0);
