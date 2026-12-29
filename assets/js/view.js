// Draws the page from the current state.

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
function mark(id, er, msg) {
  const f = $(id),
    m = $(er);
  if (msg) f.setAttribute('aria-invalid', 'true');
  else f.removeAttribute('aria-invalid');
  m.hidden = !msg;
  if (m.textContent !== (msg || '')) m.textContent = msg || '';
}
let tried = false,
  lastW = 0;
// Candidate fields the user has emptied. Their errors also appear once all six criteria have a status, or after an export.
const emptied = new Set();
// Shows the source links and puts each message under its field.
function fields() {
  if (v === 'cmc') return;
  const off = v === 'mine' && total() !== 100 ? total() : null;
  cur().rows.forEach((x, i) => {
    const E = check(x);
    $('sb' + i).hidden = !x.e.trim() && (!x.s || x.s === 'Unknown');
    html(
      'a' + i,
      cur()
        .sources.map(
          z =>
            `<label><input type="checkbox" data-k="link" data-i="${i}" data-id="${esc(z.id)}"><span><b>${tagOf(z)}</b> ${esc(z.name.trim()) || 'Unnamed source'}</span></label>`,
        )
        .join('') +
        (cur().sources.length < 20 ? `<button type="button" data-add="${i}">Add another source</button>` : ''),
    );
    for (const b of $('a' + i).querySelectorAll('[data-id]')) b.checked = x.src.includes(b.dataset.id);
    $('e' + i).placeholder = x.s === 'Conflict' ? 'What do the two sources disagree on?' : '';
    mark('e' + i, 'er-e' + i, E.e);
    mark('a' + i, 'er-a' + i, E.a);
    mark('q' + i, 'er-q' + i, E.q);
    mark('s' + i, 'er-s' + i, tried && !x.s ? 'Choose a status.' : '');
    if (v === 'mine')
      mark(
        'w' + i,
        'er-w' + i,
        off !== null && i === lastW
          ? `Total is ${off}%. ${off < 100 ? 'Add ' + (100 - off) : 'Remove ' + (off - 100)}.`
          : '',
      );
  });
  const no = metaBad(),
    ask = tried || cur().rows.every(x => x.s);
  if (v === 'mine')
    for (const k in NEED) mark('m-' + k, 'er-m-' + k, no.includes(k) && (ask || emptied.has(k)) ? NEED[k] : '');
  cur().sources.forEach((z, i) => {
    if (z.fixed) return;
    const by = cur().rows.filter(x => used(x).includes(z)),
      con = by.some(x => x.s === 'Conflict'),
      twin =
        by.some(x => check(x).a === SAMEDOC) &&
        cur()
          .sources.slice(0, i)
          .find(o => same(o, z));
    mark('zname' + i, 'er-zname' + i, by.length && !z.name.trim() ? 'Name this source.' : '');
    mark(
      'zurl' + i,
      'er-zurl' + i,
      z.url.trim() && !webUrl(z.url)
        ? 'Use a full address that starts with https://, or leave this empty.'
        : twin
          ? `Same document as ${tagOf(twin)}.`
          : '',
    );
    mark('zrev' + i, 'er-zrev' + i, con && !z.url.trim() && !dateOf(z) ? 'Enter a date.' : '');
    mark('ztype' + i, 'er-ztype' + i, !z.type && (con || by.some(x => x.s === 'Supported')) ? 'Choose a type.' : '');
  });
}

for (const k in ASK)
  $('o-' + k).innerHTML = ASK[k]
    .map(
      (x, i) =>
        `<label><input type="radio" name="${k}" value="${x}">${k === 'rate' ? `<b>${x}</b><span>${RATE[i]}</span>` : x}</label>`,
    )
    .join('');
$('req-g').textContent = CMC.goal;
$('req-m').innerHTML = Object.entries(CMC.must)
  .map(([i, why]) => `<div><dt>${CR[i][0]} <span class="tag">Must-have</span></dt><dd>${why}</dd></div>`)
  .join('');

