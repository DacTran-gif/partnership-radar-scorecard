// Buttons, typing and navigation. Starts the page.

function route() {
  v = HASH[location.hash] || (viaPilot ? 'practice' : 'cmc');
  if (v === 'cmc' && locked()) {
    v = 'practice';
    history.replaceState(null, '', '#practice');
  }
  draw();
}
const goTo = e => {
  e.scrollIntoView({ block: 'start' });
  e.focus({ preventScroll: true });
};
const jump = e => {
  e.focus({ preventScroll: true });
  e.scrollIntoView({ block: 'center' });
};
const changed = () => {
  $('w-msg').textContent = '';
  undo = null;
  resetLabel();
  touch();
  summary();
  progress();
};

// ---- Typing
document.addEventListener('input', e => {
  if (v === 'about') return;
  const t = e.target,
    c = cur(),
    k = t.dataset?.k;
  if (k === 'link') {
    const r = c.rows[t.dataset.i],
      id = t.dataset.id;
    r.src = t.checked ? [...r.src, id] : r.src.filter(x => x !== id);
  } else if (k) {
    const r = c.rows[t.dataset.i];
    r[k] = k === 'w' ? clampW(t.value) : k === 'must' ? (t.checked ? '1' : '') : t.value;
    if (k === 'w') lastW = +t.dataset.i;
    if (k === 'w' && t.value !== '' && t.value !== String(r.w)) t.value = r.w;
  } else if (t.dataset?.z) c.sources[t.dataset.z][t.dataset.f] = t.value;
  else if (t.dataset?.t) {
    c[t.dataset.t] = t.value;
    if (!t.value.trim()) emptied.add(t.dataset.t);
  } else if (t.id === 'improve') c.improve = t.value;
  else if (t.name === 'mode') {
    c.mode = t.value;
    return setMode(t.value);
  } else if (t.name in ASK) c[t.name] = t.value;
  else return;
  changed();
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset?.k === 'w') t.value = cur().rows[t.dataset.i].w;
});
// Quick and Detailed show the same data, so switching never loses anything.
function setMode(m) {
  const c = cur();
  c.mode = m;
  undo = null;
  touch();
  if (m === 'full') {
    // Open the first criterion that needs more than its status.
    const i = c.rows.findIndex(x => required(x) && (!x.s || bad(c, x)));
    opened.mine = new Set([Math.max(i, 0)]);
  }
  draw();
}
addEventListener('storage', e => {
  if (e.key !== KEY + 'assessments' && e.key !== null) return;
  lost();
  if (v !== 'mine') return;
  list();
  saveState();
});
addEventListener('beforeunload', e => {
  if (dirty.size) e.preventDefault();
});

// ---- Criteria and sources
document.addEventListener('click', e => {
  const b = e.target.closest?.('button');
  if (!b || v === 'about') return;
  const c = cur(),
    o = b.dataset;
  if (o.open) expand(+o.open, b.getAttribute('aria-expanded') !== 'true');
  else if (o.next) {
    const i = +o.next;
    expand(i, false);
    expand(i + 1, true);
    goTo($('h' + (i + 1)));
  } else if (b.id === 'add' || o.add) {
    const id = 'n' + Date.now().toString(36) + c.sources.length;
    c.sources.push(source(id));
    if (o.add) c.rows[o.add].src.push(id);
    cards();
    changed();
    jump($('zname' + (c.sources.length - 1)));
  } else if (o.del) {
    const d = structuredClone(c),
      [z] = c.sources.splice(+o.del, 1);
    c.rows.forEach(x => (x.src = x.src.filter(id => id !== z.id)));
    cards();
    changed();
    undo = { v, d, l: 'remove', dirty: true, behind: true };
    resetLabel();
    $('add').focus();
  }
});
$('all').addEventListener('click', () => {
  const on = !allOpen();
  cur().rows.forEach((x, i) => expand(i, on));
});
$('go-full').addEventListener('click', () => {
  setMode('full');
  goTo($('assess'));
});
$('fix').addEventListener('click', () => {
  tried = true;
  fields();
  const x = todo()[0];
  if (x) jump(x[1]());
});
for (const b of document.querySelectorAll('[data-restore]'))
  b.addEventListener('click', () => {
    const w = Object.values(FRAMEWORKS[cur().fw].weights);
    cur().rows.forEach((x, i) => (x.w = $('w' + i).value = w[i]));
    lastW = 0;
    changed();
    $('w-msg').textContent = tr('Default weights restored.');
    if (b.id !== 'restore') $('cov-h').focus({ preventScroll: true }); // this button has just been hidden
  });

