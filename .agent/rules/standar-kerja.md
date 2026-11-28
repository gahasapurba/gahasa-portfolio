# Standar Kerja — Gahasa Portfolio

Panduan bagi pengembang dan agen AI. Diadaptasi dari bapekkris-web dan cntitapd-web; project ini **tanpa database**, jadi pilar schema/seed/backup tidak berlaku.

## Konektivitas
| Komponen | Peran | Alamat |
|---|---|---|
| GitHub | Single source of truth (repo publik) | https://github.com/gahasapurba/gahasa-portfolio (`main`) |
| Netlify | Hosting, auto-deploy dari `main` | https://gahasapurba.com (mirror https://gahasa-purba-portfolio.netlify.app) |

## Siklus kerja
1. `git pull origin main` sebelum mulai (dikerjakan lintas laptop).
2. Ubah kode → `npm run lint`, `npm test` (Vitest: integritas data & aturan isi), `npm run build` (typecheck strict + build) harus lulus.
3. Uji UI 4 matriks: `npx vite preview --port 4173 &` lalu `node e2e/smoke.mjs` (Web 1366×900 & Mobile 440×956 iPhone 17 Pro Max, terang & gelap). Lalu `node e2e/axe.mjs` (WCAG 2.1 AA harus 0 pelanggaran). Periksa screenshot di `e2e/out/` (kotak meluap, teks keluar kartu). Untuk refactor tanpa perubahan tampilan: rekam `node e2e/dom-snapshot.mjs before.json` sebelum dan `after.json` sesudah, lalu pastikan identik.
4. Matikan semua proses (zero background task).
5. Commit & push ke `main` → CI GitHub Actions (lint, test, build, uji UI) harus hijau → Netlify deploy → jalankan `node e2e/smoke.mjs https://gahasapurba.com` untuk verifikasi produksi.

## Aturan isi
- Situs publik untuk perekrut: **setiap klaim harus benar dan bisa diverifikasi** (fitur, angka, teknologi, link). Klaim karier diubah hanya atas persetujuan pemilik.
- Jangan menaruh data pribadi yang tidak ditampilkan (alamat rumah, email cadangan) di `src/`; repo publik.
- Jangan menautkan demo alat pribadi (QuickDrop, Financial Dashboard) karena berisi data pemilik.
- Detail proyek internal Bank Mandiri ditulis setingkat yang boleh dipublikasikan.

## Laporan penutup (5 bagian)
Konektivitas · build & uji · perubahan isi/konfigurasi · link produksi terverifikasi · audit background task (harus 0).
