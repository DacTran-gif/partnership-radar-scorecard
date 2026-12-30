// What the page holds in memory, and the assessments a user can save in this browser.

let st = { cmc: fresh.cmc(), practice: fresh.practice(), mine: fresh.mine() },
  v = 'cmc', // the view: cmc, practice, mine or about
  undo = null;
// Views with typed work that has not been saved, copied or exported.
const dirty = new Set();
let behind = false; // true when New Assessment has changes that are not in its saved copy
const cur = () => st[v];
const touch = () => {
  dirty.add(v);
  if (v === 'mine') behind = true;
};

// ---- Saved assessments. They are written only when the user presses a button.
const KEY = 'partnership-radar:',
  str = x => (typeof x === 'string' ? x : '');
// Rebuilds an assessment from stored data and drops anything unexpected.
function clean(o) {
  if (!Array.isArray(o?.rows) || !Array.isArray(o.sources)) return null;
  const d = fresh.mine(),
    keys = keysOf(d);
  let rows = o.rows;
  // Version 03.1 had six criteria. The new one joins at 0%, so the user's own weights and result stay as they were.
  if (rows.length === 6) {
    d.rows[keys.indexOf('commercial')].w = 0;
    rows = [...rows.slice(0, 5), { ...d.rows[keys.indexOf('commercial')] }, rows[5]];
  }
  if (rows.length !== keys.length) return null;
  for (const f of TEXTS) d[f] = str(o[f]);
  d.act =
    { 'Request additional information': DECISIONS[1], 'Place the candidate on hold': DECISIONS[4] }[d.act] ?? d.act;
  if (![...DECISIONS, ...ASK.act].includes(d.act)) d.act = '';
  d.mode = o.mode === 'quick' ? 'quick' : 'full';
  d.sources = o.sources.slice(0, 20).map((z, i) =>
    source(str(z?.id) || 'x' + i, {
      name: str(z?.name),
      url: str(z?.url),
      pub: str(z?.pub),
      rev: str(z?.rev),
      type: TYPES.includes(z?.type) ? z.type : '',
    }),
  );
  d.rows = rows.map(x => ({
    w: clampW(x?.w),
    e: str(x?.e),
    s: S.includes(x?.s) ? x.s : '',
    q: str(x?.q),
    must: x?.must === '1' ? '1' : '',
    src: d.sources.map(z => z.id).filter(id => x?.src?.includes?.(id)),
  }));
  return d;
}
const read = k => {
  try {
    return JSON.parse(localStorage.getItem(KEY + k));
  } catch {
    return null;
  }
};
// Every saved assessment, the last one saved first.
const saved = () =>
  (Array.isArray(read('assessments')?.items) ? read('assessments').items : [])
    .map(o => ({ id: str(o?.id), saved: str(o?.saved), d: clean(o?.data) }))
    .filter(o => o.id && o.d)
    .sort((a, b) => (b.saved > a.saved ? 1 : -1));
function store(items) {
  try {
    const data = d => ({ ...d, id: undefined, stamp: undefined });
    localStorage.setItem(
      KEY + 'assessments',
      JSON.stringify({ version: 4, items: items.map(o => ({ id: o.id, saved: o.saved, data: data(o.d) })) }),
    );
    return true;
  } catch {
    return false;
  }
}
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
// Brings over what earlier versions stored: the single draft of Version 03, and the automatic copies before it.
(function upgrade() {
  try {
    const found = [],
      draft = read('draft'),
      o = read('mine');
    if (clean(draft?.data)) found.push({ id: newId(), saved: str(draft.saved), d: clean(draft.data) });
    else if (o?.rows?.length === 6 && !Array.isArray(o.sources)) {
      const z = [],
        add = (name, pub, type) => {
          name = str(name).trim();
          if (!name) return [];
          let f = z.find(x => x.name === name);
          if (!f) z.push((f = source(String(z.length + 1), { name, pub: str(pub), rev: '' })));
          f.type = f.type || type || '';
          return [f.id];
        };
      const T = { Customer: 'Customer', 'Independent source': 'Independent', 'Vendor only': 'Vendor' };
      add(o.src, o.date);
      const rows = o.rows.map(x => ({
        ...x,
        src: [
          ...add(x.same ? o.src : x.src, x.same ? o.date : '', T[x.kind]),
          ...(x.s === 'Conflict' ? add(x.src2) : []),
        ],
      }));
      found.push({ id: newId(), saved: '', d: clean({ ...o, date: '', rows, sources: z }) });
    }
    // The old copy is removed only after the new one is in place.
    if (found.length && !store([...saved(), ...found])) return;
    for (const k of ['draft', 'mine', 'practice', 'cmc', 'pilot', 'seen', 'test']) localStorage.removeItem(KEY + k);
  } catch {}
})();
const mineBlank = () => {
  const d = fresh.mine();
  return JSON.stringify({ ...st.mine, id: '', stamp: '', mode: d.mode }) === JSON.stringify(d);
};
// The saved copy of the open form was deleted. The form is unsaved again.
function lost() {
  if (st.mine.id && !saved().some(o => o.id === st.mine.id)) {
    st.mine.id = st.mine.stamp = '';
    if (!mineBlank()) {
      dirty.add('mine');
      behind = true;
    }
  }
}
const when = s => {
  const d = new Date(s);
  return s && !isNaN(d)
    ? d.toLocaleDateString(LOCALE, { dateStyle: 'medium' }) +
        (LANG === 'en' ? ', ' : ' ') +
        d.toLocaleTimeString('en-GB', { timeStyle: 'short' })
    : tr('by an earlier version');
};

// Pilot link: index.html?pilot opens Practice and hides Example until the participant finishes.
const viaPilot = new URLSearchParams(location.search).has('pilot');
let seen = false;
const locked = () => viaPilot && !st.practice.done;
const title = () =>
  v === 'cmc'
    ? tr('Should we contact CMC Global?')
    : v === 'practice'
      ? tr('Score CMC Global yourself')
      : cur().name.trim()
        ? tr('Should we contact {name}?', { name: cur().name.trim() })
        : tr('Should we contact this candidate?');
