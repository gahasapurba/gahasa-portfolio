// Membuat public/og-image.png (1200x630) untuk pratinjau link (WhatsApp, LinkedIn, X).
// Pakai: node scripts/og-image.mjs
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const avatar = `data:image/png;base64,${readFileSync(`${root}public/apple-touch-icon.png`).toString('base64')}`;
const html = `<!doctype html><html><head><style>
  body{margin:0;width:1200px;height:630px;background:#09090b;color:#f5f3ef;font-family:'Plus Jakarta Sans',system-ui,sans-serif;display:flex;flex-direction:column;justify-content:center;padding:0 96px;box-sizing:border-box;position:relative;overflow:hidden}
  body:before{content:'';position:absolute;right:-180px;top:-180px;width:620px;height:620px;border-radius:50%;background:radial-gradient(circle,rgba(240,180,41,.22),transparent 65%)}
  .row{display:flex;align-items:center;gap:22px;margin-bottom:44px}
  img{width:92px;height:92px;border-radius:50%;outline:3px solid #f0b429;outline-offset:4px}
  .kicker{font-family:'JetBrains Mono',monospace;font-size:22px;letter-spacing:.18em;text-transform:uppercase;color:#f0b429}
  h1{font-size:76px;line-height:1.04;margin:0 0 26px;font-weight:800;letter-spacing:-.02em}
  p{font-size:30px;line-height:1.4;margin:0;color:#b3ada6;max-width:1010px;text-wrap:balance}
  .foot{position:absolute;left:96px;bottom:56px;font-family:'JetBrains Mono',monospace;font-size:22px;color:#f0b429}
</style></head><body>
  <div class="row"><img src="${avatar}"><div class="kicker">Software Engineer · Bank Mandiri</div></div>
  <h1>Gahasa Purba</h1>
  <p>Engineering reliable banking systems and the web tools teams actually use.</p>
  <div class="foot">gahasapurba.com</div>
</body></html>`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: 'load' });
await page.screenshot({ path: `${root}public/og-image.png` });
await browser.close();
console.log('public/og-image.png 1200x630');
