// Everything that can be adjusted: version, criteria, weights, statuses, decision rules, choices and the CMC Global case.

const TOOL = 'VN–TW Partnership Radar, Prototype Version 04'; // also in the footer and under About & Methodology

// ---- Evidence statuses
const FAIL = 'Does not meet requirement',
  NA = 'Not applicable';
const STATUS = {
  Supported: { color: '--sup', means: 'A customer or independent source confirms it.' },
  Partial: { color: '--par', means: 'Only the vendor says it, or it covers part of the need.' },
  Unknown: {
    color: '--unk',
    means: 'No source you have read covers it. It does not mean the company lacks the ability.',
  },
  Conflict: { color: '--con', means: 'Two sources disagree.' },
  [FAIL]: { color: '--fail', means: 'A source confirms that the candidate cannot meet the requirement.' },
  [NA]: { color: '--na', means: 'The criterion does not matter for this business objective. It is left out.' },
};
const S = Object.keys(STATUS);

// ---- Criteria. "q" is the suggested question for the first call.
const CRITERIA = {
  strategic: {
    name: 'Strategic fit',
    about: 'Does the partner’s work match your product?',
    why: 'If the partner’s work does not match your product, the other criteria matter less.',
    q: 'Can you describe your most recent implementation of a third-party software product and your commercial arrangement with the vendor?',
  },
  market: {
    name: 'Market fit',
    about: 'Has it served customers like yours?',
    why: 'Experience with customers like yours lowers the risk of a first project.',
    q: 'Which manufacturing clients in Vietnam have you supported during the past two years, and what was your implementation scope?',
  },
  delivery: {
    name: 'Delivery capacity',
    about: 'Who does the work, and when?',
    why: 'You depend on the partner’s team to install the software and train users in another country.',
    q: 'Which in-house specialists could support a four-week pilot, and what is their earliest availability?',
  },
  credibility: {
    name: 'Credibility',
    about: 'Who else confirms the claims?',
    why: 'A vendor’s own claims need outside confirmation, which is harder to get from abroad.',
    q: 'Which customer could confirm your team’s role in this project, and how may we contact them?',
  },
  communication: {
    name: 'Communication',
    about: 'Which languages can the team use?',
    why: 'The teams work across languages. Mark it as a must-have if your users need training in Vietnamese.',
    q: 'Who would coordinate with our team in English and provide on-site training in Vietnamese?',
  },
  commercial: {
    name: 'Commercial compatibility',
    about: 'Can both sides agree on how to work and earn together?',
    why: 'A capable partner is still a poor match if the business terms cannot work.',
    q: 'What partnership model would you recommend for an initial paid pilot and subsequent implementation projects?',
    covers: [
      'Willingness to implement third-party software',
      'Preferred partnership models',
      'Revenue-sharing expectations',
      'Minimum project size',
      'Potential channel conflicts',
      'Willingness to join a paid pilot',
    ],
  },
  sustainability: {
    name: 'Sustainability',
    about: 'Can it meet your client’s reporting and compliance needs?',
    why: 'This covers your client’s reporting and compliance requirements. If your project has none, choose Not applicable.',
    q: 'What sustainability reporting requirements have you previously fulfilled for international manufacturing clients?',
  },
};

// ---- Frameworks. The CMC Global example and the practice case keep the original six criteria, weights and four statuses,
// so earlier course material and pilot answers stay comparable. New assessments use seven criteria and six statuses.
const FRAMEWORKS = {
  original: {
    statuses: S.slice(0, 4),
    weights: { strategic: 25, market: 20, delivery: 20, credibility: 15, communication: 10, sustainability: 10 },
  },
  custom: {
    statuses: S,
    weights: {
      strategic: 25,
      market: 15,
      delivery: 20,
      credibility: 15,
      communication: 10,
      commercial: 10,
      sustainability: 5,
    },
  },
};

