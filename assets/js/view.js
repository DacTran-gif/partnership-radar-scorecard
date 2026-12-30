// Draws the page from the current state. Decisions come from rules.js.

const $ = id => document.getElementById(id);
// Makes text from the user safe to place inside HTML.
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const html = (id, s) => {
  const e = $(id);
  if (e.dataset.h !== s) {
    e.dataset.h = s;
    e.innerHTML = s;
  }
};
const put = (id, s) => {
  if ($(id).textContent !== s) $(id).textContent = s;
};
const show = (on, ...ids) => ids.forEach(id => ($(id).hidden = !on));
function mark(id, msg) {
  const f = $(id),
    m = $('er-' + id);
  if (!f || !m) return;
  if (msg) f.setAttribute('aria-invalid', 'true');
  else f.removeAttribute('aria-invalid');
  m.hidden = !msg;
  if (m.textContent !== (msg || '')) m.textContent = msg || '';
}

// ---- Icons: simple line icons in the style of Lucide.
const ICON = {
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pencil: '<path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.8M12 16.7v.1"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  message: '<path d="M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16M9 15l2 2 4-4"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.7 2.7L16 9.8"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="m5.7 5.7 12.6 12.6"/>',
  half: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',
  alert: '<path d="M12 4 2.8 20h18.4zM12 10v4M12 17v.1"/>',
  x: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
  minus: '<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  empty: '<circle cx="12" cy="12" r="9" stroke-dasharray="3 3.3"/>',
};
const svg = (k, n = 18) =>
  `<svg class="i" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
const STATUS_ICON = {
  Supported: 'check',
  Partial: 'half',
  Unknown: 'help',
  Conflict: 'alert',
  [FAIL]: 'x',
  [NA]: 'minus',
};
const badge = (s, words) => `<span class="st" data-s="${s}">${svg(STATUS_ICON[s] || 'empty', 16)}${words}</span>`;
const chip = (c, x) => badge(effective(c, x), statusText(c, x));
const mustTag = () => ` <span class="tag must">${tr('Must-have')}</span>`;
const paint = x => (x.color ? `style="background-color:var(${x.color})` : 'class="fix" style="');

// ---- What the user has done with the open form
let tried = false, // true after an attempt to finish or export: then empty fields are marked too
  lastW = 0;
const emptied = new Set(); // candidate fields the user has cleared
let evidence = false; // Example: the criteria and the source stay folded until the reader asks for them
const opened = { cmc: new Set(), practice: new Set([0]), mine: new Set([0]) };

