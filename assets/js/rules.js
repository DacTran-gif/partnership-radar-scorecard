// Business rules. Every function takes a case and returns a value. Nothing here reads or changes the page.

const keysOf = c => Object.keys(FRAMEWORKS[c.fw].weights);
const crit = (c, i) => CRITERIA[keysOf(c)[i]];
const nameOf = (c, x) => tr(crit(c, c.rows.indexOf(x)).name);
const total = c => c.rows.reduce((a, x) => a + x.w, 0);
const and = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(tr(', ')) + tr(' and ') + a.at(-1));

// ---- Sources. This compares what the user typed. It cannot tell whether a source is genuine or independent.
const webUrl = s => {
  try {
    const u = new URL(s.trim());
    return /^https?:$/.test(u.protocol) && u.hostname.includes('.') ? u.href : '';
  } catch {
    return '';
  }
};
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
// Some browsers read 2026-02-30 as March 2, so an impossible date stays as it was typed.
const longDate = s => {
  const d = new Date(s + 'T00:00');
  return /^\d{4}-\d\d-\d\d$/.test(s) && d.getDate() === +s.slice(8)
    ? d.toLocaleDateString(LOCALE, { dateStyle: 'long' })
    : s.trim();
};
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
const linked = (c, x) => c.sources.filter(z => x.src.includes(z.id));
// Sources to report for a row. An Unknown or excluded row without a note has none.
const used = (c, x) => (x.e.trim() || (x.s && x.s !== 'Unknown' && x.s !== NA) ? linked(c, x) : []);
const tagOf = (c, z) => 'S' + (c.sources.indexOf(z) + 1);
const sourceBad = z => !z.name.trim() || (!!z.url.trim() && !webUrl(z.url));
// Conflict compares sources, so each one also needs a type, and a date when it has no URL.
const conflictBad = z => sourceBad(z) || !z.type || (!z.url.trim() && !dateOf(z));
const SAMEDOC =
  'These sources point to the same document. Please provide a different source to support the conflicting evidence.';

// ---- Required fields of one row, keyed by field: e evidence, a linked sources, q question, s status.
function evidenceCheck(c, x) {
  const E = {},
    L = linked(c, x);
  if (!x.s || x.s === NA) return E;
  if (x.s === 'Unknown') {
    if (!x.q.trim()) E.q = tr('Unknown needs a question that would settle this.');
    return E;
  }
  if (!x.e.trim())
    E.e = tr(
      {
        Supported: 'Supported needs evidence. Write what the source says.',
        Partial: 'Partial needs evidence. Write what you have so far.',
        Conflict: 'Describe what the two sources disagree on.',
        [FAIL]: 'Write what confirms that the candidate cannot meet this requirement.',
      }[x.s],
    );
  const list = f => tr('Complete {list} in the Sources list.', { list: and(L.filter(f).map(z => tagOf(c, z))) });
  if (x.s === 'Conflict') {
    if (!L.length) E.a = tr('Link the two sources that disagree.');
    else if (L.length < 2) E.a = tr('Link a second source.');
    else if (L.every(z => urlKey(z.url)) && documents(L).length < 2) E.a = tr(SAMEDOC);
    else if (L.some(conflictBad)) E.a = list(conflictBad);
    else if (documents(L).length < 2)
      E.a = tr('These sources have the same name, type and date. Correct them, or link a different source.');
  } else if (!L.length) E.a = tr(x.s === FAIL ? 'Link the source that confirms this.' : 'Link a source.');
  else if (L.some(sourceBad)) E.a = list(sourceBad);
  else if (x.s === 'Supported') {
    // A vendor document does not become a customer source when it is listed again under another type.
    const outside = L.filter(z => z.type === 'Customer' || z.type === 'Independent'),
      twin = z => c.sources.find(o => o !== z && o.type === 'Vendor' && same(o, z));
    if (!outside.length)
      E.a = tr('Supported needs a customer or independent source. Link one, set its type, or choose Partial.');
    else if (outside.every(twin))
      E.a = tr(
        '{a} points to the same document as {b}, which is a vendor source. Link a different source, or choose Partial.',
        { a: tagOf(c, outside[0]), b: tagOf(c, twin(outside[0])) },
      );
  }
  if (x.must && !['Supported', FAIL].includes(x.s) && !x.q.trim())
    E.q = tr('This must-have is not verified. Write a question for the first call.');
  return E;
}
// Quick Screening asks only for a status. A must-have can never be left out as Not applicable.
function check(c, x) {
  if (x.s === NA && x.must)
    return {
      s: tr('A must-have cannot be Not applicable. Remove the must-have mark first, or choose another status.'),
    };
  return c.mode === 'quick' ? {} : evidenceCheck(c, x);
}
const bad = (c, x) => Object.keys(check(c, x)).length > 0;
const backed = (c, x) => {
  const E = evidenceCheck(c, x);
  return !E.e && !E.a;
};
// The status the rules work with. In Quick Screening a claim without its sources counts for less.
const effective = (c, x) =>
  c.mode !== 'quick' || backed(c, x) ? x.s : ({ Supported: 'Partial', [FAIL]: 'Unknown' }[x.s] ?? x.s);