// ---- Decision rules. The three shares are the author's assumptions. No research has validated them.
// Each share is a percentage of the applicable weight: criteria marked Not applicable are left out.
const RULES = {
  // Evidence of relevance must come from one of these. The first one that applies must be Supported before
  // the page recommends engagement.
  relevance: ['strategic', 'market'],
  // A confirmed failure here counts as an incompatibility even without a must-have mark.
  essential: ['strategic'],
  // Contact needs evidence (Supported, Partial or Conflict) on at least this share. Strategic fit alone (25%) is not
  // enough: it needs at least one more criterion.
  contactShare: 35,
  // Without any must-have, engagement needs Supported evidence on at least this share.
  noMustShare: 50,
  // The shortlist needs Supported evidence on at least this share.
  shortlistShare: 75,
  // Quick Screening never goes above this level.
  quickCap: 'contact',
};
// The six recommendation levels, plus two states in which there is no recommendation yet.
const LEVELS = {
  incomplete: {
    name: 'Assessment incomplete',
    tone: '--soft',
    icon: 'clock',
    next: 'Choose a status for each remaining criterion.',
  },
  review: {
    name: 'Review your inputs',
    tone: '--con',
    icon: 'pencil',
    next: 'Complete the marked fields. The recommendation then appears here.',
  },
  insufficient: {
    n: 1,
    name: 'Insufficient evidence',
    tone: '--unk',
    icon: 'help',
    means: 'No applicable criterion has any evidence yet.',
    next: 'Find one dated source about the candidate’s implementation work before you contact them.',
  },
  research: {
    n: 2,
    name: 'Research further',
    tone: '--unk',
    icon: 'search',
    means: 'There is some evidence, but not enough of it, or none about relevance.',
    next: 'Look for a second source, such as a customer page or a news report, before you ask for a meeting.',
  },
  contact: {
    n: 3,
    name: 'Contact for clarification',
    tone: '--par',
    icon: 'message',
    means: 'The candidate looks relevant, but an important point is still open.',
    next: 'Send the priority questions in writing. Schedule a meeting after the critical points are answered.',
  },
  engage: {
    n: 4,
    name: 'Prioritize engagement',
    tone: '--blue',
    icon: 'calendar',
    means: 'Strategic fit and every must-have are Supported. Other points are still open.',
    next: 'Schedule an introductory meeting and use the priority questions as the agenda.',
  },
  shortlist: {
    n: 5,
    name: 'Preliminary shortlist',
    tone: '--sup',
    icon: 'check',
    means: 'The essentials are Supported, most of the weight is Supported and nothing is confirmed as failed.',
    next: 'Check the sources yourself, then meet to agree on the scope, dates and terms of a pilot.',
  },
  hold: {
    n: 6,
    name: 'Hold or reject',
    tone: '--fail',
    icon: 'ban',
    means: 'A source confirms that an essential requirement cannot be met.',
    next: 'Stop here unless the requirement can change. Record the reason for your team.',
  },
};

// ---- Choices
const DECISIONS = [
  'Schedule an introductory meeting',
  'Request additional written information',
  'Conduct further research',
  'Add to preliminary shortlist',
  'Place on hold',
  'Reject the candidate',
];
// Survey choices in Practice (#practice). They stay as they were, so pilot answers can be compared.
const ASK = {
  act: [
    'Contact the candidate',
    'Request additional information',
    'Place the candidate on hold',
    'Reject the candidate',
  ],
  rate: ['1', '2', '3', '4', '5'],
  use: ['Yes', 'No', 'Not sure'],
};
const RATE = ['Not at all useful', 'Slightly useful', 'Moderately useful', 'Useful', 'Very useful'];
const TYPES = ['Vendor', 'Customer', 'Independent', 'Other'];

