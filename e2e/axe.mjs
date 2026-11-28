// Audit aksesibilitas WCAG 2.1 AA (axe-core) di 4 matriks, termasuk tab & menu ponsel.
// Pakai: npx vite preview --port 4173 & lalu node e2e/axe.mjs [URL]
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';

const BASE = process.argv[2] || 'http://localhost:4173';
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];
let total = 0;

const browser = await chromium.launch();
for (const [name, viewport] of [['web', { width: 1366, height: 900 }], ['mobile', { width: 440, height: 956 }]]) {
  for (const theme of ['light', 'dark']) {
    const context = await browser.newContext({ viewport, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.addInitScript((t) => localStorage.setItem('gahasa_theme', t), theme);
    await page.goto(BASE, { waitUntil: 'networkidle' });
    const states = [['awal', async () => {}],
      ['tab-leadership', () => page.getByRole('tab', { name: /Leadership/ }).click()],
      ['semua-proyek', () => page.getByRole('button', { name: /Show all \d+ projects/ }).click()]];
    if (name === 'mobile') states.push(['menu', async () => { await page.evaluate(() => scrollTo(0, 0)); await page.getByRole('button', { name: /navigation menu/i }).click(); }]);
    for (const [state, act] of states) {
      await act();
      const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
      total += violations.length;
      const label = `[${name}-${theme}:${state}]`;
      if (!violations.length) console.log(`LULUS  ${label} 0 pelanggaran`);
      for (const v of violations) {
        console.log(`GAGAL  ${label} ${v.id} (${v.impact}): ${v.help}`);
        for (const n of v.nodes.slice(0, 3)) console.log(`         ${n.target.join(' ')} — ${n.failureSummary?.split('\n')[1]?.trim() ?? ''}`);
      }
    }
    await context.close();
  }
}
await browser.close();
console.log(total ? `\n${total} pelanggaran` : '\nSemua matriks: 0 pelanggaran WCAG AA');
process.exit(total ? 1 : 0);
