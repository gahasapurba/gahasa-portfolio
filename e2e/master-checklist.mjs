// Master checklist gahasapurba.com: semua skenario × 4 matriks.
// Web = Chromium 1366×900; Mobile = WebKit (mesin Safari) ukuran iPhone 17 Pro Max 440×956.
// Pakai: node e2e/master-checklist.mjs [URL]   (default https://gahasapurba.com; situs statis, tidak menulis data apa pun)
// Hasil: e2e/out/master-checklist.json + .csv, screenshot e2e/out/mc-<matriks>.png
import { chromium, webkit, devices } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const BASE = (process.argv[2] || 'https://gahasapurba.com').replace(/\/$/, '');
const IS_PROD = /gahasapurba\.com/.test(BASE);
const OUT = fileURLToPath(new URL('./out/', import.meta.url));
mkdirSync(OUT, { recursive: true });

const iphone = { ...devices['iPhone 15 Pro Max'], viewport: { width: 440, height: 956 }, screen: { width: 440, height: 956 } };
const android = { ...devices['Pixel 7'], viewport: { width: 440, height: 956 }, screen: { width: 440, height: 956 }, deviceScaleFactor: 3 };
// BROWSER (aturan pemilik 9 Des 2026: setiap perubahan diuji di Chrome dan Safari, web + ponsel, semua tema):
//   (kosong) = matriks lama: web Chromium, ponsel WebKit iPhone
//   chromium = web Chrome (Mac/Windows), ponsel Chromium mode Android
//   webkit   = web Safari (Mac), ponsel WebKit iPhone (iOS Safari)
//   android  = semua matriks Chromium; ponsel Chrome Android (sama dengan chromium, nama hasil berbeda)
const BROWSER = (process.env.BROWSER || '').toLowerCase();
if (BROWSER && !['chromium', 'webkit', 'android'].includes(BROWSER)) throw new Error(`BROWSER=${BROWSER}: pakai chromium, webkit, atau android`);
const webEngine = BROWSER === 'webkit' ? webkit : chromium;
const [mobileEngine, phone] = BROWSER === 'chromium' || BROWSER === 'android' ? [chromium, android] : [webkit, iphone];
const SUFFIX = BROWSER ? `-${BROWSER}` : '';
const MATRICES = [
  { key: 'web-light', label: 'Web Light', engine: webEngine, theme: 'light', ctx: { viewport: { width: 1366, height: 900 } } },
  { key: 'web-dark', label: 'Web Dark', engine: webEngine, theme: 'dark', ctx: { viewport: { width: 1366, height: 900 } } },
  { key: 'mobile-light', label: 'Mobile Light', engine: mobileEngine, theme: 'light', ctx: phone },
  { key: 'mobile-dark', label: 'Mobile Dark', engine: mobileEngine, theme: 'dark', ctx: phone },
];
console.log(`browser: web ${webEngine.name()}, ponsel ${mobileEngine.name()} (${phone === iphone ? 'iPhone' : 'Android'})`);
// Tunggu scroll halus selesai (posisi stabil 3 kali berturut-turut).
async function settle(page) {
  let last = -1, same = 0;
  for (let i = 0; i < 40 && same < 3; i++) {
    const y = await page.evaluate(() => scrollY);
    same = y === last ? same + 1 : 0; last = y;
    await page.waitForTimeout(100);
  }
}
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

/** Daftar skenario: id, area, skenario, hasil yang diharapkan, dan fungsi uji. */
const CASES = [];
const add = (id, area, scenario, expected, run, opts = {}) => CASES.push({ id, area, scenario, expected, run, ...opts });
const results = {}; // id -> { matrixKey: { status, note } }

const PASS = (note = '') => ({ status: 'LULUS', note });
const FAIL = (note) => ({ status: 'GAGAL', note });
const NA = (note) => ({ status: 'N/A', note });
const expectTrue = (ok, failNote, passNote = '') => (ok ? PASS(passNote) : FAIL(failNote));

// ---------- A. Halaman & SEO ----------
add('A01', 'Halaman & SEO', 'Buka halaman utama', 'HTTP 200, judul "Gahasa Purba — Software Engineer at Bank Mandiri"', async ({ page, nav }) =>
  expectTrue(nav.status() === 200 && (await page.title()) === 'Gahasa Purba — Software Engineer at Bank Mandiri', `status ${nav.status()}, judul "${await page.title()}"`));