// ---- Data. A case has a list of sources, and each criterion links to sources by id.
const today = () => {
  const d = new Date();
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
};
const source = (id, o) => ({ id, name: '', url: '', pub: '', rev: today(), type: '', ...o });
const TEXTS = ['next', 'todo', 'owner', 'follow', 'offer', 'want', 'opp', 'outcome', 'act', 'name', 'goal', 'date'];
const blank = fw => ({
  fw,
  own: false, // true when the user names the candidate and the objective
  mode: 'full', // or 'quick'
  rows: Object.values(FRAMEWORKS[fw].weights).map(w => ({ w, e: '', s: '', q: '', src: [], must: '' })),
  sources: [source('1')],
  ...Object.fromEntries(TEXTS.map(k => [k, ''])),
  date: today(),
  rate: '',
  use: '',
  improve: '',
  done: '',
  id: '', // the saved assessment this form belongs to, and when it was saved
  stamp: '',
});
// The CMC Global case. Example and Practice both start from this, so they share the weights, the must-haves and the source.
const CMC = {
  goal: 'Find a Vietnamese partner to implement a Taiwanese software product and train local manufacturing clients.',
  // Must-have criteria and why this project needs them.
  must: {
    delivery:
      'The partner’s own team has to install the software in Vietnam, so you need to know who does the work and when.',
    communication: 'The partner has to train factory staff in Vietnamese and coordinate with your team in Taiwan.',
  },
  evidence: {
    strategic: ['The case describes SAP implementation work.', 'Partial'],
    market: ['The example concerns energy operations.', 'Partial'],
    delivery: ['The team reports testing and go-live support.', 'Partial'],
    credibility: ['The account comes from the provider.', 'Partial'],
    communication: ['No project language is specified.', 'Unknown'],
    sustainability: ['No project sustainability criteria are given.', 'Unknown'],
  },
  why: 'CMC Global reports relevant SAP implementation experience. However, joint delivery capability and Vietnamese-language training remain unconfirmed.',
};
const shared = () => {
  const d = blank('original'),
    keys = Object.keys(FRAMEWORKS.original.weights);
  d.goal = CMC.goal;
  d.rows.forEach((x, i) => {
    x.src = ['1'];
    x.must = CMC.must[keys[i]] ? '1' : '';
  });
  d.sources = [
    source('1', {
      name: 'CMC Global, SAP S/4HANA energy case',
      url: 'https://cmcglobal.com.vn/casestudies/optimizing-energy-operations-with-sap-s-4hana-faster-interfaces-and-leaner-workflows/',
      pub: '2025-09-29',
      rev: '2026-12-29',
      type: 'Vendor',
      fixed: true,
    }),
  ];
  return d;
};
const fresh = {
  cmc: () => {
    const d = shared();
    Object.keys(FRAMEWORKS.original.weights).forEach((k, i) => {
      [d.rows[i].e, d.rows[i].s] = CMC.evidence[k];
      d.rows[i].q = CRITERIA[k].q;
    });
    d.name = 'CMC Global';
    d.date = '2026-12-29';
    d.act = 'Request additional information';
    d.next =
      'Send one inquiry about joint delivery and training capacity. Keep the candidate off the shortlist until both are clear.';
    return d;
  },
  practice: shared,
  mine: () => {
    const d = blank('custom');
    d.own = true;
    d.mode = 'quick'; // the shortest way to a first result
    // Suggested questions are filled in, so an open criterion already has something specific to ask.
    Object.keys(FRAMEWORKS.custom.weights).forEach((k, i) => (d.rows[i].q = CRITERIA[k].q));
    return d;
  },
};
const HASH = { '#cmc-global': 'cmc', '#practice': 'practice', '#my-candidate': 'mine', '#about': 'about' };
const clampW = x => Math.min(100, Math.max(0, Math.round(+x || 0)));
// Texts that the page itself fills in. They are stored in English and translated only when they are shown.
const OWN_TEXT = new Set([
  CMC.goal,
  CMC.why,
  ...Object.values(CMC.evidence).map(x => x[0]),
  ...Object.values(CRITERIA).map(x => x.q),
  fresh.cmc().next,
]);
const say = s => (OWN_TEXT.has(s.trim()) ? tr(s.trim()) : s);
// A suggested question is asked in English, so a translated page shows both versions.
const both = s => (say(s) === s ? s : `${say(s)} (${s})`);
