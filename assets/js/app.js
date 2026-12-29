// Buttons, typing and navigation. Starts the page.

function route() {
  v = HASH[location.hash] || (viaPilot ? 'practice' : 'cmc');
  if (v === 'cmc' && locked()) {
    v = 'practice';
    history.replaceState(null, '', '#practice');
  }
  draw();
}
document.addEventListener('input', e => {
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
    if (k === 's') t.dataset.s = t.value;
  } else if (t.dataset?.z) c.sources[t.dataset.z][t.dataset.f] = t.value;
  else if (t.id.startsWith('m-')) {
    c[t.id.slice(2)] = t.value;
    if (!t.value.trim()) emptied.add(t.id.slice(2));
  } else if (['next', 'improve', 'offer', 'want'].includes(t.id)) c[t.id] = t.value;
  else if (t.id === 'final') c.act = t.value;
  else if (t.name in ASK) c[t.name] = t.value;
  else return;
  $('w-msg').textContent = '';
  undo = null;
  resetLabel();
  touch();
  draftBar();
  summary();
  progress();
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset?.k === 'w') t.value = cur().rows[t.dataset.i].w;
});
// Another tab saved or deleted the draft.
addEventListener('storage', e => {
  if (e.key === KEY + 'draft' || e.key === null) {
    lostDraft();
    draftBar();
  }
});
addEventListener('beforeunload', e => {
  if (dirty.size) e.preventDefault();
});
// Sources: add, add from a criterion (which links it), remove.
document.addEventListener('click', e => {
  const b = e.target.closest?.('#add,[data-add],[data-del]'),
    c = cur();
  if (!b) return;
  if (b.dataset.del) {
    undo = { v, d: structuredClone(c), l: 'remove' };
    const [z] = c.sources.splice(+b.dataset.del, 1);
    c.rows.forEach(x => (x.src = x.src.filter(id => id !== z.id)));
  } else {
    const id = 'n' + Date.now().toString(36) + c.sources.length;
    c.sources.push(source(id));
    if (b.dataset.add) c.rows[b.dataset.add].src.push(id);
    undo = null;
  }
  touch();
  cards();
  resetLabel();
  draftBar();
  summary();
  progress();
  if (b.dataset.del) $('add').focus();
  else $('zname' + (c.sources.length - 1)).focus();
});
for (const b of document.querySelectorAll('[data-save]'))
  b.addEventListener('click', () => {
    const o = readDraft();
    if (o && !known && !confirm(`Replace the draft saved ${when(o.saved)}?`)) return;
    if (writeDraft(cur(), new Date().toISOString())) {
      known = true;
      behind = false;
      dirty.delete('mine');
      draftBar();
      if (b.id === 'save2') {
        b.textContent = 'Saved';
        setTimeout(() => (b.textContent = 'Save draft'), 1800);
      }
    } else draftBar('This browser blocked saving. Use “Export CSV” or “Copy for Notion” to keep your work.');
  });
$('d-load').addEventListener('click', () => {
  const o = readDraft();
  if (!o) return draftBar();
  undo = { v, d: st.mine, l: 'restore' };
  st.mine = o.d;
  known = true;
  behind = false;
  dirty.delete('mine');
  draw();
});
$('d-del').addEventListener('click', () => {
  const o = readDraft();
  if (o && !confirm(`Delete the draft saved ${when(o.saved)}? This cannot be undone.`)) return;
  try {
    localStorage.removeItem(KEY + 'draft');
  } catch {}
  lostDraft();
  draftBar('The saved draft was deleted. The form on this page is unchanged.');
});
// Buttons, not links, because the address hash selects the view.
const goTo = id => {
  const e = $(id);
  e.scrollIntoView();
  e.focus({ preventScroll: true });
};
for (const [b, to] of [
  ['start', () => (v === 'mine' ? 'meta' : 'assess')],
  ['jump', () => 'results'],
  ['view', () => 'results'],
  ['back', () => 'assess'],
])
  $(b).addEventListener('click', () => goTo(to()));
addEventListener('resize', grow);
document.fonts?.addEventListener?.('loadingdone', grow); // the web font can wrap lines differently

for (const b of document.querySelectorAll('[data-restore]'))
  b.addEventListener('click', () => {
    cur().rows.forEach((x, i) => {
      x.w = CR[i][1];
      $('w' + i).value = x.w;
    });
    lastW = 0;
    undo = null;
    resetLabel();
    touch();
    draftBar();
    summary();
    $('w-msg').textContent = 'Default weights restored.';
    if (b.id !== 'restore') $('cov-h').focus({ preventScroll: true }); // this button has just been hidden
  });
$('reset').addEventListener('click', () => {
  if (undo?.v === v) {
    st[v] = undo.d;
    undo = null;
    touch();
  } else {
    undo = { v, d: st[v], l: 'reset' };
    st[v] = fresh[v]();
    dirty.delete(v);
  }
  if (v === 'mine') known = false;
  draw();
});
let copyTimer; // timer that turns "Copied" back into the label
async function copyOut(b, s) {
  const from = v;
  $('mwrap').hidden = true;
  try {
    await navigator.clipboard.writeText(s);
    dirty.delete(from);
    clearTimeout(copyTimer);
    for (const x of [$('copy'), $('notion')]) x.textContent = copyLabel(x);
    b.textContent = 'Copied';
    copyTimer = setTimeout(() => (b.textContent = copyLabel(b)), 1800);
  } catch {
    $('mwrap').hidden = false;
    $('manual').value = s;
    $('manual').focus();
    $('manual').select();
  }
}
$('copy').addEventListener('click', async () => {
  if (v === 'practice') {
    const m = missing();
    if (m.length) {
      tried = true;
      fields();
      m[0][1].focus();
      return;
    }
  }
  await copyOut($('copy'), text());
  showMissing();
  if (v === 'practice' && !cur().done) {
    cur().done = '1';
    progress();
  }
});
// An unfinished scorecard can still be exported. It is labelled, and the missing inputs are marked on the page.
const showMissing = () => {
  if (v === 'mine' && partial()) {
    tried = true;
    fields();
  }
};
$('notion').addEventListener('click', () => {
  copyOut($('notion'), markdown());
  showMissing();
});
$('csv').addEventListener('click', () => {
  const c = cur(),
    a = document.createElement('a'),
    n = c.name
      .trim()
      .replace(/[\\/:*?"<>|\s\x00-\x1f]+/g, '-')
      .replace(/^[-.]+|[-.]+$/g, '');
  a.href = URL.createObjectURL(new Blob([csv()], { type: 'text/csv;charset=utf-8' }));
  a.download = `partner-scorecard-${n || 'candidate'}-${c.date || today()}.csv`;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  dirty.delete(v);
  draftBar();
  showMissing();
});
addEventListener('hashchange', () => {
  undo = null;
  route();
  scrollTo(0, 0);
});
route();
