var e=`---
kind: widget-copy
---

{/* One month's variance commentary as a Claude doc. {controllerChip} is a
    person's name and {meeting} is a date, each drawn as a pill. {file} and
    {template} are file names and stay as written. {confirm} is the words in the
    "confirm" key, drawn with a highlight, so each sentence must read well with
    them in place. {label} is the bold lead of its sentence, from the matching
    .label key. Numbers in square brackets are spreadsheet row numbers. A plus
    sign means over budget. Translate only the text between the tags. */}

<Copy k="title">March 2026 variance commentary</Copy>
<Copy k="date">Apr 6, 2026</Copy>
<Copy k="meeting">Thu, Apr 9</Copy>
<Copy k="confirm">To confirm</Copy>

<Copy k="scope">
  Commercial operations, cost center 410. Draft for {controllerChip} to review
  by {meeting}
</Copy>

<Copy k="short.label">In short:</Copy>
<Copy k="short">
  {label} March closed $117,300 over budget, or 15.2% [21].
</Copy>
<Copy k="point.lines">
  Actual was $887,300 against a budget of $770,000. Four lines are $121,000
  over, and all other lines net to $3,700 under.
</Copy>
<Copy k="point.timing">
  Up to $59,167 may be timing: $43,167 that may move to prepaids, and $16,000
  that looks like February work.
</Copy>
<Copy k="point.travel">
  Travel is $54,000 over, and the offsite has no budget line in this cost center.
</Copy>
<Copy k="point.open">Each of the four lines has one item marked {confirm}</Copy>

<Copy k="lines.heading">Lines over 10% or $10,000</Copy>
<Copy k="col1">Line</Copy>
<Copy k="col2">Variance</Copy>
<Copy k="col3">What the detail tab shows</Copy>
<Copy k="col4">Status</Copy>

<Copy k="travel.line">Travel</Copy>
<Copy k="travel.detail">
  Hotel invoices and flights dated March 12 to 14, which looks like the sales
  offsite.
</Copy>
<Copy k="travel.status">Where the offsite was budgeted.</Copy>
<Copy k="insurance.line">Insurance</Copy>
<Copy k="insurance.detail">
  Annual premium of $34,000 posted in full in March, for March 2026 to
  February 2027.
</Copy>
<Copy k="insurance.status">
  Whether eleven months, $31,167, move to prepaid insurance.
</Copy>
<Copy k="contractors.line">Contractors</Copy>
<Copy k="contractors.detail">
  Three agency invoices posted in March, two of them dated February.
</Copy>
<Copy k="contractors.status">
  Whether $16,000 is February work posted late.
</Copy>
<Copy k="events.line">Events</Copy>
<Copy k="events.detail">Venue deposit for the May customer summit.</Copy>
<Copy k="events.status">Whether the deposit is a prepaid until May.</Copy>
<Copy k="other.line">All other lines</Copy>
<Copy k="other.detail">
  Salaries and benefits, Software, and Facilities, each within 3% of budget.
</Copy>
<Copy k="other.status">Under the threshold</Copy>
<Copy k="total.line">Total</Copy>
<Copy k="total.detail">The five rows above add up to the export total.</Copy>
<Copy k="total.status">Matches row 21</Copy>

<Copy k="next.heading">What changes next month</Copy>
<Copy k="next.lead">
  If both prepaid entries are booked, March closes $74,133 over budget (9.6%).
</Copy>
<Copy k="next.insurance.label">Insurance:</Copy>
<Copy k="next.insurance">
  {label} as a prepaid, $31,167 leaves March, and each month from April to
  February carries $2,833.
</Copy>
<Copy k="next.events.label">Events:</Copy>
<Copy k="next.events">
  {label} as a prepaid, $12,000 leaves March and is expensed in May with the
  summit.
</Copy>
<Copy k="next.contractors.label">Contractors:</Copy>
<Copy k="next.contractors">
  {label} if $16,000 is February work, the March level is $8,000 over budget.
</Copy>
<Copy k="next.travel.label">Travel:</Copy>
<Copy k="next.travel">
  {label} the detail tab shows no offsite costs dated after March 14.
</Copy>

<Copy k="sources.label">Sources:</Copy>
<Copy k="sources">
  {label} {file}, tabs CC410 and Detail, in the order of {template}. Numbers in
  brackets are rows on tab CC410.
</Copy>
<Copy k="gaps.label">Not in the export:</Copy>
<Copy k="gaps">
  {label} a budget line for the offsite, and a description for four Travel
  transactions [14]. Those four are in the total and left out of the
  explanation.
</Copy>
<Copy k="assumptions.label">Assumptions:</Copy>
<Copy k="assumptions">
  {label} the March 12 to 14 travel costs are the sales offsite, and this export
  is the final version after close.
</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 94ad6c2d7230f416 */}
<Copy k="widget.description">
  Document: a sample variance commentary document that Claude drafts for a
  finance cost center, built from a budget-versus-actuals export and a
  commentary template. It opens with a short summary of the total variance,
  then a table of the budget lines that exceed the materiality threshold, each
  with its variance amount, a detail from the underlying data, and a status
  saying what is still to confirm, plus rows for all other lines and the
  total. It closes with notes on what might change next period, the sources
  cited for each figure, gaps the export doesn't explain, and the assumptions
  made. It teaches how Claude can organize financial variance analysis into a
  reviewable draft that cites its sources, flags open questions instead of
  guessing, and separates confirmed facts from assumptions so a reviewer can
  check and correct the work before relying on it.
</Copy>
<Copy k="widget.summary">
  Document: a sample variance commentary that Claude drafts for a finance cost
  center, citing each figure, flagging items needing confirmation, and listing
  assumptions, showing how to produce a reviewable draft a controller can
  check before relying on it.
</Copy>
`;export{e as default};