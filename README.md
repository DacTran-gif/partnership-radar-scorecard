# VN–TW Partnership Radar

Prototype 03.1. [Open the scorecard](https://dactran-gif.github.io/partnership-radar-scorecard/).

A partner screening scorecard for Taiwanese software firms exploring Vietnam. Score a candidate on six weighted criteria, mark each as Supported, Partial, Unknown or Conflict, and get a system recommendation and a ranked list of questions for the first call. The final decision stays with the user.

## Open it

On GitHub, choose **Code > Download ZIP**, unpack it and open `index.html` in a browser. Keep the `assets` folder next to `index.html`. There is nothing to install or build.

## Files

```
index.html              page structure and fixed text
assets/
  css/style.css         colours, layout, phone and tablet views
  img/icon.svg          browser tab icon
  js/config.js          version, criteria, default weights, survey choices, CMC Global case
  js/state.js           what the page holds in memory, and the saved draft
  js/rules.js           required fields, duplicate sources, recommendation, question order
  js/export.js          plain text, CSV and Notion exports
  js/view.js            draws the page
  js/app.js             buttons, typing and navigation; starts the page
README.md               this guide
CLAUDE.md               project rules for AI assistants (in Vietnamese)
```

The scripts are plain files without modules, so the page also works when opened from a folder. `index.html` loads them in the order above.

## What is inside

- **View Example**: a read-only CMC Global case based on a published case study.
- **Try the Scorecard**: the same facts with a blank scorecard to fill in, followed by four short questions. Only question 3 is optional.
- **Evaluate a Partner**: a blank scorecard where you can change the weights and mark must-have requirements. **Prepare the first call** adds two optional notes: what you can offer and what the partner may want. They appear in the draft and the exports and never change the recommendation.

## Finding your way

- **Start Assessment** goes to the candidate information in Evaluate a Partner and to the table in the other views. **Jump to Results** and **Back to Assessment** move between the table and the results. None of them changes the page address, because the part after `#` selects the view.
- A small bar stays at the top while the table scrolls. It shows how many criteria are assessed, how many need fixing, and **View Results**.
- "What each status means", "How to write a useful question" and "Why these weights?" sit just above the table and are closed until you open them.

## Privacy

Nothing you type is sent to a server. Entries stay in the open page and are gone when you close or reload it. In Evaluate a Partner, **Save draft** keeps one draft in the browser's localStorage until you delete it. Survey answers in Try the Scorecard are never saved. Do not enter personal data or confidential company information. Fonts load from Google Fonts.

## Sources

List each source once with its name, URL, publication date, date reviewed and type (Vendor, Customer, Independent or Other). Then link it to one or more criteria. A criterion can have several sources.

Two sources count as the same document when their addresses match after normalization. The page ignores extra spaces, `http` or `https`, upper or lower case in the domain, `www.`, a closing slash, the position on the page (`#section`) and tracking parameters such as `utm_source`, `gclid` and `fbclid`. It keeps every other parameter, so `?id=1` and `?id=2` are different documents. The exports keep the address as it was entered.

A source without a URL, such as a call or interview, is identified by its name, type and date. The date is the publication date or, if that is empty, the date reviewed.

## Export

- **Export CSV** downloads one line per criterion in UTF-8 for Excel, Google Sheets and Notion. Several sources share a cell, separated by ` | `, in the same order in every source column. A detail that one of them lacks shows as `none`. Text that starts with `=`, `+`, `-` or `@` gets a leading apostrophe so that a spreadsheet does not run it as a formula. Short answers that a spreadsheet would change, such as `1/2`, `007` or `30%`, get one too.
- The CSV column **Input to fix** repeats the messages shown on the page. Missing candidate information and a wrong total weight concern the whole scorecard, so they appear in all six lines. **Copy for Notion** and **Copy scorecard** list them too.
- **Copy for Notion** copies the scorecard as Markdown.
- **Copy scorecard** copies plain text.
- An unfinished scorecard can be saved as a draft or exported. Every export then says **Incomplete assessment**. In the CSV this is the column **Assessment status**. Every export also names the tool version. In the CSV that is the last column, **Tool version**.

If Excel shows the whole file in one column, import it with **Data > From Text/CSV** and choose the comma as the delimiter.

## How the recommendation works

The page tests these rules in order and shows the first one that applies.

| Situation | Screening recommendation |
|---|---|
| A criterion has no status | Assessment incomplete |
| The candidate name, business objective or evaluation date is missing (Evaluate a Partner only), weights do not total 100%, or a required field is empty or invalid | Review your inputs |
| Any criterion is Conflict | Hold – conflicting evidence |
| All six criteria are Unknown | Insufficient evidence |
| Any criterion is Partial or Unknown | Contact for clarification |
| All six criteria are Supported | Ready for preliminary shortlisting |

Required fields by status:

- **Supported**: evidence, plus at least one customer or independent source. A document that is also listed as a vendor source does not count.
- **Partial**: evidence and at least one source.
- **Unknown**: a question to ask.
- **Conflict**: a description of the disagreement and at least two different sources. Each linked source needs a name and a type, plus a valid URL or a date.
- **Must-have that is Partial, Unknown or Conflict**: a question for the first call as well.

The page checks that fields are filled in. It compares sources only to find duplicates. It does not verify that a source is genuine or independent or that the evidence is true, and it never treats missing public information as a sign of weak ability.

## Weights and must-haves

Weights prioritize verification questions. They do not represent an overall vendor quality score. The defaults are the author's suggestion for a cross-border software project and have not been confirmed by empirical research.

"Priority questions" shows up to three questions in this order, and "View all open questions" shows the rest:

1. Conflicting evidence
2. Must-have requirements that are not verified
3. The other gaps, from the highest weight to the lowest

The page shows the total weight as you type and never adjusts it for you. While the total is not 100%, the chart and percentages under Evidence coverage are hidden, on the page and in the exports. The number of criteria for each status stays visible.

A must-have that is Partial or Unknown keeps the candidate off the shortlist, and the recommendation names it.

View Example and Try the Scorecard share one configuration (`CMC` in `assets/js/config.js`): the same weights, and Delivery capacity and Communication as must-haves. The same statuses therefore give the same recommendation and question order in both. In Evaluate a Partner, users choose their own must-haves.

## Marketing strategy behind the tool

The prototype applies ideas from the course Marketing Strategy in the Digital Age (GMBA, Tunghai University). The page explains them under "Marketing strategy behind this tool", which is open in View Example and closed in the other views.

| Idea | Where it shows in the tool |
|---|---|
| Segmentation, targeting and positioning | One target audience: business development managers at small and mid-size Taiwanese software firms who need an implementation partner in Vietnam. Not a directory or a vendor ranking. |
| Jobs to be done | The page answers one job: decide whether a company deserves a first call, and what to ask. |
| Customer perceived value | A next step, ranked questions and notes to share, with no price, login or installation. |
| Service-dominant logic and value co-creation | The tool gives structure. The user brings evidence and judgment and makes the final decision. |
| Evidence, not assumptions | A claim that only the vendor makes stays Partial. Supported needs a customer or independent source. |
| Win-win negotiation | Prepare the first call: what we can offer and what the partner may want. |
| Opportunity hypothesis | The audience, the job and the value are still assumptions. The pilot is there to test them, and the site shows no pilot results. |

## Pilot link

Add `?pilot` to the page address to open Try the Scorecard directly. View Example stays hidden until the participant scores all six criteria with their required fields, answers questions 1, 2 and 4, and copies the answers. Participants then paste the copied text into a LinkedIn message.

## About

Built by Tran Dang Minh Dac, a Global MBA student at Tunghai University, with AI assistance, for the VN-TW B2B Growth & Partnership Radar. It is independent of CMC Global and does not endorse or rate any company.
