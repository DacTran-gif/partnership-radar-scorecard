// Version, criteria, default weights, survey choices and the CMC Global case.

const TOOL = 'VN–TW Partnership Radar, Prototype 03.1'; // also in the header and under About
const $ = i => document.getElementById(i),
  S = ['Supported', 'Partial', 'Unknown', 'Conflict'],
  COL = { Supported: '--f-sup', Partial: '--f-par', Unknown: '--f-unk', Conflict: '--f-con' };
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const CR = [
  ['Strategic fit', 25, 'Does the partner’s work match your product?'],
  ['Market fit', 20, 'Has it served customers like yours?'],
  ['Delivery capacity', 20, 'Who does the work, and when?'],
  ['Credibility', 15, 'Who else confirms the claims?'],
  ['Communication', 10, 'Which languages can the team use?'],
  ['Sustainability', 10, 'Can it meet your client’s reporting and compliance needs?'],
];
const EX = [
  ['The case describes SAP implementation work.', 'Partial', 'Would you implement another vendor’s product with us?'],
  ['The example concerns energy operations.', 'Partial', 'Can you share a comparable factory deployment in Vietnam?'],
  [
    'The team reports testing and go-live support.',
    'Partial',
    'Who could provide on-site training for our pilot and when?',
  ],
  ['The account comes from the provider.', 'Partial', 'Could a customer confirm the team’s role, with permission?'],
  ['No project language is specified.', 'Unknown', 'Who could coordinate in English and train users in Vietnamese?'],
  [
    'No project sustainability criteria are given.',
    'Unknown',
    'Can you meet our client’s sustainability reporting needs?',
  ],
];
// Survey choices in Try the Scorecard (#practice). Saved answers must match one of these.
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

// ---- Data. A case has a list of sources, and each criterion links to sources by id.
const TYPES = ['Vendor', 'Customer', 'Independent', 'Other'];
const today = () => {
  const d = new Date();
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
};
const source = (id, o) => ({ id, name: '', url: '', pub: '', rev: today(), type: '', ...o });
const blank = () => ({
  rows: CR.map(c => ({ w: c[1], e: '', s: '', q: '', src: [], must: '' })),
  sources: [source('1')],
  next: '',
  offer: '',
  want: '',
  act: '',
  rate: '',
  use: '',
  improve: '',
  done: '',
  name: '',
  goal: '',
  date: today(),
});
// The CMC Global case. View Example and Try the Scorecard both start from this, so they share the weights (CR), the must-haves and the source.
const CMC = {
  goal: 'Find a Vietnamese partner to implement a Taiwanese software product and train local manufacturing clients.',
  // Must-have criteria, by position in CR, and why this project needs them.
  must: {
    2: 'The partner’s own team has to install the software in Vietnam, so you need to know who does the work and when.',
    4: 'The partner has to train factory staff in Vietnamese and coordinate with your team in Taiwan.',
  },
};
const shared = () => {
  const d = blank();
  d.goal = CMC.goal;
  for (const i in CMC.must) d.rows[i].must = '1';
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
  d.rows.forEach(x => (x.src = ['1']));
  return d;
};
// Written for the read-only example. Every other case is explained by decide() from what the user enters.
const EXWHY =
  'CMC Global reports relevant SAP implementation experience. However, joint delivery capability and Vietnamese-language training remain unconfirmed.';
const fresh = {
  cmc: () => {
    const d = shared();
    d.rows.forEach((x, i) => ([x.e, x.s, x.q] = EX[i]));
    d.name = 'CMC Global';
    d.date = '2026-12-29';
    d.act = 'Request additional information';
    d.next =
      'Send one inquiry about joint delivery and training capacity. Keep the candidate off the shortlist until both are clear.';
    return d;
  },
  practice: shared,
  mine: blank,
};
const HASH = { '#cmc-global': 'cmc', '#practice': 'practice', '#my-candidate': 'mine' };
const clampW = x => Math.min(100, Math.max(0, Math.round(+x || 0)));