// The status in words. It says so when Quick Screening has not verified what the user marked.
const statusText = (c, x) =>
  !x.s ? tr('No status') : effective(c, x) === x.s ? tr(x.s) : tr('{status}, not verified', { status: tr(x.s) });

// ---- Which criteria count
// A criterion with 0% weight that is not a must-have is optional: it may stay empty and never changes the recommendation.
const required = x => x.w > 0 || !!x.must;
const applies = x => required(x) && x.s !== NA;
const verified = (c, x) => effective(c, x) === 'Supported' && !bad(c, x);
const failed = (c, x) => effective(c, x) === FAIL && !bad(c, x);
const essential = (c, x) => !!x.must || (x.w > 0 && RULES.essential.includes(keysOf(c)[c.rows.indexOf(x)]));

// ---- Whole-scorecard inputs
const NEED = {
  name: 'Please enter the candidate’s name.',
  goal: 'Please describe your business objective.',
  date: 'Please select an evaluation date.',
};
const metaBad = c =>
  c.own ? Object.keys(NEED).filter(k => (k === 'date' ? !/^\d{4}-\d\d-\d\d$/.test(c.date) : !c[k].trim())) : [];
const general = c => [
  ...metaBad(c).map(k => tr(NEED[k])),
  ...(total(c) === 100 ? [] : [tr('The weights add up to {n}%, not 100%.', { n: total(c) })]),
  ...(c.rows.some(applies) ? [] : [tr('Every criterion is left out. At least one has to apply.')]),
];
const PART = 'Incomplete assessment',
  QUICK = 'Quick screening, not verified',
  FULL = 'Complete assessment';
const unscored = c => c.rows.filter(x => required(x) && !x.s);
const toFix = c => c.rows.filter(x => required(x) && bad(c, x));
const partial = c => unscored(c).length > 0 || toFix(c).length > 0 || general(c).length > 0;
const stateOf = c => tr(partial(c) ? PART : c.mode === 'quick' ? QUICK : FULL);

// ---- The figures behind the recommendation
function facts(c) {
  const A = c.rows.filter(applies),
    W = A.reduce((a, x) => a + x.w, 0),
    share = f => {
      const L = A.filter(f);
      return A.length ? (W ? (L.reduce((a, x) => a + x.w, 0) / W) * 100 : (L.length / A.length) * 100) : 0;
    },
    is =
      (...s) =>
      x =>
        s.includes(effective(c, x)),
    key = x => keysOf(c)[c.rows.indexOf(x)],
    must = A.filter(x => x.must),
    lead = RULES.relevance.map(k => A.find(x => key(x) === k)).filter(Boolean);
  return {
    applicable: A,
    must,
    mustOpen: must.filter(x => !verified(c, x) && !failed(c, x)),
    mustFailed: must.filter(x => failed(c, x)),
    incompatible: A.filter(x => essential(c, x) && failed(c, x)),
    otherFailed: A.filter(x => !essential(c, x) && failed(c, x)),
    conflicts: A.filter(is('Conflict')),
    // In Quick Screening: marked as failed, but nothing confirms it yet.
    claimed: A.filter(x => x.s === FAIL && !failed(c, x)),
    lead: lead[0],
    relevant: !lead.length || lead.some(is('Supported', 'Partial', 'Conflict')),
    strong: !lead.length || verified(c, lead[0]),
    evidence: share(is('Supported', 'Partial', 'Conflict')),
    supported: share(x => verified(c, x)),
  };
}
const pct = n => Math.round(n) + '%';

