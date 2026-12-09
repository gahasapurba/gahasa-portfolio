# Catatan Serah-Terima — Gahasa Portfolio

Status perombakan agar bisa dilanjutkan dari perangkat atau sesi AI lain. Tidak berisi rahasia.

Terakhir diperbarui: 4 Desember 2026 — **Fase 0–6 selesai, rilis v2.0.0.** Perubahan berikutnya cukup mengikuti siklus kerja di `.agent/rules/standar-kerja.md`.

## 1. Tentang project
- Portfolio pribadi, React 19 + Vite 7 + TypeScript strict, tanpa backend. Semua isi di `src/data/personalData.ts` (sertifikasi & bahasa untuk CV di `cvData.ts`).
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

## 4b. Fase 1 — selesai (28 Nov 2026)
Tidak ada backend, jadi cakupannya: header keamanan (Fase 0), akurasi seluruh klaim & kerahasiaan isi proyek internal (bagian 4). Sisa: CV baru (ditunda pemilik).

## 4c. Fase 2 — Arsitektur ✅ selesai (28 Nov 2026)
- **TypeScript strict** untuk seluruh `src/` (`tsconfig.json` browser, `tsconfig.node.json` untuk tes & `vite.config.ts`). Tipe data di `src/types.ts`; `PROJECT_CATEGORIES` jadi satu sumber untuk filter & validasi.
- **Pecah komponen duplikat**: `experience/TimelineCard` + `TabButton` (kartu kerja & organisasi dulu dua blok ±65 baris yang hampir sama), `projects/ProjectCard`, `skills/SkillPillar` (3 pilar), `contact/ContactChannel` (4 baris) & `FormField` (3 field). Logika di `src/lib/theme.ts` (aman bila localStorage diblokir) & `src/lib/whatsapp.ts`.
- **Vitest** (`npm test`, 13 uji): id unik, kategori valid, gambar ada, link https & bukan localhost, link GitHub ke repo (bukan profil), proyek internal tanpa link, larangan istilah internal/klaim tak terverifikasi/data pribadi, nomor WA konsisten, builder pesan WA.
- **ESLint** (`npm run lint`): typescript-eslint + react-hooks.
- **CI** `.github/workflows/ci.yml`: lint → test → build → uji UI 4 matriks (screenshot jadi artifact 7 hari).
- Bukti tanpa perubahan tampilan: DOM `#root` identik di 18 keadaan (`e2e/dom-snapshot.mjs`), uji UI lulus.

## 4d. Fase 3 — Redesign ✅ selesai (28 Nov 2026)
Konsep dipilih pemilik: **D Gabungan (A + C)** — mockup di `docs/design/fase3/` (A, B, C, D; tiap konsep web/mobile × terang/gelap).
- Seluruh inline style diganti kelas di `src/styles/globals.css` dengan token terang/gelap (kontras AA); hover lewat CSS.
- Komponen: `Navbar`, `HeroSection`, `ExperienceSection` (+ `experience/ExperienceRow`), `ProjectsSection` (+ `projects/ProjectRow`; tampilan "All" awalnya hanya proyek unggulan + tombol "Show all"), `SkillsAndEducation`, `ContactSection` + `SiteFooter`, `ui/Tabs` (ARIA tablist, panah/Home/End), `ui/SectionHead`, `contact/FormField` (label `htmlFor`, `maxLength`).
- Tema ikut OS sampai dipilih (`public/theme-init.js` pre-paint, diizinkan CSP `script-src 'self'`; `src/lib/theme.ts`). Confetti hanya saat kirim form dan dilewati bila `prefers-reduced-motion` (`src/lib/motion.ts`).
- Skip link, landmark `nav`/`main`/`footer`, fokus terlihat, menu ponsel `aria-expanded` + tutup dengan Esc.
- `e2e/axe.mjs`: **0 pelanggaran WCAG 2.1 AA** di 4 matriks × (awal, tab Leadership, semua proyek, menu ponsel); ikut CI.
- Bug ditemukan saat audit visual & diperbaiki: gambar proyek melar setinggi kartu; `.section`/`.hero` menimpa gutter `.container` (konten menempel tepi layar ponsel); 6 proyek lama berlabel "Live demo" padahal link ke repo GitHub (data `demo` → `null`, ditambah uji).
- Judul tab & meta diperbarui (sebelumnya "Senior Software Engineer & Creative Technologist").

## 4d2. Pembaruan konten proyek (4 Des 2026)
- Kartu CNT IT APD, Bapekkris, Gahasa Finance, dan QuickDrop ditulis ulang sesuai hasil overhaul masing-masing (Supabase Auth + RLS, backup terenkripsi, CSP, master checklist 4 matriks). QuickDrop sekarang `featured`.
- Gambar: `cntitapd.jpg` (screenshot prod, nama rekan dipotong), `quickdrop.jpg` (mockup data contoh). Gahasa Finance sengaja tanpa screenshot (data keuangan pemilik). Demo QuickDrop/Finance tetap tidak ditautkan.
- Bullet & tag peran CNT diperbarui; skill ditambah TypeScript, TanStack Query, Supabase, keamanan aplikasi, pengujian otomatis, aksesibilitas, GitHub Actions.

