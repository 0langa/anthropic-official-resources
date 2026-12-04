var e=`---
kind: widget-copy
---

{/* A first review of a counterparty's NDA as a Claude doc. The sentences it
    shares with the film are in _shared.copy.mdx. Text inside “ ” in the tables
    and under wording.* is quoted from the agreement: translate it as contract
    language, and keep it the same wherever it repeats, Redline.copy.mdx
    included. {party} and {company} are company names, {playbook} and {draft}
    are file names, and {dealOwnerChip} and {lawyerChip} are people's names: all
    stay as written. {label} is the bold lead of its sentence, from the matching
    .label key. Translate only the text between the tags. */}

<Copy k="scope">
  For {dealOwnerChip} and the vendor evaluation team. {party}’s draft of
  September 8, 2026, read as the receiving party against {playbook}. Nothing has
  been sent to {party}.
</Copy>

<Copy k="risk.high">High</Copy>
<Copy k="risk.medium">Medium</Copy>
<Copy k="risk.low">Low</Copy>

<Copy k="table.heading">Two clauses to change and one gap, highest risk first</Copy>
<Copy k="table.head1">Clause</Copy>
<Copy k="table.head2">Their wording</Copy>
<Copy k="table.head3">Our position</Copy>
<Copy k="table.head4">Risk</Copy>
<Copy k="table.head5">Recommended change</Copy>

<Copy k="row1.clause">§7 Non-solicitation</Copy>
<Copy k="row1.says">
  “shall not solicit or hire any employee of Discloser for twenty-four (24)
  months”
</Copy>
<Copy k="row1.position">
  Row 6: twelve months, only people met through the deal, public job postings
  excluded
</Copy>
<Copy k="row1.change">Use the row 6 fallback, worded below</Copy>

<Copy k="row2.clause">§2.1 Term</Copy>
<Copy k="row2.says">“continue for five (5) years from the Effective Date”</Copy>
<Copy k="row2.position">Row 2: three years</Copy>
<Copy k="row2.change">Change to three (3) years</Copy>

<Copy k="row3.clause">Residuals</Copy>
<Copy k="row3.says">
  No clause found. I read §1 to §11 and Schedule A, and §4 (Use of Information)
  is the nearest.
</Copy>
<Copy k="row3.position">
  Row 4: include a residuals clause when we receive technical data
</Copy>
<Copy k="row3.change">For a lawyer: propose a new §4.4 or not</Copy>

<Copy k="met.heading">Five positions the draft meets, no change</Copy>
<Copy k="met.head1">Clause</Copy>
<Copy k="met.head2">Their wording</Copy>
<Copy k="met.head3">Our position</Copy>
<Copy k="met.head4">Risk</Copy>

<Copy k="met1.clause">§1.1 Definition</Copy>
<Copy k="met1.says">
  “marked confidential, or that a reasonable person would understand to be
  confidential”
</Copy>
<Copy k="met1.position">Row 1: marked, or reasonably understood</Copy>

<Copy k="met2.clause">§3 Exclusions</Copy>
<Copy k="met2.says">
  “public, already known, independently developed, or received from a third
  party without restriction”
</Copy>
<Copy k="met2.position">Row 3: the four standard exclusions</Copy>

<Copy k="met3.clause">§5 Compelled disclosure</Copy>
<Copy k="met3.says">
  “may disclose as required by law, after prompt notice to Discloser where
  lawful”
</Copy>
<Copy k="met3.position">Row 5: allowed, with notice where lawful</Copy>

<Copy k="met4.clause">§6 Return or destruction</Copy>
<Copy k="met4.says">
  “return or destroy all Confidential Information, except copies held in routine
  archival backups”
</Copy>
<Copy k="met4.position">Row 7: on request, backups excepted</Copy>

<Copy k="met5.clause">§11.2 Governing law</Copy>
<Copy k="met5.says">“governed by the laws of the State of New York”</Copy>
<Copy k="met5.position">Row 8: New York or Delaware</Copy>

<Copy k="wording.heading">Proposed wording</Copy>
<Copy k="wording.solicit.label">§7, from playbook row 6</Copy>
<Copy k="wording.solicit">
  Recipient shall not solicit or hire any employee of Discloser with whom
  Recipient had material contact in connection with the Purpose for twelve (12)
  months. This Section 7 does not apply to a person who responds to a general
  solicitation, including a public job posting.
</Copy>
<Copy k="wording.term.label">§2.1, from playbook row 2</Copy>
<Copy k="wording.term">
  This Agreement, and Recipient’s obligations under it, continue for three (3)
  years from the Effective Date.
</Copy>

<Copy k="lawyer.for">For {lawyerChip} before a redline goes to {party}.</Copy>

<Copy k="sources.label">Sources:</Copy>
<Copy k="sources">
  {label} {draft}, §1 to §11 and Schedule A, and {playbook}, rows 1 to 8.
</Copy>
<Copy k="assumptions.label">Assumptions:</Copy>
<Copy k="assumptions">
  {label} {company} signs as the receiving party only, and {playbook} is the
  current playbook.
</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: a18a357034f55f4f */}
<Copy k="widget.description">
  Document: a sample NDA review written by Claude as a structured doc for a
  deal team, following the prompt format taught earlier in the lesson. It
  opens with a sign/change/escalate recommendation, then a table of two
  clauses to change and one gap, with their wording, the team's position, a
  risk rating, and a recommended change, followed by proposed fallback
  wording. It explains what each deviation means in plain language, flags a
  missing clause and items needing a lawyer's judgment, lists clauses that
  already meet the playbook with no changes needed, and closes with sources
  cited and assumptions stated. It demonstrates how to structure a contract
  review so a team can verify and question each finding.
</Copy>
<Copy k="widget.summary">
  Document: a sample NDA review written as a structured doc, opening with a
  recommendation, then a table of clauses to change with positions, risk
  ratings, and recommended changes, plus items for a lawyer and sources cited.
</Copy>
`;export{e as default};