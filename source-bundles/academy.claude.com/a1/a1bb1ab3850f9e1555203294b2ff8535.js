var e=`---
kind: widget-copy
---

{/* A picture of Microsoft Word with the counterparty's NDA open, after Claude
    for Word has edited it in tracked changes mode. word.* keys are Word's own
    labels and should match the localized Word. doc.* keys are the agreement's
    text: translate them as contract language, the same as the quotes in
    FirstResult.copy.mdx. In doc.solicit each token is a run of deleted or
    inserted words, from the sub-key of the same name. panel.* is the Claude for
    Word panel: the start of the reader's message, then Claude's summary, with a
    section number (.cite) beside each sentence. Translate only the text between
    the tags. */}

<Copy k="word.search">Search</Copy>
<Copy k="word.tab1">File</Copy>
<Copy k="word.tab2">Home</Copy>
<Copy k="word.tab3">Insert</Copy>
<Copy k="word.tab4">Layout</Copy>
<Copy k="word.tab5">References</Copy>
<Copy k="word.tab6">Review</Copy>
<Copy k="word.tab7">View</Copy>
<Copy k="word.tab8">Help</Copy>
<Copy k="word.comments">Comments</Copy>
<Copy k="word.share">Share</Copy>
<Copy k="word.cmd.comment">New Comment</Copy>
<Copy k="word.cmd.track">Track Changes</Copy>
<Copy k="word.cmd.markup">All Markup</Copy>
<Copy k="word.cmd.accept">Accept</Copy>
<Copy k="word.cmd.reject">Reject</Copy>
<Copy k="word.cmd.previous">Previous</Copy>
<Copy k="word.cmd.next">Next</Copy>
<Copy k="word.page">Page 3 of 4</Copy>
<Copy k="word.words">1,912 words</Copy>
<Copy k="word.track">Track Changes: On</Copy>
<Copy k="word.zoom">100%</Copy>

<Copy k="doc.return.heading">6. Return or Destruction.</Copy>
<Copy k="doc.return">
  On Discloser’s written request, Recipient shall return or destroy all
  Confidential Information, except copies held in routine archival backups.
</Copy>
<Copy k="doc.solicit.heading">7. Non-solicitation.</Copy>
<Copy k="doc.solicit">
  Recipient shall not solicit or hire any employee of Discloser {contact} for
  {twentyfour}{twelve} months. {postings}
</Copy>
<Copy k="doc.solicit.contact">
  with whom Recipient had material contact in connection with the Purpose
</Copy>
<Copy k="doc.solicit.twentyfour">twenty-four (24)</Copy>
<Copy k="doc.solicit.twelve">twelve (12)</Copy>
<Copy k="doc.solicit.postings">
  This Section 7 does not apply to a person who responds to a general
  solicitation, including a public job posting.
</Copy>
<Copy k="doc.remedies.heading">8. Remedies.</Copy>
<Copy k="doc.remedies">
  Discloser may seek injunctive relief for a breach of this Agreement, in
  addition to any other remedy available at law.
</Copy>

<Copy k="doc.room.heading">9. Data Room.</Copy>
<Copy k="doc.room">
  Recipient shall use the data room only in accordance with the Data Room
  Protocol.
</Copy>

<Copy k="panel.title">Claude</Copy>
<Copy k="panel.ask">
  Apply our fallback positions in tracked changes mode.
</Copy>
<Copy k="panel.term.cite">§2.1</Copy>
<Copy k="panel.term">Five years changed to three.</Copy>
<Copy k="panel.solicit.cite">§7</Copy>
<Copy k="panel.solicit">
  Twenty-four months changed to twelve, and your two limits added.
</Copy>
<Copy k="panel.reply">Reply</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: b4e4cd5012409b30 */}
<Copy k="widget.description">
  Screenshot: a counterparty's NDA draft open in Word, showing Claude for
  Word's side panel after it applied tracked changes based on a prompt asking
  it to follow the team's fallback positions. The document shows clauses on
  return or destruction of confidential information, non-solicitation, and
  remedies, with the non-solicitation clause marked up: a time period struck
  through and replaced with a shorter one, plus added limits on who the
  restriction covers. The side panel repeats the instruction it received and
  lists the specific edits it made, citing the relevant section numbers. It
  illustrates how Claude for Word edits a document directly in tracked-changes
  mode so a human can review and accept or reject each change before the file
  is shared externally.
</Copy>
<Copy k="widget.summary">
  Screenshot: a counterparty's NDA draft in Word, showing Claude for Word's
  tracked changes on a clause, with a side panel listing the edits made and
  the section numbers cited, so a human can review before sharing.
</Copy>
`;export{e as default};