## 4e. Fase 4 — Fitur & SEO ✅ selesai (4 Des 2026)
Selesai:
- SEO: canonical, Open Graph (`og:type=profile`, `public/og-image.png` 1200×630), Twitter card, JSON-LD Person di `index.html`, `public/robots.txt`, `public/sitemap.xml`. Diuji di `src/__tests__/seo.test.ts`.
- Gambar WebP (lebar maks 960): total gambar turun dari ~6,3 MB ke ~290 KB. Favicon 48 px dan apple-touch-icon 180 px. Skrip: `scripts/optimize-images.mjs` (konversi via Chromium Playwright), `scripts/og-image.mjs` (buat ulang og-image bila judul berubah).
- Fallback SPA `/* → /index.html 200` dihapus (situs satu halaman) diganti `public/404.html` dengan status 404 asli.

- Font di-host sendiri (`@fontsource-variable/plus-jakarta-sans`, `@fontsource/jetbrains-mono` latin 400/500); CSP tidak lagi mengizinkan Google Fonts; tanpa request pihak ketiga.
- `e2e/perf.mjs`: ukur LCP/CLS/transfer di ponsel (CPU 4x, 4G lambat). 4 Des: lokal LCP ~1,06 s, CLS 0,034, 169 KB (sebelumnya prod ~2,05 s karena Google Fonts). Lighthouse kini devDependency dan dijalankan di M04 (lihat 4g).

- `vite preview` mengirim CSP yang sama dengan `netlify.toml` (dibaca di `vite.config.ts`), dan `build.assetsInlineLimit: 0`. Alasannya: 79cda63 sempat menyisipkan subset font <4 KB sebagai `data:` yang diblokir CSP di prod, dan uji lokal tidak menangkapnya karena preview belum ber-CSP.

- Studi kasus (Problem / Approach / Outcome) di kartu CNT, Bapekkris, Gahasa Finance, QuickDrop sebagai `<details>` (field opsional `caseStudy` di `Project`). Data dampak dari pemilik 4 Des: Bapekkris/CNT bisa dipakai ratusan orang per hari menggantikan Excel + Microsoft Forms; QuickDrop karena susah pindah data laptop↔HP; Finance untuk mengelola keuangan dan pengeluaran. Jangan menambah angka dampak lain tanpa konfirmasi pemilik.
- Badge MIT License di README dihapus (keputusan pemilik 4 Des; tidak ada LICENSE, kode tidak dilisensikan untuk dipakai ulang).

- CV ringan: selesai di 4g (`npm run cv`, ~400 KB; sebelumnya 7,4 MB).

## 4f. Fase 5 — Uji master checklist ✅ selesai (4 Des 2026)
- Runner: `e2e/master-checklist.mjs` (49 skenario × 4 matriks; Web = Chromium 1366×900, Mobile = WebKit 440×956 seperti iPhone 17 Pro Max). Matriks berjalan paralel (~3 menit); L01 performa dijalankan sesudahnya. Hasil: `e2e/out/master-checklist.{json,csv}` + screenshot `mc-*.png`. Situs statis, runner tidak menulis data apa pun.
- Hasil produksi (c0a1648): 167 LULUS, 0 GAGAL, 13 N/A, 12 Manual (M01–M03), 4 Tertunda (M04 Lighthouse; setelah 4g: 168 LULUS, Lighthouse 100×4). Google Sheet: https://docs.google.com/spreadsheets/d/1qxPBWLH1S1FlQwEAafdpchI_xhDAO4cIblTQ8sBEjno/edit (tab Ringkasan berisi rumus COUNTIF ke tab Hasil Uji).
- Bug yang ditemukan & diperbaiki: konfeti formulir memakai Web Worker `blob:` yang diblokir CSP produksi (konfeti tidak pernah tampil) → `confetti.create(..., { useWorker: false })`; link navbar (18 px) dan tombol Case study (20 px) di bawah target sentuh 24 px → diberi padding.
- Catatan: screenshot halaman penuh WebKit tidak selalu mulai dari atas (keanehan WebKit); cek tata letak J01–J04 memakai DOM, bukan screenshot.
- Manual untuk pemilik: M01 buka di iPhone asli, M02 kirim formulir dari HP sampai WhatsApp terbuka, M03 pratinjau link di WhatsApp/LinkedIn.

## 4g. Sinkron LinkedIn, CV baru, CLS font, Lighthouse (4 Des 2026)
- Konten disesuaikan dengan ekspor LinkedIn terbaru (hanya file profil yang dibaca): headline Assistant Manager IT AI & Automation Development, 8 pengalaman kerja dengan periode & departemen persis, CNT Head of Creative Media Division (Okt 2026–sekarang), proyek internal "Branch Performance Analytics Microservices".
- Keputusan pemilik: TensorFlow/PyTorch/UiPath/Power Automate/Go TIDAK dicantumkan sampai benar-benar dipakai.
- CV: `npm run cv` (scripts/build-cv.mjs) merender `public/resume.pdf` A4 2 halaman (~393 KB) dari `personalData.ts` + `cvData.ts` (sertifikasi & bahasa). Foto dari `scripts/cv-photo.png`.
- CLS produksi 0,142 (font swap di .hero-lead) → @font-face "Jakarta Fallback" dengan size-adjust + preload woff2 utama (plugin `preload-fonts` di vite.config.ts).
- M04 kini menjalankan Lighthouse 12 (devDependency): ambang Performance ≥ 90, kategori lain ≥ 95.