const er = id => `<span class="er" id="er-${id}" hidden></span>`;
// ---- Criteria rows
function rows() {
  const c = cur(),
    ro = v === 'cmc',
    quick = c.mode === 'quick',
    set = FRAMEWORKS[c.fw].statuses;
  const pick = (x, i, n) =>
    `<select id="s${i}" data-k="s" data-i="${i}" data-s="${x.s}" aria-describedby="er-s${i}" aria-label="${esc(tr('Status of {name}', { name: n }))}"><option value="">${tr('Choose')}</option>${set.map(k => `<option value="${k}"${k === x.s ? ' selected' : ''}>${tr(k)}</option>`).join('')}</select>${er('s' + i)}`;
  $('rows').className = quick ? 'crits quick' : 'crits';
  $('rows').innerHTML = c.rows
    .map((x, i) => {
      const k = crit(c, i),
        n = tr(k.name),
        on = opened[v].has(i),
        area = (f, label, hint) =>
          `<label class="f">${tr(label)}<textarea id="${f}${i}" data-k="${f}" data-i="${i}" maxlength="400" aria-describedby="er-${f}${i}" aria-label="${esc(tr(label) + tr(': ') + n)}" placeholder="${esc(tr(hint))}">${esc(x[f])}</textarea>${er(f + i)}</label>`;
      if (quick)
        return `<li class="crit"><div class="cq"><div class="cn"><b>${n}</b><span id="hm${i}"></span><small>${tr(k.about)}</small></div><span class="cw">${tr('Weight')} <span id="hw${i}"></span></span><div class="cs">${pick(x, i, n)}</div></div></li>`;
      const body = ro
        ? `<dl class="ro"><div><dt>${tr('What the evidence says')}</dt><dd>${esc(say(x.e))}</dd></div><div><dt>${tr('Sources')}</dt><dd>${
            used(c, x)
              .map(z => `${tagOf(c, z)} ${esc(z.name)}`)
              .join(tr('; ')) || tr('None. The case does not cover this.')
          }</dd></div><div><dt>${tr('Question for the first call')}</dt><dd>${esc(say(x.q))}</dd></div></dl>`
        : `${k.covers ? `<details class="covers"><summary>${tr('What this covers')}</summary><ul>${k.covers.map(s => `<li>${tr(s)}</li>`).join('')}</ul></details>` : ''}
<div class="cg"><div>${area('e', 'What the evidence says', 'Write what your source says.')}<p class="soft own" id="se${i}"></p>
<div id="sb${i}"><p class="f">${tr('Sources for this evidence')}</p><div class="links" id="a${i}" role="group" aria-label="${esc(tr('Sources for {name}', { name: n }))}" aria-describedby="er-a${i}"></div>${er('a' + i)}</div></div>
<div><label class="f" for="s${i}">${tr('Status')}</label>${pick(x, i, n)}<p class="soft" id="sh${i}"></p>
${area('q', 'Question for the first call', 'What would settle this?')}<p class="soft own" id="sq${i}"></p></div></div>
${i < c.rows.length - 1 ? `<button type="button" data-next="${i}">${tr('Next criterion')}</button>` : ''}`;
      return `<li class="crit"><h3><button type="button" class="ch" id="h${i}" data-open="${i}" aria-expanded="${on}" aria-controls="p${i}">${svg('chevron')}<span class="cn">${n}<span id="hm${i}"></span></span><span class="cw"><span class="vh">${tr('Weight')}</span> <span id="hw${i}"></span></span><span id="hs${i}"></span><span class="cd" id="hd${i}"></span></button></h3><div class="cp" id="p${i}"${on ? '' : ' hidden'}><p class="soft">${tr(k.about)}</p>${body}</div></li>`;
    })
    .join('');
}
function expand(i, on) {
  if (!$('p' + i)) return;
  opened[v][on ? 'add' : 'delete'](i);
  $('h' + i).setAttribute('aria-expanded', on);
  $('p' + i).hidden = !on;
  allLabel();
  grow();
}
const allOpen = () => opened[v].size === cur().rows.length;
const allLabel = () => {
  show(cur().mode !== 'quick', 'all');
  put('all', tr(allOpen() ? 'Collapse all' : 'Expand all'));
};
// The part of a row that changes while the user types.
function rowState() {
  const c = cur();
  c.rows.forEach((x, i) => {
    const n = Object.keys(check(c, x)).length;
    html('hm' + i, x.must ? mustTag() : '');
    put('hw' + i, x.w + '%');
    if ($('s' + i)) $('s' + i).dataset.s = x.s;
    if (!$('hs' + i)) return;
    html('hs' + i, chip(c, x));
    html(
      'hd' + i,
      v === 'cmc'
        ? ''
        : n
          ? `<span class="bad">${tr('{n} to fix', { n })}</span>`
          : x.s
            ? `<span class="ok">${svg('check', 16)}${tr('Complete')}</span>`
            : tr(required(x) ? 'To do' : 'Optional'),
    );
    for (const k of ['e', 'q']) if ($('s' + k + i)) put('s' + k + i, say(x[k]) === x[k] ? '' : say(x[k]));
    if ($('sh' + i)) put('sh' + i, x.s ? tr(STATUS[x.s].means) : '');
  });
}

// ---- Weights and must-haves
function weights() {
  const c = cur();
  if (!c.own) return;
  $('w-rows').innerHTML = c.rows
    .map((x, i) => {
      const n = esc(tr(crit(c, i).name));
      return `<tr><th scope="row">${n}</th><td><input type="number" min="0" max="100" id="w${i}" data-k="w" data-i="${i}" value="${x.w}" aria-label="${n}${tr(': ')}${tr('weight in percent')}" aria-describedby="er-w${i}">${er('w' + i)}</td><td><input type="checkbox" id="m${i}" data-k="must" data-i="${i}" aria-label="${n}${tr(': ')}${tr('must-have')}"${x.must ? ' checked' : ''}></td></tr>`;
    })
    .join('');
}

