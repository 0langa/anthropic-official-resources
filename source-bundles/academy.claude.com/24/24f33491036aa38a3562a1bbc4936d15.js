var e=`---
kind: widget-copy
---

{/* A short film of the NDA review after it is shared. The deal owner, who is
    not a lawyer, asks the team a question in a comment on the §6 line, without
    sending it to Claude. The reader, who owns the doc, answers in the thread,
    then replies again to ask Claude for a change. Claude adds to that line and
    to the lawyer's list, and says so in the thread. The doc's other sentences
    are in _shared.copy.mdx. Each .to key is the key of the same name there
    after Claude's edit: the film types only what differs, so keep the start of
    the two the same. {label} is the bold lead from the matching .label key.
    {party} is a company name, and Brightmere is {party}: both stay as written.
    The film puts "@Claude" before the posted request itself, so the ask key
    holds only the reader's words. "Send to Claude" should match the localized
    Claude product where one exists. Translate only the text between the tags. */}

<Copy k="team.return.to">
  {label} on request, you return or destroy {party}’s documents, except archival
  backups. Notes that quote them are covered too.
</Copy>
<Copy k="lawyer.residuals.to">
  {label} propose a clause as a new §4.4, or leave it out. Schedule A lists
  technical documentation, so row 4 applies. The deal team asked what it may
  keep from its own notes.
</Copy>

<Copy k="comment">
  If we don’t choose Brightmere, can the team keep its evaluation notes?
</Copy>
<Copy k="answer">
  Notes that quote their documents fall under §6, so they’d be returned or
  destroyed on request. What the team remembers depends on the residuals clause,
  which is still open.
</Copy>
<Copy k="ask">
  Add to this line that notes quoting their documents are covered, and add the
  deal team’s question to the residuals item.
</Copy>
<Copy k="reply">
  Done. The §6 line now covers notes that quote their documents, and the
  residuals item on the lawyer’s list includes the deal team’s question.
</Copy>

<Copy k="step1">Share</Copy>
<Copy k="step2">Question</Copy>
<Copy k="step3">You answer</Copy>
<Copy k="step4">You ask Claude</Copy>
<Copy k="step5">Claude edits</Copy>

<Copy k="caption1">
  You share the review with your team, such as the deal owner, and give them
  edit access.
</Copy>
<Copy k="caption2">
  The deal owner asks a question in a comment on the §6 line, with Send to
  Claude unchecked.
</Copy>
<Copy k="caption3">You answer the question in the thread.</Copy>
<Copy k="caption4">
  You reply again with Send to Claude checked, and ask Claude to add the answer
  to the review.
</Copy>
<Copy k="caption5">
  Claude updates the §6 line and the lawyer’s list, then replies in the thread.
</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 4638d76357983057 */}
<Copy k="widget.description">
  Film: a shared NDA review doc opens with a recommendation to sign with
  changes, a list of points affecting the deal team, and a checklist of points
  needing a lawyer's decision. The deal owner, given edit access, comments a
  question on one line without sending it to Claude. The user answers in the
  thread, then replies with Send to Claude checked, asking Claude to fold the
  answer into the doc. Claude updates both the affected line and the lawyer's
  checklist item, then confirms in the thread. It demonstrates collaborating
  on a Claude Doc: teammates can ask questions without sending them to Claude,
  and the owner can ask Claude to turn a thread's answer into an edit across
  related sections.
</Copy>
<Copy k="widget.summary">
  Film: in a shared NDA review doc, the deal owner comments a question without
  sending it to Claude, the user replies, then asks Claude to fold the answer
  into the doc and its checklist.
</Copy>
`;export{e as default};