add('A02', 'Halaman & SEO', 'Konsol & jaringan bersih selama seluruh uji', 'Tanpa error konsol, pelanggaran CSP, request gagal, atau HTTP ≥ 400', async () => null, { final: true });
add('A03', 'Halaman & SEO', 'Meta SEO di HTML', 'canonical, og:image, twitter:card, dan JSON-LD Person valid', async ({ page }) => {
  const r = await page.evaluate(() => {
    const m = (s) => document.querySelector(s)?.getAttribute('content') ?? document.querySelector(s)?.getAttribute('href');
    let ld = null; try { ld = JSON.parse(document.querySelector('script[type="application/ld+json"]')?.textContent ?? 'null'); } catch { /* tidak valid */ }
    return { canonical: m('link[rel=canonical]'), og: m('meta[property="og:image"]'), tw: m('meta[name="twitter:card"]'), ld: ld?.['@type'] };
  });
  return expectTrue(r.canonical === 'https://gahasapurba.com/' && r.og === 'https://gahasapurba.com/og-image.png' && r.tw === 'summary_large_image' && r.ld === 'Person', JSON.stringify(r));
});
add('A04', 'Halaman & SEO', 'Aset SEO tersedia', 'og-image.png, favicon.png, apple-touch-icon.png, robots.txt, sitemap.xml → 200', async ({ request }) => {
  const bad = [];
  for (const f of ['/og-image.png', '/favicon.png', '/apple-touch-icon.png', '/robots.txt', '/sitemap.xml']) {
    const r = await request.get(BASE + f); if (r.status() !== 200) bad.push(`${f} ${r.status()}`);
  }
  return expectTrue(!bad.length, bad.join(', '));
});
add('A05', 'Halaman & SEO', 'Buka URL yang tidak ada', 'HTTP 404 dengan halaman "This page doesn\'t exist" dan link kembali', async ({ browser }) => {
  if (!IS_PROD) return NA('vite preview tidak meniru 404 Netlify; diuji di produksi');
  // Context terpisah: 404 yang disengaja tidak boleh masuk ke cek A02.
  const ctx = await browser.newContext(); const p = await ctx.newPage();
  const r = await p.goto(`${BASE}/halaman-uji-tidak-ada`);
  const ok = r.status() === 404 && (await p.getByRole('heading', { name: /doesn't exist/ }).isVisible()) && (await p.getByRole('link', { name: /Back to/ }).getAttribute('href')) === '/';
  await ctx.close();
  return expectTrue(ok, `status ${r.status()}`);
});
add('A06', 'Halaman & SEO', 'Header keamanan', 'CSP self-only, X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy', async ({ nav }) => {
  const h = nav.headers();
  if (!IS_PROD) return expectTrue(/font-src 'self'/.test(h['content-security-policy'] ?? ''), 'CSP tidak dikirim preview', 'lokal: hanya CSP');
  const miss = ['content-security-policy', 'x-frame-options', 'x-content-type-options', 'referrer-policy', 'permissions-policy'].filter((k) => !h[k]);
  const csp = h['content-security-policy'] ?? '';
  return expectTrue(!miss.length && /script-src 'self'/.test(csp) && !/googleapis/.test(csp), `kurang: ${miss.join(', ')}`);
});

// ---------- B. Tema ----------
add('B01', 'Tema', 'Kunjungan pertama tanpa pilihan tersimpan', 'Tema mengikuti pengaturan OS (prefers-color-scheme)', async ({ browser, m }) => {
  const c = await browser.newContext({ ...m.ctx, colorScheme: m.theme }); const p = await c.newPage();
  await p.goto(BASE, { waitUntil: 'domcontentloaded' });
  const t = await p.getAttribute('html', 'data-theme'); await c.close();
  return expectTrue(t === m.theme, `data-theme=${t}`);
});
add('B02', 'Tema', 'Tombol tema diklik lalu halaman dimuat ulang', 'Tema berganti dan pilihan tetap setelah reload', async ({ browser, m }) => {
  // Browser terpisah tanpa init script, supaya pilihan yang tersimpan benar-benar dari klik.
  const other = m.theme === 'dark' ? 'light' : 'dark';
  const c = await browser.newContext({ ...m.ctx, colorScheme: m.theme }); const p = await c.newPage();
  await p.goto(BASE, { waitUntil: 'networkidle' });
  await p.locator('nav button[title^="Switch to"]').click();
  const flipped = await p.getAttribute('html', 'data-theme');
  await p.reload({ waitUntil: 'networkidle' });
  const after = await p.getAttribute('html', 'data-theme');
  await c.close();
  return expectTrue(flipped === other && after === other, `setelah klik ${flipped}, setelah reload ${after}`);
});
add('B03', 'Tema', 'Tanpa kilatan tema salah saat dimuat', 'data-theme sudah terpasang sebelum React berjalan (theme-init.js)', async ({ browser, m }) => {
  // Browser terpisah: request JS yang sengaja digagalkan tidak boleh masuk ke cek A02.
  const c = await browser.newContext({ ...m.ctx, colorScheme: m.theme === 'dark' ? 'light' : 'dark' });
  await c.addInitScript((t) => localStorage.setItem('gahasa_theme', t), m.theme);
  const p = await c.newPage();
  await p.route('**/assets/*.js', (r) => r.abort()); // tanpa React
  await p.goto(BASE, { waitUntil: 'domcontentloaded' }).catch(() => {});
  const t = await p.getAttribute('html', 'data-theme'); await c.close();
  return expectTrue(t === m.theme, `data-theme tanpa React = ${t}`);
});

// ---------- C. Navigasi ----------
add('C01', 'Navigasi', 'Tekan Tab pertama kali lalu Enter', 'Muncul "Skip to content" dan fokus pindah ke konten utama', async ({ page, m }) => {
  if (m.key.startsWith('mobile')) return NA('tidak ada keyboard fisik di ponsel');
  await page.evaluate(() => { scrollTo(0, 0); document.activeElement?.blur(); });
  // Safari (macOS) skips links on Tab unless "Press Tab to highlight each item" is on; Option+Tab is
  // how Safari users reach links, so the WebKit desktop run uses that.
  await page.keyboard.press(m.engine === webkit ? 'Alt+Tab' : 'Tab');
  const label = await page.evaluate(() => document.activeElement?.textContent?.trim());
  await page.keyboard.press('Enter');
  await settle(page);
  const hash = await page.evaluate(() => location.hash);
  return expectTrue(/skip/i.test(label ?? '') && hash === '#main', `fokus "${label}", hash ${hash}`);
});
add('C02', 'Navigasi', 'Klik menu Experience, Projects, Skills, Contact', 'Halaman bergulir ke bagian yang dipilih', async ({ page, m }) => {
  if (m.key.startsWith('mobile')) return NA('menu desktop disembunyikan; lihat C03');
  const bad = [];
  for (const [label, id] of [['Experience', 'experience'], ['Projects', 'projects'], ['Skills', 'skills'], ['Contact', 'contact']]) {
    await page.locator('.nav-links').getByRole('link', { name: label }).click();
    await settle(page);
    const top = await page.evaluate((i) => document.getElementById(i).getBoundingClientRect().top, id);
    if (top < -5 || top > 200) bad.push(`${label} top=${Math.round(top)}`);
  }
  return expectTrue(!bad.length, bad.join(', '));
});
add('C03', 'Navigasi', 'Menu ponsel: buka, Escape, pilih link', 'Drawer terbuka, Escape menutup, memilih link menutup dan bergulir', async ({ page, m }) => {
  if (m.key.startsWith('web')) return NA('drawer hanya di layar ≤ 860 px');
  await page.evaluate(() => scrollTo(0, 0));
  const btn = page.getByRole('button', { name: /navigation menu/i });
  const drawer = page.locator('#mobile-drawer');
  await btn.click(); const opened = await drawer.isVisible() && (await btn.getAttribute('aria-expanded')) === 'true';
  await page.keyboard.press('Escape'); const escClosed = !(await drawer.isVisible());
  await btn.click(); await drawer.getByRole('link', { name: 'Skills' }).click(); await settle(page);
  const closed = !(await drawer.isVisible());
  const top = await page.evaluate(() => document.getElementById('skills').getBoundingClientRect().top);
  return expectTrue(opened && escClosed && closed && top < 200, `buka ${opened}, esc ${escClosed}, tutup ${closed}, top ${Math.round(top)}`);
});
add('C04', 'Navigasi', 'Klik logo/nama di navbar', 'Kembali ke atas halaman', async ({ page }) => {
  await page.evaluate(() => scrollTo(0, 2000));
  await page.locator('nav a.brand').click(); await settle(page);
  const y = await page.evaluate(() => scrollY);
  return expectTrue(y < 50, `scrollY ${y}`);
});
add('C05', 'Navigasi', 'Tombol Resume', 'Membuka /resume.pdf di tab baru; file PDF tersedia (200)', async ({ page, request, m }) => {
  const a = m.key.startsWith('mobile') ? page.locator('.drawer-actions a', { hasText: 'Resume' }) : page.locator('a.nav-resume');
  if (m.key.startsWith('mobile')) { await page.evaluate(() => scrollTo(0, 0)); await page.getByRole('button', { name: /navigation menu/i }).click(); }
  const href = await a.getAttribute('href'); const target = await a.getAttribute('target');
  if (m.key.startsWith('mobile')) await page.keyboard.press('Escape');
  const r = await request.head(BASE + href);
  return expectTrue(href === '/resume.pdf' && target === '_blank' && r.status() === 200 && /pdf/.test(r.headers()['content-type'] ?? ''), `${href} ${target} ${r.status()} ${r.headers()['content-type']}`);
});

// ---------- D. Hero ----------
add('D01', 'Hero', 'Tampilan hero', 'Avatar termuat, h1 tampil, 4 statistik', async ({ page }) => {
  const avatar = await page.locator('.hero-avatar').evaluate((i) => i.complete && i.naturalWidth > 0);
  const h1 = await page.locator('h1').count();
  const stats = await page.locator('#top .facts > li').count();
  return expectTrue(avatar && h1 === 1 && stats >= 4, `avatar ${avatar}, h1 ${h1}, stat ${stats}`);
});
add('D02', 'Hero', 'Klik "View projects"', 'Bergulir ke bagian Projects', async ({ page }) => {
  await page.evaluate(() => scrollTo(0, 0));
  await page.getByRole('link', { name: /View projects/ }).click(); await settle(page);
  const top = await page.evaluate(() => document.getElementById('projects').getBoundingClientRect().top);
  return expectTrue(top > -5 && top < 200, `top ${Math.round(top)}`);
});
add('D03', 'Hero', 'Tombol "Download resume" dan "WhatsApp"', 'Menuju /resume.pdf dan api.whatsapp.com dengan nomor pemilik, tab baru', async ({ page }) => {
  const r = await page.locator('#top').evaluate((h) => [...h.querySelectorAll('a.btn')].map((a) => [a.textContent.trim(), a.getAttribute('href'), a.target]));
  const resume = r.find(([t]) => /resume/i.test(t)); const wa = r.find(([t]) => /WhatsApp/.test(t));
  return expectTrue(resume?.[1] === '/resume.pdf' && /api\.whatsapp\.com\/send\?phone=628116120030/.test(wa?.[1] ?? '') && wa?.[2] === '_blank', JSON.stringify(r));
});

// ---------- E. Pengalaman ----------
add('E01', 'Pengalaman', 'Tab Professional (bawaan)', '8 pengalaman kerja, posisi IT AI & Automation (Bank Mandiri) paling atas', async ({ page }) => {
  const items = page.locator('#experience-panel li.exp, #experience-panel > ul > li');
  const n = await items.count(); const first = await items.first().textContent();
  return expectTrue(n === 8 && /AI & Automation/.test(first ?? '') && /Bank Mandiri/.test(first ?? ''), `jumlah ${n}`);
});
add('E02', 'Pengalaman', 'Klik tab Leadership', '4 pengalaman organisasi, termasuk CNT dan Chairman KPU', async ({ page }) => {
  await page.getByRole('tab', { name: /Leadership/ }).click();
  const n = await page.locator('#experience-panel > ul > li').count();
  const txt = await page.locator('#experience-panel').textContent();
  await page.getByRole('tab', { name: /Professional/ }).click();
  return expectTrue(n === 4 && /Culture Network Team/.test(txt) && /Chairman/.test(txt), `jumlah ${n}`);
});
add('E03', 'Pengalaman', 'Navigasi keyboard tab (→, Home, End)', 'Pilihan tab berpindah dan aria-selected mengikuti', async ({ page, m }) => {
  if (m.key.startsWith('mobile')) return NA('tidak ada keyboard fisik di ponsel');
  const tabs = page.locator('#experience [role=tab]');
  await tabs.first().focus(); await page.keyboard.press('ArrowRight');
  const afterRight = await tabs.nth(1).getAttribute('aria-selected');
  await page.keyboard.press('Home'); const afterHome = await tabs.first().getAttribute('aria-selected');
  await page.keyboard.press('End'); const afterEnd = await tabs.last().getAttribute('aria-selected');
  await page.keyboard.press('Home');
  return expectTrue(afterRight === 'true' && afterHome === 'true' && afterEnd === 'true', `→ ${afterRight}, Home ${afterHome}, End ${afterEnd}`);
});

// ---------- F. Proyek ----------
add('F01', 'Proyek', 'Filter "All" (bawaan)', 'Menampilkan proyek unggulan dan tombol "Show all 14 projects"', async ({ page, data }) => {
  const n = await page.locator('#projects-panel li.project').count();
  const btn = await page.getByRole('button', { name: `Show all ${data.total} projects` }).isVisible();
  return expectTrue(n === data.featured && btn, `tampil ${n}/${data.featured}, tombol ${btn}`);
});
add('F02', 'Proyek', 'Klik "Show all 14 projects"', 'Semua 14 proyek tampil', async ({ page, data }) => {
  await page.getByRole('button', { name: /Show all \d+ projects/ }).click();
  const n = await page.locator('#projects-panel li.project').count();
  return expectTrue(n === data.total, `tampil ${n}`);
});
add('F03', 'Proyek', 'Setiap filter kategori', 'Hanya proyek kategori itu yang tampil, jumlah sesuai data', async ({ page, data }) => {
  const bad = [];
  for (const [cat, count] of Object.entries(data.byCategory)) {
    await page.getByRole('tab', { name: cat, exact: true }).click();
    const cats = await page.locator('#projects-panel .project-cat').allTextContents();
    if (cats.length !== count || cats.some((c) => c !== cat)) bad.push(`${cat}: ${cats.length}/${count}`);
  }
  await page.getByRole('tab', { name: 'All', exact: true }).click();
  return expectTrue(!bad.length, bad.join(', '));
});
add('F04', 'Proyek', 'Gambar proyek', 'Semua gambar WebP termuat, lazy-load, punya alt', async ({ page }) => {
  await page.getByRole('button', { name: /Show all \d+ projects/ }).click().catch(() => {});
  const imgs = page.locator('#projects img');
  const n = await imgs.count();
  for (let i = 0; i < n; i++) await imgs.nth(i).scrollIntoViewIfNeeded();
  // Lazy images on a slow (WebKit) run can need more than a fixed pause: wait until all are decoded.
  await page.waitForFunction(() => [...document.querySelectorAll('#projects img')].every((i) => i.complete && i.naturalWidth > 0), null, { timeout: 8000 }).catch(() => {});
  const bad = await imgs.evaluateAll((list) => list.filter((i) => !(i.complete && i.naturalWidth > 0) || !/\.webp$/.test(i.src) || i.loading !== 'lazy' || !i.alt).map((i) => i.src.split('/').pop()));
  return expectTrue(n >= 8 && !bad.length, `bermasalah: ${bad.join(', ')} (total ${n})`, `${n} gambar`);
});
add('F05', 'Proyek', 'Proyek internal Bank Mandiri', 'Tanpa link; label "Enterprise Internal"', async ({ page }) => {
  const card = page.locator('li.project', { hasText: 'Branch Performance Analytics Microservices' });
  return expectTrue((await card.locator('a').count()) === 0 && (await card.getByText('Enterprise Internal').isVisible()), 'ada link atau label salah');
});
add('F06', 'Proyek', 'Link proyek', 'Semua https, tab baru, rel noreferrer; "Live demo" bukan GitHub; tanpa link profil GitHub', async ({ page }) => {
  const links = await page.locator('#projects a.project-link').evaluateAll((as) => as.map((a) => ({ t: a.textContent, h: a.getAttribute('href'), tg: a.target, rel: a.rel })));
  const bad = links.filter((l) => !l.h.startsWith('https://') || l.tg !== '_blank' || !/noreferrer/.test(l.rel) || (/Live demo/.test(l.t) && /github\.com/.test(l.h)) || l.h === 'https://github.com/gahasapurba');
  return expectTrue(links.length > 0 && !bad.length, JSON.stringify(bad.slice(0, 3)), `${links.length} link`);
});
add('F07', 'Proyek', 'QuickDrop & Gahasa Finance', 'Hanya link Repository, tanpa demo (data pribadi pemilik)', async ({ page }) => {
  const bad = [];
  for (const name of ['QuickDrop', 'Gahasa Finance']) {
    const t = await page.locator('li.project', { hasText: name }).first().locator('a.project-link').textContent();
    if (!/Repository/.test(t ?? '')) bad.push(`${name}: ${t}`);
  }
  return expectTrue(!bad.length, bad.join(', '));
});
add('F08', 'Proyek', 'Buka & tutup "Case study" di 4 kartu', 'Problem/Approach/Outcome tampil saat dibuka dan hilang saat ditutup', async ({ page }) => {
  const d = page.locator('#projects details.case-study');
  const n = await d.count(); const bad = [];
  for (let i = 0; i < n; i++) {
    const s = d.nth(i).locator('summary');
    await s.scrollIntoViewIfNeeded(); await s.click();
    const open = await d.nth(i).getByRole('heading', { name: 'Outcome' }).isVisible();
    await s.click();
    const closed = !(await d.nth(i).getByRole('heading', { name: 'Outcome' }).isVisible());
    if (!open || !closed) bad.push(`#${i} buka ${open} tutup ${closed}`);
  }
  return expectTrue(n === 4 && !bad.length, `jumlah ${n}; ${bad.join(', ')}`);
});
add('F09', 'Proyek', 'Navigasi keyboard filter (→, End, Home)', 'Filter berpindah dan isi panel berubah', async ({ page, m }) => {
  if (m.key.startsWith('mobile')) return NA('tidak ada keyboard fisik di ponsel');
  const tabs = page.locator('#projects [role=tab]');
  await tabs.first().focus(); await page.keyboard.press('End');
  const endSel = await tabs.last().getAttribute('aria-selected');
  const cats = await page.locator('#projects-panel .project-cat').allTextContents();
  await page.keyboard.press('Home');
  const homeSel = await tabs.first().getAttribute('aria-selected');
  return expectTrue(endSel === 'true' && homeSel === 'true' && cats.every((c) => c === 'Tool & Utility'), `End ${endSel}, Home ${homeSel}, isi ${[...new Set(cats)]}`);
});

// ---------- G. Skill & pendidikan ----------
add('G01', 'Skill & Pendidikan', 'Bagian Skills', '3 kelompok skill, masing-masing berisi', async ({ page }) => {
  const groups = await page.locator('#skills').evaluate((s) => [...s.querySelectorAll('ul')].slice(0, 3).map((u) => u.children.length));
  return expectTrue(groups.length === 3 && groups.every((n) => n > 0), JSON.stringify(groups));
});
add('G02', 'Skill & Pendidikan', 'Pendidikan & rekomendasi', '2 riwayat pendidikan (IT Del, SMA) dan 1 rekomendasi', async ({ page }) => {
  const txt = await page.locator('#skills').textContent();
  const quote = await page.locator('#skills figure, #skills blockquote').count();
  return expectTrue(/Del Institute of Technology/.test(txt) && /Budi Mulia/.test(txt) && quote >= 1, `rekomendasi ${quote}`);
});

// ---------- H. Kontak ----------
add('H01', 'Kontak', 'Link kanal kontak', 'WhatsApp, mailto, LinkedIn, Linktree, CV benar; link luar di tab baru', async ({ page }) => {
  const ch = await page.locator('#contact .channel').evaluateAll((as) => as.map((a) => [a.getAttribute('href'), a.target]));
  const want = [/api\.whatsapp\.com/, /^mailto:gahasapurba@gahasapurba\.com$/, /linkedin\.com\/in\/gahasapurba/, /linktr\.ee\/gahasapurba/, /^\/resume\.pdf$/];
  const ok = ch.length === 5 && want.every((re, i) => re.test(ch[i][0])) && ch.filter(([h]) => !h.startsWith('mailto')).every(([, t]) => t === '_blank');
  return expectTrue(ok, JSON.stringify(ch));
});
add('H02', 'Kontak', 'Kolom formulir', 'Label terhubung ke input; batas 100/150/1500 karakter', async ({ page }) => {
  const r = await page.locator('#contact form').evaluate((f) => [...f.querySelectorAll('input, textarea')].map((el) => [el.name, el.maxLength, !!f.querySelector(`label[for="${el.id}"]`)]));
  const ok = JSON.stringify(r) === JSON.stringify([['name', 100, true], ['email', 150, true], ['message', 1500, true]]);
  return expectTrue(ok, JSON.stringify(r));
});
add('H03', 'Kontak', 'Isi formulir lalu "Send via WhatsApp"', 'Membuka WhatsApp dengan pesan terisi; tampil status "WhatsApp is opening…" dan tombol cadangan dengan URL yang sama', async ({ page }) => {
  await page.evaluate(() => { window.__opened = []; window.open = (u) => { window.__opened.push(u); return null; }; });
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await page.getByLabel('Your name').fill('UJI OTOMATIS');
  await page.getByLabel('Your email').fill('uji@example.com');
  await page.getByLabel('Message').fill('Halo & tes: 100% <aman>?');
  await page.getByRole('button', { name: /Send via WhatsApp/ }).click();
  const opened = await page.evaluate(() => window.__opened);
  const status = await page.getByRole('status').filter({ hasText: 'WhatsApp is opening' }).isVisible();
  const fallback = await page.getByRole('link', { name: /Open WhatsApp chat/ }).getAttribute('href');
  const text = opened[0] ? new URL(opened[0]).searchParams.get('text') ?? '' : '';
  const ok = opened.length === 1 && /phone=628116120030/.test(opened[0]) && text.includes('UJI OTOMATIS') && text.includes('Halo & tes: 100% <aman>?') && fallback === opened[0] && status;
  return expectTrue(ok, `dibuka ${opened.length}x, status ${status}, teks "${text.slice(0, 60)}"`);
}, { reload: true });
add('H04', 'Kontak', 'Kirim formulir dengan "Reduce motion" aktif', 'Konfeti tidak dijalankan', async ({ browser, m }) => {
  const c = await browser.newContext({ ...m.ctx, colorScheme: m.theme, reducedMotion: 'reduce' }); const p = await c.newPage();
  await p.goto(BASE, { waitUntil: 'networkidle' });
  await p.evaluate(() => { window.open = () => null; });
  await p.getByLabel('Your name').fill('UJI OTOMATIS');
  await p.getByRole('button', { name: /Send via WhatsApp/ }).click(); await p.waitForTimeout(500);
  const canvases = await p.locator('canvas').count(); await c.close();
  return expectTrue(canvases === 0, `${canvases} canvas konfeti`);
});

// ---------- I. Footer ----------
add('I01', 'Footer', 'Isi footer', 'Tahun berjalan, nama lengkap, link LinkedIn/GitHub/Linktree', async ({ page }) => {
  const txt = await page.locator('footer').textContent();
  const links = await page.locator('footer a').evaluateAll((as) => as.map((a) => a.href));
  return expectTrue(txt.includes(`© ${new Date().getFullYear()} Gahasa Timothius B.P. Purba`) && links.length === 3 && links.includes('https://github.com/gahasapurba'), txt);
});

// ---------- J. Visual ----------
add('J01', 'Visual', 'Lebar halaman', 'Tanpa scroll horizontal', async ({ page }) => {
  const d = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  return expectTrue(d <= 0, `selisih ${d}px`);
}, { reload: true, showAll: true });
add('J02', 'Visual', 'Elemen di tepi layar', 'Tidak ada elemen yang keluar dari layar', async ({ page }) => {
  const off = await page.evaluate(() => [...document.querySelectorAll('main *, footer *, nav *')]
    .filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && (r.right > innerWidth + 1 || r.left < -1) && getComputedStyle(el).position !== 'fixed'; })
    .filter((el) => { for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) { const o = getComputedStyle(a).overflowX; if (o === 'hidden' || o === 'clip') { const r = a.getBoundingClientRect(); if (r.right <= innerWidth + 1 && r.left >= -1) return false; } } return true; })
    .slice(0, 5).map((el) => `${el.tagName}.${el.className}`));
  return expectTrue(!off.length, off.join(', '));
}, { showAll: true });
add('J03', 'Visual', 'Teks di dalam kartu/tombol', 'Tidak ada teks yang meluber dari kotaknya (semua proyek & studi kasus terbuka)', async ({ page }) => {
  await page.evaluate(() => document.querySelectorAll('details.case-study').forEach((d) => (d.open = true)));
  const bad = await page.evaluate(() => [...document.querySelectorAll('main .btn, main .channel, main .project, main .project-foot, main .tabs button, main .stat, main h1, main h2, main h3, main p, main li')]
    .filter((el) => el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflowX === 'visible')
    .slice(0, 5).map((el) => `${el.tagName}.${el.className} ${el.scrollWidth}>${el.clientWidth}`));
  await page.evaluate(() => document.querySelectorAll('details.case-study').forEach((d) => (d.open = false)));
  return expectTrue(!bad.length, bad.join(', '));
}, { showAll: true });
add('J04', 'Visual', 'Ukuran target sentuh', 'Tombol & link navigasi minimal 24×24 px (WCAG 2.2 target size)', async ({ page }) => {
  const bad = await page.evaluate(() => [...document.querySelectorAll('button, .btn, .channel, nav a, summary, [role=tab]')]
    .filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && (r.width < 24 || r.height < 24); })
    .slice(0, 5).map((el) => `${el.tagName}.${el.className} ${Math.round(el.getBoundingClientRect().width)}×${Math.round(el.getBoundingClientRect().height)}`));
  return expectTrue(!bad.length, bad.join(', '));
}, { showAll: true });
add('J05', 'Visual', 'Screenshot satu halaman penuh', 'Tersimpan untuk audit visual manual (e2e/out/mc-<matriks>.png)', async ({ page, m }) => {
  await page.evaluate(() => scrollTo(0, 0));
  await page.screenshot({ path: `${OUT}mc-${m.key}${SUFFIX}.png`, fullPage: true });
  return PASS(`mc-${m.key}${SUFFIX}.png`);
}, { showAll: true });