// ---- The recommendation. Returns its level and the reasons. The order of the tests matters.
function decide(c) {
  const f = facts(c),
    names = L => and(L.map(x => nameOf(c, x))),
    out = (level, ...why) => ({ level, ...LEVELS[level], why: why.filter(Boolean).join(tr(' ')), facts: f }),
    left = unscored(c),
    fix = toFix(c);
  // 1. A confirmed incompatibility decides, even when other criteria are still empty.
  if (f.incompatible.length)
    return out(
      'hold',
      tr('Your sources confirm that the candidate does not meet an essential requirement: {list}.', {
        list: names(f.incompatible),
      }),
      left.length && tr('You do not need to finish the other criteria to act on this.'),
    );
  if (left.length)
    return out(
      'incomplete',
      left.length === c.rows.filter(required).length
        ? tr('No criterion has a status yet.')
        : tr('Still to score: {list}.', { list: names(left) }),
    );
  if (general(c).length || fix.length)
    return out(
      'review',
      ...general(c),
      fix.length && tr('Complete the marked fields in {list}.', { list: names(fix) }),
    );
  const notes = [
    f.claimed.length &&
      tr('You marked {list} as not meeting the requirement, but no source confirms it yet. Check this first.', {
        list: names(f.claimed),
      }),
    f.conflicts.length &&
      tr('Your sources disagree on {list}. This does not show that the company is unsuitable.', {
        list: names(f.conflicts),
      }),
  ];
  // 2. and 3. Too little evidence
  if (!f.evidence)
    return out(
      'insufficient',
      ...notes,
      tr('None of your sources covers an applicable criterion. Missing information does not mean poor capability.'),
    );
  if (!f.relevant || f.evidence < RULES.contactShare)
    return out(
      'research',
      ...notes,
      f.relevant
        ? tr('Your evidence covers {n} of the applicable weight. The page suggests contact from {min}.', {
            n: pct(f.evidence),
            min: pct(RULES.contactShare),
          })
        : tr('You have some evidence, but none of it shows that the candidate’s work is relevant to your product.'),
    );
  // 4. Relevant, but something important is open
  const open = f.mustOpen.filter(x => !f.conflicts.includes(x));
  const stop = [
    ...notes,
    open.length && tr('Must-haves not verified yet: {list}.', { list: names(open) }),
    !f.strong &&
      !open.includes(f.lead) &&
      !f.conflicts.includes(f.lead) &&
      tr('No customer or independent source confirms {name} yet.', { name: nameOf(c, f.lead) }),
    !f.must.length &&
      f.supported < RULES.noMustShare &&
      tr('No must-have is marked, so the page cannot tell whether the essentials are met.'),
  ].filter(Boolean);
  if (stop.length) return out('contact', ...stop);
  if (c.mode === 'quick')
    return out(
      RULES.quickCap,
      tr('Quick Screening does not go further than this. Continue to Detailed Assessment to verify it.'),
    );
  // 5. and 6. The essentials are Supported
  const essentials = f.must.length
      ? tr('Strategic relevance and every must-have have a customer or independent source.')
      : tr('Customer or independent sources cover {n} of the applicable weight.', { n: pct(f.supported) }),
    rest = f.applicable.filter(x => !verified(c, x) && !f.otherFailed.includes(x)),
    risk = f.otherFailed.length && tr('Confirmed limitation: {list}.', { list: names(f.otherFailed) }),
    still = rest.length && tr('Still open: {list}.', { list: names(rest) });
  if (f.otherFailed.length || f.supported < RULES.shortlistShare) return out('engage', essentials, risk, still);
  return out(
    'shortlist',
    essentials,
    still || tr('No applicable criterion is open.'),
    tr('The page has not checked your sources, so read them before you commit.'),
  );
}
// The tests behind the recommendation, shown to the user as a short list.
function trace(c) {
  const f = facts(c);
  return [
    [!f.incompatible.length, tr('No confirmed failure of an essential requirement')],
    [
      f.relevant && f.evidence >= RULES.contactShare,
      tr('Evidence of relevance, and evidence on at least {min} of the applicable weight (now {n})', {
        min: pct(RULES.contactShare),
        n: pct(f.evidence),
      }),
    ],
    [!f.conflicts.length, tr('No conflicting evidence')],
    f.must.length
      ? [
          f.must.every(x => verified(c, x)),
          tr('Every must-have is Supported (now {n} of {all})', {
            n: f.must.filter(x => verified(c, x)).length,
            all: f.must.length,
          }),
        ]
      : [
          f.supported >= RULES.noMustShare,
          tr('No must-have is marked, so Supported evidence has to cover {min} (now {n})', {
            min: pct(RULES.noMustShare),
            n: pct(f.supported),
          }),
        ],
    ...(f.lead ? [[f.strong, tr('{name} is Supported', { name: nameOf(c, f.lead) })]] : []),
    [
      f.supported >= RULES.shortlistShare && !f.otherFailed.length,
      tr('For the shortlist: Supported evidence on at least {min} (now {n}) and no confirmed limitation', {
        min: pct(RULES.shortlistShare),
        n: pct(f.supported),
      }),
    ],
  ];
}

