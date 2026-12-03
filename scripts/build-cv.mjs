// Membuat public/resume.pdf (A4) dari data yang sama dengan situs, supaya CV dan portfolio selalu sinkron.
// Pakai: node scripts/build-cv.mjs   (Node ≥ 23.6 membaca file .ts langsung)
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { PERSONAL_DATA as D } from '../src/data/personalData.ts';
import { CERTIFICATIONS, LANGUAGES } from '../src/data/cvData.ts';

const root = fileURLToPath(new URL('../', import.meta.url));
const b64 = (p) => readFileSync(`${root}${p}`).toString('base64');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const host = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

// Proyek pribadi di CV (punya demo/repo publik). Sistem internal Bank Mandiri sudah tercantum di Experience.
const CV_PROJECTS = ['cnt-it-apd-web', 'bapekkris-web', 'quick-drop', 'gahasa-finance'];
const projects = CV_PROJECTS.map((id) => D.projects.find((p) => p.id === id)).filter(Boolean);

const section = (title, body) => `<section><h2>${title}</h2>${body}</section>`;
const job = (e) => `
  <article class="item">
    <div class="row"><h3>${esc(e.role)}</h3><span class="date">${esc(e.period)}</span></div>
    <div class="org">${esc(e.department)} · ${esc(e.company)}</div>
    <ul>${(e.bullets.length < 2 ? [e.description, ...e.bullets] : e.bullets).map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
  </article>`;
const project = (p) => {
  const link = p.links.demo ?? p.links.github;
  return `
  <article class="item">
    <div class="row"><h3>${esc(p.title)}</h3>${link ? `<a class="date" href="${esc(link)}">${esc(host(link))}</a>` : '<span class="date">Internal system</span>'}</div>
    <p>${esc(p.description)}</p>
    <div class="tech">${esc(p.tech.join(' · '))}</div>
  </article>`;
};

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(D.fullName)} — CV</title><style>
@font-face { font-family: 'Jakarta'; src: url(data:font/woff2;base64,${b64('node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2')}) format('woff2'); font-weight: 200 800; }
@font-face { font-family: 'Mono'; src: url(data:font/woff2;base64,${b64('node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2')}) format('woff2'); font-weight: 500; }
@page { size: A4; margin: 12mm 14mm; }
* { box-sizing: border-box; }
body { margin: 0; font: 8.8pt/1.4 'Jakarta', Arial, sans-serif; color: #1c1a17; }
a { color: inherit; text-decoration: none; }
header { display: flex; justify-content: space-between; gap: 16px; align-items: center; padding-bottom: 10px; border-bottom: 2px solid #8a5600; }
h1 { margin: 0; font-size: 22pt; line-height: 1.1; letter-spacing: -0.02em; }
.headline { margin: 4px 0 6px; font-size: 10.5pt; font-weight: 600; color: #8a5600; }
.contact { display: flex; flex-wrap: wrap; gap: 2px 14px; font-size: 8.6pt; color: #554f44; }
.photo { width: 76px; height: 76px; border-radius: 50%; object-fit: cover; border: 2px solid #8a5600; flex-shrink: 0; }
section { margin-top: 8px; }
h2 { margin: 0 0 5px; font: 500 8pt/1.4 'Mono', monospace; letter-spacing: 0.16em; text-transform: uppercase; color: #8a5600; border-bottom: 1px solid #e5dfd3; padding-bottom: 2px; }
.summary { margin: 0; color: #2f2b25; }
.item { margin-bottom: 6px; }
.row, .org { break-after: avoid; }
li { break-inside: avoid; }
.row { display: flex; justify-content: space-between; gap: 12px; align-items: baseline; }
h3 { margin: 0; font-size: 9.8pt; font-weight: 700; }
.date { flex-shrink: 0; font-size: 8.4pt; color: #554f44; white-space: nowrap; }
.org { font-size: 8.8pt; font-weight: 600; color: #554f44; }
ul { margin: 2px 0 0; padding-left: 14px; }
li { margin: 0; }
li::marker { color: #8a5600; }
p { margin: 2px 0 0; }
.tech { font-size: 8.2pt; color: #6b6458; margin-top: 1px; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0 22px; }
.skills div { margin-bottom: 3px; }
.skills b { font-weight: 700; }
.small li { margin: 0; }
</style></head><body>
<header>
  <div>
    <h1>${esc(D.fullName)}</h1>
    <div class="headline">${esc(D.headline)}</div>
    <div class="contact">
      <span>${esc(D.location)}</span>
      <a href="mailto:${esc(D.email)}">${esc(D.email)}</a>
      <a href="${esc(D.whatsappLink)}">${esc(D.whatsapp)}</a>
      <a href="${esc(D.portfolio)}">${esc(host(D.portfolio))}</a>
      <a href="${esc(D.linkedin)}">${esc(host(D.linkedin))}</a>
      <a href="${esc(D.github)}">${esc(host(D.github))}</a>
    </div>
  </div>
  <img class="photo" src="data:image/png;base64,${b64('scripts/cv-photo.png')}" alt="">
</header>
${section('Summary', `<p class="summary">${esc(D.about)}</p>`)}
${section('Experience', D.workExperiences.map(job).join(''))}
${section('Selected projects', projects.map(project).join(''))}
${section('Skills', `<div class="skills">
  <div><b>Backend:</b> ${esc(D.skills.backend.join(', '))}</div>
  <div><b>Frontend:</b> ${esc(D.skills.frontend.join(', '))}</div>
  <div><b>Domain &amp; delivery:</b> ${esc(D.skills.architecture.join(', '))}</div>
</div>`)}
<div class="grid">
${section('Education', D.education.map((e) => `
  <article class="item">
    <div class="row"><h3>${esc(e.institution)}</h3><span class="date">${esc(e.period)}</span></div>
    <div class="org">${esc(e.degree)}</div>
    <p>${esc(e.honor)}${e.award ? `. ${esc(e.award)}` : ''}</p>
  </article>`).join(''))}
${section('Leadership', `<ul class="small">${D.organizationalExperiences.map((o) => `<li><b>${esc(o.role)}</b>, ${esc(o.organization)} (${esc(o.period)})</li>`).join('')}</ul>`)}
</div>
<div class="grid">
${section('Certifications', `<ul class="small">${CERTIFICATIONS.map((c) => `<li>${esc(c.name)}, ${esc(c.issuer)} (${esc(c.date)})</li>`).join('')}</ul>`)}
${section('Languages', `<ul class="small">${LANGUAGES.map((l) => `<li><b>${esc(l.name)}</b>: ${esc(l.level)}</li>`).join('')}</ul>`)}
</div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
const out = process.argv[2] || `${root}public/resume.pdf`;
await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
await page.setViewportSize({ width: 688, height: 1000 }); await page.emulateMedia({ media: 'print' });
console.log('tinggi konten', await page.evaluate(() => document.body.scrollHeight), 'px; 1 halaman = 1032 px');
await browser.close();
console.log(`${out} dibuat`);
