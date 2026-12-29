// Screening rules: required fields, duplicate sources, recommendation, question order and evidence coverage.

// ---- Screening rules. They check that required fields are filled in, never that the evidence is true.
const total = () => cur().rows.reduce((a, x) => a + x.w, 0);
const and = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1));
const webUrl = s => {
  try {
    const u = new URL(s.trim());
    return /^https?:$/.test(u.protocol) && u.hostname.includes('.') ? u.href : '';
  } catch {
    return '';
  }
};
// ---- Same document? This compares what the user typed. It cannot tell whether a source is genuine or independent.
const TRACK =
  /^(utm_.+|gclid|gclsrc|dclid|gbraid|wbraid|fbclid|msclkid|yclid|twclid|ttclid|igshid|li_fat_id|mc_cid|mc_eid|mkt_tok|_ga|_gl|_hsenc|_hsmi)$/i;
// Address used only for comparing: no scheme, "www.", tracking parameters, closing slash or position on the page. Other parameters stay, in a fixed order.
function urlKey(s) {
  const w = webUrl(s);
  if (!w) return '';
  const u = new URL(w),
    q = u.searchParams;
  for (const k of [...q.keys()]) if (TRACK.test(k)) q.delete(k);
  q.sort();
  let path = u.pathname.replace(/\/+$/, '');
  try {
    path = decodeURI(path);
  } catch {}
  return (
    u.hostname.replace(/^www\.|\.$/g, '') +
    (u.port && ':' + u.port) +
    path +
    (q.size === 0 || !q.toString() ? '' : '?' + q) +
    (/^#[!/]/.test(u.hash) ? u.hash : '')
  );
}
// A source without a URL, such as a call, is identified by its name, type and date.
const dateOf = z => z.pub.trim() || z.rev;
const nameKey = z =>
  [z.name, z.type, longDate(dateOf(z))]
    .map(s => s.normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase())
    .join('|');
const same = (a, b) => {
  const x = urlKey(a.url),
    y = urlKey(b.url);
  return x && y ? x === y : nameKey(a) === nameKey(b);
};
// Groups sources that are the same document, so the number of groups is the number of different sources.
const documents = L =>
  L.reduce((g, z) => {
    const hit = g.filter(k => k.some(o => same(o, z)));
    return [...g.filter(k => !hit.includes(k)), [...hit.flat(), z]];
  }, []);
const linked = x => cur().sources.filter(z => x.src.includes(z.id));
// Sources to report for a row. An Unknown row without a note has none.
const used = x => (x.e.trim() || (x.s && x.s !== 'Unknown') ? linked(x) : []);
const tagOf = z => 'S' + (cur().sources.indexOf(z) + 1);
const sourceBad = z => !z.name.trim() || (!!z.url.trim() && !webUrl(z.url));
// Conflict compares sources, so each one also needs a type, and a date when it has no URL.
const conflictBad = z => sourceBad(z) || !z.type || (!z.url.trim() && !dateOf(z));
const SAMEDOC =
  'These sources point to the same document. Please provide a different source to support the conflicting evidence.';
// Returns the problems of one row, keyed by field: e evidence, a linked sources, q question.
function check(x) {
  const E = {},
    L = linked(x);
  if (!x.s) return E;
  if (x.s === 'Unknown') {
    if (!x.q.trim()) E.q = 'Unknown needs a question that would settle this.';
    return E;
  }
  if (!x.e.trim())
    E.e = {
      Supported: 'Supported needs evidence. Write what the source says.',
      Partial: 'Partial needs evidence. Write what you have so far.',
      Conflict: 'Describe what the two sources disagree on.',
    }[x.s];
  const list = f => `Complete ${and(L.filter(f).map(tagOf))} in the Sources list.`;
  if (x.s === 'Conflict') {
    if (!L.length) E.a = 'Link the two sources that disagree.';
    else if (L.length < 2) E.a = 'Link a second source.';
    else if (L.every(z => urlKey(z.url)) && documents(L).length < 2) E.a = SAMEDOC;
    else if (L.some(conflictBad)) E.a = list(conflictBad);
    else if (documents(L).length < 2)
      E.a = 'These sources have the same name, type and date. Correct them, or link a different source.';
  } else if (!L.length) E.a = 'Link a source.';
  else if (L.some(sourceBad)) E.a = list(sourceBad);
  else if (x.s === 'Supported') {
    // A vendor document does not become a customer source when it is listed again under another type.
    const outside = L.filter(z => z.type === 'Customer' || z.type === 'Independent'),
      twin = z => cur().sources.find(o => o !== z && o.type === 'Vendor' && same(o, z));
    if (!outside.length)
      E.a = 'Supported needs a customer or independent source. Link one, set its type, or choose Partial.';
    else if (outside.every(twin))
      E.a = `${tagOf(outside[0])} points to the same document as ${tagOf(twin(outside[0]))}, which is a vendor source. Link a different source, or choose Partial.`;
  }
  if (x.must && x.s !== 'Supported' && !x.q.trim())
    E.q = 'This must-have is not verified. Write a question for the first call.';
  return E;
}
// A must-have is open until it is Supported. The rules below already keep any open criterion off the shortlist.
const open = x => !!x.must && ['Partial', 'Unknown', 'Conflict'].includes(x.s);
const bad = x => Object.keys(check(x)).length > 0;
// Evaluate a Partner needs a named candidate, an objective and a date. The CMC Global views have theirs built in.
const NEED = {
  name: 'Please enter the candidate’s name.',
  goal: 'Please describe your business objective.',
  date: 'Please select an evaluation date.',
};
// Problems that concern the whole scorecard, not one criterion.
const general = () => [
  ...metaBad().map(k => NEED[k]),
  ...(total() === 100 ? [] : [`The weights add up to ${total()}%, not 100%.`]),
];
const metaBad = () =>
  v !== 'mine'
    ? []
    : Object.keys(NEED).filter(k => (k === 'date' ? !/^\d{4}-\d\d-\d\d$/.test(cur().date) : !cur()[k].trim()));
// Exports carry this label until every required input is complete.
const PART = 'Incomplete assessment',
  partial = () => ['Assessment incomplete', 'Review your inputs'].includes(decide()[0]);
// Returns [recommendation, explanation]. The order of the tests matters.
function decide() {
  const r = cur().rows,
    names = f => and(r.flatMap((x, i) => (f(x) ? [CR[i][0]] : []))),
    is = k => r.filter(x => x.s === k).length,
    left = is(''),
    n = r.filter(open).length,
    must = n
      ? `Do not shortlist yet: the must-have${n > 1 ? 's' : ''} ${names(open)} ${n > 1 ? 'are' : 'is'} not verified. `
      : '';
  if (left)
    return [
      'Assessment incomplete',
      left === 6
        ? 'No criterion has a status yet. Choose one for each of the six criteria.'
        : `${6 - left} of 6 criteria have a status. Still to score: ${names(x => !x.s)}.`,
    ];
  if (total() !== 100 || r.some(bad) || metaBad().length)
    return [
      'Review your inputs',
      [
        metaBad().length ? 'Complete the candidate information before receiving a screening recommendation.' : '',
        total() !== 100 ? `The weights add up to ${total()}%, not 100%.` : '',
        r.some(bad) ? `Complete the marked fields in ${names(bad)}.` : '',
      ]
        .filter(Boolean)
        .join(' '),
    ];
  if (is('Conflict'))
    return [
      'Hold – conflicting evidence',
      must +
        `Your sources disagree on ${names(x => x.s === 'Conflict')}. Ask which account is right before you go further. A conflict does not show that the company is unsuitable.`,
    ];
  if (is('Unknown') === 6)
    return [
      'Insufficient evidence',
      must +
        'None of your sources covers the six criteria. Missing public information does not show that the company lacks the ability. Look for another source or ask your questions.',
    ];
  if (is('Partial') || is('Unknown'))
    return [
      'Contact for clarification',
      must +
        [
          is('Supported') ? `Supported: ${names(x => x.s === 'Supported')}.` : '',
          is('Partial') ? `Only partly covered: ${names(x => x.s === 'Partial')}.` : '',
          is('Unknown') ? `No information yet: ${names(x => x.s === 'Unknown')}.` : '',
          'These are gaps to ask about, not signs of weak ability.',
        ]
          .filter(Boolean)
          .join(' '),
    ];
  return [
    'Ready for preliminary shortlisting',
    'You entered evidence and a customer or independent source for all six criteria. This page has not verified them, so check the sources before you commit.',
  ];
}

const recommend = () => {
  const r = decide();
  return v === 'cmc' ? [r[0], EXWHY] : r;
};

// Every open question in priority order: conflicts, must-haves that are not verified, then the other gaps by weight.
function gaps() {
  const rank = x => (x.s === 'Conflict' ? 0 : open(x) ? 1 : 2);
  return cur()
    .rows.map((x, i) => ({ ...x, i }))
    .filter(x => x.s && x.s !== 'Supported')
    .sort((x, y) => rank(x) - rank(y) || y.w - x.w || x.i - y.i)
    .map((x, n) => ({ n: String(n + 1).padStart(2, '0'), name: CR[x.i][0], q: x.q.trim(), must: x.must, s: x.s }));
}
// Rows with missing fields count as "To fix", not under the status that was chosen.
function tally() {
  const r = cur().rows,
    g = [...S.map(k => [k, x => x.s === k && !bad(x), COL[k]]), ['To fix', bad], ['Unassessed', x => !x.s, '--f-none']];
  return g
    .map(([n, f, col]) => ({ n, col, c: r.filter(f).length, w: r.filter(f).reduce((a, x) => a + x.w, 0) }))
    .filter((x, i) => i < 4 || x.c);
}
// Shares of the weight mean something only when the weights total 100%. Otherwise the page and the exports show counts alone.
const weighed = () => total() === 100;
const weightLine = () => {
  const n = total();
  return `Total weight: ${n}% — ${n === 100 ? 'Valid' : n < 100 ? 100 - n + '% remaining' : 'Exceeds by ' + (n - 100) + '%'}.`;
};
const coverage = () => [
  weighed() ? 'Evidence coverage, not vendor performance:' : 'Evidence coverage is unavailable. ' + weightLine(),
  tally().map(x => x.n + ': ' + amount(x) + (weighed() ? ` – ${x.w}%` : '')),
];
const amount = x => `${x.c} ${x.c === 1 ? 'criterion' : 'criteria'}`;
// Some browsers read 2026-02-30 as March 2, so an impossible date stays as it was typed.
const longDate = s => {
  const d = new Date(s + 'T00:00');
  return /^\d{4}-\d\d-\d\d$/.test(s) && d.getDate() === +s.slice(8)
    ? d.toLocaleDateString('en-US', { dateStyle: 'long' })
    : s.trim();
};
const about = z =>
  [
    z.type && 'Type: ' + z.type,
    z.pub.trim() && 'Published: ' + longDate(z.pub),
    z.rev && 'Reviewed: ' + longDate(z.rev),
  ]
    .filter(Boolean)
    .join('. ');
