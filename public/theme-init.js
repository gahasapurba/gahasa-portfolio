// Dijalankan sebelum render agar tidak berkedip: pilihan pengunjung, lalu tema OS.
(function () {
  var theme;
  try { theme = localStorage.getItem('gahasa_theme'); } catch { theme = null; }
  if (theme !== 'light' && theme !== 'dark') {
    theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  document.documentElement.setAttribute('data-theme', theme);
})();
