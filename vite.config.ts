import { defineConfig } from 'vite';
import type { Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';

// Header keamanan yang sama dengan produksi (netlify.toml), supaya `vite preview`
// dan uji e2e lokal menangkap pelanggaran CSP sebelum deploy.
const netlify = readFileSync(new URL('./netlify.toml', import.meta.url), 'utf8');
const csp = netlify.match(/Content-Security-Policy = "([^"]+)"/)?.[1];
if (!csp) throw new Error('CSP tidak ditemukan di netlify.toml');

// Preload font utama (nama file ber-hash baru diketahui saat build) agar tiba sebelum teks dirender.
const PRELOAD_FONTS = [/plus-jakarta-sans-latin-wght-normal-.*\.woff2$/, /jetbrains-mono-latin-500-normal-.*\.woff2$/];
const preloadFonts = (): Plugin => ({
  name: 'preload-fonts',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(_html, ctx) {
      return Object.keys(ctx.bundle ?? {})
        .filter((f) => PRELOAD_FONTS.some((re) => re.test(f)))
        .map((f) => ({ tag: 'link', attrs: { rel: 'preload', href: `/${f}`, as: 'font', type: 'font/woff2', crossorigin: '' }, injectTo: 'head' as const }));
    }
  }
});

export default defineConfig({
  plugins: [react(), preloadFonts()],
  build: {
    // Jangan sisipkan aset sebagai data: URI; CSP produksi hanya mengizinkan 'self'.
    assetsInlineLimit: 0
  },
  server: {
    port: 3000,
    open: false
  },
  preview: {
    headers: { 'Content-Security-Policy': csp }
  }
});
