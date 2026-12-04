var e=`---
kind: widget-copy
---

{/* A short film of the March commentary after it is shared with the controller.
    The controller comments on the Contractors line, the reader, who owns the
    doc, asks Claude in the thread to split it, Claude splits the line's $24,000
    by invoice date and replies, and the controller approves.
    Each *.from text is replaced by its *.to text. The two contractors.detail.to
    lines each take their own line. {confirm} is the words in the "confirm" key,
    drawn with a highlight. {label} is the bold lead of its sentence. Numbers in
    square brackets are rows on the summary tab, and "detail row" numbers are
    rows on the detail tab. The film puts "@Claude" before the posted
    request itself, so the ask key holds only the reader's words. "Send to Claude"
    should match the localized Claude product where one exists. Translate only
    the text between the tags. */}

<Copy k="title">March 2026 variance commentary</Copy>
<Copy k="date">Apr 6, 2026</Copy>
<Copy k="confirm">To confirm</Copy>

<Copy k="short.label">In short:</Copy>
<Copy k="short">
  {label} March closed $117,300 over budget, or 15.2% [21].
</Copy>
<Copy k="point.lines">
  Four lines are $121,000 over, and all other lines net to $3,700 under.
</Copy>
<Copy k="point.open.from">
  Up to $59,167 may be timing, and each of the four lines has one item to
  confirm.
</Copy>
<Copy k="point.open.to">
  $16,000 is timing, up to $43,167 more may be, and three lines still have one
  item to confirm.
</Copy>

<Copy k="lines.heading">Lines over 10% or $10,000</Copy>
<Copy k="col1">Line</Copy>
<Copy k="col2">What the detail tab shows</Copy>

<Copy k="travel.line">Travel</Copy>
<Copy k="travel.detail">
  Hotel invoices and flights dated March 12 to 14.
</Copy>
<Copy k="travel.status">
  {confirm} where the offsite was budgeted.
</Copy>
<Copy k="insurance.line">Insurance</Copy>
<Copy k="insurance.detail">
  Annual premium of $34,000 posted in full.
</Copy>
<Copy k="insurance.status">
  {confirm} whether eleven months move to prepaid.
</Copy>
<Copy k="contractors.line">Contractors</Copy>
<Copy k="contractors.detail.from">
  Three agency invoices, two of them dated February.
</Copy>
<Copy k="contractors.detail.to1">
  $8,000 is March work, invoiced March 20 (detail row 163).
</Copy>
<Copy k="contractors.detail.to2">
  $16,000 is February work posted late, invoiced February 13 and 27
  (detail rows 148 and 149).
</Copy>
<Copy k="contractors.status.from">
  whether $16,000 is February work posted late.
</Copy>
<Copy k="contractors.status.to">
  Explained by invoice dates. All $24,000 posted in March.
</Copy>

<Copy k="events.line">Events</Copy>
<Copy k="events.detail">
  Venue deposit for the May customer summit.
</Copy>
<Copy k="events.status">
  {confirm} whether it is a prepaid until May.
</Copy>

<Copy k="comment">
  Can we split this line into March work and February work posted late?
</Copy>
<Copy k="ask">Split this line by invoice date.</Copy>
<Copy k="reply">
  I split the line by invoice date: $8,000 is March work and $16,000 is February
  work. The total is unchanged.
</Copy>
<Copy k="closing">
  Approved for Thursday’s staff meeting, with the open items as marked.
</Copy>

<Copy k="step1">Share</Copy>
<Copy k="step2">Comment</Copy>
<Copy k="step3">You ask Claude</Copy>
<Copy k="step4">Claude edits</Copy>
<Copy k="step5">Approve</Copy>

<Copy k="caption1">
  You give your controller edit access to the commentary.
</Copy>
<Copy k="caption2">The controller comments on the Contractors line.</Copy>
<Copy k="caption3">
  You reply with Send to Claude checked, and ask Claude to split the line.
</Copy>
<Copy k="caption4">
  Claude splits the line and explains the change in the thread.
</Copy>
<Copy k="caption5">
  The controller replies that the commentary is approved for Thursday’s staff
  meeting.
</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: e8d995ba7990d4e1 */}
<Copy k="widget.description">
  Film: the user shares a variance commentary doc with a controller who has
  edit access. The controller asks to split one line into current-month work
  and prior-month work posted late. The user replies with the message sent to
  Claude, asking it to split the line by invoice date. Claude edits the line,
  updates its status in the doc, and explains the change in the comment
  thread. The controller then reviews the update and approves the commentary
  for an upcoming meeting. It illustrates how a reviewer's feedback can be
  routed to Claude within a shared document so edits and explanations happen
  in place, ending with sign-off from the reviewer.
</Copy>
<Copy k="widget.summary">
  Film: the user watches a controller comment on a shared variance commentary
  doc, asking for a line split; the user routes that request to Claude, which
  edits the doc and explains the change before the controller approves it.
</Copy>
`;export{e as default};