// ---- Sources
function cards() {
  const c = cur(),
    f = (z, i, k, n, a) =>
      `<label class="f">${tr(n)}<input id="z${k}${i}" data-z="${i}" data-f="${k}" value="${esc(z[k])}" aria-describedby="er-z${k}${i}" ${a}>${er('z' + k + i)}</label>`;
  $('cards').innerHTML = c.sources
    .map((z, i) =>
      z.fixed
        ? `<div class="card fixed"><b>S${i + 1}</b><div><a href="${esc(z.url)}" target="_blank" rel="noopener">${esc(z.name)}</a><small>${esc(about(z))}</small></div></div>`
        : `<div class="card" role="group" aria-label="${tr('Source')} S${i + 1}"><b>S${i + 1}</b>${f(z, i, 'name', 'Source name', `maxlength="160" placeholder="${esc(tr('Report, page or call'))}"`)}${f(z, i, 'url', 'Source URL', 'type="url" maxlength="500" placeholder="https://"')}<label class="f">${tr('Source type')}<select id="ztype${i}" data-z="${i}" data-f="type" aria-describedby="er-ztype${i}"><option value="">${tr('Choose')}</option>${TYPES.map(k => `<option value="${k}"${k === z.type ? ' selected' : ''}>${tr(k)}</option>`).join('')}</select>${er('ztype' + i)}</label>${f(z, i, 'pub', 'Publication date', 'maxlength="40" placeholder="2026-03-15"')}${f(z, i, 'rev', 'Date reviewed', 'type="date"')}<button type="button" data-del="${i}" aria-label="${tr('Remove source')} S${i + 1}">${tr('Remove')}</button></div>`,
    )
    .join('');
  show(v !== 'cmc' && c.sources.length < 20, 'add');
  show(v !== 'cmc', 'lib-n');
}

// ---- Messages under the fields
function fields() {
  if (v === 'cmc') return;
  const c = cur(),
    off = c.own && total(c) !== 100;
  c.rows.forEach((x, i) => {
    const E = check(c, x);
    if ($('a' + i)) {
      $('sb' + i).hidden = !x.e.trim() && (!x.s || x.s === 'Unknown' || x.s === NA);
      html(
        'a' + i,
        c.sources
          .map(
            z =>
              `<label><input type="checkbox" data-k="link" data-i="${i}" data-id="${esc(z.id)}"><span><b>${tagOf(c, z)}</b> ${esc(z.name.trim()) || tr('Unnamed source')}</span></label>`,
          )
          .join('') +
          (c.sources.length < 20
            ? `<button type="button" class="link" data-add="${i}">${tr('Add another source')}</button>`
            : ''),
      );
      for (const b of $('a' + i).querySelectorAll('[data-id]')) b.checked = x.src.includes(b.dataset.id);
    }
    for (const k of ['e', 'a', 'q']) mark(k + i, E[k]);
    mark('s' + i, E.s || (tried && !x.s && required(x) ? tr('Choose a status.') : ''));
    if (c.own) mark('w' + i, off && i === lastW ? weightLine(c) : '');
  });
  const no = metaBad(c),
    ask = tried || !unscored(c).length;
  if (c.own) for (const k in NEED) mark('m-' + k, no.includes(k) && (ask || emptied.has(k)) ? tr(NEED[k]) : '');
  c.sources.forEach((z, i) => {
    if (z.fixed) return;
    const by = c.rows.filter(x => used(c, x).includes(z)),
      con = by.some(x => x.s === 'Conflict'),
      twin = by.some(x => check(c, x).a === tr(SAMEDOC)) && c.sources.slice(0, i).find(o => same(o, z));
    mark('zname' + i, by.length && !z.name.trim() ? tr('Name this source.') : '');
    mark(
      'zurl' + i,
      z.url.trim() && !webUrl(z.url)
        ? tr('Use a full address that starts with https://, or leave this empty.')
        : twin
          ? tr('Same document as {x}.', { x: tagOf(c, twin) })
          : '',
    );
    mark('zrev' + i, con && !z.url.trim() && !dateOf(z) ? tr('Enter a date.') : '');
    mark('ztype' + i, !z.type && (con || by.some(x => x.s === 'Supported')) ? tr('Choose a type.') : '');
  });
}