// Changes the words on a button and keeps its text node, which localize() needs to find it again.
const label = (b, s) => (b.firstChild.data = s);

// ---- Saving. The browser stores something only after one of these buttons is pressed.
const BLOCKED = 'This browser blocked saving. Use Export CSV or Copy for Notion to keep your work.';
const leaving = () =>
  !behind || mineBlank() || confirm(tr('This assessment has changes that are not saved. Continue and lose them?'));
function openForm(d) {
  st.mine = d;
  behind = false;
  dirty.delete('mine');
  undo = null;
  opened.mine = new Set([0]);
  draw();
}
function save() {
  if (mineBlank()) return saveState(tr('There is nothing to save yet.'));
  const c = st.mine,
    L = saved(),
    old = L.find(o => o.id === c.id);
  if (
    old &&
    old.saved !== c.stamp &&
    !confirm(
      tr('This assessment was saved again in another tab, {when}. Replace that copy?', { when: when(old.saved) }),
    )
  )
    return;
  const id = c.id || newId(),
    at = new Date().toISOString();
  if (!store([...L.filter(o => o.id !== id), { id, saved: at, d: c }])) return saveState(tr(BLOCKED));
  c.id = id;
  c.stamp = at;
  if (undo?.v === 'mine') Object.assign(undo.d, { id, stamp: at }); // undoing a removed source stays in this saved copy
  behind = false;
  dirty.delete('mine');
  list();
  saveState();
  return true;
}
for (const b of document.querySelectorAll('[data-save]'))
  b.addEventListener('click', () => {
    if (!save()) return;
    label(b, tr('Saved'));
    setTimeout(() => label(b, tr('Save Draft')), 1800);
  });
$('new').addEventListener('click', () => {
  if (!leaving()) return;
  openForm(fresh.mine());
  jump($('m-name'));
});
// Pressed while an assessment is already open, New Assessment starts a blank one.
$('nav-new').addEventListener('click', e => {
  if (v !== 'mine' || mineBlank()) return;
  e.preventDefault();
  $('new').click();
});
$('list').addEventListener('click', e => {
  const o = e.target.closest('button')?.dataset;
  if (!o) return;
  const id = o.edit || o.dup || o.rm,
    L = saved(),
    x = L.find(k => k.id === id);
  if (!x) return list();
  const n = x.d.name.trim() || tr('Unnamed candidate');
  if (o.edit) {
    if (id === st.mine.id && !behind) return goTo($('meta'));
    if (!leaving()) return;
    openForm({ ...x.d, id, stamp: x.saved });
    goTo($('meta'));
  } else if (o.dup) {
    const d = { ...x.d, name: tr('{name} (copy)', { name: n.slice(0, 70) }) };
    if (!store([...L, { id: newId(), saved: new Date().toISOString(), d }])) return saveState(tr(BLOCKED));
    list();
    $('list').querySelector('button')?.focus();
  } else {
    if (!confirm(tr('Delete the saved assessment “{name}”? This cannot be undone.', { name: n }))) return;
    store(L.filter(k => k.id !== id));
    lost();
    list();
    saveState();
    ($('saved').hidden ? $('save') : $('new')).focus();
  }
});
$('reset').addEventListener('click', () => {
  if (undo?.v === v) {
    st[v] = undo.d;
    if (undo.dirty) dirty.add(v);
    if (v === 'mine') behind = undo.behind;
    undo = null;
    lost();
  } else {
    undo = { v, d: st[v], l: v === 'mine' ? 'clear' : 'reset', dirty: dirty.has(v), behind };
    st[v] = fresh[v]();
    dirty.delete(v);
  }
  draw();
});

// ---- Moving around the page
$('start').addEventListener('click', () => goTo($('results')));
$('evid').addEventListener('click', () => showEvidence(!evidence));
$('back').addEventListener('click', () => goTo($('assess')));
$('view').addEventListener('click', () => goTo($('results')));
for (const b of document.querySelectorAll('[data-to]')) b.addEventListener('click', () => goTo($(b.dataset.to)));
addEventListener('resize', grow);
document.fonts?.addEventListener?.('loadingdone', grow); // the web font can wrap lines differently