// ---------- K. Aksesibilitas ----------
const axe = async (page) => (await new AxeBuilder({ page }).withTags(TAGS).analyze()).violations;
add('K01', 'Aksesibilitas', 'axe-core WCAG 2.1 AA, keadaan awal', '0 pelanggaran', async ({ page }) => {
  const v = await axe(page); return expectTrue(!v.length, v.map((x) => x.id).join(', '));
}, { reload: true });
add('K02', 'Aksesibilitas', 'axe-core dengan semua proyek, studi kasus, dan menu ponsel terbuka', '0 pelanggaran', async ({ page, m }) => {
  await page.getByRole('button', { name: /Show all \d+ projects/ }).click();
  await page.evaluate(() => document.querySelectorAll('details.case-study').forEach((d) => (d.open = true)));
  if (m.key.startsWith('mobile')) { await page.evaluate(() => scrollTo(0, 0)); await page.getByRole('button', { name: /navigation menu/i }).click(); }
  const v = await axe(page);
  if (m.key.startsWith('mobile')) await page.keyboard.press('Escape');
  return expectTrue(!v.length, v.map((x) => x.id).join(', '));
});
add('K03', 'Aksesibilitas', 'Struktur heading & landmark', 'Satu h1, tanpa lompatan level heading, ada nav/main/footer', async ({ page }) => {
  const r = await page.evaluate(() => {
    const hs = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter((h) => h.offsetParent !== null).map((h) => +h.tagName[1]);
    const jumps = hs.filter((l, i) => i > 0 && l - hs[i - 1] > 1).length;
    return { h1: hs.filter((l) => l === 1).length, jumps, lm: ['nav', 'main', 'footer'].every((s) => document.querySelector(s)) };
  });
  return expectTrue(r.h1 === 1 && r.jumps === 0 && r.lm, JSON.stringify(r));
});

