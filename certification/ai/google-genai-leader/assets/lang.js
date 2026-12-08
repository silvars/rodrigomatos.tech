// Shared PT/EN toggle for the Generative AI Leader study hub.
// Each page defines window.GL_I18N = { pt: {...}, en: {...} } (and optionally
// window.GL_TITLES = { pt, en }) before loading this script. Language choice is
// shared with the rest of rodrigomatos.tech via the same "lang" localStorage key.
(function () {
  const KEY = 'lang';

  function detect() {
    let saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    return saved || ((navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en');
  }

  function apply(lang) {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    const dict = (window.GL_I18N || {})[lang] || {};
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const v = dict[el.getAttribute('data-i18n')];
      if (v !== undefined) el.innerHTML = v;
    });
    const pt = document.getElementById('btn-pt'), en = document.getElementById('btn-en');
    if (pt) { pt.classList.toggle('active', lang === 'pt'); pt.setAttribute('aria-pressed', String(lang === 'pt')); }
    if (en) { en.classList.toggle('active', lang === 'en'); en.setAttribute('aria-pressed', String(lang === 'en')); }
    if (window.GL_TITLES && window.GL_TITLES[lang]) document.title = window.GL_TITLES[lang];
    window.GLLang = lang;
    document.dispatchEvent(new CustomEvent('gl-lang-change', { detail: { lang } }));
  }

  window.setLang = function (lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    apply(lang);
  };
  window.GLLang = detect();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => apply(window.GLLang));
  } else {
    apply(window.GLLang);
  }
})();
