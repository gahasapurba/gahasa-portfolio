import confetti from 'canvas-confetti';

export function prefersReducedMotion(): boolean {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

// Tanpa Web Worker: bawaan canvas-confetti membuat worker dari blob:, yang diblokir
// CSP `script-src 'self'` di produksi sehingga konfeti tidak pernah tampil.
let fire: confetti.CreateTypes | null = null;

/** Confetti kecil; dilewati bila pengunjung meminta gerakan dikurangi. */
export function celebrate(options: confetti.Options = {}) {
  if (prefersReducedMotion()) return;
  fire ??= confetti.create(undefined, { resize: true, useWorker: false });
  fire({ particleCount: 70, spread: 70, colors: ['#f0b429', '#a16207', '#f5f3ee'], ...options });
}
