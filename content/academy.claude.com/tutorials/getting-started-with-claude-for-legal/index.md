# Getting started with Claude for legal

What Claude can do for legal teams, how to set it up with your playbook and tools, and how to try a first task with your team.

15 minClaude

[Open Claude](https://claude.ai/new)[Install Claude for Word](https://claude.com/claude-for-microsoft-365)

![](https://academy.claude.com/assets/v1/thumbnail.light-b58iq010.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-e330h7eg.png)

Legal work depends on close reading and consistent positions, and the decision belongs to a lawyer. A large share of what reaches a legal team is routine, and it still takes time to read carefully.

Claude can do the first read. Working from your own playbook and documents, it can quote the text behind each finding and say when it finds nothing on a point, so more of your time can go to the questions that need judgment. With your playbook in place, you can run a review with your team and give the other reviewers the same process.

## What Claude can do in your legal work[](https://academy.claude.com/tutorials/getting-started-with-claude-for-legal)

After you give Claude access to your legal tools and work, it can help you create:

- 

  **First reviews against your own positions:** such as an NDA, a vendor agreement, or a policy draft, with each clause quoted.
- 

  **Reviews your team can question and correct:** the deal owner can ask a question in a comment, and you can have Claude make the change.
- 

  **Work that follows your playbook:** a project can hold your files and instructions, such as standard positions and fallback clauses.
- 

  **Routine reviews, saved for next time:** such as a first review of an NDA or a vendor agreement, saved as a skill your team can run.

## 1. Get set up once[](https://academy.claude.com/tutorials/getting-started-with-claude-for-legal)

After setup, chats in your legal project start from your playbook, without you pasting anything in.

### Connect Microsoft 365, iManage, or Ironclad[](https://academy.claude.com/tutorials/getting-started-with-claude-for-legal)

A connector gives Claude access to a tool your team already uses, such as your document system. Claude can then find and read the agreements it needs, so you don’t have to download and upload them first.

- **Add connectors:** connect your document system first, then the place where your signed agreements are stored.
- **Permissions:** in each connected tool, Claude works through your account, so it has the same access you do.
- **Approvals:** depending on your permission setting, Claude asks for your approval before an action such as sending a document for signature.

The [Claude for legal collection(opens in new tab)](https://claude.ai/directory/featured/claude-for-legal) lists more, including NetDocuments.



Microsoft 365

Agreements and memos in SharePoint or OneDrive.

[Connect](https://claude.ai/directory/microsoft-365)



iManage

The same documents, if your team files them by matter in iManage.

[Connect](https://claude.ai/directory/imanage)



Ironclad

Signed agreements, so Claude can find the NDA you already have with a company.

[Connect](https://claude.ai/directory/ironclad)



Docusign

Agreements your team has sent or signed in Docusign.

[Connect](https://claude.ai/directory/docusign)

[Browse connectors in Claude](https://claude.ai/customize/connectors)

### Put your playbook in a project[](https://academy.claude.com/tutorials/getting-started-with-claude-for-legal)

A project keeps the files and instructions you reuse in one place, and each chat you start there uses them. The example below is a project for your NDA playbook. You could also make one for another agreement type, a single matter, or a policy area such as privacy.

1. Open [**Projects**(opens in new tab)](https://claude.ai/projects) and click **New project**.
2. Name the project. If you see a **Project coordinator** switch, make sure it’s off so you can share the project with your team. Then click **Create project**.
3. Add your own versions of the files shown below, or the closest files you have. Copy the instructions below into your project’s instructions, and change the details to match your team.
4. From now on, start new chats about NDA reviews in this project.

On Team and Enterprise plans, [share the project(opens in new tab)](https://support.claude.com/en/articles/9519189) with the other reviewers so the team works from the same files. Keep **Can edit** for the people who maintain the playbook, because editors can also change who has access. Everyone you share it with can open its files, so leave counterparty drafts out of them and attach each one to a chat. Under Anthropic’s commercial terms, customer content on those plans is [not used to train its models by default(opens in new tab)](https://support.claude.com/en/articles/15707726).

NDA playbook



Instructions

Copy instructions

We sign as the receiving party unless I say otherwise. Review only against the positions in nda-playbook-v3.docx, and read the whole agreement, schedules included, before you report anything.

If the agreement refers to a document you can’t open, name it. Do not state a legal conclusion the playbook doesn’t support.



Files 3 files

- nda-playbook-v3.docx
- form-nda.docx
- fallback-clauses.docx

### Add the Legal plugin[](https://academy.claude.com/tutorials/getting-started-with-claude-for-legal)

NDA triage and contract review are already written as skills in the Legal plugin. A skill teaches Claude to do one task your team’s way. Once you’ve added it, you can use these skills in any chat by typing / and the skill’s name. You can also [customize the plugin(opens in new tab)](https://academy.claude.com/tutorials/how-to-customize-plugins-in-cowork) so its skills follow your team’s process.



LegalSpeed up contract review, NDA triage, and compliance workflows for in-house legal teams. Draft legal briefs, organize precedent research, and manage institutional knowledge.

[Add](https://claude.ai/desktop/customize/plugins/new?marketplace=github.com%2Fanthropics%2Fknowledge-work-plugins&plugin=legal)

`/triage-nda`Rapidly triage an incoming NDA and classify it as GREEN (likely standard), YELLOW (counsel review), or RED (full legal review).

`/review-contract`Review a contract against your organization’s negotiation playbook: flag deviations, generate redlines, provide business impact analysis.

Show all 9 skills

### Add Claude for Word[](https://academy.claude.com/tutorials/getting-started-with-claude-for-legal)

Your edits go back to the counterparty as tracked changes in a Word file. Claude for Word works in the open document. In tracked changes mode, each edit is a revision you can accept or reject in Word’s native review pane.

[

Claude for Word

On all paid plans, from the Claude for Microsoft 365 listing on Microsoft AppSource

Install](https://claude.com/claude-for-microsoft-365)



On Team and Enterprise plans

Your admin chooses which connectors and plugins members can add, and can turn off features such as skills or sharing. If something on this page is missing for you, ask your admin first. The review doc below needs only your project files and the draft, so you can start while you wait.

## 2. Try it on a real task[](https://academy.claude.com/tutorials/getting-started-with-claude-for-legal)

In your NDA playbook project, with your tools connected and your playbook added, Claude has the context it needs to work on your legal tasks.

A good first task can draw on these sources and be something you can easily check. For instance, when a counterparty sends an NDA, you may need to review it against your positions and send back a redline. Choose an NDA you negotiated recently, so you can compare the result with your own redline. Try asking for:

- **A review doc:** your team, such as the deal owner, reads the recommendation and asks questions in comments.
- **A redline in Word:** once you agree with the findings, open the counterparty’s draft in Word and ask for the edits there.

In the project, start a chat, attach the counterparty’s draft, and send a message like this one.

Ask for it as

Review docRedline in Word

Review doc

The form, and the recommendation first

Review the attached counterparty NDA against the playbook in this project. Write the review as a doc the deal owner can ask questions in. Start it with a recommendation: sign as is, sign with changes, or escalate.

A quote and a section number to check

For each playbook position, cite the clause by quoting it with its section number, say whether the draft meets our position, and rate the risk high, medium, or low. Where it deviates, give our fallback wording and one plain-English line on what the clause means for the deal team.

What Claude could not find or decide

Where no clause addresses a position, write “no clause found” and name the sections you read. List what needs a lawyer’s decision. End with your sources and the assumptions you made.

Review the attached counterparty NDA against the playbook in this project. Write the review as a doc the deal owner can ask questions in. Start it with a recommendation: sign as is, sign with changes, or escalate.

For each playbook position, cite the clause by quoting it with its section number, say whether the draft meets our position, and rate the risk high, medium, or low. Where it deviates, give our fallback wording and one plain-English line on what the clause means for the deal team.

Where no clause addresses a position, write “no clause found” and name the sections you read. List what needs a lawyer’s decision. End with your sources and the assumptions you made.

In your NDA playbook projectCopy prompt



Document: a sample NDA review written as a structured doc, opening with a recommendation, then a table of clauses to change with positions, risk ratings, and recommended changes, plus items for a lawyer and sources cited.

Brightmere NDA: playbook reviewShare





Brightmere NDA: playbook review

Sep 9, 2026Noor Haddad



**Recommendation: sign with changes.** The draft meets five of our eight playbook positions. §7 and §2.1 deviate, and our fallback wording covers both. Residuals has no clause, which is for Hannah Weiss to decide.

For Marco Salas and the vendor evaluation team. Brightmere’s draft of September 8, 2026, read as the receiving party against nda-playbook-v3.docx. Nothing has been sent to Brightmere.

Two clauses to change and one gap, highest risk first

<table class="w-full border-collapse text-heading leading-snug"><thead><tr><th class="border bg-neutral px-sm py-xs text-start align-top font-normal" scope="col">Clause</th><th class="border bg-neutral px-sm py-xs text-start align-top font-normal" scope="col">Their wording</th><th class="border bg-neutral px-sm py-xs text-start align-top font-normal" scope="col">Our position</th><th class="border bg-neutral px-sm py-xs text-start align-top font-normal" scope="col">Risk</th><th class="border bg-neutral px-sm py-xs text-start align-top font-normal" scope="col">Recommended change</th></tr></thead><tbody><tr><td class="border px-sm py-xs align-top"><strong>§7 Non-solicitation</strong></td><td class="border px-sm py-xs align-top"><span class="block min-w-38">“shall not solicit or hire any employee of Discloser for twenty-four (24) months”</span></td><td class="border px-sm py-xs align-top"><span class="block min-w-38">Row 6: twelve months, only people met through the deal, public job postings excluded</span></td><td class="border px-sm py-xs align-top"><span class="box-decoration-clone rounded-sm px-1 font-medium bg-editor-highlight-magenta">High</span></td><td class="border px-sm py-xs align-top"><span class="block min-w-26">Use the row 6 fallback, worded below</span></td></tr><tr><td class="border px-sm py-xs align-top"><strong>§2.1 Term</strong></td><td class="border px-sm py-xs align-top"><span class="block min-w-38">“continue for five (5) years from the Effective Date”</span></td><td class="border px-sm py-xs align-top"><span class="block min-w-38">Row 2: three years</span></td><td class="border px-sm py-xs align-top"><span class="box-decoration-clone rounded-sm px-1 font-medium bg-editor-highlight-yellow">Medium</span></td><td class="border px-sm py-xs align-top"><span class="block min-w-26">Change to three (3) years</span></td></tr><tr><td class="border px-sm py-xs align-top"><strong>Residuals</strong></td><td class="border px-sm py-xs align-top"><span class="block min-w-38">No clause found. I read §1 to §11 and Schedule A, and §4 (Use of Information) is the nearest.</span></td><td class="border px-sm py-xs align-top"><span class="block min-w-38">Row 4: include a residuals clause when we receive technical data</span></td><td class="border px-sm py-xs align-top"><span class="box-decoration-clone rounded-sm px-1 font-medium bg-editor-highlight-yellow">Medium</span></td><td class="border px-sm py-xs align-top"><span class="block min-w-26">For a lawyer: propose a new §4.4 or not</span></td></tr></tbody></table>

What it means for the deal team

- **§7:** as drafted, Fieldline could not hire anyone from Brightmere for two years.
- **§2.1:** you would protect Brightmere’s documents until September 2031 instead of 2029.
- **§6:** on request, you return or destroy Brightmere’s documents, except archival backups.

Proposed wording

**§7, from playbook row 6**

> Recipient shall not solicit or hire any employee of Discloser with whom Recipient had material contact in connection with the Purpose for twelve (12) months. This Section 7 does not apply to a person who responds to a general solicitation, including a public job posting.

**§2.1, from playbook row 2**

> This Agreement, and Recipient’s obligations under it, continue for three (3) years from the Effective Date.

Needs a lawyer’s decision

For Hannah Weiss before a redline goes to Brightmere.

- **§7:** approve the row 6 fallback wording.
- **Residuals:** propose a clause as a new §4.4, or leave it out. Schedule A lists technical documentation, so row 4 applies.
- **§9:** it refers to a Data Room Protocol that was not attached, so I have not read it. Ask Brightmere for it before signing.

Five positions the draft meets, no change

<table class="w-full border-collapse text-heading leading-snug"><thead><tr><th class="border bg-neutral px-sm py-xs text-start align-top font-normal" scope="col">Clause</th><th class="border bg-neutral px-sm py-xs text-start align-top font-normal" scope="col">Their wording</th><th class="border bg-neutral px-sm py-xs text-start align-top font-normal" scope="col">Our position</th><th class="border bg-neutral px-sm py-xs text-start align-top font-normal" scope="col">Risk</th></tr></thead><tbody><tr><td class="border px-sm py-xs align-top"><strong><span class="block min-w-32">§1.1 Definition</span></strong></td><td class="border px-sm py-xs align-top"><span class="block min-w-52">“marked confidential, or that a reasonable person would understand to be confidential”</span></td><td class="border px-sm py-xs align-top"><span class="block min-w-36">Row 1: marked, or reasonably understood</span></td><td class="border px-sm py-xs align-top"><span class="box-decoration-clone rounded-sm px-1 font-medium bg-editor-highlight-green">Low</span></td></tr><tr><td class="border px-sm py-xs align-top"><strong><span class="block min-w-32">§3 Exclusions</span></strong></td><td class="border px-sm py-xs align-top"><span class="block min-w-52">“public, already known, independently developed, or received from a third party without restriction”</span></td><td class="border px-sm py-xs align-top"><span class="block min-w-36">Row 3: the four standard exclusions</span></td><td class="border px-sm py-xs align-top"><span class="box-decoration-clone rounded-sm px-1 font-medium bg-editor-highlight-green">Low</span></td></tr><tr><td class="border px-sm py-xs align-top"><strong><span class="block min-w-32">§5 Compelled disclosure</span></strong></td><td class="border px-sm py-xs align-top"><span class="block min-w-52">“may disclose as required by law, after prompt notice to Discloser where lawful”</span></td><td class="border px-sm py-xs align-top"><span class="block min-w-36">Row 5: allowed, with notice where lawful</span></td><td class="border px-sm py-xs align-top"><span class="box-decoration-clone rounded-sm px-1 font-medium bg-editor-highlight-green">Low</span></td></tr><tr><td class="border px-sm py-xs align-top"><strong><span class="block min-w-32">§6 Return or destruction</span></strong></td><td class="border px-sm py-xs align-top"><span class="block min-w-52">“return or destroy all Confidential Information, except copies held in routine archival backups”</span></td><td class="border px-sm py-xs align-top"><span class="block min-w-36">Row 7: on request, backups excepted</span></td><td class="border px-sm py-xs align-top"><span class="box-decoration-clone rounded-sm px-1 font-medium bg-editor-highlight-green">Low</span></td></tr><tr><td class="border px-sm py-xs align-top"><strong><span class="block min-w-32">§11.2 Governing law</span></strong></td><td class="border px-sm py-xs align-top"><span class="block min-w-52">“governed by the laws of the State of New York”</span></td><td class="border px-sm py-xs align-top"><span class="block min-w-36">Row 8: New York or Delaware</span></td><td class="border px-sm py-xs align-top"><span class="box-decoration-clone rounded-sm px-1 font-medium bg-editor-highlight-green">Low</span></td></tr></tbody></table>



**Sources:** brightmere-nda-draft-2026-09-08.docx, §1 to §11 and Schedule A, and nda-playbook-v3.docx, rows 1 to 8.

**Assumptions:** Fieldline signs as the receiving party only, and nda-playbook-v3.docx is the current playbook.

Show more

Redline in Word



Before you open a counterparty’s file

Anthropic’s documentation says to [only use Claude for Word with trusted documents(opens in new tab)](https://claude.com/docs/office-agents/word). Documents from external sources, such as counterparty files, can contain hidden instructions. Review each confirmation carefully, and review tracked changes before accepting them.

Change the section numbers and terms to match your own review, and paste your fallback wording at the end of the message.

Apply our fallback positions in tracked changes mode. §2.1: three years. §7: twelve months, only people we met through the deal, public job postings excluded. Leave the other clauses as drafted.

Apply our fallback positions in tracked changes mode. §2.1: three years. §7: twelve months, only people we met through the deal, public job postings excluded. Leave the other clauses as drafted.

In Claude for Word, with the NDA openCopy prompt

Anthropic doesn’t recommend Claude for Word for counterparty sends without human review, so accept or reject each change yourself before the file leaves your team.

Screenshot: a counterparty's NDA draft in Word, showing Claude for Word's tracked changes on a clause, with a side panel listing the edits made and the section numbers cited, so a human can review before sharing.

brightmere-nda-draft-2026-09-08.docxSearchNH

FileHomeInsertLayoutReferencesReviewViewHelpCommentsShare

New CommentTrack ChangesAll MarkupAcceptRejectPreviousNext

6. Return or Destruction. On Discloser’s written request, Recipient shall return or destroy all Confidential Information, except copies held in routine archival backups.

7. Non-solicitation. Recipient shall not solicit or hire any employee of Discloser with whom Recipient had material contact in connection with the Purpose for ~~twenty-four (24)~~twelve (12) months. This Section 7 does not apply to a person who responds to a general solicitation, including a public job posting.

8. Remedies. Discloser may seek injunctive relief for a breach of this Agreement, in addition to any other remedy available at law.

9. Data Room. Recipient shall use the data room only in accordance with the Data Room Protocol.

Claude

Apply our fallback positions in tracked changes mode.

§2.1Five years changed to three.

§7Twenty-four months changed to twelve, and your two limits added.

Reply

Page 3 of 41,912 wordsTrack Changes: On100%

### Read and evaluate the review[](https://academy.claude.com/tutorials/getting-started-with-claude-for-legal)

Once Claude gives you a result, read and evaluate it before you use or share it. Ask Claude to cite its sources, so you can trace each point. Ask it to state its assumptions, so you can see where context may be missing. The message above asks for both.

Check the result in this order:

1. Find each quoted clause in the draft, and confirm the wording and the section number.
2. Where the review says “no clause found,” search the draft yourself.
3. Compare the findings with your own redline from that negotiation.

When something is wrong, tell Claude in the same chat and ask it to correct the review.

Anthropic’s [AI Fluency course(opens in new tab)](https://academy.claude.com/courses/ai-fluency-framework-foundations) calls this kind of evaluation discernment. Where the playbook is silent, the position is yours to set.

### Share the review with your team[](https://academy.claude.com/tutorials/getting-started-with-claude-for-legal)

Using Claude Docs, you can share the review and edit it with your team directly in Claude. Other people can’t open the doc until you share it.

Click **Share** and give others edit access, such as the deal owner. To ask about a situation the review didn’t cover, they can select the text, click **Comment**, uncheck **Send to Claude**, and post a question for you. When the review needs a change, reply in the thread with **Send to Claude** checked and say what to change. Claude can then make the edit in the doc.

Film: in a shared NDA review doc, the deal owner comments a question without sending it to Claude, the user replies, then asks Claude to fold the answer into the doc and its checklist.

Brightmere NDA: playbook reviewShare





Brightmere NDA: playbook review

Sep 9, 2026Noor Haddad



**Recommendation: sign with changes.** The draft meets five of our eight playbook positions. §7 and §2.1 deviate, and our fallback wording covers both. Residuals has no clause, which is for Hannah Weiss to decide.

What it means for the deal team

- **§7:** as drafted, Fieldline could not hire anyone from Brightmere for two years.
- **§2.1:** you would protect Brightmere’s documents until September 2031 instead of 2029.
- **§6:** on request, you return or destroy Brightmere’s documents, except archival backups. Notes that quote them are covered too.

Needs a lawyer’s decision

- **§7:** approve the row 6 fallback wording.
- **Residuals:** propose a clause as a new §4.4, or leave it out. Schedule A lists technical documentation, so row 4 applies. The deal team asked what it may keep from its own notes.
- **§9:** it refers to a Data Room Protocol that was not attached, so I have not read it. Ask Brightmere for it before signing.

MSMarco Salasnow

If we don’t choose Brightmere, can the team keep its evaluation notes?

NHNoor Haddadnow

Notes that quote their documents fall under §6, so they’d be returned or destroyed on request. What the team remembers depends on the residuals clause, which is still open.

NHNoor Haddadnow

@Claude Add to this line that notes quoting their documents are covered, and add the deal team’s question to the residuals item.

Claudenow

Done. The §6 line now covers notes that quote their documents, and the residuals item on the lawyer’s list includes the deal team’s question.



Brightmere NDA: playbook review

Sep 9, 2026Noor Haddad



**Recommendation: sign with changes.** The draft meets five of our eight playbook positions. §7 and §2.1 deviate, and our fallback wording covers both. Residuals has no clause, which is for Hannah Weiss to decide.

What it means for the deal team

- **§7:** as drafted, Fieldline could not hire anyone from Brightmere for two years.
- **§2.1:** you would protect Brightmere’s documents until September 2031 instead of 2029.
- **§6:** on request, you return or destroy Brightmere’s documents, except archival backups.

Needs a lawyer’s decision

- **§7:** approve the row 6 fallback wording.
- **Residuals:** propose a clause as a new §4.4, or leave it out. Schedule A lists technical documentation, so row 4 applies.
- **§9:** it refers to a Data Room Protocol that was not attached, so I have not read it. Ask Brightmere for it before signing.

MSMarco Salasnow

If we don’t choose Brightmere, can the team keep its evaluation notes?

NHNoor Haddadnow

Notes that quote their documents fall under §6, so they’d be returned or destroyed on request. What the team remembers depends on the residuals clause, which is still open.

NHNoor Haddadnow

@Claude Add to this line that notes quoting their documents are covered, and add the deal team’s question to the residuals item.

Claude

Claude is working on itClaude is working on itrunning

Claude is working on it



Brightmere NDA: playbook review

Sep 9, 2026Noor Haddad



**Recommendation: sign with changes.** The draft meets five of our eight playbook positions. §7 and §2.1 deviate, and our fallback wording covers both. Residuals has no clause, which is for Hannah Weiss to decide.

What it means for the deal team

- **§7:** as drafted, Fieldline could not hire anyone from Brightmere for two years.
- **§2.1:** you would protect Brightmere’s documents until September 2031 instead of 2029.
- **§6:** on request, you return or destroy Brightmere’s documents, except archival backups.

Needs a lawyer’s decision

- **§7:** approve the row 6 fallback wording.
- **Residuals:** propose a clause as a new §4.4, or leave it out. Schedule A lists technical documentation, so row 4 applies.
- **§9:** it refers to a Data Room Protocol that was not attached, so I have not read it. Ask Brightmere for it before signing.

MSMarco Salasnow

If we don’t choose Brightmere, can the team keep its evaluation notes?

NHNoor Haddadnow

Notes that quote their documents fall under §6, so they’d be returned or destroyed on request. What the team remembers depends on the residuals clause, which is still open.

Add to this line that notes quoting their documents are covered, and add the deal team’s question to the residuals item.​

Send to Claude





Brightmere NDA: playbook review

Sep 9, 2026Noor Haddad



**Recommendation: sign with changes.** The draft meets five of our eight playbook positions. §7 and §2.1 deviate, and our fallback wording covers both. Residuals has no clause, which is for Hannah Weiss to decide.

What it means for the deal team

- **§7:** as drafted, Fieldline could not hire anyone from Brightmere for two years.
- **§2.1:** you would protect Brightmere’s documents until September 2031 instead of 2029.
- **§6:** on request, you return or destroy Brightmere’s documents, except archival backups.

Needs a lawyer’s decision

- **§7:** approve the row 6 fallback wording.
- **Residuals:** propose a clause as a new §4.4, or leave it out. Schedule A lists technical documentation, so row 4 applies.
- **§9:** it refers to a Data Room Protocol that was not attached, so I have not read it. Ask Brightmere for it before signing.

MSMarco Salasnow

If we don’t choose Brightmere, can the team keep its evaluation notes?

Notes that quote their documents fall under §6, so they’d be returned or destroyed on request. What the team remembers depends on the residuals clause, which is still open.​

Send to Claude



Brightmere NDA: playbook review

ShareExport

Add peopleInvite

People with access

- NHNoor Haddad (you)Owner
- MSMarco SalasCan edit

General access

Only people invited



Brightmere NDA: playbook review

Sep 9, 2026Noor Haddad



**Recommendation: sign with changes.** The draft meets five of our eight playbook positions. §7 and §2.1 deviate, and our fallback wording covers both. Residuals has no clause, which is for Hannah Weiss to decide.

What it means for the deal team

- **§7:** as drafted, Fieldline could not hire anyone from Brightmere for two years.
- **§2.1:** you would protect Brightmere’s documents until September 2031 instead of 2029.
- **§6:** on request, you return or destroy Brightmere’s documents, except archival backups.

Needs a lawyer’s decision

- **§7:** approve the row 6 fallback wording.
- **Residuals:** propose a clause as a new §4.4, or leave it out. Schedule A lists technical documentation, so row 4 applies.
- **§9:** it refers to a Data Room Protocol that was not attached, so I have not read it. Ask Brightmere for it before signing.

Brightmere NDA: playbook review

ShareExport

Add peopleInvite

People with access

- NHNoor Haddad (you)Owner

General access

Only people invited

Marco Salas
:   If we don’t choose Brightmere, can the team keep its evaluation notes?

Noor Haddad
:   Notes that quote their documents fall under §6, so they’d be returned or destroyed on request. What the team remembers depends on the residuals clause, which is still open.

Noor Haddad
:   Add to this line that notes quoting their documents are covered, and add the deal team’s question to the residuals item.

Claude
:   Done. The §6 line now covers notes that quote their documents, and the residuals item on the lawyer’s list includes the deal team’s question.



- 1. Share
- 2. Question
- 3. You answer
- 4. You ask Claude
- 5. Claude edits

You share the review with your team, such as the deal owner, and give them edit access.

The deal owner asks a question in a comment on the §6 line, with Send to Claude unchecked.

You answer the question in the thread.

You reply again with Send to Claude checked, and ask Claude to add the answer to the review.

Claude updates the §6 line and the lawyer’s list, then replies in the thread.

The examples on this page use fictional companies, people, and figures.

## 3. Keep what worked for next time[](https://academy.claude.com/tutorials/getting-started-with-claude-for-legal)

Save the review as a skill, then share it with your team.

### Save the review as a skill[](https://academy.claude.com/tutorials/getting-started-with-claude-for-legal)

Skills encode workflows, so you can run similar tasks in the future using the same process. In this case, say you’ve reviewed an NDA against your playbook, and you followed up with Claude to adjust or correct the review to your standards. You can save that process as a skill, so Claude can apply the same steps to the next NDA.

The plugin’s /triage-nda sorts an NDA by how much review it needs. Your own skill runs your playbook’s steps.

1. In the same chat, send a message like this one. It turns your conversation into a repeatable skill called nda-first-review.
2. Save the skill when Claude finishes. If skills are off for you, keep your first message and reuse it instead.
3. Test it once. In a new chat in the project, attach the same NDA, type /nda-first-review, and compare the two reviews.
4. For the next NDA, do the same with the new draft.

Save the way you did this review as a skill named nda-first-review, so any reviewer on my team can run it on a new NDA. Keep every step and its order. The skill must never send, sign, or forward anything.

Save the way you did this review as a skill named nda-first-review, so any reviewer on my team can run it on a new NDA. Keep every step and its order. The skill must never send, sign, or forward anything.

In the same chatCopy prompt



/nda-first-reviewReview an inbound NDA against the team playbook.Save

1. Read the whole agreement, schedules included, as the receiving party.
2. For each playbook position, quote the clause with its section number, say whether it meets the position, and rate the risk.
3. For a deviation, give the fallback wording and one plain-English line for the deal team. For a gap, write “no clause found” and name the sections read.
4. Start with a recommendation, list what needs a lawyer’s decision, and end with sources and assumptions.
5. Create the review as a doc. Do not send, sign, or forward anything.

### Share the skill with your team[](https://academy.claude.com/tutorials/getting-started-with-claude-for-legal)

A skill packages your process, so others can run it on their own NDAs and get reviews in the same format. On Team and Enterprise plans, unless skill sharing is off for your organization, [share it(opens in new tab)](https://support.claude.com/en/articles/12512180) with the other reviewers. Shared skills are view-only, so each reviewer who has the skill turned on and types /nda-first-review runs the steps you wrote.

## 4. Where to go next[](https://academy.claude.com/tutorials/getting-started-with-claude-for-legal)

- [**Finish a draft with Claude for Word**(opens in new tab)](https://academy.claude.com/tutorials/claude-for-word-turn-a-draft-into-a-finished-document): a video tutorial.
- [**Review a longer contract clause by clause**(opens in new tab)](https://academy.claude.com/use-cases/contract-playbook-review): the same method on an MSA, with a rationale for each redline.
- [**Answer a question about a past decision**(opens in new tab)](https://academy.claude.com/tutorials/using-claude-cowork-for-legal-question-briefing): a brief from your own memos that cites its sources.

Was this helpful?
