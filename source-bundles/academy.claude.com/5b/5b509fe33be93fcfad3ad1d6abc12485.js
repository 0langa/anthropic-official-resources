var e=`---
kind: widget-copy
---

{/* Slide 2 of a five-slide deck on one month's variances, as the Claude Slides
    viewer shows it. "title" names the deck and "finding" is the slide's title.
    Chart figures are in thousands of dollars. {file} is a file name and stays
    as written. {bars} is the list of bars and their values, for screen readers.
    "To confirm" matches the same words in the doc and the dashboard. Keep each
    line about as short as the English, because the slide has a fixed size.
    Translate only the text between the tags. */}

<Copy k="title">March 2026 review: Commercial operations</Copy>

<Copy k="kicker">Commercial operations · Cost center 410 · March 2026</Copy>
<Copy k="finding">
  March closed $117K over budget, and up to $59K of that may be timing
</Copy>

<Copy k="stat">+15.2%</Copy>
<Copy k="stat.note">$887.3K against a $770.0K budget</Copy>

<Copy k="chart.title">Budget to actual, $K</Copy>
<Copy k="chart.axis">Axis starts at 700</Copy>
<Copy k="chart.label">
  Bridge chart from budget to actual, in thousands of dollars: {bars}.
</Copy>
<Copy k="bar.budget">Budget</Copy>
<Copy k="bar.travel">Travel</Copy>
<Copy k="bar.insurance">Insurance</Copy>
<Copy k="bar.contractors">Contractors</Copy>
<Copy k="bar.events">Events</Copy>
<Copy k="bar.other">All other</Copy>
<Copy k="bar.actual">Actual</Copy>
<Copy k="note.travel">
  Travel is the largest variance, and 410 has no offsite budget
</Copy>
<Copy k="note.timing">
  $59K may be timing: prepaids and February invoices
</Copy>

<Copy k="decisions.heading">Decisions for Thursday</Copy>
<Copy k="decision1.head">Move $43K to prepaids</Copy>
<Copy k="decision1.body">
  Insurance and the May deposit. March would be $74K over.
</Copy>
<Copy k="decision2.head">Fund the $54K offsite</Copy>
<Copy k="decision2.body">
  Cost center 410 has no budget line for it.
</Copy>
<Copy k="decision3.head">Mark $16K as posted late</Copy>
<Copy k="decision3.body">
  Two of three agency invoices are dated February.
</Copy>
<Copy k="decisions.open.tag">To confirm</Copy>
<Copy k="decisions.open">Owners are on slide 5</Copy>

<Copy k="source">Source: {file}, tab CC410, rows 6 to 21</Copy>
<Copy k="deck">FP&A month-end review</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 67f69182aae29b8a */}
<Copy k="widget.description">
  Artifact: a slide from a Claude-generated presentation reviewing a cost
  center's monthly budget-to-actual variance. The slide shows a bridge chart
  running from the budget total through individual variance lines (including
  one tied to an unbudgeted expense and others partly attributed to timing,
  such as prepaid items or invoices posted in the wrong period) up to the
  actual total, with a headline figure stating the overall percentage and
  dollar variance. Beside the chart, a decisions panel lists three decisions
  with dollar amounts, plus a note pointing to the owners on a later slide who
  still need to confirm. A footer cites the source file and tab. It
  demonstrates how Claude can turn a spreadsheet variance analysis into a
  presentation-ready slide with traceable figures, explained drivers, and
  flagged open items for a review meeting.
</Copy>
<Copy k="widget.summary">
  Artifact: a slide from a Claude-generated deck showing a bridge chart from
  budget to actual for a cost center, with variance drivers, three decisions,
  and a pointer to the owners who confirm them.
</Copy>
`;export{e as default};