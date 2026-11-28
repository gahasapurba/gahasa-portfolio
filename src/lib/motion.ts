import confetti from 'canvas-confetti';

export function prefersReducedMotion(): boolean {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

/** Confetti kecil; dilewati bila pengunjung meminta gerakan dikurangi. */
export function celebrate(options: confetti.Options = {}) {
  if (prefersReducedMotion()) return;
  confetti({ particleCount: 70, spread: 70, colors: ['#f0b429', '#a16207', '#f5f3ee'], ...options });
}