// ---- Progress bar
// Everything that still needs work, in page order: [description, function that puts the cursor there].
function todo() {
  const c = cur(),
    L = metaBad(c).map(k => [tr(NEED[k]), () => $('m-' + k)]);
  if (total(c) !== 100) L.push([weightLine(c), () => (($('custom').open = true), $('w' + lastW))]);
  c.rows.forEach((x, i) => {
    if (!required(x)) return;
    const k = x.s ? Object.keys(check(c, x))[0] : 's';
    if (!k) return;
    L.push([
      `${nameOf(c, x)}${tr(': ')}${x.s ? check(c, x)[k] : tr('Choose a status.')}`,
      () => {
        expand(i, true);
        return k === 'a' ? $('a' + i).querySelector('input,button') : $(k + i);
      },
    ]);
  });
  if (!c.rows.some(applies)) L.push([general(c).at(-1), () => $('s0')]);
  return L;
}
function assessed() {
  const c = cur(),
    R = c.rows.filter(required),
    n = R.filter(x => x.s && !bad(c, x)).length,
    f = facts(c),
    L = todo(),
    must = f.mustOpen.length;
  put('prog', tr('{n} of {all} criteria completed', { n, all: R.length }));
  html('seg', c.rows.map(x => `<i class="${x.s ? (bad(c, x) ? 'fix' : 'on') : ''}"></i>`).join(''));
  put('prog-m', must ? (must === 1 ? tr('1 must-have open') : tr('{n} must-haves open', { n: must })) : '');
  put('fix', L.length === 1 ? tr('1 open field') : tr('{n} open fields', { n: L.length }));
  $('fix').setAttribute(
    'aria-label',
    L.length === 1 ? tr('Go to the 1 open field') : tr('Go to the next of {n} open fields', { n: L.length }),
  );
  $('fix').hidden = !L.length;
  $('fix').title = L[0]?.[0] ?? '';
}
function saveState(msg) {
  put(
    'd-msg',
    msg ||
      (v !== 'mine'
        ? ''
        : st.mine.id
          ? behind
            ? tr('Unsaved changes')
            : tr('Saved {when}', { when: when(st.mine.stamp) })
          : mineBlank()
            ? ''
            : tr('Not saved yet')),
  );
}

// ---- Saved assessments
function list() {
  const L = saved();
  show(L.length > 0, 'saved');
  html(
    'list',
    L.map(({ id, saved: at, d }) => {
      const n = esc(d.name.trim() || tr('Unnamed candidate')),
        r = decide(d),
        late = d.follow && d.follow < today(),
        here = id === st.mine.id;
      return `<li${here ? ' class="here"' : ''}><div><b>${n}</b>${here ? ` <span class="tag">${tr('Open')}</span>` : ''}<small>${tr('Updated {when}', { when: esc(when(at)) })}</small></div>
<div><span class="lv">${svg(r.icon, 16)}${tr(r.name)}</span>${d.mode === 'quick' ? `<small>${tr('Quick Screening')}</small>` : ''}</div>
<div class="fu">${d.follow ? `<b${late ? ' class="late"' : ''}>${tr(late ? 'Follow-up overdue: {date}' : 'Follow up: {date}', { date: esc(longDate(d.follow)) })}</b>` : `<span class="soft">${tr('No follow-up date')}</span>`}<small>${esc(d.todo.trim())}</small></div>
<div class="la"><button type="button" data-edit="${esc(id)}" aria-label="${tr('Edit')} ${n}">${tr('Edit')}</button><button type="button" data-dup="${esc(id)}" aria-label="${tr('Duplicate')} ${n}">${tr('Duplicate')}</button><button type="button" data-rm="${esc(id)}" aria-label="${tr('Delete')} ${n}">${tr('Delete')}</button></div></li>`;
    }).join(''),
  );
}

