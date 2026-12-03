import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';

// Header keamanan yang sama dengan produksi (netlify.toml), supaya `vite preview`
// dan uji e2e lokal menangkap pelanggaran CSP sebelum deploy.
const netlify = readFileSync(new URL('./netlify.toml', import.meta.url), 'utf8');
const csp = netlify.match(/Content-Security-Policy = "([^"]+)"/)?.[1];
if (!csp) throw new Error('CSP tidak ditemukan di netlify.toml');

export default defineConfig({
  plugins: [react()],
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
