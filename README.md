# Gahasa Purba — Personal Portfolio

[![Production](https://img.shields.io/badge/Production-gahasapurba.com-f59e0b?style=for-the-badge&logo=googlechrome&logoColor=white)](https://gahasapurba.com)
[![CI](https://img.shields.io/github/actions/workflow/status/gahasapurba/gahasa-portfolio/ci.yml?branch=main&style=for-the-badge&logo=githubactions&logoColor=white&label=CI)](https://github.com/gahasapurba/gahasa-portfolio/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/gahasapurba/gahasa-portfolio?style=for-the-badge&color=8a5600)](https://github.com/gahasapurba/gahasa-portfolio/releases)
[![Lighthouse](https://img.shields.io/badge/Lighthouse-100%20%C2%B7%20100%20%C2%B7%20100%20%C2%B7%20100-0cce6b?style=for-the-badge&logo=lighthouse&logoColor=white)](#-quality--testing)
[![WCAG 2.1 AA](https://img.shields.io/badge/WCAG_2.1_AA-0_violations-2e7d32?style=for-the-badge)](#-quality--testing)
[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript_strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite_7-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)

Official personal portfolio website for **Gahasa Timothius B.P. Purba**, Software Engineer Assistant Manager of IT AI & Automation Development at **PT Bank Mandiri (Persero) Tbk** and Cum Laude Software Engineering graduate from **Institut Teknologi Del**.

Live URL: **[https://gahasapurba.com](https://gahasapurba.com)** *(mirror: [gahasa-purba-portfolio.netlify.app](https://gahasa-purba-portfolio.netlify.app))*

---

## 🌟 Highlights

- **Obsidian & Gold, Dark and Light**: Minimal typographic layout with gold accents; the theme follows the OS until the visitor picks one, with no flash on load.
- **Comprehensive Career & Leadership Timeline**:
  - **Work Experience**: Bank Mandiri (IT AI & Automation, Wholesale Banking, Enterprise Services, Onboarding & Services, IT ODP), PT. Infosys Solusi Terpadu (BYOND by BSI), PT. Investree Radhika Jaya (Fintech Marketplace - Top 3 Best Apprentice).
  - **Organizational Milestones**: Chairman of KPU Del (pioneered the Unique Voting Code/UVC system), Deputy Head of KOMINFO BEM IT Del, GDSC Core Team, and Head of Creative Media Division at Culture Network Team (CNT) IT APD.
- **Project Showcase**: Organization portals used by hundreds of Bank Mandiri employees a day (CNT IT APD, Bapekkris), personal tools (QuickDrop, Gahasa Finance), banking backend work described at impact level, and earlier full-stack projects, filterable by category. Four projects open a short case study (problem, approach, outcome).
- **CV generated from the same data**: `npm run cv` renders a 2-page A4 `resume.pdf` from `src/data`, so the CV never drifts from the site.
- **Direct Engagement Channels**: Instant WhatsApp direct chat redirection, integrated CV/resume download, Linktree hub, and social channels.
- **Fast, Accessible, Locked Down**: Lighthouse 100 in all four categories on mobile, WCAG 2.1 AA with 0 violations, no third-party requests, a strict self-only Content Security Policy, keyboard-friendly tabs and menu, reduced-motion support.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend Framework** | [React 19](https://react.dev/) + [Vite 7](https://vitejs.dev/) + TypeScript (strict) |
| **Styling & Theming** | Vanilla CSS design tokens, obsidian & gold dark/light themes that follow the OS until chosen |
| **Icons & Effects** | [Lucide React](https://lucide.dev/), [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti) |
| **Typography** | Plus Jakarta Sans, JetBrains Mono, self-hosted via Fontsource with preload and metric-matched fallback (no layout shift) |
| **Quality** | Vitest (data & content rules), ESLint, Playwright UI smoke tests, a 49-scenario master checklist (Chromium web + WebKit mobile), axe WCAG 2.1 AA audit, LCP/CLS check, GitHub Actions CI |
| **Deployment & Hosting** | [Netlify](https://www.netlify.com/) auto-deploy from `main`, custom domain, security headers, immutable asset caching |

---

## 📁 Project Structure

```text
gahasa-portfolio/
├── .github/workflows/ci.yml      # Lint, test, build & UI smoke tests on every push
├── e2e/
│   ├── smoke.mjs                 # Playwright checks: web/mobile × light/dark
│   ├── axe.mjs                   # WCAG 2.1 AA audit (axe-core), 4 matrices
│   ├── master-checklist.mjs      # 49 scenarios × 4 matrices, JSON/CSV report
│   ├── perf.mjs                  # LCP/CLS/transfer on a throttled phone
│   └── dom-snapshot.mjs          # DOM snapshots to prove refactors keep the UI identical
├── public/                       # WebP images, og-image, favicon, robots/sitemap, 404 page, resume.pdf
├── scripts/                      # build-cv.mjs (resume.pdf), optimize-images.mjs (WebP), og-image.mjs
├── src/
│   ├── components/
│   │   ├── Navbar.tsx, HeroSection.tsx, ExperienceSection.tsx,
│   │   │   ProjectsSection.tsx, SkillsAndEducation.tsx, ContactSection.tsx
│   │   ├── experience/ExperienceRow.tsx, projects/ProjectRow.tsx
│   │   ├── contact/FormField.tsx
│   │   └── ui/                   # Tabs (ARIA), SectionHead
│   ├── data/                     # personalData.ts (site content), cvData.ts (certifications, languages)
│   ├── lib/                      # theme.ts, motion.ts, whatsapp.ts
│   ├── __tests__/                # Vitest: data integrity & content rules
│   ├── styles/globals.css        # Design tokens, themes & media queries
│   ├── types.ts                  # Content types & project categories
│   ├── App.tsx
│   └── main.tsx
├── netlify.toml                  # Build, security headers (CSP), caching
└── vite.config.ts
```

---

## 🚀 Getting Started Locally

### Prerequisites
- **Node.js** 22.18 or newer (CI uses 22; `npm run cv` imports `.ts` files directly)
- **npm**

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/gahasapurba/gahasa-portfolio.git
   cd gahasa-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Check & build:**
   ```bash
   npm run lint
   npm test
   npm run build        # strict typecheck + production build
   npm run cv           # regenerate public/resume.pdf from src/data
   ```

5. **UI smoke tests (optional):**
   ```bash
   npx playwright install chromium webkit
   npx vite preview --port 4173 &
   node e2e/smoke.mjs
   node e2e/axe.mjs
   node e2e/master-checklist.mjs http://localhost:4173   # default target: https://gahasapurba.com
   ```
   `vite preview` sends the same Content Security Policy as `netlify.toml`, so CSP violations show up locally.
   The production build is written to `dist/`.

---

## ✅ Quality & Testing

| Check | Where | Result (production, 4 Dec 2026) |
| :--- | :--- | :--- |
| Lint, unit tests, strict build | CI on every push | ✅ 21 tests |
| UI smoke + axe WCAG 2.1 AA, web/mobile × light/dark | CI on every push | ✅ 0 violations |
| Master checklist, 49 scenarios × 4 matrices (Chromium 1366×900, WebKit 440×956) | `node e2e/master-checklist.mjs` | ✅ 168 pass, 0 fail |
| Lighthouse (mobile, default throttling) | master checklist M04 | ✅ 100 / 100 / 100 / 100 |
| Throttled phone load (4× CPU, slow 4G) | master checklist L01 | ✅ LCP 1.3 s, CLS 0, 166 KB, 0 third-party requests |

---

## 📬 Contact & Connect

- **Website**: [gahasapurba.com](https://gahasapurba.com)
- **LinkedIn**: [linkedin.com/in/gahasapurba](https://www.linkedin.com/in/gahasapurba)
- **Email**: [gahasapurba@gahasapurba.com](mailto:gahasapurba@gahasapurba.com)
- **WhatsApp**: [+62 811-6120-030](https://api.whatsapp.com/send?phone=628116120030)
- **Linktree**: [linktr.ee/gahasapurba](https://linktr.ee/gahasapurba)

---

&copy; 2026 Gahasa Timothius B.P. Purba. All rights reserved.

