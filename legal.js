const supportedLanguages = ['fr', 'en', 'de', 'es'];
const browserLanguage = (navigator.language || 'fr').slice(0, 2);
let savedLanguage = null;
try { savedLanguage = localStorage.getItem('uv-mate-site-language'); } catch (_) {}

function setLegalLanguage(language) {
  const next = supportedLanguages.includes(language) ? language : 'fr';
  document.documentElement.lang = next;
  document.querySelectorAll('[data-legal-language]').forEach((section) => {
    section.classList.toggle('active', section.dataset.legalLanguage === next);
  });
  document.querySelectorAll('[data-language]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.language === next));
  });
  const active = document.querySelector(`[data-legal-language="${next}"]`);
  if (active?.dataset.title) document.title = active.dataset.title;
  try { localStorage.setItem('uv-mate-site-language', next); } catch (_) {}
}

document.querySelectorAll('[data-language]').forEach((button) => {
  button.addEventListener('click', () => setLegalLanguage(button.dataset.language));
});
document.querySelectorAll('[data-year]').forEach((node) => { node.textContent = new Date().getFullYear(); });
setLegalLanguage(savedLanguage || (supportedLanguages.includes(browserLanguage) ? browserLanguage : 'fr'));