// ---------- L. Performa ----------
add('L01', 'Performa', 'Muat awal (ponsel, CPU 4× lambat, 4G lambat)', 'LCP < 2,5 s, CLS < 0,1, transfer < 500 KB, tanpa request pihak ketiga', async ({ m }) => {
  if (m.key !== 'mobile-light') return NA('diukur sekali di Mobile Light (Chromium, perlu CDP)');
  const b = await chromium.launch(); const c = await b.newContext({ ...iphone }); const p = await c.newPage();
  const cdp = await c.newCDPSession(p);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 });
  await p.addInitScript(() => {
    window.__lcp = 0; window.__cls = 0;
    new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
  });
  await p.goto(BASE, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
  const r = await p.evaluate(() => {
    const res = performance.getEntriesByType('resource'); const nav = performance.getEntriesByType('navigation')[0];
    return { lcp: Math.round(window.__lcp), cls: +window.__cls.toFixed(3), kb: Math.round((res.reduce((s, e) => s + e.transferSize, 0) + nav.transferSize) / 1024), third: res.filter((e) => !e.name.startsWith(location.origin)).length };
  });
  await b.close();
  const note = `LCP ${r.lcp} ms, CLS ${r.cls}, ${r.kb} KB, pihak ketiga ${r.third}`;
  return expectTrue(r.lcp < 2500 && r.cls < 0.1 && r.kb < 500 && r.third === 0, note, note);
}, { solo: true });

