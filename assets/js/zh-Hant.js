// Traditional Chinese for readers in Taiwan. Each entry maps the English text of the page to its translation.
// {placeholders} are filled in by tr(). Values that the page stores or compares stay in English.

const ZH_HANT = {
  // Punctuation between parts of a sentence
  ': ': '：',
  ', ': '、',
  '; ': '；',
  '. ': '；',
  ' ': '',
  ' and ': '和',
  ' or ': '或',

  // General
  Example: '範例',
  Practice: '練習',
  About: '關於',
  '& Methodology': '與方法',
  'About & Methodology': '關於與方法',
  'New Assessment': '新增評估',
  Main: '主選單',
  Yes: '是',
  No: '否',
  'Not sure': '不確定',
  Choose: '請選擇',
  Required: '必填',
  Optional: '選填',
  Close: '關閉',
  Copied: '已複製',
  Saved: '已儲存',
  'Undo clear': '復原清除',
  'Undo reset': '復原重設',
  'Undo remove': '復原移除',
  '.': '。',

  // Views
  'Assess a Vietnamese partner before the first call.': '首次通話前，\u200b先評估\u200b越南的潛在夥伴',
  'Answer a few questions about a company. You get a clear next step, the questions to ask and a brief for your first call.':
    '回答幾個關於這家公司的問題，即可得到明確的下一步、該問的問題，以及首次通話前的摘要。',
  'Read six facts, score six criteria and answer four short questions. Only question 3 is optional.':
    '閱讀六項事實、評定六個項目，再回答四個簡短問題。只有第 3 題為選填。',
  'Choose what you know about a company. You get a next step and the questions to ask.':
    '選擇您目前對這家公司的了解，即可得到下一步建議與該問的問題。',
  'Screen a partner': '開始篩選夥伴',
  'See an example': '查看範例',
  'Free, no sign-up. Nothing you type is sent.': '免費，無須註冊。您輸入的內容不會傳送出去。',
  'Should we contact CMC Global?': '該聯繫 CMC Global 嗎？',
  'Score CMC Global yourself': '親自評估 CMC Global',
  'Should we contact {name}?': '該聯繫 {name} 嗎？',
  'Should we contact this candidate?': '該聯繫這家候選夥伴嗎？',
  'Example: should we contact CMC Global?': '範例：該聯繫 CMC Global 嗎？',
  'A worked example from one company account. It is an illustration, not an endorsement.':
    '這是依據一篇企業自述案例完成的示範，僅供說明，並非推薦。',
  'See the call brief': '查看通話前摘要',
  'Prepare Call Brief': '準備通話前摘要',
  'See the evidence for all six criteria': '查看六個項目的佐證',
  'Hide the evidence': '收合佐證',

  // Saved assessments
  'Saved assessments': '已儲存的評估',
  'Start a blank assessment': '建立空白評估',
  Open: '編輯中',
  'Updated {when}': '更新於 {when}',
  'Follow-up overdue: {date}': '追蹤已逾期：{date}',
  'Follow up: {date}': '追蹤日期：{date}',
  'No follow-up date': '未設定追蹤日期',
  Edit: '編輯',
  Duplicate: '複製副本',
  Delete: '刪除',
  '{name} (copy)': '{name}（副本）',
  'Unnamed candidate': '未命名的候選夥伴',
  'by an earlier version': '由舊版儲存',
  'Save Draft': '儲存草稿',
  'View Results': '查看結果',
  'Unsaved changes': '有未儲存的變更',
  'Saved {when}': '已於 {when} 儲存',
  'Not saved yet': '尚未儲存',
  'There is nothing to save yet.': '目前沒有可儲存的內容。',
  'This browser blocked saving. Use Export CSV or Copy for Notion to keep your work.':
    '瀏覽器阻擋了儲存。請用「匯出 CSV」或「複製到 Notion」保留內容。',
  'This assessment has changes that are not saved. Continue and lose them?':
    '這份評估有未儲存的變更。要放棄變更並繼續嗎？',
  'This assessment was saved again in another tab, {when}. Replace that copy?':
    '這份評估已於 {when} 在另一個分頁儲存。要取代那個版本嗎？',
  'Delete the saved assessment “{name}”? This cannot be undone.': '要刪除已儲存的評估「{name}」嗎？刪除後無法復原。',
  '“Clear this form” does not delete a saved draft.': '「清除表單」不會刪除已儲存的草稿。',
  'Clear this form': '清除表單',
  'Reset this case': '重設此案例',

  // Form
  'How much do you want to enter?': '您想填寫多少內容？',
  'Quick Screening': '快速篩選',
  'Choose a status for each criterion. It takes the least typing, but nothing is verified, so it never recommends a shortlist.':
    '只需為每個項目選擇狀態，輸入最少。但內容未經查證，因此不會建議列入初選名單。',
  'Detailed Assessment': '詳細評估',
  'Add evidence, sources and questions. You can switch at any time and keep what you entered.':
    '填寫佐證、來源與問題。可隨時切換，已輸入的內容都會保留。',
  'Your entries stay on this device. Nothing is sent, and nothing is saved until you press “Save Draft”. Anyone who uses this browser can open a saved draft. Leave out personal data and confidential company information.':
    '您輸入的內容只留在這台裝置，不會傳送出去；按下「儲存草稿」後才會儲存。使用此瀏覽器的人都能開啟草稿，請勿輸入個人資料或公司機密。',
  'Your answers stay on this page. They are not saved or sent, and they are lost if you close or reload it before you copy them.':
    '您的答案只留在本頁，不會儲存或傳送。若在複製前關閉或重新整理頁面，答案就會消失。',
  Candidate: '候選夥伴',
  'Required fields': '必填欄位',
  'Candidate name': '候選夥伴名稱',
  'Evaluation date': '評估日期',
  'Business objective': '業務目標',
  'Enter the company you want to evaluate.': '輸入您想評估的公司。',
  'For example, find a Vietnamese partner to implement our software and train local factory staff.':
    '例如：尋找越南夥伴導入我們的軟體，並培訓當地工廠人員。',
  'Please enter the candidate’s name.': '請輸入候選夥伴名稱。',
  'Please describe your business objective.': '請說明您的業務目標。',
  'Please select an evaluation date.': '請選擇評估日期。',
  Progress: '進度',
  '{n} of {all} criteria completed': '已完成 {n}/{all} 個項目',
  '1 must-have open': '1 個必要條件待確認',
  '{n} must-haves open': '{n} 個必要條件待確認',
  '1 open field': '1 個欄位待填',
  '{n} open fields': '{n} 個欄位待填',
  'Go to the 1 open field': '1 個欄位待填，前往該欄位',
  'Go to the next of {n} open fields': '{n} 個欄位待填，前往下一個',

  // Practice case
  'What the vendor reports': '供應商的說法',
  'CMC Global published the case on September 29, 2025.': 'CMC Global 於 2025 年 9 月 29 日發布此案例。',
  'The project standardized SAP S/4HANA for an unnamed client in energy operations.':
    '該專案為一家未具名的能源營運客戶，將 SAP S/4HANA 標準化。',
  'The current phase covers sales order processing and changes to the SAP GUI and Fiori screens.':
    '目前階段包含銷售訂單處理，以及 SAP GUI 與 Fiori 畫面的調整。',
  'The team wrote requirements and specifications, then adapted the client’s own code.':
    '團隊撰寫需求與規格文件，並調整客戶原有的程式碼。',
  'It ran user acceptance testing and supported the launch.': '團隊執行使用者驗收測試，並支援系統上線。',
  'It reports a 30% cost saving and no critical defects. The page has no customer quote.':
    '案例宣稱節省 30% 成本，且無重大缺陷。頁面中沒有客戶的證言。',
  'Read the': '請先閱讀',
  'full case': '完整案例',
  ', then fill in the scorecard.': '，再填寫評分表。',
  'Business requirement': '業務需求',
  'A candidate stays off the shortlist until both must-haves are verified.':
    '兩個必要條件都查證之前，候選夥伴不會列入初選名單。',
  'Find a Vietnamese partner to implement a Taiwanese software product and train local manufacturing clients.':
    '尋找越南夥伴，導入一套台灣軟體產品，並培訓當地製造業客戶。',
  'CMC Global reports relevant SAP implementation experience. However, joint delivery capability and Vietnamese-language training remain unconfirmed.':
    'CMC Global 表示具備相關的 SAP 導入經驗，但共同交付能力與越南語培訓仍未證實。',
  'The case describes SAP implementation work.': '案例描述了 SAP 導入工作。',
  'The example concerns energy operations.': '此案例屬於能源營運領域。',
  'The team reports testing and go-live support.': '團隊表示曾執行測試並支援上線。',
  'The account comes from the provider.': '內容由供應商自行提供。',
  'No project language is specified.': '未說明專案使用的語言。',
  'No project sustainability criteria are given.': '未提及專案的永續要求。',
  'Send one inquiry about joint delivery and training capacity. Keep the candidate off the shortlist until both are clear.':
    '先發送一封詢問信，釐清共同交付與培訓能力。兩者確認之前，不列入初選名單。',
  'The partner’s own team has to install the software in Vietnam, so you need to know who does the work and when.':
    '夥伴須由自有團隊在越南安裝軟體，因此您需要知道由誰執行、何時執行。',
  'The partner has to train factory staff in Vietnamese and coordinate with your team in Taiwan.':
    '夥伴須以越南語培訓工廠人員，並與您在台灣的團隊協調。',

  // Sources
  Source: '來源',
  Sources: '來源',
  'Add each source once, then link it to the criteria it supports. For a call or interview, leave the URL empty.':
    '每個來源只需新增一次，再連結到它所支持的項目。若來源是通話或訪談，網址可留空。',
  'Add a source': '新增來源',
  'Add another source': '再新增一個來源',
  'Source name': '來源名稱',
  'Source URL': '來源網址',
  'Source type': '來源類型',
  'Publication date': '發布日期',
  'Date reviewed': '查閱日期',
  'Report, page or call': '報告、網頁或通話',
  'Remove source': '移除來源',
  Remove: '移除',
  'Unnamed source': '未命名的來源',
  Vendor: '供應商',
  Customer: '客戶',
  Independent: '獨立第三方',
  Other: '其他',
  'Name this source.': '請為此來源命名。',
  'Use a full address that starts with https://, or leave this empty.': '請輸入以 https:// 開頭的完整網址，或留空。',
  'Same document as {x}.': '與 {x} 是同一份文件。',
  'Enter a date.': '請輸入日期。',
  'Choose a type.': '請選擇類型。',
  'Type: {x}': '類型：{x}',
  'Published: {x}': '發布：{x}',
  'Reviewed: {x}': '查閱：{x}',

  // Criteria
  Criteria: '評估項目',
  Criterion: '評估項目',
  'Customize weights and must-haves': '自訂權重與必要條件',
  'Weights decide which gaps to verify first. They are not a score for the company. A must-have is a requirement the project cannot work without.':
    '權重決定應優先查證哪些缺口，並非對公司的評分。必要條件是指缺少它專案就無法進行的要求。',
  Weight: '權重',
  'Weight (%)': '權重 (%)',
  'weight in percent': '權重百分比',
  'Must-have': '必要條件',
  'must-have': '必要條件',
  'Restore default weights': '恢復預設權重',
  'Default weights restored.': '已恢復預設權重。',
  'Total weight: 100%. Valid.': '權重合計 100%，有效。',
  'Total weight: {n}%. Add {d}%.': '權重合計 {n}%，還需增加 {d}%。',
  'Total weight: {n}%. Remove {d}%.': '權重合計 {n}%，需減少 {d}%。',
  'What each status means': '各狀態的意義',
  'The page checks that fields are filled in and that two conflicting sources are not the same document. It cannot check that a source is genuine or that the evidence is true.':
    '本頁會檢查欄位是否填寫，以及兩個互相矛盾的來源是否為同一份文件，但無法判斷來源真偽或佐證是否屬實。',
  'How to write a useful question': '如何提出有效的問題',
  'Ask about real work.': '詢問實際做過的工作。',
  '“When did your team last do this, and what was hardest?” tells you more than “Can you do this?”':
    '「貴團隊上次執行這類工作是什麼時候？最困難的是什麼？」比「你們做得到嗎？」更能問出實情。',
  'Ask what would settle the gap.': '詢問能補足缺口的資訊。',
  'Name the person, document or date that would answer it.': '明確指出能回答問題的人員、文件或日期。',
  'Look for what could prove you wrong.': '找出可能推翻您判斷的資訊。',
  'Do not only ask for answers that support your first impression.': '不要只問能印證第一印象的問題。',
  'Quick Screening does not check evidence. “Supported” counts as Partial until a customer or independent source is linked in Detailed Assessment.':
    '快速篩選不檢查佐證。在「詳細評估」中連結客戶或獨立第三方來源之前，「已證實」只會視為「部分證實」。',
  'Continue to Detailed Assessment': '繼續進行詳細評估',
  Status: '狀態',
  'Status of {name}': '「{name}」的狀態',
  'What the evidence says': '佐證內容',
  'Write what your source says.': '寫下來源的說法。',
  'Sources for this evidence': '此佐證的來源',
  'Sources for {name}': '「{name}」的來源',
  'Question for the first call': '首次通話要問的問題',
  'What would settle this?': '什麼資訊能釐清這一點？',
  'What this covers': '涵蓋範圍',
  'None. The case does not cover this.': '無，案例未提及。',
  'Next criterion': '下一個項目',
  'Collapse all': '全部收合',
  'Expand all': '全部展開',
  '{n} to fix': '{n} 處待修正',
  Complete: '已完成',
  'To do': '待填',
  'To fix': '待修正',
  Unassessed: '未評估',
  'No status': '尚無狀態',
  '{status}, not verified': '{status}（未查證）',
  Supported: '已證實',
  'A customer or independent source confirms it.': '客戶或獨立第三方來源已證實。',
  Partial: '部分證實',
  'Only the vendor says it, or it covers part of the need.': '只有供應商自己的說法，或只涵蓋部分需求。',
  Unknown: '未知',
  'No source you have read covers it. It does not mean the company lacks the ability.':
    '您讀過的來源都未提及，但不代表該公司沒有這項能力。',
  Conflict: '資訊矛盾',
  'Two sources disagree.': '兩個來源的說法不一致。',
  'Does not meet requirement': '不符要求',
  'A source confirms that the candidate cannot meet the requirement.': '有來源證實候選夥伴無法滿足此要求。',
  'Not applicable': '不適用',
  'The criterion does not matter for this business objective. It is left out.':
    '此項目與本次業務目標無關，不列入計算。',
  'Strategic fit': '策略契合度',
  'Does the partner’s work match your product?': '夥伴的業務與您的產品相符嗎？',
  'If the partner’s work does not match your product, the other criteria matter less.':
    '如果夥伴的業務與您的產品不相符，其他項目就沒那麼重要。',
  'Can you describe your most recent implementation of a third-party software product and your commercial arrangement with the vendor?':
    '請說明貴公司最近一次導入第三方軟體產品的經驗，以及與該原廠的商業合作方式。',
  'Market fit': '市場契合度',
  'Has it served customers like yours?': '是否服務過與您相似的客戶？',
  'Experience with customers like yours lowers the risk of a first project.':
    '服務過相似客戶的經驗，能降低首次合作的風險。',
  'Which manufacturing clients in Vietnam have you supported during the past two years, and what was your implementation scope?':
    '過去兩年，貴公司在越南服務過哪些製造業客戶？導入範圍為何？',
  'Delivery capacity': '交付能力',
  'Who does the work, and when?': '由誰執行？何時執行？',
  'You depend on the partner’s team to install the software and train users in another country.':
    '您須仰賴夥伴的團隊，在另一個國家安裝軟體並培訓使用者。',
  'Which in-house specialists could support a four-week pilot, and what is their earliest availability?':
    '哪些內部專業人員能支援為期四週的試行專案？最快何時能投入？',
  Credibility: '可信度',
  'Who else confirms the claims?': '還有誰能證實這些說法？',
  'A vendor’s own claims need outside confirmation, which is harder to get from abroad.':
    '供應商自己的說法需要外部證實，而在海外更不容易取得。',
  'Which customer could confirm your team’s role in this project, and how may we contact them?':
    '哪一位客戶能證實貴團隊在此專案中的角色？我們可以如何聯繫？',
  Communication: '溝通能力',
  'Which languages can the team use?': '團隊能使用哪些語言？',
  'The teams work across languages. Mark it as a must-have if your users need training in Vietnamese.':
    '雙方團隊需要跨語言合作。如果您的使用者需要越南語培訓，請將此項設為必要條件。',
  'Who would coordinate with our team in English and provide on-site training in Vietnamese?':
    '誰會以英語與我們的團隊協調，並在現場提供越南語培訓？',
  'Commercial compatibility': '商業條件契合度',
  'Can both sides agree on how to work and earn together?': '雙方能否就合作與獲利方式達成共識？',
  'A capable partner is still a poor match if the business terms cannot work.':
    '即使夥伴有能力，商業條件談不攏仍不適合合作。',
  'What partnership model would you recommend for an initial paid pilot and subsequent implementation projects?':
    '對於首次付費試行及後續導入專案，貴公司建議採用何種合作模式？',
  'Willingness to implement third-party software': '是否願意導入第三方軟體',
  'Preferred partnership models': '偏好的合作模式',
  'Revenue-sharing expectations': '對營收分潤的期待',
  'Minimum project size': '最低專案規模',
  'Potential channel conflicts': '潛在的通路衝突',
  'Willingness to join a paid pilot': '是否願意參與付費試行',
  Sustainability: '永續合規',
  'Can it meet your client’s reporting and compliance needs?': '能否滿足您客戶的報告與法遵需求？',
  'This covers your client’s reporting and compliance requirements. If your project has none, choose Not applicable.':
    '此項涵蓋您客戶的報告與法遵要求。如果專案沒有這類要求，請選「不適用」。',
  'What sustainability reporting requirements have you previously fulfilled for international manufacturing clients?':
    '貴公司曾為國際製造業客戶滿足哪些永續報告要求？',

  // Messages under the fields
  'These sources point to the same document. Please provide a different source to support the conflicting evidence.':
    '這些來源指向同一份文件。請提供另一個來源來佐證矛盾之處。',
  'Unknown needs a question that would settle this.': '選擇「未知」時，請寫下能釐清此點的問題。',
  'Supported needs evidence. Write what the source says.': '選擇「已證實」需要佐證。請寫下來源的說法。',
  'Partial needs evidence. Write what you have so far.': '選擇「部分證實」需要佐證。請寫下目前掌握的內容。',
  'Describe what the two sources disagree on.': '請說明兩個來源在哪一點上說法不一。',
  'Write what confirms that the candidate cannot meet this requirement.': '請寫下證實候選夥伴無法滿足此要求的內容。',
  'Complete {list} in the Sources list.': '請在來源清單中補齊 {list}。',
  'Link the two sources that disagree.': '請連結說法不一致的兩個來源。',
  'Link a second source.': '請連結第二個來源。',
  'These sources have the same name, type and date. Correct them, or link a different source.':
    '這些來源的名稱、類型與日期都相同。請修正，或連結其他來源。',
  'Link the source that confirms this.': '請連結證實此點的來源。',
  'Link a source.': '請連結來源。',
  'Supported needs a customer or independent source. Link one, set its type, or choose Partial.':
    '「已證實」需要客戶或獨立第三方來源。請連結來源、設定類型，或改選「部分證實」。',
  '{a} points to the same document as {b}, which is a vendor source. Link a different source, or choose Partial.':
    '{a} 與供應商來源 {b} 指向同一份文件。請連結其他來源，或改選「部分證實」。',
  'This must-have is not verified. Write a question for the first call.':
    '此必要條件尚未查證。請寫下首次通話要問的問題。',
  'A must-have cannot be Not applicable. Remove the must-have mark first, or choose another status.':
    '必要條件不能選「不適用」。請先取消必要條件標記，或選擇其他狀態。',
  'The weights add up to {n}%, not 100%.': '權重合計為 {n}%，不是 100%。',
  'Every criterion is left out. At least one has to apply.': '所有項目都已排除，至少須有一項適用。',
  'Choose a status.': '請選擇狀態。',

  // Results
  Results: '結果',
  'Back to the assessment': '返回評估',
  'Your result appears here once you choose a status for a criterion.': '為任一項目選擇狀態後，結果就會顯示在這裡。',
  'Candidate overview': '候選夥伴概覽',
  'Candidate not named yet': '尚未輸入候選夥伴名稱',
  'No business objective yet': '尚未輸入業務目標',
  'Evaluated {date}': '評估於 {date}',
  'Incomplete assessment': '評估未完成',
  'Quick screening, not verified': '快速篩選，未經查證',
  'Complete assessment': '評估已完成',
  'Screening recommendation': '篩選建議',
  'Recommended next action': '建議的下一步',
  'How this was decided': '判斷依據',
  'The page tests these points in a fixed order. The percentages are the author’s assumptions, not research findings. You make the final decision.':
    '本頁依固定順序檢查以下各點。百分比為作者的假設，並非研究結果。最終決定由您作出。',
  'Outstanding critical requirements': '尚待解決的關鍵要求',
  'Confirmed as not met': '已證實不符',
  'Conflicting evidence': '佐證互相矛盾',
  'Must-haves not verified': '尚未查證的必要條件',
  'Met:': '符合：',
  'Not met:': '未符合：',
  'Must-have verification': '必要條件查證',
  Verified: '已查證',
  Outstanding: '待查證',
  'Not met': '不符合',
  'In conflict': '有矛盾',
  'No must-have is marked. Mark one under “Customize weights and must-haves” if the project cannot work without it.':
    '尚未標記必要條件。如果專案缺少某項就無法進行，請在「自訂權重與必要條件」中標記。',
  'Evidence coverage': '佐證涵蓋率',
  'Percentages are unavailable until the weights total 100%.': '權重合計達 100% 後才會顯示百分比。',
  'Share of the applicable weight': '占適用權重的比例',
  'Share of the applicable weight: {list}': '占適用權重的比例：{list}',
  'This shows how much you know. It does not measure the vendor’s quality or performance.':
    '這表示您掌握了多少資訊，並非衡量供應商的品質或表現。',
  '1 criterion': '1 項',
  '{n} criteria': '{n} 項',
  'left out': '不計入',
  'No evidence written.': '尚未填寫佐證。',
  'None linked.': '尚未連結來源。',
  'No question written yet.': '尚未填寫問題。',
  'Priority questions': '優先問題',
  'View All Questions': '查看所有問題',
  'Copy as a written request': '複製為書面詢問',
  'The request is written in English. Your own text is not translated.': '詢問信以英文撰寫，您自行輸入的內容不會翻譯。',
  'Complete the marked fields to see whether any questions are open.':
    '請先補齊標記的欄位，才能確認是否還有待釐清的問題。',
  'Your open questions will appear here.': '待釐清的問題會顯示在這裡。',
  'No open questions. Confirm the scope and dates on the call.': '沒有待釐清的問題。請在通話中確認範圍與日期。',
  'First-call preparation': '首次通話準備',
  'Optional notes for the call brief. They do not change the recommendation.':
    '供通話前摘要使用的選填筆記，不影響建議結果。',
  'Partnership opportunity': '合作機會',
  'What we can offer': '我方能提供什麼',
  'What this partner may want': '對方可能的需求',
  'Your assumption until they confirm it': '對方確認前僅為您的假設',
  'Expected meeting outcome': '預期會談成果',
  'For example, a joint pilot with one factory client.': '例如：與一家工廠客戶共同進行試行專案。',
  'For example, a paid pilot, product training or client introductions.': '例如：付費試行、產品培訓或引介客戶。',
  'For example, long-term projects or access to clients in Taiwan.': '例如：長期專案，或接觸台灣客戶的機會。',
  'For example, agree on who would staff a four-week pilot.': '例如：確定四週試行專案的人員配置。',
  'For example, send the three questions.': '例如：寄出這三個問題。',
  'For example, BD Manager': '例如：業務開發經理',
  'Managerial decision': '管理決策',
  'The author’s decision': '作者的決定',
  Decision: '決定',
  'Decision rationale': '決策理由',
  'Next action': '下一步行動',
  'Responsible person or role': '負責人或職務',
  'Follow-up date': '追蹤日期',
  'This is the author’s own choice. The page recommends “{name}”.': '這是作者自己的決定。本頁的建議為「{name}」。',
  'You decide. The page recommends “{name}”, and you can disagree.': '由您決定。本頁的建議為「{name}」，您可以不採納。',
  'You decide. The page has no recommendation yet.': '由您決定。本頁目前尚無建議。',
  'Answer question 1 below.': '請回答下方第 1 題。',
  'Schedule an introductory meeting': '安排初次會談',
  'Request additional written information': '要求補充書面資料',
  'Conduct further research': '進一步蒐集資料',
  'Add to preliminary shortlist': '列入初選名單',
  'Place on hold': '暫緩',
  'Reject the candidate': '淘汰此候選夥伴',
  'Contact the candidate': '聯繫候選夥伴',
  'Request additional information': '要求補充資料',
  'Place the candidate on hold': '暫緩此候選夥伴',
  'Save and export': '儲存與匯出',
  'Export CSV': '匯出 CSV',
  'Copy for Notion': '複製到 Notion',
  'Copy scorecard': '複製評分表',
  'Copy my answers': '複製我的答案',
  'Your browser blocked copying. Select this text and copy it.': '瀏覽器阻擋了複製功能。請選取以下文字後自行複製。',

  // Recommendation levels
  'Assessment incomplete': '評估尚未完成',
  'Choose a status for each remaining criterion.': '請為其餘項目選擇狀態。',
  'Review your inputs': '請檢查輸入內容',
  'Complete the marked fields. The recommendation then appears here.': '補齊標記的欄位後，建議就會顯示在這裡。',
  'Insufficient evidence': '佐證不足',
  'No applicable criterion has any evidence yet.': '所有適用項目都還沒有佐證。',
  'Find one dated source about the candidate’s implementation work before you contact them.':
    '聯繫之前，先找到一份註明日期、關於對方導入實績的來源。',
  'Research further': '需進一步蒐集資料',
  'There is some evidence, but not enough of it, or none about relevance.':
    '已有部分佐證，但數量不足，或無法顯示相關性。',
  'Look for a second source, such as a customer page or a news report, before you ask for a meeting.':
    '提出會談之前，先尋找第二個來源，例如客戶網頁或新聞報導。',
  'Contact for clarification': '聯繫對方釐清',
  'The candidate looks relevant, but an important point is still open.': '候選夥伴看來相關，但仍有重要事項待釐清。',
  'Send the priority questions in writing. Schedule a meeting after the critical points are answered.':
    '先以書面寄出優先問題，待關鍵事項得到答覆後再安排會談。',
  'Prioritize engagement': '優先接洽',
  'Strategic fit and every must-have are Supported. Other points are still open.':
    '策略契合度與所有必要條件皆「已證實」，其他事項仍待釐清。',
  'Schedule an introductory meeting and use the priority questions as the agenda.':
    '安排初次會談，並以優先問題作為議程。',
  'Preliminary shortlist': '列入初選名單',
  'The essentials are Supported, most of the weight is Supported and nothing is confirmed as failed.':
    '關鍵要求與大部分權重皆「已證實」，且沒有任何項目證實不符。',
  'Check the sources yourself, then meet to agree on the scope, dates and terms of a pilot.':
    '請親自核對來源，再會面商定試行專案的範圍、日期與條件。',
  'Hold or reject': '暫緩或淘汰',
  'A source confirms that an essential requirement cannot be met.': '有來源證實無法滿足某項關鍵要求。',
  'Stop here unless the requirement can change. Record the reason for your team.':
    '除非要求可以調整，否則請到此為止，並為團隊記錄原因。',

  // Reasons
  'Your sources confirm that the candidate does not meet an essential requirement: {list}.':
    '您的來源證實候選夥伴不符關鍵要求：{list}。',
  'You do not need to finish the other criteria to act on this.': '無須完成其他項目即可據此行動。',
  'No criterion has a status yet.': '所有項目都還沒有狀態。',
  'Still to score: {list}.': '尚待評定：{list}。',
  'Complete the marked fields in {list}.': '請補齊以下項目中標記的欄位：{list}。',
  'You marked {list} as not meeting the requirement, but no source confirms it yet. Check this first.':
    '您將{list}標為「不符要求」，但尚無來源證實。請先查證這一點。',
  'Your sources disagree on {list}. This does not show that the company is unsuitable.':
    '您的來源對{list}的說法不一致，但這不代表該公司不適合。',
  'None of your sources covers an applicable criterion. Missing information does not mean poor capability.':
    '您的來源都未涵蓋任何適用項目。缺少資訊不代表能力不足。',
  'Your evidence covers {n} of the applicable weight. The page suggests contact from {min}.':
    '您的佐證涵蓋適用權重的 {n}，達到 {min} 時本頁才會建議聯繫。',
  'You have some evidence, but none of it shows that the candidate’s work is relevant to your product.':
    '您已有部分佐證，但都無法顯示對方的業務與您的產品相關。',
  'Must-haves not verified yet: {list}.': '尚未查證的必要條件：{list}。',
  'No customer or independent source confirms {name} yet.': '尚無客戶或獨立第三方來源證實{name}。',
  'No must-have is marked, so the page cannot tell whether the essentials are met.':
    '尚未標記必要條件，因此本頁無法判斷關鍵要求是否滿足。',
  'Quick Screening does not go further than this. Continue to Detailed Assessment to verify it.':
    '快速篩選最多只能給出此建議。請繼續進行詳細評估加以查證。',
  'Strategic relevance and every must-have have a customer or independent source.':
    '策略相關性與所有必要條件都有客戶或獨立第三方來源。',
  'Customer or independent sources cover {n} of the applicable weight.': '客戶或獨立第三方來源涵蓋適用權重的 {n}。',
  'Confirmed limitation: {list}.': '已證實的限制：{list}。',
  'Still open: {list}.': '仍待釐清：{list}。',
  'No applicable criterion is open.': '所有適用項目皆已釐清。',
  'The page has not checked your sources, so read them before you commit.':
    '本頁未查核您的來源，請在投入合作前親自閱讀。',
  'No confirmed failure of an essential requirement': '沒有任何關鍵要求證實不符',
  'Evidence of relevance, and evidence on at least {min} of the applicable weight (now {n})':
    '有相關性佐證，且佐證至少涵蓋適用權重的 {min}（目前 {n}）',
  'No conflicting evidence': '沒有互相矛盾的佐證',
  'Every must-have is Supported (now {n} of {all})': '所有必要條件皆「已證實」（目前 {n}/{all}）',
  'No must-have is marked, so Supported evidence has to cover {min} (now {n})':
    '未標記必要條件，因此「已證實」的佐證須涵蓋 {min}（目前 {n}）',
  '{name} is Supported': '{name}為「已證實」',
  'For the shortlist: Supported evidence on at least {min} (now {n}) and no confirmed limitation':
    '列入初選名單的條件：「已證實」的佐證至少涵蓋 {min}（目前 {n}），且沒有已證實的限制',
  'This goes against your own evidence: {list} does not meet an essential requirement.':
    '這與您自己的佐證相矛盾：{list}不符關鍵要求。',
  'These must-haves are not verified yet: {list}. Explain in the rationale why you accept the risk.':
    '以下必要條件尚未查證：{list}。請在決策理由中說明為何接受此風險。',
  'Your sources still disagree on {list}.': '您的來源對{list}的說法仍不一致。',
  'Quick Screening has not verified any evidence. Continue to Detailed Assessment before you shortlist.':
    '快速篩選未查證任何佐證。列入初選名單之前，請先進行詳細評估。',
  'No essential requirement is confirmed as failed. Missing information alone does not show poor capability.':
    '沒有任何關鍵要求證實不符。僅缺少資訊並不代表能力不足。',

  // Practice survey
  'Your decision and feedback': '您的決定與回饋',
  '1. Based on your evaluation, what would you do next?': '1. 根據您的評估，下一步您會怎麼做？',
  '2. How useful was this scorecard in helping you decide your next step?': '2. 這份評分表對您決定下一步有多大幫助？',
  '3. What could be improved?': '3. 有哪些地方可以改進？',
  '4. Would you use this scorecard on a real business lead?': '4. 您會將這份評分表用於真實的潛在合作對象嗎？',
  'Not at all useful': '完全沒有幫助',
  'Slightly useful': '稍有幫助',
  'Moderately useful': '有些幫助',
  Useful: '有幫助',
  'Very useful': '非常有幫助',
  'This page does not send or save your answers. Press “Copy my answers”, then paste them into your LinkedIn reply to me. Please send one response and leave out private company records. The copied text also says whether you used the pilot link and whether you opened Example during this visit.':
    '本頁不會傳送或儲存您的答案。請按「複製我的答案」，再貼到 LinkedIn 回覆給我。請只回覆一次，且勿包含公司內部資料。複製的內容以英文呈現，並會註明頁面語言、您是否使用試行連結，以及本次是否開啟過範例。',
  'choose a status for all six criteria': '為六個項目選擇狀態',
  'choose a status for {list}': '為以下項目選擇狀態：{list}',
  'complete the marked fields in {list}': '補齊以下項目中標記的欄位：{list}',
  'answer question {n}': '回答第 {n} 題',
  'Before you copy: {list}.': '複製之前，請先完成：{list}。',
  'Now paste your answers into your LinkedIn reply. If you change anything, copy again.':
    '現在請將答案貼到您的 LinkedIn 回覆中。如有修改，請重新複製。',
  'Compare with the example': '與範例比較',
  'All required parts are done. Press “Copy my answers” below.': '必填部分皆已完成。請按下方的「複製我的答案」。',
  'The worked example opens after you finish, so your evaluation stays your own.':
    '完成後才會開放範例，以確保這是您自己的評估。',
  'My own answers are in Example, so try yours first.': '我的答案在「範例」中，請先自行評估。',

  // Call brief
  'Call brief': '通話前摘要',
  'Call brief: {name}': '通話前摘要：{name}',
  'Call brief content': '通話前摘要內容',
  'Download as text': '下載為文字檔',
  'Copy brief': '複製摘要',
  'Not written yet': '尚未填寫',
  'unnamed source': '未命名的來源',
  'no evidence written': '尚未填寫佐證',
  'Confirmed limitation. {text}': '已證實的限制。{text}',
  'Sources disagree. {text}': '來源說法不一致。{text}',
  'Candidate: {name}': '候選夥伴：{name}',
  'Evaluation date: {date}': '評估日期：{date}',
  'Status: {state}': '狀態：{state}',
  'Screening recommendation: {name}. {why}': '篩選建議：{name}。{why}',
  'Partnership opportunities': '合作機會',
  'Confirmed by a customer or independent source': '經客戶或獨立第三方來源證實',
  'Nothing is confirmed yet.': '目前尚無已證實的內容。',
  'Reported, but not confirmed': '有此說法，但尚未證實',
  'Nothing recorded.': '無紀錄。',
  'Critical information gaps': '關鍵資訊缺口',
  'No conflict and no open must-have.': '沒有矛盾，也沒有待查證的必要條件。',
  'Prioritized questions': '優先問題',
  'No open questions.': '沒有待釐清的問題。',
  'What the partner may want': '對方可能的需求',
  'Suggested: leave with enough information to settle {list}.': '建議：會談後能取得足夠資訊，以釐清{list}。',
  'Follow-up actions': '後續行動',
  'Decision: {x}': '決定：{x}',
  'Next action: {x}': '下一步行動：{x}',
  'Responsible: {x}': '負責人：{x}',
  'Follow-up date: {x}': '追蹤日期：{x}',
  Confirmed: '已證實',
  'To confirm': '待確認',
  'Evidence and sources are as entered by the user. The page has not verified them.':
    '佐證與來源均由使用者輸入，本頁未經查證。',
  'Made with {tool}.': '由 {tool} 製作。',

  // Exports
  'Evidence coverage by applicable weight, not vendor performance:': '佐證涵蓋率（依適用權重計算，並非供應商表現）：',
  'Evidence coverage is unavailable.': '無法計算佐證涵蓋率。',
  'not entered': '未輸入',
  'not chosen': '未選擇',
  'none written': '未填寫',
  'none linked': '未連結',
  none: '無',
  unnamed: '未命名',
  'nothing written': '未填寫',
  'no question written yet': '尚未填寫問題',
  'Not scored': '未評定',
  'Screening recommendation (system)': '篩選建議（系統）',
  Why: '原因',
  'Final decision by the author': '作者的最終決定',
  'My final decision': '我的最終決定',
  Reason: '理由',
  'What this partner may want (to confirm)': '對方可能的需求（待確認）',
  ', must-have': '，必要條件',
  Evidence: '佐證',
  Question: '問題',
  'Priority questions:': '優先問題：',
  'Other open questions:': '其他待釐清的問題：',
  'Sources:': '來源：',
  'Weights prioritize verification questions. They do not represent an overall vendor quality score.':
    '權重用於排定查證問題的優先順序，並不代表供應商的整體品質分數。',
  'Exported from {tool}.': '由 {tool} 匯出。',
  'Must-have requirement': '必要條件',
  'Evidence status': '佐證狀態',
  'Source date': '來源日期',
  'Follow-up question': '後續問題',
  'System recommendation': '系統建議',
  'User decision': '使用者決定',
  'Input to fix': '待修正的輸入',
  'Assessment status': '評估狀態',
  'Assessment mode': '評估模式',
  'Tool version': '工具版本',
  ': partner scorecard': '：夥伴評分表',
  'Evidence assessment': '佐證評估',
  'Inputs to fix:': '待修正的輸入：',
  'No questions yet. Some criteria are not complete.': '目前尚無問題。部分項目尚未完成。',
  'Final decision': '最終決定',
  'First call': '首次通話',
  'No sources entered.': '未輸入來源。',

  // About & Methodology
  'On this page': '本頁內容',
  'The project': '專案介紹',
  'How it decides': '判斷方式',
  'Criteria and weights': '評估項目與權重',
  'Marketing strategy': '行銷策略',
  'Privacy and AI': '隱私與 AI',
  'Tran Dang Minh Dac, a Global MBA student at Tunghai University, built this prototype for the VN–TW B2B Growth & Partnership Radar. It is for business development managers at small and mid-size Taiwanese software firms that need an implementation partner in Vietnam.':
    '本原型由東海大學 Global MBA 學生 Tran Dang Minh Dac 為「VN–TW B2B Growth & Partnership Radar」專案製作，適合需要在越南尋找導入夥伴的台灣中小型軟體公司業務開發經理使用。',
  'Please note:': '請注意：',
  'This project is an individual assignment for the course Marketing Strategy in the Digital Age.':
    '本專案為「Marketing Strategy in the Digital Age」課程的個人作業。',
  'Version: Prototype Version 04': '版本：Prototype Version 04',
  'Fixed rules turn your entries into one of six recommendations. The rules look at the evidence in this order: confirmed incompatibilities, relevance and coverage, conflicts, must-haves, strategic fit. The same entries always give the same result.':
    '本工具以固定規則，將您輸入的內容轉換為六種建議之一。檢查順序為：已證實的不相容、相關性與涵蓋率、矛盾、必要條件、策略契合度。相同的輸入一定得到相同的結果。',
  Recommendation: '建議',
  'When it appears': '出現時機',
  'The assumptions behind it': '背後的假設',
  'The author chose these percentages. No research has confirmed them. They can be changed in one place,':
    '這些百分比由作者設定，尚未經研究證實。如需調整，只要修改 ',
  RULES: 'RULES',
  in: '，檔案為 ',
  'assets/js/config.js': 'assets/js/config.js',
  'What it does not do': '本工具不做的事',
  'It does not score or rank companies. Evidence coverage shows how much you know, not how good the vendor is.':
    '不為公司評分或排名。佐證涵蓋率表示您掌握了多少資訊，而非供應商有多好。',
  'It does not treat missing information as poor capability.': '不會把缺少資訊視為能力不足。',
  'It checks that fields are filled in and looks for duplicate sources. It cannot tell whether a source is genuine or independent, or whether the evidence is true.':
    '會檢查欄位是否填寫並找出重複的來源，但無法判斷來源是否真實或獨立，也無法判斷佐證是否屬實。',
  'You make the final decision, and you can disagree with the recommendation.': '最終決定由您作出，您可以不採納建議。',
  'Example and Practice keep the original framework with six criteria and four statuses, so earlier course material and pilot answers stay comparable. New Assessment adds Commercial compatibility and two statuses, and you can change its weights and must-haves.':
    '「範例」與「練習」沿用原始架構，包含六個項目與四種狀態，以便與先前的課程資料及試行答案比較。「新增評估」則加入「商業條件契合度」與兩種狀態，並可調整權重與必要條件。',
  Original: '原始',
  Updated: '更新後',
  'Why it matters': '為何重要',
  'These weights follow the author’s view of a cross-border software project. No empirical research has confirmed them.':
    '這些權重反映作者對跨國軟體專案的看法，尚未經實證研究證實。',
  'Contact needs some evidence on at least {n} of the applicable weight, including {list}.':
    '建議聯繫的條件：佐證至少涵蓋適用權重的 {n}，且包含{list}。',
  'The shortlist needs Supported evidence on at least {n} of the applicable weight.':
    '列入初選名單的條件：「已證實」的佐證至少涵蓋適用權重的 {n}。',
  'If no must-have is marked, engagement needs Supported evidence on at least {n}.':
    '若未標記必要條件，「已證實」的佐證須至少涵蓋 {n}，才會建議接洽。',
  'A confirmed failure of {list} counts as an incompatibility even without a must-have mark.':
    '即使未標記為必要條件，只要證實{list}不符，仍視為不相容。',
  'Criteria marked Not applicable, and ordinary criteria with 0% weight, do not count.':
    '標為「不適用」的項目，以及權重為 0% 的一般項目，不列入計算。',
  'Marketing strategy behind this tool': '本工具背後的行銷策略',
  'This prototype applies ideas from the course Marketing Strategy in the Digital Age (GMBA, Tunghai University).':
    '本原型應用了東海大學 GMBA「Marketing Strategy in the Digital Age」課程的概念。',
  'Segmentation, targeting and positioning': '市場區隔、目標市場與定位 (STP)',
  'Taiwanese software firms look to Vietnam for different reasons. This tool focuses on business development managers at small and mid-size firms who need an implementation partner. It offers them evidence, gaps and questions for a first call, not a directory or a ranking of vendors.':
    '台灣軟體公司著眼越南的原因各有不同。本工具聚焦於需要導入夥伴的中小型公司業務開發經理，提供佐證、資訊缺口與首次通話的問題，而非供應商名錄或排名。',
  'Jobs to be done': '待完成的任務 (Jobs to be Done)',
  'The assumed job is “Help me decide whether this company deserves a first call, and what to ask.” It is also about feeling prepared and being able to explain the choice to colleagues.':
    '假設的任務是：「幫我判斷這家公司是否值得進行首次通話，以及該問什麼。」同時也讓使用者覺得準備充分，並能向同事說明選擇。',
  'Customer perceived value': '顧客知覺價值',
  'The benefits are a clear next step, ranked questions and a call brief to share. The tool keeps the sacrifices low: no price, no login, no installation and a quick mode with little typing.':
    '效益包括明確的下一步、依優先順序排列的問題，以及可分享的通話前摘要。使用者付出的成本很低：免費、免登入、免安裝，還有輸入很少的快速模式。',
  'Service-dominant logic and value co-creation': '服務主導邏輯與價值共創',
  'The tool supplies the structure. You supply the evidence, the judgment and the final decision, so its value appears only when you use it to prepare a real conversation.':
    '工具提供架構，您提供佐證、判斷與最終決定。因此，只有在您用它準備真實對話時，價值才會顯現。',
  'Evidence, not assumptions': '重視佐證，而非假設',
  'Customer insight needs more than one type of source. A claim that only the vendor makes stays Partial. Supported needs a customer or independent source.':
    '顧客洞察需要不只一種來源。只有供應商自己的說法時，狀態維持「部分證實」；「已證實」則需要客戶或獨立第三方來源。',
  'Win-win negotiation': '雙贏談判',
  'Cooperation has to benefit both sides. New Assessment therefore asks what you can offer, what the partner may want and whether the commercial terms can work.':
    '合作必須對雙方都有利。因此「新增評估」會詢問您能提供什麼、對方可能需要什麼，以及商業條件是否可行。',
  'Still an opportunity hypothesis.': '目前仍是機會假設。',
  'The target audience, their job and the value of this tool are the author’s assumptions. The pilot in Practice is there to test them.':
    '目標對象、他們的任務與本工具的價值，都是作者的假設。「練習」中的試行就是為了驗證這些假設。',
  'Privacy, AI and data sources': '隱私、AI 與資料來源',
  Privacy: '隱私',
  'Nothing you type is sent to a server. It stays in the open page and is gone when you close or reload it. In New Assessment, “Save Draft” and “Duplicate” keep assessments in this browser until you delete them. Anyone who uses this browser can open them. Survey answers in Practice are never saved.':
    '您輸入的內容不會傳送到伺服器，只留在目前開啟的頁面，關閉或重新整理後就會消失。在「新增評估」中，「儲存草稿」與「複製副本」會將評估保留在此瀏覽器，直到您刪除為止；使用此瀏覽器的人都能開啟。「練習」中的問卷答案一律不會儲存。',
  'Do not enter personal data or confidential company information. There is no login. Fonts load from Google Fonts.':
    '請勿輸入個人資料或公司機密。本站無須登入。字型由 Google Fonts 載入。',
  'AI disclosure': 'AI 使用說明',
  'This site was built with AI assistance. The scorecard does not use AI. Fixed rules turn what you enter into a recommendation.':
    '本網站在 AI 協助下製作。評分表本身不使用 AI，而是以固定規則將您的輸入轉換為建議。',
  'Data sources': '資料來源',
  'The example uses one': '範例使用',
  'case study published by CMC Global': 'CMC Global 發布的一篇案例',
  ', last checked on December 29, 2026. This site is independent of CMC Global and does not endorse or rate any company.':
    '，最後查閱日期為 2026 年 12 月 29 日。本網站與 CMC Global 無關，亦不推薦或評價任何公司。',
  'Prototype Version 04 · Nothing you type is sent to a server · Built with AI assistance ·':
    'Prototype Version 04 · 您輸入的內容不會傳送到伺服器 · 在 AI 協助下製作 · ',
};