// ---- Results
// A question as shown. On a translated page, a suggested question also shows the English version to ask.
const ask1 = q =>
  !q
    ? tr('No question written yet.')
    : esc(say(q)) + (v !== 'cmc' && say(q) !== q ? `<small lang="en">${esc(q)}</small>` : '');
// The evidence behind one criterion, opened from the results.
const detail = (c, x) =>
  `<details><summary>${chip(c, x)}<span>${nameOf(c, x)}</span></summary><dl class="ro"><div><dt>${tr('What the evidence says')}</dt><dd>${esc(say(x.e.trim())) || tr('No evidence written.')}</dd></div><div><dt>${tr('Sources')}</dt><dd>${
    used(c, x)
      .map(z => `${tagOf(c, z)} ${esc(z.name.trim()) || tr('Unnamed source')}${z.type ? ` (${tr(z.type)})` : ''}`)
      .join(tr('; ')) || tr('None linked.')
  }</dd></div>${verified(c, x) ? '' : `<div><dt>${tr('Question for the first call')}</dt><dd>${ask1(x.q.trim())}</dd></div>`}</dl></details>`;

function results() {
  const c = cur(),
    d = verdict(),
    f = d.facts,
    names = L => and(L.map(x => nameOf(c, x))),
    on = weighed(c);
  // A. Candidate overview
  put('ov-n', v === 'practice' ? 'CMC Global' : c.name.trim() || tr('Candidate not named yet'));
  put('ov-g', say(c.goal.trim()) || tr('No business objective yet'));
  put(
    'ov-d',
    `${c.date && c.own ? tr('Evaluated {date}', { date: longDate(c.date) }) + ' · ' : v === 'cmc' ? tr('Evaluated {date}', { date: longDate(c.date) }) + ' · ' : ''}${stateOf(c)}`,
  );
  // B. Recommendation
  put('dec', tr(d.name));
  put('why', d.why);
  put('na-p', tr(d.next));
  html('ico', svg(d.icon, 26));
  $('rec').style.setProperty('--tone', `var(${d.tone})`);
  const crit3 = [
    [tr('Confirmed as not met'), f.incompatible],
    [tr('Conflicting evidence'), f.conflicts],
    [tr('Must-haves not verified'), f.mustOpen.filter(x => !f.conflicts.includes(x))],
  ].filter(x => x[1].length);
  html(
    'crit-o',
    crit3.length && v !== 'cmc'
      ? `<b>${tr('Outstanding critical requirements')}</b><ul>${crit3.map(([k, L]) => `<li>${k}${tr(': ')}${esc(names(L))}</li>`).join('')}</ul>`
      : '',
  );
  show(d.n > 0, 'how');
  html(
    'trace',
    trace(c)
      .map(
        ([ok, s]) =>
          `<li class="${ok ? 'ok' : 'no'}">${svg(ok ? 'check' : 'empty')}<span><span class="vh">${tr(ok ? 'Met:' : 'Not met:')} </span>${s}</span></li>`,
      )
      .join(''),
  );
  // C. Must-haves
  const M = f.must,
    count = [
      [tr('Verified'), M.filter(x => verified(c, x)).length],
      [tr('Outstanding'), f.mustOpen.filter(x => effective(c, x) !== 'Conflict').length],
      [tr('Not met'), f.mustFailed.length],
      [tr('In conflict'), M.filter(x => effective(c, x) === 'Conflict').length],
    ];
  show(M.length > 0 && v !== 'cmc', 'stats');
  html('stats', count.map(([k, n]) => `<li${n ? '' : ' class="zero"'}><b>${n}</b>${k}</li>`).join(''));
  html(
    'must',
    M.length
      ? M.map(
          x => detail(c, x) + (v === 'cmc' ? `<p class="why">${tr(CMC.must[keysOf(c)[c.rows.indexOf(x)]])}</p>` : ''),
        ).join('')
      : `<p>${tr('No must-have is marked. Mark one under “Customize weights and must-haves” if the project cannot work without it.')}</p>`,
  );
  // D. Questions
  const a = gaps(c),
    li = x =>
      `<li><b>${x.n}</b><div><span class="qn">${x.name}${x.must ? mustTag() : ''} ${chip(c, x.x)}</span><p${x.q ? '' : ' class="none"'}>${ask1(x.q)}</p></div></li>`;
  html('ask', a.slice(0, 3).map(li).join(''));
  html('ask2', a.slice(3).map(li).join(''));
  show(a.length > 3, 'more');
  show(a.length > 0, 'ask');
  show(a.some(x => x.q) && v !== 'practice', 'mail');
  show(LANG !== 'en' && !$('mail').hidden, 'mail-n');
  $('ask-0').hidden = a.length > 0;
  put(
    'ask-0',
    toFix(c).length
      ? tr('Complete the marked fields to see whether any questions are open.')
      : unscored(c).length
        ? tr('Your open questions will appear here.')
        : tr('No open questions. Confirm the scope and dates on the call.'),
  );
  // E. Coverage
  const T = tally(c);
  show(on, 'bar', 'cov-c');
  $('cov-off').hidden = on;
  put('cov-t', total(c) === 100 ? '' : weightLine(c));
  html(
    'bar',
    on
      ? T.filter(x => x.w)
          .map(x => `<i data-n="${x.n}" ${paint(x)};width:${x.w}%" title="${pair(x.n, amount(x.c))}, ${x.w}%"></i>`)
          .join('')
      : '',
  );
  $('bar').setAttribute(
    'aria-label',
    tr('Share of the applicable weight: {list}', {
      list: T.filter(x => x.w)
        .map(x => `${tr(x.n)} ${x.w}%`)
        .join(tr(', ')),
    }),
  );
  html(
    'cov',
    T.map(
      x =>
        `<tr><th scope="row"><i data-n="${x.n}" ${paint(x)}"></i>${tr(x.n)}</th><td>${amount(x.c)}</td><td>${x.n === NA ? tr('left out') : on ? x.w + '%' : '—'}</td></tr>`,
    ).join(''),
  );
  // F. The user's decision
  put(
    'final-n',
    v === 'cmc'
      ? tr('This is the author’s own choice. The page recommends “{name}”.', { name: tr(d.name) })
      : d.n
        ? tr('You decide. The page recommends “{name}”, and you can disagree.', { name: tr(d.name) })
        : tr('You decide. The page has no recommendation yet.'),
  );
  put('final-p', c.act ? tr(c.act) : tr('Answer question 1 below.'));
  put('next-p', say(c.next));
  const w = v === 'cmc' ? '' : warning(c);
  put('final-w', w);
  show(!!w, 'final-w');
}
// A new assessment shows its results after the first status, or when the user has already written notes there.
function begun() {
  const c = cur(),
    on =
      v !== 'mine' ||
      c.rows.some(x => x.s) ||
      ['act', 'next', 'todo', 'owner', 'follow', 'opp', 'offer', 'want', 'outcome'].some(k => c[k].trim());
  show(on, 'results', 'view');
  show(!on, 'soon');
}
// Example: opens or folds the criteria and the source.
function showEvidence(on) {
  evidence = on;
  show(v !== 'cmc' || on, 'form');
  $('evid').setAttribute('aria-expanded', on);
  put('evid', tr(on ? 'Hide the evidence' : 'See the evidence for all six criteria'));
}
function summary() {
  const c = cur();
  results();
  if (c.own) {
    put('wsum', weightLine(c));
    $('wsum').dataset.t = total(c) === 100 ? 'ok' : 'off';
  }
  put('title', v === 'cmc' ? tr('Assess a Vietnamese partner before the first call.') : title());
  begun();
  rowState();
  fields();
  assessed();
  saveState();
  grow();
}

