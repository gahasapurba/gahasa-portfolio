// Ukur metrik inti (LCP, CLS, transfer) di ponsel dengan CPU 4x lebih lambat dan jaringan 4G lambat.
// Pakai: node e2e/perf.mjs [URL]
import { chromium, devices } from 'playwright';

const BASE = process.argv[2] || 'http://localhost:4173';
const browser = await chromium.launch();
const context = await browser.newContext({ ...devices['iPhone 15 Pro Max'] });
const page = await context.newPage();
const cdp = await context.newCDPSession(page);
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
await cdp.send('Network.enable');
await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 });
await page.addInitScript(() => {
  window.__lcp = 0; window.__cls = 0;
  new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
  new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
});
await page.goto(BASE, { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);
const r = await page.evaluate(() => {
  const res = performance.getEntriesByType('resource');
  const nav = performance.getEntriesByType('navigation')[0];
  return {
    lcp: Math.round(window.__lcp), cls: +window.__cls.toFixed(3),
    fcp: Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? 0),
    kb: Math.round((res.reduce((s, e) => s + e.transferSize, 0) + nav.transferSize) / 1024),
    requests: res.length + 1,
    thirdParty: res.filter((e) => !e.name.startsWith(location.origin)).map((e) => e.name),
  };
});
console.log(JSON.stringify(r));
const ok = r.lcp < 2500 && r.cls < 0.1;
console.log(ok ? 'LULUS  LCP < 2,5 s dan CLS < 0,1' : 'GAGAL  ambang Core Web Vitals');
await browser.close();
process.exit(ok ? 0 : 1);