function draftBar(msg) {
  const o = readDraft();
  $('draft').hidden = v !== 'mine';
  $('d-load').hidden = $('d-del').hidden = !o;
  put(
    'd-msg',
    msg ||
      (o
        ? `A draft was saved in this browser ${when(o.saved)}.${known && behind ? ' Your latest changes are not in it.' : ''}`
        : 'Nothing is saved. Press “Save draft” to keep your work in this browser.'),
  );
}
function note() {
  $('note').textContent = {
    cmc: '',
    practice:
      'Your answers are not saved or sent. They are lost if you close or reload this page before you copy them.',
    mine: 'Nothing is sent, and nothing is saved unless you press “Save draft”. “Reset this case” clears the form but not a saved draft.',
  }[v];
}
const copyLabel = b =>
  b.id === 'notion' ? 'Copy for Notion' : v === 'practice' ? 'Copy my answers' : 'Copy scorecard';
const resetLabel = () => ($('reset').textContent = undo?.v === v ? 'Undo ' + undo.l : 'Reset this case');

// Colour and icon for each recommendation. They describe the state of the evidence, not the vendor.
const LOOK = {
  'Assessment incomplete': ['--soft', '<path d="M12 7v5l3 2"/><circle cx="12" cy="12" r="9"/>'],
  'Review your inputs': ['--con', '<path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4"/>'],
  'Hold – conflicting evidence': ['--con', '<path d="M9 6v12M15 6v12"/>'],
  'Insufficient evidence': ['--unk', '<path d="M9 9a3 3 0 1 1 4 2.8c-.7.3-1 .8-1 1.7v.5M12 17.5v.1"/>'],
  'Contact for clarification': ['--par', '<path d="M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5"/>'],
  'Ready for preliminary shortlisting': ['--sup', '<path d="M5 12.5l4.5 4.5L19 7.5"/>'],
};

