// Language layer. The page is written in English. A translation maps the English text to the translated text,
// as in zh-Hant.js. Text without a translation stays in English. The address decides the language: ?lang=zh-Hant.

const LANGS = {
  en: { locale: 'en-US', label: 'English', short: 'EN', words: {} },
  'zh-Hant': { locale: 'zh-TW', label: '繁體中文', short: '中文', words: ZH_HANT },
};
let LANG = 'en',
  LOCALE = 'en-US';
function setLang(k) {
  LANG = Object.hasOwn(LANGS, k) ? k : 'en';
  LOCALE = LANGS[LANG].locale;
}
setLang(new URLSearchParams(location.search).get('lang'));
// Translates a text and fills in its {placeholders}.
const tr = (s, o = {}) => (LANGS[LANG].words[s] ?? s).replace(/\{(\w+)\}/g, (m, k) => o[k] ?? m);
// "Label: value" with the colon of the language.
const pair = (label, x) => tr(label) + tr(': ') + x;
// Runs a function in English, for text that another person has to read in English.
function inEnglish(f) {
  const k = LANG;
  setLang('en');
  try {
    return f();
  } finally {
    setLang(k);
  }
}
// The fixed text of index.html. The English original is kept, so the language can change without a reload.
const fixed = [];
function localize(root) {
  if (!fixed.length) {
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const n = walk.currentNode,
        s = n.data.replace(/\s+/g, ' ').trim();
      if (s && !n.parentElement.closest('script, [data-lang]')) {
        const prose = n.parentElement.closest('p, li, dd'); // Chinese has no spaces inside a sentence
        const [a, z] = [/^\s*/, /\s*$/].map(r => n.data.match(r)[0]);
        fixed.push(() => (n.data = tr(s) === s || !prose ? a + tr(s) + z : tr(s)));
      }
    }
    for (const k of ['placeholder', 'aria-label'])
      for (const e of root.querySelectorAll(`[${k}]:not([data-lang])`)) {
        const s = e.getAttribute(k);
        fixed.push(() => e.setAttribute(k, tr(s)));
      }
  }
  document.documentElement.lang = LANG;
  for (const f of fixed) f();
}
