// The three exports of a scorecard: plain text, CSV and Markdown for Notion.

// The recommendation as shown. The CMC Global example keeps the author's own explanation.
const verdict = () => {
  const d = decide(cur());
  return v === 'cmc' ? { ...d, why: CMC.why } : d;
};
const about = z =>
  [
    z.type && tr('Type: {x}', { x: tr(z.type) }),
    z.pub.trim() && tr('Published: {x}', { x: longDate(z.pub) }),
    z.rev && tr('Reviewed: {x}', { x: longDate(z.rev) }),
  ]
    .filter(Boolean)
    .join('. ');
const coverage = c => [
  weighed(c)
    ? 'Evidence coverage by applicable weight, not vendor performance:'
    : 'Evidence coverage is unavailable. ' + weightLine(c),
  tally(c).map(x => x.n + ': ' + amount(x.c) + (weighed(c) && x.n !== NA ? ` – ${x.w}%` : '')),
];
const FOLLOW = c => [
  ['Next action', c.todo.trim()],
  ['Responsible person or role', c.owner.trim()],
  ['Follow-up date', c.follow && longDate(c.follow)],
];

function text() {
  const c = cur(),
    o = [v === 'practice' ? TOOL + ': Practice, CMC Global' : title()];
  if (stateOf(c) !== FULL) o.push('Status: ' + stateOf(c));
  if (v === 'mine') {
    o.push(
      'Candidate: ' + (c.name.trim() || 'not entered'),
      'Business objective: ' + (c.goal.trim().replace(/\s+/g, ' ') || 'not entered'),
      'Evaluation date: ' + (c.date ? longDate(c.date) : 'not entered'),
    );
    for (const m of general(c)) o.push('To fix: ' + m);
  }
  const d = verdict();
  o.push(
    '',
    'Screening recommendation (system): ' + d.name,
    'Why: ' + d.why,
    'Recommended next action: ' + d.next,
    '',
    coverage(c)[0],
    ...coverage(c)[1].map(x => '  ' + x),
    '',
  );
  if (v !== 'practice')
    o.push((v === 'cmc' ? 'Final decision by the author: ' : 'My final decision: ') + (c.act || 'not chosen'));
  o.push('Reason: ' + (c.next.trim() || 'none written'));
  if (v === 'mine') for (const [k, x] of FOLLOW(c)) if (x) o.push(k + ': ' + x);
  if (c.opp.trim()) o.push('Partnership opportunity: ' + c.opp.trim());
  if (c.offer.trim()) o.push('What we can offer: ' + c.offer.trim());
  if (c.want.trim()) o.push('What this partner may want (to confirm): ' + c.want.trim());
  if (c.outcome.trim()) o.push('Expected meeting outcome: ' + c.outcome.trim());
  o.push('');
  c.rows.forEach((x, i) => {
    o.push(
      `${crit(c, i).name} (${x.w}%${x.must ? ', must-have' : ''}): ${x.s || 'Not scored'}`,
      '  Evidence: ' + (x.e.trim() || 'none written'),
    );
    if (used(c, x).length || (x.s && x.s !== 'Unknown' && x.s !== NA))
      o.push(
        '  Sources: ' +
          (used(c, x)
            .map(z => tagOf(c, z) + ' ' + (z.name.trim() || 'unnamed'))
            .join('; ') || 'none linked'),
      );
    o.push('  Question: ' + (x.q.trim() || 'none written'));
    for (const m of Object.values(check(c, x))) o.push('  To fix: ' + m);
  });
  const g = gaps(c).map(
    x => `${x.n} ${x.name} (${x.s}${x.must ? ', must-have' : ''}): ${x.q || 'no question written yet'}`,
  );
  if (g.length) o.push('', 'Priority questions:', ...g.slice(0, 3));
  if (g.length > 3) o.push('Other open questions:', ...g.slice(3));
  const z = c.sources.filter(z => z.name.trim());
  if (z.length)
    o.push(
      '',
      'Sources:',
      ...z.map(z => [tagOf(c, z) + ' ' + z.name.trim(), about(z), webUrl(z.url)].filter(Boolean).join('. ')),
    );
  o.push(
    '',
    'Weights prioritize verification questions. They do not represent an overall vendor quality score.',
    'Evidence and sources are as entered by the user. The page has not verified them.',
  );
  if (v !== 'practice') o.push('Exported from ' + TOOL + '.');
  if (v === 'practice')
    o.push(
      '',
      '1. My final decision: ' + c.act,
      `2. Usefulness: ${c.rate} of 5 (${RATE[c.rate - 1]})`,
      '3. What could be improved: ' + (c.improve.trim() || 'nothing written'),
      '4. Would use on a real business lead: ' + c.use,
      '',
      'Pilot link used: ' + (viaPilot ? 'Yes' : 'No'),
      'Example opened during this visit: ' + (seen ? 'Yes' : 'No'),
    );
  return o.join('\n');
}
// One line per criterion. Several sources share a cell, separated by " | " and in the same order in every source column.
function csv() {
  const c = cur(),
    d = verdict();
  // Text gets a leading apostrophe when a spreadsheet would run it as a formula or turn it into another value, such as 1/2, 007 or 30%.
  // Plain whole numbers and full dates (2026-03-15) keep their value, so they stay as they are.
  const alike = x =>
    !/^(0|[1-9]\d{0,10}|\d{4}-\d\d-\d\d)$/.test(x) &&
    (/^(?=.*\d)[\d\s.,:\/%()$€£¥e-]+$/i.test(x) ||
      /^(true|false)$/i.test(x) ||
      (/^(\d{1,4}[\s,.\/-]*)?(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*[\s,.\/-]*\d{0,4}([\s,.\/-]+\d{1,4})?$/i.test(
        x,
      ) &&
        /\d/.test(x)));
  const cell = x => {
    x = String(x).replace(/\r\n?/g, '\n').trim();
    if (/^[=+\-@\uFF1D\uFF0B\uFF0D\uFF20]/.test(x) || alike(x)) x = "'" + x;
    return '"' + x.replace(/"/g, '""') + '"';
  };
  const head = [
    'Candidate name',
    'Evaluation date',
    'Business objective',
    'Criterion',
    'Weight (%)',
    'Must-have requirement',
    'Evidence',
    'Evidence status',
    'Source name',
    'Source URL',
    'Source date',
    'Follow-up question',
    'System recommendation',
    'User decision',
    'Decision rationale',
    'Source type',
    'Date reviewed',
    'Input to fix',
    'Assessment status',
    'What we can offer',
    'What this partner may want',
    'Assessment mode',
    'Partnership opportunity',
    'Expected meeting outcome',
    'Next action',
    'Responsible person or role',
    'Follow-up date',
    'Tool version',
  ];
  const rows = c.rows.map((x, i) => {
    const L = used(c, x),
      all = f => (L.some(z => f(z)) ? L.map(z => f(z) || 'none').join(' | ') : '');
    return [
      c.name,
      c.date,
      c.goal,
      crit(c, i).name,
      x.w,
      x.must ? 'Yes' : 'No',
      x.e,
      x.s || 'Unassessed',
      all(z => z.name.trim()),
      all(z => webUrl(z.url)),
      all(z => z.pub.trim()),
      x.q,
      d.name,
      c.act,
      c.next,
      all(z => z.type),
      all(z => z.rev),
      [...general(c), ...(x.s || !required(x) ? [] : ['Choose a status.']), ...Object.values(check(c, x))].join(' '),
      stateOf(c),
      c.offer,
      c.want,
      c.mode === 'quick' ? 'Quick Screening' : 'Detailed Assessment',
      c.opp,
      c.outcome,
      c.todo,
      c.owner,
      c.follow,
      TOOL,
    ];
  });
  return '\uFEFF' + [head, ...rows].map(r => r.map(cell).join(',')).join('\r\n') + '\r\n';
}
function markdown() {
  const c = cur(),
    d = verdict(),
    m = s =>
      String(s)
        .trim()
        .replace(/\s*\n\s*/g, ' ')
        .replace(/[\\`*_~[\]|<]/g, '\\$&'),
    or = (s, z) => m(s) || z;
  const link = z => {
    const u = webUrl(z.url).replace(/\(/g, '%28').replace(/\)/g, '%29');
    return u ? `[${m(z.name)}](${u})` : m(z.name);
  };
  const z = c.sources.filter(z => z.name.trim()),
    g = gaps(c);
  return [
    `# ${or(c.name, 'Unnamed candidate')}: partner scorecard`,
    ...(stateOf(c) !== FULL ? ['', `> **${stateOf(c)}**`] : []),
    '',
    '## Candidate overview',
    '',
    `- **Candidate:** ${or(c.name, 'not entered')}`,
    `- **Evaluation date:** ${c.date || 'not entered'}`,
    `- **Business objective:** ${or(c.goal, 'not entered')}`,
    '',
    '## Evidence assessment',
    '',
    '| Criterion | Weight | Must-have | Status | Evidence | Sources |',
    '| --- | --- | --- | --- | --- | --- |',
    ...c.rows.map(
      (x, i) =>
        `| ${crit(c, i).name} | ${x.w}% | ${x.must ? 'Yes' : 'No'} | ${x.s || 'Unassessed'} | ${m(x.e) || '-'} | ${
          used(c, x)
            .map(z => tagOf(c, z))
            .join(', ') || '-'
        } |`,
    ),
    ...(c.rows.some(x => bad(c, x)) || general(c).length
      ? [
          '',
          'Inputs to fix:',
          '',
          ...general(c).map(x => '- ' + x),
          ...c.rows.flatMap((x, i) => Object.values(check(c, x)).map(e => `- **${crit(c, i).name}:** ${m(e)}`)),
        ]
      : []),
    '',
    '## Priority questions',
    '',
    ...(g.length
      ? g.map(
          (x, i) =>
            `${i + 1}. **${x.name}** (${x.s}${x.must ? ', must-have' : ''}): ${m(x.q) || 'no question written yet'}`,
        )
      : [partial(c) ? 'No questions yet. Some criteria are not complete.' : 'No open questions.']),
    '',
    '## Screening recommendation',
    '',
    `**${d.name}**`,
    '',
    m(d.why),
    '',
    `**Recommended next action:** ${d.next}`,
    '',
    coverage(c)[0],
    '',
    ...coverage(c)[1].map(x => '- ' + x),
    '',
    '## Final decision',
    '',
    `- **Decision:** ${c.act || 'not chosen'}`,
    `- **Reason:** ${or(c.next, 'not entered')}`,
    ...FOLLOW(c).flatMap(([k, x]) => (x ? [`- **${k}:** ${m(x)}`] : [])),
    ...([c.offer, c.want, c.opp, c.outcome].some(x => x.trim())
      ? [
          '',
          '## First call',
          '',
          `- **Partnership opportunity:** ${or(c.opp, 'not entered')}`,
          `- **What we can offer:** ${or(c.offer, 'not entered')}`,
          `- **What this partner may want (to confirm):** ${or(c.want, 'not entered')}`,
          `- **Expected meeting outcome:** ${or(c.outcome, 'not entered')}`,
        ]
      : []),
    '',
    '## Sources',
    '',
    ...(z.length
      ? z.map(z => `- **${tagOf(c, z)}** ${link(z)}${about(z) ? '. ' + m(about(z)) : ''}`)
      : ['No sources entered.']),
    '',
    'Weights prioritize verification questions. They do not represent an overall vendor quality score.',
    '',
    'Evidence and sources are as entered by the user. The page has not verified them.',
    '',
    'Exported from ' + TOOL + '.',
    '',
  ].join('\n');
}