// ---- Open questions in priority order: conflicts and failed essentials, must-haves that are not verified, then the other gaps by weight.
function gaps(c) {
  const critical = x => effective(c, x) === 'Conflict' || (essential(c, x) && x.s === FAIL),
    rank = x => (!applies(x) ? 4 : critical(x) ? (essential(c, x) ? 0 : 1) : x.must ? 2 : 3);
  return c.rows
    .map((x, i) => ({ x, i }))
    .filter(({ x }) => x.s && x.s !== NA && effective(c, x) !== 'Supported')
    .sort((a, b) => rank(a.x) - rank(b.x) || b.x.w - a.x.w || a.i - b.i)
    .map(({ x, i }, n) => ({
      n: String(n + 1).padStart(2, '0'),
      i,
      name: nameOf(c, x),
      q: x.q.trim(),
      must: x.must,
      s: statusText(c, x),
      x,
    }));
}

// ---- Evidence coverage: how much of the applicable weight has which status. It says nothing about the vendor's quality.
const weighed = c => total(c) === 100 && c.rows.some(applies);
function tally(c) {
  const of = x => (bad(c, x) && x.s ? 'To fix' : effective(c, x) || 'Unassessed'),
    W = c.rows.filter(applies).reduce((a, x) => a + x.w, 0),
    g = [...S, 'To fix', 'Unassessed']
      .map(n => {
        const L = c.rows.filter(x => of(x) === n),
          raw = W && n !== NA ? (L.reduce((a, x) => a + (applies(x) ? x.w : 0), 0) / W) * 100 : 0;
        return { n, c: L.length, raw, w: Math.floor(raw), color: STATUS[n]?.color ?? (n === 'To fix' ? '' : '--none') };
      })
      .filter(x => x.c);
  // Whole percentages that still add up to 100.
  let rest = W ? 100 - g.reduce((a, x) => a + x.w, 0) : 0;
  for (const x of [...g].sort((a, b) => b.raw - b.w - (a.raw - a.w))) if (rest > 0 && x.raw > x.w) (x.w++, rest--);
  return g;
}
const weightLine = c => {
  const n = total(c);
  return n === 100
    ? tr('Total weight: 100%. Valid.')
    : n < 100
      ? tr('Total weight: {n}%. Add {d}%.', { n, d: 100 - n })
      : tr('Total weight: {n}%. Remove {d}%.', { n, d: n - 100 });
};
const amount = n => (n === 1 ? tr('1 criterion') : tr('{n} criteria', { n }));

// ---- The user's own decision. Returns a warning when it does not match the must-haves.
function warning(c) {
  const f = facts(c),
    names = L => and(L.map(x => nameOf(c, x))),
    forward = ['Add to preliminary shortlist', 'Schedule an introductory meeting', 'Contact the candidate'].includes(
      c.act,
    );
  if (forward && f.incompatible.length)
    return tr('This goes against your own evidence: {list} does not meet an essential requirement.', {
      list: names(f.incompatible),
    });
  if (c.act === 'Add to preliminary shortlist' && f.mustOpen.length)
    return tr('These must-haves are not verified yet: {list}. Explain in the rationale why you accept the risk.', {
      list: names(f.mustOpen),
    });
  if (c.act === 'Add to preliminary shortlist' && f.conflicts.length)
    return tr('Your sources still disagree on {list}.', { list: names(f.conflicts) });
  if (c.act === 'Add to preliminary shortlist' && c.mode === 'quick')
    return tr('Quick Screening has not verified any evidence. Continue to Detailed Assessment before you shortlist.');
  if (c.act === 'Reject the candidate' && !f.incompatible.length)
    return tr(
      'No essential requirement is confirmed as failed. Missing information alone does not show poor capability.',
    );
  return '';
}