// Draws the Sources list.
function cards() {
  const f = (z, i, k, n, a) =>
    `<label>${n}<input id="z${k}${i}" data-z="${i}" data-f="${k}" value="${esc(z[k])}" aria-describedby="er-z${k}${i}" ${a}><span class="er" id="er-z${k}${i}" hidden></span></label>`;
  $('cards').innerHTML = cur()
    .sources.map((z, i) =>
      z.fixed
        ? `<div class="card fixed"><b>S${i + 1}</b><div><a href="${esc(z.url)}" target="_blank" rel="noopener">${esc(z.name)}</a><small>${esc(about(z))}</small></div></div>`
        : `<div class="card" role="group" aria-label="Source S${i + 1}"><b>S${i + 1}</b>${f(z, i, 'name', 'Source name', 'maxlength="160" placeholder="Report, page or call"')}${f(z, i, 'url', 'Source URL', 'type="url" maxlength="500" placeholder="https://"')}${f(z, i, 'pub', 'Publication date', 'maxlength="40" placeholder="2026-03-15"')}${f(z, i, 'rev', 'Date reviewed', 'type="date"')}<label>Source type<select id="ztype${i}" data-z="${i}" data-f="type" aria-describedby="er-ztype${i}"><option value="">Choose</option>${TYPES.map(k => `<option${k === z.type ? ' selected' : ''}>${k}</option>`).join('')}</select><span class="er" id="er-ztype${i}" hidden></span></label><button type="button" data-del="${i}" aria-label="Remove source S${i + 1}">Remove</button></div>`,
    )
    .join('');
  $('add').hidden = v === 'cmc' || cur().sources.length >= 20;
  $('lib-n').hidden = v === 'cmc';
}
function assessed() {
  const r = cur().rows,
    n = r.filter(x => x.s).length,
    f = r.filter(bad).length;
  $('prog').innerHTML = `${n} of 6 <span>criteria </span>assessed`;
  put('fix', f ? `${f} to fix` : '');
  $('fix').hidden = !f;
  $('seg').innerHTML = r.map(x => `<i class="${bad(x) ? 'fix' : x.s ? 'on' : ''}"></i>`).join('');
}
// Browsers without field-sizing need the height set from the content.
const autosize = !CSS.supports('field-sizing', 'content');
function grow() {
  if (autosize)
    for (const a of document.querySelectorAll('textarea:not(#manual)'))
      if (a.offsetParent) {
        a.style.height = 'auto';
        a.style.height = a.scrollHeight + 2 + 'px';
      }
}
function summary() {
  const c = cur(),
    [d, why] = recommend(),
    T = tally(),
    on = weighed(),
    [tone, icon] = LOOK[d];
  put('dec', d);
  put('why', why);
  html(
    'ico',
    `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${icon}</svg>`,
  );
  $('ico').style.background = `var(${tone})`;
  const fill = x => (x.col ? `style="background:var(${x.col})` : 'class="fix" style="');
  $('bar').hidden = $('cov-c').hidden = !on;
  $('cov-off').hidden = on;
  html(
    'bar',
    !on
      ? ''
      : T.filter(x => x.w)
          .map(x => `<i ${fill(x)};width:${x.w}%" title="${x.n}: ${amount(x)}, ${x.w}%"></i>`)
          .join(''),
  );
  $('bar').setAttribute(
    'aria-label',
    !on
      ? 'Not available'
      : 'Weight by status: ' +
          T.filter(x => x.c)
            .map(x => `${x.n} ${x.w}%`)
            .join(', '),
  );
  html(
    'cov',
    T.map(
      x =>
        `<tr${x.c ? '' : ' class="zero"'}><th scope="row"><i ${fill(x)}"></i>${x.n}</th><td>${amount(x)}</td><td>${on ? x.w + '%' : '—'}</td></tr>`,
    ).join(''),
  );
  for (const id of ['wsum', 'cov-t', 'cov-off']) {
    $(id).dataset.t = on ? 'ok' : total() < 100 ? 'low' : 'high';
    if (id !== 'cov-off') {
      $(id).hidden = v !== 'mine';
      put(id, weightLine());
    }
  }
  const a = gaps(),
    li = x =>
      `<li><b>${x.n}</b><div>${x.name}${x.must ? ' <span class="tag">Must-have</span>' : ''} <span class="st" data-s="${x.s}">${x.s}</span></div><p${x.q ? '' : ' class="none"'}>${esc(x.q) || 'No question written yet.'}</p></li>`;
  html('ask', a.slice(0, 3).map(li).join(''));
  html('ask2', a.slice(3).map(li).join(''));
  $('more').hidden = a.length < 4;
  $('ask').hidden = !a.length;
  $('ask-0').hidden = a.length > 0;
  put(
    'ask-0',
    c.rows.some(bad)
      ? 'Complete the marked fields to see whether any questions are open.'
      : c.rows.every(x => x.s)
        ? 'No open gaps. Confirm the scope and dates on the call.'
        : 'Your open questions will appear here.',
  );
  put(
    'final-n',
    v === 'cmc'
      ? `This is the author’s own choice. The system’s result is “${d}”.`
      : `This is your own choice. The system’s result is “${d}”, and you can decide differently.`,
  );
  put('final-p', c.act || 'Answer question 1 below.');
  put('next-p', c.next);
  put('title', title());
  fields();
  assessed();
  grow();
}
function missing() {
  const c = st.practice,
    no = c.rows.flatMap((x, i) => (x.s ? [] : [i])),
    er = c.rows.flatMap((x, i) => (bad(x) ? [i] : [])),
    m = [];
  if (no.length)
    m.push([
      no.length === 6 ? 'choose a status for all six criteria' : 'choose a status for ' + and(no.map(i => CR[i][0])),
      $('s' + no[0]),
    ]);
  if (er.length) {
    const x = c.rows[er[0]],
      k = Object.keys(check(x))[0];
    m.push([
      'complete the marked fields in ' + and(er.map(i => CR[i][0])),
      k === 'a' ? $('a' + er[0]).querySelector('input,button') : $(k + er[0]),
    ]);
  }
  for (const [k, n] of [
    ['act', 1],
    ['rate', 2],
    ['use', 4],
  ])
    if (!c[k]) m.push(['answer question ' + n, document.querySelector(`[name=${k}]`)]);
  return m;
}
function progress() {
  if (v !== 'practice') return;
  const c = cur(),
    m = missing(),
    s = m.length
      ? 'Before you copy: ' + m.map(x => x[0]).join('; ') + '.'
      : c.done
        ? 'Now paste your answers into your LinkedIn reply. If you change anything, copy again. You can also <a href="#cmc-global">compare with the example</a>.'
        : 'All required parts are done. Press “Copy my answers” below.';
  $('need').className = m.length ? 'miss' : '';
  if ($('need').dataset.t !== s) {
    $('need').dataset.t = s;
    $('need').innerHTML = s;
  }
  document.querySelector('.tabs [data-v=cmc]').hidden = locked();
  $('indep').textContent = locked()
    ? 'The worked example opens after you finish, so your evaluation stays your own.'
    : 'My own answers are in View Example, so try yours first.';
}
function draw() {
  const c = cur();
  tried = false;
  lastW = 0;
  emptied.clear();
  if (v === 'cmc') seen = true;
  cards();
  document.querySelector('.tabs [data-v=cmc]').hidden = locked();
  document
    .querySelectorAll('.tabs a')
    .forEach(a => (a.dataset.v === v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  const er = (k, i) => `<p class="er" id="er-${k}${i}" hidden></p>`,
    at = (id, k, i, n) =>
      `id="${id}${i}" data-k="${k}" data-i="${i}" aria-describedby="er-${id}${i}" aria-label="${n} ${CR[i][0]}"`;
  const opt = (a, s) => a.map(k => `<option${k === s ? ' selected' : ''}>${k}</option>`).join('');
  $('rows').innerHTML = c.rows
    .map(
      (
        x,
        i,
      ) => `<tr><td class="n">${CR[i][0]}<small>${CR[i][2]}</small>${v === 'mine' ? `<label class="must"><input type="checkbox" id="m${i}" data-k="must" data-i="${i}" aria-label="${CR[i][0]} is a must-have requirement"${x.must ? ' checked' : ''}>Must-have requirement</label>` : x.must ? '<span class="tag">Must-have</span>' : ''}</td>
<td class="wt">${v === 'mine' ? `<input type="number" min="0" max="100" ${at('w', 'w', i, 'Weight for')} value="${x.w}">` : x.w}%${er('w', i)}</td>${
        v === 'cmc'
          ? `
<td><p class="ro">${esc(x.e)}</p><small>Source: ${used(x)
              .map(z => `${tagOf(z)} ${esc(z.name)}`)
              .join(
                '; ',
              )}</small></td><td><span class="st" data-s="${x.s}">${x.s}</span></td><td><p class="ro">${esc(x.q)}</p></td>`
          : `
<td><textarea ${at('e', 'e', i, 'Evidence for')} maxlength="400">${esc(x.e)}</textarea>${er('e', i)}<div id="sb${i}"><div class="links" id="a${i}" role="group" aria-label="Sources for ${CR[i][0]}" aria-describedby="er-a${i}"></div>${er('a', i)}</div></td>
<td><select ${at('s', 's', i, 'Status of')} data-s="${x.s}"><option value="">Choose</option>${opt(S, x.s)}</select>${er('s', i)}</td>
<td><textarea ${at('q', 'q', i, 'Question about')} maxlength="400">${esc(x.q)}</textarea>${er('q', i)}</td>`
      }</tr>`,
    )
    .join('');
  $('goal').hidden = v !== 'practice';
  $('src').hidden = v !== 'cmc';
  $('req').hidden = v === 'mine';
  $('meta').hidden = v !== 'mine';
  $('facts').hidden = $('pilot').hidden = v !== 'practice';
  for (const k of ['name', 'goal', 'date']) $('m-' + k).value = c[k];
  $('next').value = c.next;
  $('call').hidden = v !== 'mine';
  for (const k of ['offer', 'want']) $(k).value = c[k];
  $('strategy').open = v === 'cmc'; // closed in the survey and in the user's own work
  $('final').innerHTML = '<option value="">Choose</option>' + opt(ASK.act, c.act);
  const ro = v === 'cmc';
  $('final').hidden = v !== 'mine';
  $('final-p').hidden = v === 'mine';
  $('next').hidden = $('reset').hidden = ro;
  $('next-p').hidden = $('cta').hidden = !ro;
  put('fh', ro ? 'Author’s Decision' : 'Your Decision');
  $('more').open = false;
  $('mode').innerHTML = ro
    ? '<span class="tag">Read only</span> This is the author’s worked example.'
    : 'Fill in the outlined boxes. Leave out personal data and confidential company information.';
  $('improve').value = c.improve;
  for (const k in ASK) for (const x of document.getElementsByName(k)) x.checked = x.value === c[k];
  $('copy').textContent = copyLabel($('copy'));
  $('mwrap').hidden = true;
  resetLabel();
  $('csv').hidden = $('notion').hidden = v === 'practice';
  $('save2').hidden = v !== 'mine';
  $('restore').hidden = v !== 'mine';
  $('w-msg').textContent = '';
  note();
  draftBar();
  summary();
  progress();
}

// On a phone each table row becomes a card. This gives every cell the name of its column.
new MutationObserver(() => {
  for (const c of document.querySelectorAll('.stack td:not([data-l])')) {
    let i = 0,
      p = c;
    while ((p = p.previousElementSibling)) i += p.colSpan;
    c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || '';
  }
}).observe(document, { childList: true, subtree: true });
