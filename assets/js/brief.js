// The call brief and the written request. Both are built from the assessment. Nothing is added that the user did not enter,
// except one suggested meeting outcome, which is labelled as a suggestion.

// Returns sections of { h: heading, tag, items }. A tag says whether the content is confirmed or an assumption.
function brief(c, d) {
  const none = tr('Not written yet'),
    or = s => [s.trim() || none],
    src = x =>
      used(c, x).length
        ? ` (${used(c, x)
            .map(z => `${tagOf(c, z)}${tr(': ')}${z.name.trim() || tr('unnamed source')}`)
            .join(tr('; '))})`
        : '',
    line = x => `${nameOf(c, x)}${tr(': ')}${say(x.e.trim()) || tr('no evidence written')}${src(x)}`,
    pick = f => c.rows.filter(x => applies(x) && !bad(c, x) && f(x)).map(line),
    f = d.facts,
    critical = [...new Set([...f.incompatible, ...f.conflicts, ...f.claimed, ...f.mustOpen])],
    q = gaps(c).filter(x => x.q);
  const known = [
      ...pick(x => verified(c, x)),
      ...pick(x => failed(c, x)).map(s => tr('Confirmed limitation. {text}', { text: s })),
    ],
    claims = [
      ...pick(x => effective(c, x) === 'Partial'),
      ...pick(x => effective(c, x) === 'Conflict').map(s => tr('Sources disagree. {text}', { text: s })),
    ];
  return [
    {
      h: tr('Candidate overview'),
      items: [
        tr('Candidate: {name}', { name: c.name.trim() || none }),
        tr('Evaluation date: {date}', { date: c.date ? longDate(c.date) : none }),
        tr('Status: {state}', { state: stateOf(c) }),
        tr('Screening recommendation: {name}. {why}', { name: tr(d.name), why: d.why }),
      ],
    },
    { h: tr('Business objective'), items: or(say(c.goal)) },
    { h: tr('Partnership opportunities'), tag: 'assume', items: or(c.opp) },
    {
      h: tr('Confirmed by a customer or independent source'),
      tag: 'fact',
      items: known.length ? known : [tr('Nothing is confirmed yet.')],
    },
    {
      h: tr('Reported, but not confirmed'),
      tag: 'assume',
      items: claims.length ? claims : [tr('Nothing recorded.')],
    },
    {
      h: tr('Critical information gaps'),
      items: critical.length
        ? critical.map(x => `${nameOf(c, x)}${tr(': ')}${statusText(c, x)}${x.must ? ` (${tr('must-have')})` : ''}`)
        : [tr('No conflict and no open must-have.')],
    },
    {
      h: tr('Prioritized questions'),
      ordered: true,
      items: q.length ? q.map(x => `${x.name}${tr(': ')}${both(x.q)}`) : [tr('No open questions.')],
    },
    { h: tr('What we can offer'), items: or(c.offer) },
    { h: tr('What the partner may want'), tag: 'assume', items: or(c.want) },
    {
      h: tr('Expected meeting outcome'),
      items: [
        c.outcome.trim() ||
          (critical.length
            ? tr('Suggested: leave with enough information to settle {list}.', {
                list: and(critical.map(x => nameOf(c, x))),
              })
            : none),
      ],
    },
    {
      h: tr('Follow-up actions'),
      items: [
        tr('Decision: {x}', { x: c.act ? tr(c.act) : none }),
        tr('Next action: {x}', { x: c.todo.trim() || none }),
        tr('Responsible: {x}', { x: c.owner.trim() || none }),
        tr('Follow-up date: {x}', { x: c.follow ? longDate(c.follow) : none }),
      ],
    },
  ];
}
const TAGS = { fact: 'Confirmed', assume: 'To confirm' };
const briefText = (c, d) =>
  [
    tr('Call brief: {name}', { name: c.name.trim() || tr('Unnamed candidate') }),
    ...brief(c, d).flatMap(x => [
      '',
      x.h.toUpperCase() + (x.tag ? ` [${tr(TAGS[x.tag])}]` : ''),
      ...x.items.map((s, i) => (x.ordered && x.items.length > 1 ? `${i + 1}. ` : '- ') + s),
    ]),
    '',
    tr('Evidence and sources are as entered by the user. The page has not verified them.'),
    tr('Made with {tool}.', { tool: TOOL }),
  ].join('\n');
// For asking in writing before a meeting: the objective and the open questions, without the evaluation.
// The partner reads this one, so it is always in English.
const requestText = c =>
  [
    'Hello,',
    '',
    c.goal.trim()
      ? 'We are looking for a partner in Vietnam. Our objective: ' + c.goal.trim()
      : 'We are looking for a partner in Vietnam.',
    'Before we suggest a meeting, could you answer these questions in writing?',
    '',
    ...gaps(c)
      .filter(x => x.q)
      .map((x, i) => `${i + 1}. ${x.q}`),
    '',
    'Thank you.',
  ].join('\n');
