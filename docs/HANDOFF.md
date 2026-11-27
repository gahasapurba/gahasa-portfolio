# Catatan Serah-Terima — Gahasa Portfolio

Status perombakan agar bisa dilanjutkan dari perangkat atau sesi AI lain. Tidak berisi rahasia.

Terakhir diperbarui: 28 November 2026 (Fase 0 & keputusan isi selesai; berikutnya Fase 1 sisa → Fase 2).

## 1. Tentang project
- Portfolio pribadi, React 19 + Vite 7, JSX, tanpa backend. Data semua isi di `src/data/personalData.js`.
- Produksi https://gahasapurba.com, repo publik `gahasapurba/gahasa-portfolio` (`main`), Netlify auto-deploy.
- Audiens: perekrut dan rekan profesional; bahasa situs: Inggris.

## 2. Alur perombakan (mengikuti bapekkris-web & cntitapd-web, disesuaikan)
| Fase | Bapekkris / CNT | Portfolio |
|---|---|---|
| 0 Darurat | Backup terenkripsi, PII di seed | Link rusak, klaim keamanan/fitur yang salah, data pribadi di repo |
| 1 Keamanan & integritas | RLS, Auth, RPC | Header keamanan (CSP dll), akurasi semua klaim, kerahasiaan isi proyek internal |
| 2 Arsitektur | TS, Router, TanStack Query, pecah komponen | TypeScript, ESLint, Vitest untuk data, komponen `ProjectCard`/`TimelineCard` (hilangkan ±600 inline style duplikat), CI GitHub Actions |
| 3 Redesign | Konsep baru per halaman | Desain ulang + aksesibilitas (axe WCAG AA = 0), tema ikut OS, `prefers-reduced-motion` untuk confetti |
| 4 Fitur | Kudos, check-in, dll | SEO (og:image, canonical, sitemap, JSON-LD Person), halaman detail proyek/studi kasus, gambar WebP/lazy, CV ringan |
| 5 Uji | Master checklist 4 matriks | `e2e/smoke.mjs` diperluas + Lighthouse; hasil ke Google Sheet |
| 6 Rilis | Domain/whitelist, README | README & badge diperbarui, Lighthouse ≥ 95 |

## 3. Fase 0 — selesai (28 Nov 2026)
- Folder lokal sebelumnya bukan repo git; disambungkan ke `origin/main` (isi identik, diverifikasi `diff`).
- Link demo Livin' Bullion `http://localhost:3005` dihapus (rusak bagi semua pengunjung).
- Kartu CNT IT APD: nama resmi **Culture Network Team**; klaim "Zero-Plaintext Security: SHA-256 client-side" dihapus (itu celah yang sudah ditutup di Fase 1 CNT) diganti Supabase Auth + RLS; stack diperbarui (TypeScript, TanStack Query, Tailwind); link GitHub sebelumnya menunjuk ke situs Netlify → kini ke repo `cntitapd-web`.
- Kartu QuickDrop: klaim "peer-to-peer, zero cloud retention, Node.js/WebSockets, sub-50ms" tidak sesuai kode (aplikasi memakai Supabase Realtime + Storage) → ditulis ulang sesuai README; link ke repo `quick-drop-tools`.
- Kartu Financial OS: klaim "AES client-side encryption, biometric, zero-cloud leakage, LocalStorage" tidak sesuai (data di Supabase, password lock + PIN) → ditulis ulang; daftar bank pribadi dihapus.
- `originAddress` (alamat rumah) & `backupEmail` dihapus dari `personalData.js` (tidak dipakai UI; Rollup sudah membuangnya dari bundle, tapi terbaca di repo publik). Riwayat Git lama tidak ditulis ulang.
- Form kontak: nomor WhatsApp tidak lagi di-hardcode dua kali; link cadangan kini mengirim pesan yang sama dengan pesan utama; `window.open` pakai `noopener`.
- `netlify.toml`: CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy; cache 1 tahun untuk `/assets/*` (nama berkas ber-hash).
- `pdf-parse` (devDependency tak terpakai) dihapus. Uji UI `e2e/smoke.mjs` ditambahkan (40 cek, 4 matriks).

## 4. Keputusan pemilik (28 Nov 2026) — sudah diterapkan
| # | Topik | Keputusan |
|---|---|---|
| 1 | CV `resume.pdf` (alamat rumah, isi lama, 7,1 MB) | **Ditunda** — tetap CV lama sampai pemilik mengirim yang baru |
| 2 | Detail proyek internal Bank Mandiri | Ditulis setingkat dampak: nama CES, ENDBAL, CIF, MTD/MOM/YTD/YOY, MDT, radius 500 m, "anti-titip", NIP dihapus |
| 3 | Klaim tak terverifikasi | Label "Verified…", "synchronized from LinkedIn verification export", bar & level skill dihapus (skill jadi chip); klaim mutlak ("Zero Spoofing", "zero audio lag", "Hardware-level") dihapus; FinGrow, Livin', CNT Presentation tanpa repo publik → "Private Repository" (tidak lagi menautkan profil GitHub seolah repo). Fakta milik pemilik (Most Outstanding, 325+ peserta, IPK) dipertahankan |
| 4 | Bapekkris | Ditambahkan sebagai proyek unggulan (screenshot `bapekkris.jpg`, link live + repo) |
| 5 | Bahasa | Inggris (tidak diubah). Tenggat: ditanyakan ke pemilik |

Catatan: screenshot `cntitapd.png` masih desain CNT lama — ganti setelah redesign CNT Fase 3 selesai.

## 5. Catatan teknis
- Uji: `npm i --no-save playwright` lalu `npx vite preview --port 4173 &` dan `node e2e/smoke.mjs [URL]`.
- Cacat visual yang tercatat untuk Fase 3: di kartu proyek desktop, badge kategori terlipat dua baris karena berdesakan dengan teks metrik; link "Repository / Demo" terlipat.
- Gambar proyek PNG 0,15–2,6 MB (total 6 MB) → WebP di Fase 4. Bundle JS 301 kB (lucide + confetti).
