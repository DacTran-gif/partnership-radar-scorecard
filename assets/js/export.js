// The three exports of a scorecard: plain text, CSV and Markdown for Notion.

// The recommendation as shown. The CMC Global example keeps the author's own explanation.
const verdict = () => {
  const d = decide(cur());
  return v === 'cmc' ? { ...d, why: tr(CMC.why) } : d;
};
const about = z =>
  [
    z.type && tr('Type: {x}', { x: tr(z.type) }),
    z.pub.trim() && tr('Published: {x}', { x: longDate(z.pub) }),
    z.rev && tr('Reviewed: {x}', { x: longDate(z.rev) }),
  ]
    .filter(Boolean)
    .join(tr('. '));
const coverage = c => [
  weighed(c)
    ? tr('Evidence coverage by applicable weight, not vendor performance:')
    : tr('Evidence coverage is unavailable.') + tr(' ') + weightLine(c),
  tally(c).map(x => pair(x.n, amount(x.c)) + (weighed(c) && x.n !== NA ? ` – ${x.w}%` : '')),
];
const FOLLOW = c => [
  ['Next action', c.todo.trim()],
  ['Responsible person or role', c.owner.trim()],
  ['Follow-up date', c.follow && longDate(c.follow)],
];

// Practice answers are always copied in English, so that answers from both languages can be compared.
let shownIn = 'en'; // the language of the page while the answers are written in English
function text() {
  shownIn = LANG;
  return v === 'practice' ? inEnglish(plain) : plain();
}
function plain() {
  const c = cur(),
    o = [v === 'practice' ? TOOL + ': Practice, CMC Global' : title()];
  if (stateOf(c) !== tr(FULL)) o.push(pair('Status', stateOf(c)));
  if (v === 'mine') {
    o.push(
      pair('Candidate', c.name.trim() || tr('not entered')),
      pair('Business objective', c.goal.trim().replace(/\s+/g, ' ') || tr('not entered')),
      pair('Evaluation date', c.date ? longDate(c.date) : tr('not entered')),
    );
    for (const m of general(c)) o.push(pair('To fix', m));
  }
  const d = verdict();
  o.push(
    '',
    pair('Screening recommendation (system)', tr(d.name)),
    pair('Why', d.why),
    pair('Recommended next action', tr(d.next)),
    '',
    coverage(c)[0],
    ...coverage(c)[1].map(x => '  ' + x),
    '',
  );
  if (v !== 'practice')
    o.push(pair(v === 'cmc' ? 'Final decision by the author' : 'My final decision', tr(c.act || 'not chosen')));
  o.push(pair('Reason', say(c.next.trim()) || tr('none written')));
  if (v === 'mine') for (const [k, x] of FOLLOW(c)) if (x) o.push(pair(k, x));
  if (c.opp.trim()) o.push(pair('Partnership opportunity', c.opp.trim()));
  if (c.offer.trim()) o.push(pair('What we can offer', c.offer.trim()));
  if (c.want.trim()) o.push(pair('What this partner may want (to confirm)', c.want.trim()));
  if (c.outcome.trim()) o.push(pair('Expected meeting outcome', c.outcome.trim()));
  o.push('');
  c.rows.forEach((x, i) => {
    o.push(
      `${tr(crit(c, i).name)} (${x.w}%${x.must ? tr(', must-have') : ''})${tr(': ')}${tr(x.s || 'Not scored')}`,
      '  ' + pair('Evidence', say(x.e.trim()) || tr('none written')),
    );
    if (used(c, x).length || (x.s && x.s !== 'Unknown' && x.s !== NA))
      o.push(
        '  ' +
          pair(
            'Sources',
            used(c, x)
              .map(z => tagOf(c, z) + ' ' + (z.name.trim() || tr('unnamed')))
              .join(tr('; ')) || tr('none linked'),
          ),
      );
    o.push('  ' + pair('Question', both(x.q.trim()) || tr('none written')));
    for (const m of Object.values(check(c, x))) o.push('  ' + pair('To fix', m));
  });
  const g = gaps(c).map(
    x =>
      `${x.n} ${x.name} (${x.s}${x.must ? tr(', must-have') : ''})${tr(': ')}${both(x.q) || tr('no question written yet')}`,
  );
  if (g.length) o.push('', tr('Priority questions:'), ...g.slice(0, 3));
  if (g.length > 3) o.push(tr('Other open questions:'), ...g.slice(3));
  const z = c.sources.filter(z => z.name.trim());
  if (z.length)
    o.push(
      '',
      tr('Sources:'),
      ...z.map(z => [tagOf(c, z) + ' ' + z.name.trim(), about(z), webUrl(z.url)].filter(Boolean).join(tr('. '))),
    );
  o.push(
    '',
    tr('Weights prioritize verification questions. They do not represent an overall vendor quality score.'),
    tr('Evidence and sources are as entered by the user. The page has not verified them.'),
  );
  if (v !== 'practice') o.push(tr('Exported from {tool}.', { tool: TOOL }));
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
      ...(shownIn === 'en' ? [] : ['Page language: ' + shownIn]),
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
  ].map(k => tr(k));
  const rows = c.rows.map((x, i) => {
    const L = used(c, x),
      all = f => (L.some(z => f(z)) ? L.map(z => f(z) || tr('none')).join(' | ') : '');
    return [
      c.name,
      c.date,
      say(c.goal),
      tr(crit(c, i).name),
      x.w,
      tr(x.must ? 'Yes' : 'No'),
      say(x.e),
      tr(x.s || 'Unassessed'),
      all(z => z.name.trim()),
      all(z => webUrl(z.url)),
      all(z => z.pub.trim()),
      both(x.q),
      tr(d.name),
      tr(c.act),
      say(c.next),
      all(z => tr(z.type)),
      all(z => z.rev),
      [...general(c), ...(x.s || !required(x) ? [] : [tr('Choose a status.')]), ...Object.values(check(c, x))].join(
        tr(' '),
      ),
      stateOf(c),
      c.offer,
      c.want,
      tr(c.mode === 'quick' ? 'Quick Screening' : 'Detailed Assessment'),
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
    or = (s, z) => m(s) || z,
    bold = k => `**${tr(k)}${tr(': ').trim()}** `;
  const link = z => {
    const u = webUrl(z.url).replace(/\(/g, '%28').replace(/\)/g, '%29');
    return u ? `[${m(z.name)}](${u})` : m(z.name);
  };
  const z = c.sources.filter(z => z.name.trim()),
    g = gaps(c);
  return [
    `# ${or(c.name, tr('Unnamed candidate'))}${tr(': partner scorecard')}`,
    ...(stateOf(c) !== tr(FULL) ? ['', `> **${stateOf(c)}**`] : []),
    '',
    '## ' + tr('Candidate overview'),
    '',
    '- ' + bold('Candidate') + or(c.name, tr('not entered')),
    '- ' + bold('Evaluation date') + (c.date || tr('not entered')),
    '- ' + bold('Business objective') + or(say(c.goal), tr('not entered')),
    '',
    '## ' + tr('Evidence assessment'),
    '',
    `| ${['Criterion', 'Weight', 'Must-have', 'Status', 'Evidence', 'Sources'].map(k => tr(k)).join(' | ')} |`,
    '| --- | --- | --- | --- | --- | --- |',
    ...c.rows.map(
      (x, i) =>
        `| ${tr(crit(c, i).name)} | ${x.w}% | ${tr(x.must ? 'Yes' : 'No')} | ${tr(x.s || 'Unassessed')} | ${m(say(x.e)) || '-'} | ${
          used(c, x)
            .map(z => tagOf(c, z))
            .join(', ') || '-'
        } |`,
    ),
    ...(c.rows.some(x => bad(c, x)) || general(c).length
      ? [
          '',
          tr('Inputs to fix:'),
          '',
          ...general(c).map(x => '- ' + x),
          ...c.rows.flatMap((x, i) => Object.values(check(c, x)).map(e => `- ${bold(crit(c, i).name)}${m(e)}`)),
        ]
      : []),
    '',
    '## ' + tr('Priority questions'),
    '',
    ...(g.length
      ? g.map(
          (x, i) =>
            `${i + 1}. **${x.name}** (${x.s}${x.must ? tr(', must-have') : ''})${tr(': ')}${m(both(x.q)) || tr('no question written yet')}`,
        )
      : [tr(partial(c) ? 'No questions yet. Some criteria are not complete.' : 'No open questions.')]),
    '',
    '## ' + tr('Screening recommendation'),
    '',
    `**${tr(d.name)}**`,
    '',
    m(d.why),
    '',
    bold('Recommended next action') + tr(d.next),
    '',
    coverage(c)[0],
    '',
    ...coverage(c)[1].map(x => '- ' + x),
    '',
    '## ' + tr('Final decision'),
    '',
    '- ' + bold('Decision') + tr(c.act || 'not chosen'),
    '- ' + bold('Reason') + or(say(c.next), tr('not entered')),
    ...FOLLOW(c).flatMap(([k, x]) => (x ? ['- ' + bold(k) + m(x)] : [])),
    ...([c.offer, c.want, c.opp, c.outcome].some(x => x.trim())
      ? [
          '',
          '## ' + tr('First call'),
          '',
          '- ' + bold('Partnership opportunity') + or(c.opp, tr('not entered')),
          '- ' + bold('What we can offer') + or(c.offer, tr('not entered')),
          '- ' + bold('What this partner may want (to confirm)') + or(c.want, tr('not entered')),
          '- ' + bold('Expected meeting outcome') + or(c.outcome, tr('not entered')),
        ]
      : []),
    '',
    '## ' + tr('Sources'),
    '',
    ...(z.length
      ? z.map(z => `- **${tagOf(c, z)}** ${link(z)}${about(z) ? tr('. ') + m(about(z)) : ''}`)
      : [tr('No sources entered.')]),
    '',
    tr('Weights prioritize verification questions. They do not represent an overall vendor quality score.'),
    '',
    tr('Evidence and sources are as entered by the user. The page has not verified them.'),
    '',
    tr('Exported from {tool}.', { tool: TOOL }),
    '',
  ].join('\n');
}