// ---- Copying and exporting
async function copyOut(b, s, after) {
  const from = v;
  $('mwrap').hidden = true;
  try {
    await navigator.clipboard.writeText(s);
    if (after) dirty.delete(from); // the whole scorecard was copied
    clearTimeout(b.timer);
    b.dataset.label ||= b.textContent;
    label(b, tr('Copied'));
    b.timer = setTimeout(() => {
      label(b, after ? after() : b.dataset.label);
      delete b.dataset.label;
    }, 1800);
  } catch {
    ($('brief').open ? $('brief-m') : $('mhome')).append($('mwrap'));
    $('mwrap').hidden = false;
    $('manual').value = s;
    $('manual').focus();
    $('manual').select();
  }
}
// An unfinished scorecard can still be exported. It is labelled, and the missing inputs are marked on the page.
const showMissing = () => {
  if (v === 'mine' && partial(cur())) {
    tried = true;
    fields();
  }
};
$('copy').addEventListener('click', async () => {
  const from = v; // the user can open another view while the browser is still copying
  if (v === 'practice') {
    const m = missing();
    if (m.length) {
      tried = true;
      fields();
      jump(m[0][1]());
      return;
    }
  }
  await copyOut($('copy'), text(), () => copyLabel($('copy')));
  if (v === from) showMissing();
  if (from === 'practice' && !st.practice.done) {
    st.practice.done = '1';
    progress();
    tabs();
  }
});
$('notion').addEventListener('click', () => {
  copyOut($('notion'), markdown(), () => copyLabel($('notion')));
  showMissing();
});
const fileName = s =>
  s
    .trim()
    .replace(/[\\/:*?"<>|\s\x00-\x1f]+/g, '-')
    .replace(/^[-.]+|[-.]+$/g, '') || 'candidate';
function download(s, type, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([s], { type }));
  a.download = name;
  ($('brief').open ? $('brief') : document.body).append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}
$('csv').addEventListener('click', () => {
  download(csv(), 'text/csv;charset=utf-8', `partner-scorecard-${fileName(cur().name)}-${cur().date || today()}.csv`);
  dirty.delete(v);
  showMissing();
});
$('mail').addEventListener('click', () => copyOut($('mail'), requestText(cur())));

// ---- Call brief
$('brief-b').addEventListener('click', () => {
  const c = cur();
  put('brief-h', tr('Call brief: {name}', { name: c.name.trim() || tr('Unnamed candidate') }));
  $('brief-c').innerHTML =
    brief(c, verdict())
      .map(x => {
        const k = x.ordered && gaps(c).some(g => g.q) ? 'ol' : 'ul';
        return `<section><h3>${x.h}${x.tag ? ` <span class="tag ${x.tag}">${tr(TAGS[x.tag])}</span>` : ''}</h3><${k}>${x.items.map(s => `<li>${esc(s)}</li>`).join('')}</${k}></section>`;
      })
      .join('') +
    `<p class="soft">${tr('Evidence and sources are as entered by the user. The page has not verified them.')}</p>`;
  $('brief').showModal();
  $('brief-c').scrollTop = 0;
});
$('brief-x').addEventListener('click', () => $('brief').close());
$('brief').addEventListener('close', () => {
  $('mhome').append($('mwrap'));
  $('mwrap').hidden = true;
});
$('brief-y').addEventListener('click', () => copyOut($('brief-y'), briefText(cur(), verdict())));
$('brief-d').addEventListener('click', () =>
  download(briefText(cur(), verdict()), 'text/plain;charset=utf-8', `call-brief-${fileName(cur().name)}.txt`),
);

// Changes the language in place, so nothing the user typed is lost. The address keeps the choice and can be shared.
$('lang').addEventListener('click', () => {
  for (const b of document.querySelectorAll('[data-label]')) {
    clearTimeout(b.timer); // a button that still says “Copied” gets its own words back below
    delete b.dataset.label;
  }
  const u = new URL(location.href);
  setLang($('lang').lang);
  if (LANG === 'en') u.searchParams.delete('lang');
  else u.searchParams.set('lang', LANG);
  history.replaceState(null, '', u.href.replace(/([?&][^=&#]+)=(?=[&#]|$)/g, '$1')); // "?pilot" stays as it was
  localize(document.body);
  constant();
  draw(true);
});
addEventListener('hashchange', () => {
  undo = null;
  $('brief').close();
  route();
  scrollTo(0, 0);
});
route();
// After the Back button, a browser would put old text into the fields that the page itself no longer holds.
for (const e of document.querySelectorAll('input, select, textarea')) e.autocomplete = 'off';