// ---------- M. Manual / tertunda ----------
const manual = (id, area, scenario, expected, note, status = 'Manual') => add(id, area, scenario, expected, async () => ({ status, note }));
manual('M01', 'Manual', 'Buka di iPhone 17 Pro Max (Safari) asli', 'Tampilan & interaksi sama dengan matriks Mobile', 'Dicek pemilik di perangkat sendiri');
manual('M02', 'Manual', 'Kirim formulir dari ponsel', 'Aplikasi WhatsApp terbuka dengan pesan terisi', 'Butuh aplikasi WhatsApp di perangkat asli');
manual('M03', 'Manual', 'Bagikan link gahasapurba.com di WhatsApp/LinkedIn', 'Pratinjau menampilkan og-image, judul, dan deskripsi', 'Cache pratinjau WhatsApp/LinkedIn hanya bisa dicek di aplikasinya');
add('M04', 'Performa', 'Skor Lighthouse (ponsel, throttling bawaan Lighthouse)', 'Performance ≥ 90, Accessibility/Best Practices/SEO ≥ 95', async ({ m }) => {
  if (m.key !== 'mobile-light') return NA('dijalankan sekali di Mobile Light');
  const out = `${OUT}lighthouse.json`;
  const r = spawnSync(fileURLToPath(new URL('../node_modules/.bin/lighthouse', import.meta.url)),
    [BASE, '--quiet', '--chrome-flags=--headless=new', '--output=json', `--output-path=${out}`],
    { env: { ...process.env, CHROME_PATH: chromium.executablePath() }, timeout: 180000 });
  if (r.status !== 0) return FAIL(`lighthouse keluar ${r.status}: ${String(r.stderr).slice(0, 160)}`);
  const s = Object.fromEntries(Object.values(JSON.parse(readFileSync(out, 'utf8')).categories).map((c) => [c.id, Math.round(c.score * 100)]));
  const note = `Performance ${s.performance}, Accessibility ${s.accessibility}, Best Practices ${s['best-practices']}, SEO ${s.seo}`;
  return expectTrue(s.performance >= 90 && s.accessibility >= 95 && s['best-practices'] >= 95 && s.seo >= 95, note, note);
}, { solo: true });

