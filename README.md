# VN–TW Partnership Radar

> [!IMPORTANT]
> **This is a course project.** I built it as my individual assignment for **Marketing Strategy in the Digital Age**, a course in the Global MBA (GMBA) program at Tunghai University, Taiwan. It is a student prototype, not a commercial product or a rating service.

**[Open the website](https://dactran-gif.github.io/partnership-radar-scorecard/)** · Prototype 03.1 · by Tran Dang Minh Dac

![View Example: the header, the three steps, the business requirement and the source of the CMC Global case](docs/screenshots/1-overview.png)

**On this page:** [About](#about-the-project) · [What is on the website](#what-is-on-the-website) · [How to use it](#how-to-use-it) · [Course knowledge](#how-i-applied-the-course) · [Folders](#folders-and-files) · [Rules in detail](#rules-in-detail) · [Limits](#limits) · [Course project](#a-course-project)

## About the project

A Taiwanese software firm that wants to enter Vietnam may need a local partner to install its product and train users. Company websites and case studies are easy to find, but they are the vendor's own account.

VN–TW Partnership Radar is a one-page scorecard for that moment. It helps a business development manager at a small or mid-size Taiwanese software firm to:

- write down what the public evidence says about a Vietnamese candidate
- see which points are confirmed and which are still open
- leave with a next step and a ranked list of questions for the first call

It does not rank vendors or score their quality.

## What is on the website

| View | What it is for |
|---|---|
| [**View Example**](https://dactran-gif.github.io/partnership-radar-scorecard/#cmc-global) | A finished, read-only scorecard for CMC Global, based on one published case study |
| [**Try the Scorecard**](https://dactran-gif.github.io/partnership-radar-scorecard/#practice) | The same facts with a blank scorecard to fill in, followed by a short survey |
| [**Evaluate a Partner**](https://dactran-gif.github.io/partnership-radar-scorecard/#my-candidate) | A blank scorecard for your own candidate, with your own weights and must-haves |

Every view uses the same six criteria:

| Criterion | Default weight | Question behind it |
|---|---|---|
| Strategic fit | 25% | Does the partner's work match your product? |
| Market fit | 20% | Has it served customers like yours? |
| Delivery capacity | 20% | Who does the work, and when? |
| Credibility | 15% | Who else confirms the claims? |
| Communication | 10% | Which languages can the team use? |
| Sustainability | 10% | Can it meet your client's reporting and compliance needs? |

Weights only decide which questions come first. They are my suggestion for a cross-border software project, and no research has confirmed them.

## How to use it

Start with **View Example** to see a finished scorecard. Then open **Evaluate a Partner** and follow these steps.

### 1. Describe the candidate and list your sources

Enter the candidate name, the evaluation date and your business objective. Add each source once, with its name, link, dates and type: Vendor, Customer, Independent or Other.

![Evaluate a Partner: the candidate information and the form for sources, both still empty](docs/screenshots/2-evaluate-a-partner.png)

### 2. Assess the six criteria

For each criterion, note what the evidence says, link its sources, choose a status and write a question for the first call. Mark a criterion as a must-have if the project cannot work without it.

| Status | Choose it when |
|---|---|
| **Supported** | A customer or independent source confirms it |
| **Partial** | Only the vendor says it, or it covers part of the need |
| **Unknown** | No source you have read covers it |
| **Conflict** | Two sources disagree |

![The assessment table of the CMC Global example: four criteria are Partial and two are Unknown](docs/screenshots/3-assessment.png)

### 3. Read the results and decide

The results have four parts: the screening recommendation, the priority questions, the evidence coverage and your own decision. The page recommends, but **you decide**, and you can disagree with it.

![The results of the CMC Global example: the recommendation is Contact for clarification](docs/screenshots/4-results.png)

In Evaluate a Partner, **Prepare the first call** adds two optional notes: what you can offer and what the partner may want.

### 4. Keep or share your work

| Button | What you get |
|---|---|
| **Copy scorecard** | Plain text for an email or a chat |
| **Copy for Notion** | Text with headings and a table for Notion |
| **Export CSV** | A file with one line per criterion for a spreadsheet |
| **Save draft** | One draft in this browser, in Evaluate a Partner only |

The page also adapts to tablets and phones.

<img src="docs/screenshots/5-phone.png" alt="Three phone screens: View Example, its results, and Evaluate a Partner" width="760">

## How I applied the course

The website is a practical use of ideas from Marketing Strategy in the Digital Age. The table shows where each idea appears.

| Idea from the course | What it means | How I applied it |
|---|---|---|
| **Segmentation, targeting and positioning** | Choose one group to serve and stand for something clear | The site serves business development managers at small and mid-size Taiwanese software firms. It is positioned as preparation for a first call, not as a vendor directory or ranking. |
| **Jobs to be done** | People use a product to get a job done | Everything answers one job: "Help me decide whether this company deserves a first call, and what to ask." |
| **Customer perceived value** | People weigh the benefits against the money, time and effort | The user gets a next step and ranked questions. There is no price, login or installation, and only six criteria. |
| **Service-dominant logic and value co-creation** | Value appears when the customer uses the service and takes part | The tool gives the structure. The user brings the evidence and judgment and makes the final decision. |
| **Evidence, not assumptions** | Customer insight needs more than one type of source | A claim that only the vendor makes stays Partial. Supported needs a customer or independent source. |
| **Listening and asking good questions** | Ask about real experience and look for what could prove you wrong | Every gap can carry a question for the first call, and the page gives three tips for writing a useful one. |
| **Win-win negotiation** | A partner needs a reason to say yes | Prepare the first call asks what both sides could gain. |
| **AI as an assistant** | AI can help, but people stay responsible for judgment | I built the site with AI assistance and say so on the page. The scorecard itself uses fixed rules, not AI. |
| **Opportunity hypothesis** | An idea is a guess until evidence supports it | The audience, the job and the value are still my assumptions. The survey in Try the Scorecard is there to test them. |

The website explains the main ideas under **Marketing strategy behind this tool**.

![The section Marketing strategy behind this tool, with six ideas from the course](docs/screenshots/6-marketing-strategy.png)

The explanations are in my own words, and this repository contains no course slides. The original ideas belong to their authors, including Wendell Smith (market segmentation, 1956), Clayton Christensen (jobs to be done), and Stephen Vargo and Robert Lusch (service-dominant logic, 2004).

## Folders and files

```
partnership-radar-scorecard/
├── index.html              page structure and fixed text
├── assets/
│   ├── css/
│   │   └── style.css       colors, layout, tablet and phone views
│   ├── img/
│   │   └── icon.svg        browser tab icon
│   └── js/
│       ├── config.js       version, criteria, weights, survey choices, CMC Global case
│       ├── state.js        what the page holds in memory, and the saved draft
│       ├── rules.js        required fields, duplicate sources, recommendation, question order
│       ├── export.js       plain text, CSV and Notion exports
│       ├── view.js         draws the page
│       └── app.js          buttons, typing and navigation; starts the page
├── docs/
│   └── screenshots/        the pictures in this README
├── README.md               this guide
└── CLAUDE.md               project rules for AI assistants (in Vietnamese)
```

The site is plain HTML, CSS and JavaScript. `index.html` loads the scripts in the order above.

**To run it on your computer:** choose **Code > Download ZIP**, unpack the file and open `index.html` in a browser. Keep the `assets` folder next to it. There is nothing to install or build.

## Rules in detail

<details>
<summary><b>How the recommendation works</b></summary>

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

Missing public information is never treated as a sign of weak ability.

</details>

<details>
<summary><b>Weights, must-haves and question order</b></summary>

"Priority questions" shows up to three questions in this order, and "View all open questions" shows the rest:

1. Conflicting evidence
2. Must-have requirements that are not verified
3. The other gaps, from the highest weight to the lowest

The page shows the total weight as you type and never adjusts it for you. While the total is not 100%, the chart and percentages under Evidence coverage are hidden, on the page and in the exports. The number of criteria for each status stays visible.

A must-have that is not verified keeps the candidate off the shortlist, and the recommendation names it.

View Example and Try the Scorecard share one configuration (`CMC` in `assets/js/config.js`): the same weights, and Delivery capacity and Communication as must-haves. The same statuses therefore give the same recommendation and question order in both. In Evaluate a Partner, users choose their own must-haves.

</details>

<details>
<summary><b>Sources and duplicates</b></summary>

A criterion can have several sources, and one source can support several criteria.

Two sources count as the same document when their addresses match after normalization. The page ignores extra spaces, `http` or `https`, upper or lower case in the domain, `www.`, a closing slash, the position on the page (`#section`) and tracking parameters such as `utm_source`, `gclid` and `fbclid`. It keeps every other parameter, so `?id=1` and `?id=2` are different documents. The exports keep the address as it was entered.

A source without a URL, such as a call or interview, is identified by its name, type and date. The date is the publication date or, if that is empty, the date reviewed.

</details>

<details>
<summary><b>Exports</b></summary>

- **Export CSV** uses UTF-8 and commas. Several sources share a cell, separated by ` | `, in the same order in every source column. A detail that one of them lacks shows as `none`.
- Text that starts with `=`, `+`, `-` or `@` gets a leading apostrophe so that a spreadsheet does not run it as a formula. Short answers that a spreadsheet would change, such as `1/2`, `007` or `30%`, get one too.
- The CSV column **Input to fix** repeats the messages shown on the page. Missing candidate information and a wrong total weight concern the whole scorecard, so they appear in all six lines. **Copy for Notion** and **Copy scorecard** list them too.
- An unfinished scorecard can be saved or exported. Every export then says **Incomplete assessment**.
- Every export names the tool version. In the CSV it is the last column.

If Excel shows the whole file in one column, import it with **Data > From Text/CSV** and choose the comma as the delimiter.

</details>

<details>
<summary><b>Survey and pilot link</b></summary>

Try the Scorecard ends with four short questions. Only question 3 is optional. The page sends nothing: participants copy their answers and paste them into a LinkedIn message.

Add `?pilot` to the page address to open this view directly. View Example then stays hidden until the participant scores all six criteria with their required fields, answers questions 1, 2 and 4, and copies the answers.

</details>

<details>
<summary><b>Privacy</b></summary>

Nothing you type is sent to a server. Entries stay in the open page and are gone when you close or reload it. In Evaluate a Partner, **Save draft** keeps one draft in the browser's localStorage until you delete it, and anyone who uses that browser can open it. Survey answers are never saved. Fonts load from Google Fonts.

Do not enter personal data or confidential company information.

</details>

## Limits

- The page checks that fields are filled in and looks for duplicate sources. It cannot tell whether a source is genuine or independent, or whether the evidence is true.
- The example rests on one case study published by CMC Global itself, last checked on December 29, 2026.
- The site shows no survey results. Whether business development managers find it useful still has to be tested.

## A course project

**Please keep in mind that this repository is student work for a course.**

| | |
|---|---|
| **Type of work** | Individual assignment |
| **Course** | Marketing Strategy in the Digital Age |
| **Program** | Global MBA (GMBA), Tunghai University, Taiwan |
| **Author** | Tran Dang Minh Dac |
| **Made with** | AI assistance |

It is independent of CMC Global and does not endorse or rate any company. Please do not use it as the only basis for a business decision.