## 4h. Fase 6 — Rilis ✅ selesai (4 Des 2026, v2.0.0)
- Pemilik sudah mengecek M01–M03 di perangkat asli (iPhone, kirim formulir ke WhatsApp, pratinjau link): semua lancar.
- README: badge CI/Release/Lighthouse/WCAG/TypeScript, bagian "Quality & Testing", info font & netlify.toml dikoreksi, prasyarat Node 22.18+.
- Dependency: update minor/patch, Lighthouse 12 → 13 (menghapus kerentanan moderat di tool dev). `npm audit` = 0. Vite 8, TypeScript 7, plugin-react 6 sengaja belum dinaikkan (major, tidak ada kebutuhan).
- `package.json` 2.0.0, tag `v2.0.0` + GitHub Release.

## 4i. Audit keamanan & pembersihan riwayat (4 Des 2026)
- Riwayat Git ditulis ulang 2× (git filter-repo) dan di-force-push: (1) alamat rumah + email cadangan di `personalData.js` lama dan pola terlarang di unit test diganti `[removed]`; (2) `resume.pdf` lama (7,4 MB) dihapus dari riwayat karena memuat alamat rumah. Isi versi terakhir identik (tree hash sama). Tag v2.0.0 ikut ditulis ulang.
- Uji data pribadi kini struktural (tanpa menulis datanya): tidak ada `originAddress`/`backupEmail`, satu-satunya email = email publik, tidak ada alamat berkode pos.
- Backup bundle sebelum tiap penulisan ulang + daftar SHA lama + draf permintaan purge GitHub Support ada di folder privat `AI Project/others/gahasa-portfolio-backup/` (di luar repo). **Sampai GitHub Support memproses purge, commit/blob lama masih bisa diambil lewat SHA.**
- Deploy Netlify lama masih menyajikan `resume.pdf` lama lewat permalink deploy; perlu dihapus pemilik di dasbor Netlify (bundle JS lama terbukti tidak memuat alamat: commit d4b78e2 & c30f2f5 dibuild ulang, 0 temuan).
- `main` dilindungi (tanpa force-push/hapus), Dependabot alert + security updates aktif, secret scanning + push protection aktif. 0 secret di seluruh riwayat, token Actions read-only, tanpa webhook/deploy key/secret, kolaborator hanya pemilik. Header keamanan lengkap di gahasapurba.com dan mirror Netlify; `/.env` & `/.git` → 404.

## 4j. Uji Chrome + Safari (10 Des 2026)
Aturan pemilik (9 Des): setiap perubahan diuji di Chrome dan Safari, web + ponsel, terang + gelap (Android/iOS/Windows/Mac lewat emulasi; tanpa Xcode/Android Studio).
- `BROWSER=webkit node e2e/master-checklist.mjs` = web Safari (WebKit) + iPhone; `BROWSER=android` (atau `chromium`) = web Chrome + ponsel Android; tanpa `BROWSER` = matriks lama (web Chromium, ponsel iPhone). Hasil `e2e/out/master-checklist-<browser>.json/.csv`.
- `node e2e/safari.mjs` = **Safari asli** lewat safaridriver (sekali: `sudo safaridriver --enable` + Develop → Allow Remote Automation), web 1440 & 390 × terang/gelap, hanya membaca.
- Hasil 10 Des di produksi: WebKit 168/0, Android 168/0 (Lighthouse ponsel lulus), matriks lama 168/0, Safari asli 44/0. Catatan: Safari macOS tidak berhenti di link saat Tab (hanya Option+Tab), jadi C01 di WebKit desktop memakai Option+Tab.

- **10 Des — sinkron isi dengan kondisi proyek terbaru:** CNT kini memakai motto Bank Mandiri **Akrab, Kompak, Melesat** (AKHLAK dihapus dari portfolio, termasuk "Kudos Champion"), fitur baru CNT (Social Wellbeing Generator, PWA, SEO, statistik pengunjung), checklist CNT 94 skenario, dan keterangan uji Chrome + Safari (WebKit & Safari asli) + Android di kartu CNT/Bapekkris/Finance/QuickDrop. Gambar kartu CNT diambil ulang dari situs (pita 3 warna). `resume.pdf` dibangun ulang (`npm run cv`), tetap 2 halaman: deskripsi CNT sengaja ringkas agar tidak menambah baris.

## 5. Catatan teknis
- Uji: `npx vite preview --port 4173 &` lalu `node e2e/smoke.mjs [URL]` (Playwright sudah devDependency; sekali saja `npx playwright install chromium`).
- Gambar proyek PNG 0,15–2,6 MB (total 6 MB) → WebP di Fase 4. Bundle JS 301 kB (lucide + confetti).
