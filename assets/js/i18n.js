// Language layer. The page is written in English. A translation is one more entry in LANGS that maps
// the English text to the translated text, for example LANGS['zh-Hant'] = { locale: 'zh-TW', words: { 'Save draft': '…' } }.
// It is then opened with ?lang=zh-Hant. Text without a translation stays in English.

const LANGS = { en: { locale: 'en-US', words: {} } };
const wanted = new URLSearchParams(location.search).get('lang');
const LANG = Object.hasOwn(LANGS, wanted) ? wanted : 'en';
const LOCALE = LANGS[LANG].locale;
// Translates a text and fills in its {placeholders}.
const tr = (s, o = {}) => (LANGS[LANG].words[s] ?? s).replace(/\{(\w+)\}/g, (m, k) => o[k] ?? m);
// Translates the fixed text of index.html once, when the page starts.
function localize(root) {
  document.documentElement.lang = LANG;
  if (LANG === 'en') return;
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const n = walk.currentNode,
      s = n.data.replace(/\s+/g, ' ').trim();
    if (s && LANGS[LANG].words[s]) n.data = n.data.replace(n.data.trim(), tr(s));
  }
  for (const a of ['placeholder', 'aria-label', 'title'])
    for (const e of root.querySelectorAll(`[${a}]`)) e.setAttribute(a, tr(e.getAttribute(a)));
}
