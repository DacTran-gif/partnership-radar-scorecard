// What the page holds in memory, and the one draft a user can save in this browser.

let st = { cmc: fresh.cmc(), practice: fresh.practice(), mine: fresh.mine() },
  v = 'cmc',
  undo = null;
// Views with typed work that has not been saved, copied or exported.
const dirty = new Set();
let behind = false; // true when Evaluate a Partner has changes that are not in the saved draft
const touch = () => {
  dirty.add(v);
  if (v === 'mine') behind = true;
};
// The stored draft was this form, and it is now deleted or replaced. The form is unsaved again.
const lostDraft = () => {
  if (known) {
    dirty.add('mine');
    behind = true;
  }
  known = false;
};

// ---- Draft. One draft of Evaluate a Partner, written only when the user presses "Save draft".
const KEY = 'partnership-radar:',
  str = x => (typeof x === 'string' ? x : '');
// Rebuilds a case from stored data and drops anything unexpected.
function clean(o) {
  if (o?.rows?.length !== CR.length || !Array.isArray(o.sources)) return null;
  const d = blank();
  for (const f of ['next', 'offer', 'want', 'act', 'name', 'goal', 'date']) d[f] = str(o[f]);
  if (!ASK.act.includes(d.act)) d.act = '';
  d.sources = o.sources.slice(0, 20).map((z, i) =>
    source(str(z?.id) || 'x' + i, {
      name: str(z?.name),
      url: str(z?.url),
      pub: str(z?.pub),
      rev: str(z?.rev),
      type: TYPES.includes(z?.type) ? z.type : '',
    }),
  );
  d.rows = o.rows.map(x => ({
    w: clampW(x?.w),
    e: str(x?.e),
    s: S.includes(x?.s) ? x.s : '',
    q: str(x?.q),
    must: x?.must === '1' ? '1' : '',
    src: d.sources.map(z => z.id).filter(id => x?.src?.includes?.(id)),
  }));
  return d;
}
function readDraft() {
  try {
    const o = JSON.parse(localStorage.getItem(KEY + 'draft')),
      d = clean(o?.data);
    return d && { saved: str(o.saved), d };
  } catch {
    return null;
  }
}
function writeDraft(d, saved) {
  try {
    localStorage.setItem(KEY + 'draft', JSON.stringify({ saved, data: d }));
    return true;
  } catch {
    return false;
  }
}
// Earlier versions saved every view automatically. Keep that work as a draft and remove everything else they stored.
(function upgrade() {
  try {
    const o = JSON.parse(localStorage.getItem(KEY + 'mine'));
    if (o?.rows?.length === CR.length && !Array.isArray(o.sources) && !localStorage.getItem(KEY + 'draft')) {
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
      if (!writeDraft(clean({ ...o, date: '', rows, sources: z }), '')) return;
    }
    for (const k of ['mine', 'practice', 'cmc', 'pilot', 'seen', 'test']) localStorage.removeItem(KEY + k);
  } catch {}
})();
let known = false; // true once this page has saved or restored the stored draft
const when = s => {
  const d = new Date(s);
  return s && !isNaN(d)
    ? `on ${d.toLocaleDateString('en-US', { dateStyle: 'long' })} at ${d.toLocaleTimeString('en-GB', { timeStyle: 'short' })}`
    : 'by an earlier version of this page';
};

// Pilot link: index.html?pilot opens Try the Scorecard and hides View Example until the participant finishes.
const viaPilot = new URLSearchParams(location.search).has('pilot');
let seen = false;
const locked = () => viaPilot && !st.practice.done;
const cur = () => st[v];
const title = () =>
  v === 'cmc'
    ? 'Should we contact CMC Global?'
    : v === 'practice'
      ? 'Score CMC Global yourself'
      : cur().name.trim()
        ? `Should we contact ${cur().name.trim()}?`
        : 'Should we contact this candidate?';