// ---- Practice: what is still missing before the answers can be copied
function missing() {
  const c = st.practice,
    names = L => and(L.map(x => nameOf(c, x))),
    no = unscored(c),
    er = toFix(c),
    m = [];
  if (no.length)
    m.push([
      no.length === c.rows.length
        ? tr('choose a status for all six criteria')
        : tr('choose a status for {list}', { list: names(no) }),
      () => {
        const i = c.rows.indexOf(no[0]);
        expand(i, true);
        return $('s' + i);
      },
    ]);
  if (er.length)
    m.push([
      tr('complete the marked fields in {list}', { list: names(er) }),
      todo().find(x => !x[0].endsWith(tr('Choose a status.')))[1],
    ]);
  for (const [k, n] of [
    ['act', 1],
    ['rate', 2],
    ['use', 4],
  ])
    if (!c[k]) m.push([tr('answer question {n}', { n }), () => document.querySelector(`[name=${k}]`)]);
  return m;
}
function progress() {
  if (v !== 'practice') return;
  const m = missing();
  $('need').className = m.length ? 'miss' : '';
  html(
    'need',
    m.length
      ? tr('Before you copy: {list}.', { list: m.map(x => x[0]).join(tr('; ')) })
      : cur().done
        ? `${tr('Now paste your answers into your LinkedIn reply. If you change anything, copy again.')} <a href="#cmc-global">${tr('Compare with the example')}</a>`
        : tr('All required parts are done. Press “Copy my answers” below.'),
  );
  tabs();
  put(
    'indep',
    locked()
      ? tr('The worked example opens after you finish, so your evaluation stays your own.')
      : tr('My own answers are in Example, so try yours first.'),
  );
}
function tabs() {
  for (const a of document.querySelectorAll('.tabs a')) {
    if (a.dataset.v === v) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
  document.querySelector('.tabs [data-v=cmc]').hidden = locked();
}

// Browsers without field-sizing need the height set from the content.
const autosize = !CSS.supports('field-sizing', 'content');
function grow() {
  if (autosize)
    for (const a of document.querySelectorAll('#work textarea:not(#manual)'))
      if (a.offsetParent) {
        a.style.height = 'auto';
        a.style.height = a.scrollHeight + 2 + 'px';
      }
}
const PRIVACY = {
  cmc: '',
  practice:
    'Your answers stay on this page. They are not saved or sent, and they are lost if you close or reload it before you copy them.',
  mine: 'Your entries stay on this device. Nothing is sent, and nothing is saved until you press “Save Draft”. Anyone who uses this browser can open a saved draft. Leave out personal data and confidential company information.',
};
const copyLabel = b =>
  tr(b.id === 'notion' ? 'Copy for Notion' : v === 'practice' ? 'Copy my answers' : 'Copy scorecard');
const resetLabel = () =>
  put('reset', undo?.v === v ? tr('Undo ' + undo.l) : tr(v === 'mine' ? 'Clear this form' : 'Reset this case'));

// ---- Draws a whole view. "same" is true when only the language changed: then the marked fields and open parts stay.
function draw(same = false) {
  tabs();
  const other = LANG === 'en' ? 'zh-Hant' : 'en';
  html('lang', `<span>${LANGS[other].label}</span><span class="short">${LANGS[other].short}</span>`);
  $('lang').lang = other;
  show(v === 'about', 'about-v');
  show(v !== 'about', 'work');
  if (v === 'about') return;
  const c = cur(),
    ro = v === 'cmc',
    mine = v === 'mine',
    quick = c.mode === 'quick';
  if (!same) {
    tried = false;
    lastW = 0;
    emptied.clear();
    $('more').open = $('how').open = false;
  }
  if (ro) seen = true;
  // The example shows its results first and the evidence below. The other views end with the results.
  if (ro) $('form').before($('results'), $('evid'));
  else $('form').after($('results'));
  showEvidence(evidence);
  for (const k of ['cmc', 'practice', 'mine']) show(k === v, 'lead-' + k);
  $('top').classList.toggle('home', ro);
  show(ro, 'go', 'cta', 'ex-n', 'evid');
  put('res-h', tr(ro ? 'Example: should we contact CMC Global?' : 'Results'));
  put('brief-b', tr(ro ? 'See the call brief' : 'Prepare Call Brief'));
  $('brief-b').className = ro ? '' : 'main';
  show(!ro, 'back', 'prog-bar', 'reset', 'next-l');
  show(mine, 'mode', 'meta', 'custom', 'save', 'save2', 'call', 'final-l', 'follow-g');
  show(!mine, 'final-p');
  show(v === 'practice', 'req');
  show(v === 'practice', 'facts', 'pilot');
  show(v !== 'practice', 'csv', 'notion', 'brief-b');
  show(!quick, 'lib', 'how-q');
  show(quick, 'quick-n', 'go-full');
  show(ro, 'next-p');
  html('privacy', PRIVACY[v] && svg('lock') + `<span>${tr(PRIVACY[v])}</span>`);
  show(!ro, 'privacy');
  html(
    'def-l',
    FRAMEWORKS[c.fw].statuses
      .map(s => `<div><dt>${badge(s, tr(s))}</dt><dd>${tr(STATUS[s].means)}</dd></div>`)
      .join(''),
  );
  for (const r of document.getElementsByName('mode')) r.checked = r.value === c.mode;
  $('final').innerHTML =
    `<option value="">${tr('Choose')}</option>` + DECISIONS.map(k => `<option value="${k}">${tr(k)}</option>`).join('');
  for (const e of document.querySelectorAll('[data-t]')) e.value = c[e.dataset.t];
  put('fh', tr(ro ? 'The author’s decision' : 'Managerial decision'));
  $('improve').value = c.improve;
  for (const k in ASK) for (const x of document.getElementsByName(k)) x.checked = x.value === c[k];
  $('copy').firstChild.data = copyLabel($('copy'));
  $('copy').className = v === 'practice' ? 'main' : '';
  $('mwrap').hidden = true;
  $('w-msg').textContent = '';
  resetLabel();
  put('note', mine ? tr('“Clear this form” does not delete a saved draft.') : '');
  cards();
  weights();
  rows();
  allLabel();
  if (mine) list();
  else show(false, 'saved');
  summary();
  progress();
}

// ---- Parts that change only with the language
function constant() {
  for (const k in ASK)
    $('o-' + k).innerHTML = ASK[k]
      .map(
        (x, i) =>
          `<label><input type="radio" name="${k}" value="${x}">${k === 'rate' ? `<b>${x}</b><span>${tr(RATE[i])}</span>` : tr(x)}</label>`,
      )
      .join('');
  $('req-g').textContent = tr(CMC.goal);
  $('req-m').innerHTML = Object.entries(CMC.must)
    .map(([k, why]) => `<div><dt>${tr(CRITERIA[k].name)}${mustTag()}</dt><dd>${tr(why)}</dd></div>`)
    .join('');
  // About & Methodology reads the rules and weights from config.js, so the text cannot drift away from them.
  $('ab-levels').innerHTML = Object.values(LEVELS)
    .filter(x => x.n)
    .map(x => `<tr><th scope="row">${x.n}. ${tr(x.name)}</th><td>${tr(x.means)}</td></tr>`)
    .join('');
  $('ab-limits').innerHTML = [
    tr('Contact needs some evidence on at least {n} of the applicable weight, including {list}.', {
      n: pct(RULES.contactShare),
      list: RULES.relevance.map(k => tr(CRITERIA[k].name)).join(tr(' or ')),
    }),
    tr('The shortlist needs Supported evidence on at least {n} of the applicable weight.', {
      n: pct(RULES.shortlistShare),
    }),
    tr('If no must-have is marked, engagement needs Supported evidence on at least {n}.', {
      n: pct(RULES.noMustShare),
    }),
    tr('A confirmed failure of {list} counts as an incompatibility even without a must-have mark.', {
      list: RULES.essential.map(k => tr(CRITERIA[k].name)).join(tr(', ')),
    }),
    tr('Criteria marked Not applicable, and ordinary criteria with 0% weight, do not count.'),
  ]
    .map(s => `<li>${s}</li>`)
    .join('');
  $('ab-fw').innerHTML = Object.entries(CRITERIA)
    .map(
      ([k, x]) =>
        `<tr><th scope="row">${tr(x.name)}</th><td>${k in FRAMEWORKS.original.weights ? FRAMEWORKS.original.weights[k] + '%' : '—'}</td><td>${FRAMEWORKS.custom.weights[k]}%</td><td>${tr(x.why)}</td></tr>`,
    )
    .join('');
}
localize(document.body);
constant();