// ---------- Runner ----------
async function projectStats(page) {
  // Hitung dari halaman: tampilkan semua lalu kelompokkan per kategori.
  const featured = await page.locator('#projects-panel li.project').count();
  await page.getByRole('button', { name: /Show all \d+ projects/ }).click();
  const cats = await page.locator('#projects-panel .project-cat').allTextContents();
  const byCategory = cats.reduce((o, c) => ({ ...o, [c]: (o[c] ?? 0) + 1 }), {});
  return { featured, total: cats.length, byCategory };
}

const ONLY = process.env.MATRIX;
async function runMatrix(m) {
  const errors = [];
  let browser, context, page, nav;
  // (Re)buka browser + halaman. WebKit kadang menutup proses setelah banyak browser
  // terpisah diluncurkan; runner membuka ulang alih-alih berhenti di tengah.
  const open = async () => {
    await browser?.close().catch(() => {});
    browser = await m.engine.launch();
    context = await browser.newContext({ ...m.ctx, colorScheme: m.theme });
    await context.addInitScript((t) => { try { localStorage.setItem('gahasa_theme', t); } catch { /* diblokir */ } }, m.theme);
    context.on('page', (p) => {
      p.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text().slice(0, 160)); });
      p.on('pageerror', (e) => errors.push(e.message.slice(0, 160)));
      p.on('response', (r) => { if (r.status() >= 400 && !r.url().includes('halaman-uji-tidak-ada')) errors.push(`HTTP ${r.status()} ${r.url()}`); });
    });
    page = await context.newPage();
    nav = await page.goto(BASE, { waitUntil: 'networkidle' });
  };
  await open();
  const pStats = await projectStats(page);
  nav = await page.reload({ waitUntil: 'networkidle' });

  for (const c of CASES) {
    if (c.final || c.solo) continue;
    let r;
    try {
      if (c.reload) nav = await page.reload({ waitUntil: 'networkidle' });
      if (c.showAll) await page.getByRole('button', { name: /Show all \d+ projects/ }).click().catch(() => {});
      r = await c.run({ page, nav, context, browser, request: context.request, m, data: pStats });
    } catch (e) {
      r = FAIL(`error: ${e.message.split('\n')[0].slice(0, 200)}`);
      if (!browser.isConnected()) {
        // Proses browser mati (bukan kegagalan situs): buka ulang dan ulangi kasus ini sekali.
        console.log(`INFO     [${m.key}] ${c.id} browser tertutup, dibuka ulang`);
        await open();
        try { r = await c.run({ page, nav, context, browser, request: context.request, m, data: pStats }); }
        catch (e2) { r = FAIL(`error: ${e2.message.split('\n')[0].slice(0, 200)}`); }
      } else {
        await page.close().catch(() => {});
        page = await context.newPage();
        nav = await page.goto(BASE, { waitUntil: 'networkidle' });
      }
    }
    (results[c.id] ??= {})[m.key] = r;
    console.log(`${r.status.padEnd(8)} [${m.key}] ${c.id} ${c.scenario}${r.note ? ` — ${r.note}` : ''}`);
  }
  const a02 = expectTrue(!errors.length, errors.slice(0, 3).join(' | '));
  (results.A02 ??= {})[m.key] = a02;
  console.log(`${a02.status.padEnd(8)} [${m.key}] A02 Konsol & jaringan bersih${a02.note ? ` — ${a02.note}` : ''}`);
  await browser.close();
}

