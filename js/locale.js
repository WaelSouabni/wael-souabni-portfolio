// Browser language on the entry URL; explicit language URLs always win.
(function () {
  const supported = ['fr', 'en', 'ar'];
  const fromSystem = () => (navigator.languages || [navigator.language || '']).map(l => l.toLowerCase().split('-')[0]).find(l => supported.includes(l)) || 'en';
  const preference = () => {
    try { const p = localStorage.getItem('portfolio-language-choice'); if (supported.includes(p)) return p; } catch (_) {}
    return fromSystem();
  };
  if (location.pathname === '/' && !location.search.includes('lang=fr')) {
    const lang = preference();
    if (lang !== 'fr') location.replace('/' + lang + '/' + location.search + location.hash);
  }
  document.addEventListener('click', event => {
    const a = event.target.closest('a[data-language]');
    if (!a) return;
    const lang = a.dataset.language;
    try {
      if (lang === 'auto') localStorage.removeItem('portfolio-language-choice');
      else localStorage.setItem('portfolio-language-choice', lang);
    } catch (_) {}
  });
})();