// Matriks berjalan paralel; kasus `solo` (pengukuran performa) sesudahnya agar tidak terganggu beban CPU.
const t0 = Date.now();
await Promise.all(MATRICES.filter((x) => !ONLY || x.key === ONLY).map(runMatrix));
for (const c of CASES.filter((x) => x.solo)) {
  for (const m of MATRICES.filter((x) => !ONLY || x.key === ONLY)) {
    let r;
    try { r = await c.run({ m }); } catch (e) { r = FAIL(`error: ${e.message.split('\n')[0].slice(0, 200)}`); }
    (results[c.id] ??= {})[m.key] = r;
    console.log(`${r.status.padEnd(8)} [${m.key}] ${c.id} ${c.scenario}${r.note ? ` — ${r.note}` : ''}`);
  }
}
console.log(`Durasi ${Math.round((Date.now() - t0) / 1000)} s`);

// ---------- Laporan ----------
const order = CASES.map((c) => c.id);
const rows = order.map((id) => {
  const c = CASES.find((x) => x.id === id);
  const per = Object.fromEntries(MATRICES.map((m) => [m.label, results[id]?.[m.key]?.status ?? '']));
  const notes = [...new Set(MATRICES.map((m) => results[id]?.[m.key]?.note).filter(Boolean))].join(' | ');
  return { ID: id, Area: c.area, Skenario: c.scenario, 'Hasil yang diharapkan': c.expected, ...per, Catatan: notes };
});
const summary = rows.reduce((s, r) => { for (const m of MATRICES) s[r[m.label]] = (s[r[m.label]] ?? 0) + 1; return s; }, {});
writeFileSync(`${OUT}master-checklist${SUFFIX}.json`, JSON.stringify({ base: BASE, date: new Date().toISOString(), summary, rows }, null, 2));
const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
writeFileSync(`${OUT}master-checklist${SUFFIX}.csv`, [Object.keys(rows[0]).map(esc).join(','), ...rows.map((r) => Object.values(r).map(esc).join(','))].join('\n'));
console.log(`\n${rows.length} skenario × 4 matriks: ${JSON.stringify(summary)}`);
process.exit(summary.GAGAL ? 1 : 0);
