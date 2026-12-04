var e=`---
kind: widget-copy
---

{/* A new hire's first-week plan as a Claude doc. {hire}, {first} and {buddy}
    are people's names, {template} and {notes} are file names, and {ticket} is a
    ticket number: all stay as written. {managerChip} and {ownerChip} are a
    person's name drawn as a pill. {confirm} is the "confirm" text drawn with a
    highlight, so each sentence must read well with it in place. {label} is the
    bold lead from the matching .label key. Translate only the text between the
    tags. */}

<Copy k="title">First-week plan: {hire}</Copy>
<Copy k="date">Sep 8, 2026</Copy>
<Copy k="confirm">to confirm</Copy>

<Copy k="short.label">In short:</Copy>
<Copy k="short">
  {label} {first} joins Data Platform as a Senior Data Engineer, in the London
  office from Monday 21 September. Laptop and accounts are requested. The onboarding
  buddy and Thursday’s data-access review still need a yes from {managerChip}
</Copy>

<Copy k="week.heading">The week</Copy>
<Copy k="week.head1">Day</Copy>
<Copy k="week.head2">Morning</Copy>
<Copy k="week.head3">Afternoon</Copy>
<Copy k="week.mon.day">Mon 21</Copy>
<Copy k="week.mon.am">Welcome, office tour, laptop setup</Copy>
<Copy k="week.mon.pm">Team lunch, then the role and first project with {managerChip}</Copy>
<Copy k="week.tue.day">Tue 22</Copy>
<Copy k="week.tue.am">Security training, required in week one</Copy>
<Copy k="week.tue.pm">Tour of the data platform with the buddy</Copy>
<Copy k="week.wed.day">Wed 23</Copy>
<Copy k="week.wed.am">Pairing on the pipeline on-call runbook</Copy>
<Copy k="week.wed.pm">First ticket, chosen by {managerChip}</Copy>
<Copy k="week.thu.day">Thu 24</Copy>
<Copy k="week.thu.am">Data-access review for production, {confirm}</Copy>
<Copy k="week.thu.pm">Introductions: Analytics and Finance</Copy>
<Copy k="week.fri.day">Fri 25</Copy>
<Copy k="week.fri.am">First project review</Copy>
<Copy k="week.fri.pm">Week-one check-in with {managerChip}, 30 minutes</Copy>

<Copy k="before.heading">Before day one</Copy>
<Copy k="before.laptop">
  Laptop and badge ready at the London office from Thursday 17 September
  ({ticket})
</Copy>
<Copy k="before.accounts">
  Accounts requested: Okta, Slack, GitHub, Snowflake (read only)
</Copy>
<Copy k="before.buddy">Onboarding buddy: {buddy}, {confirm}</Copy>
<Copy k="before.check">
  Right-to-work check booked for Friday 18 September with {ownerChip}
</Copy>

<Copy k="friday.heading">By Friday, {first} has</Copy>
<Copy k="friday.item1">Working access to each system in the template</Copy>
<Copy k="friday.item2">A first ticket closed with the buddy’s review</Copy>
<Copy k="friday.item3">
  Read the UK leave addendum (§2)
</Copy>

<Copy k="sources.label">Sources:</Copy>
<Copy k="sources">
  {label} {template} (May 2026), {notes} (8 September), and the UK leave
  addendum, §2.
</Copy>
<Copy k="assumptions.label">Assumptions:</Copy>
<Copy k="assumptions">
  {label} {first} is in the London office all five days, and the buddy is free
  on Tuesday afternoon.
</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: d0a90fe99a8a0158 */}
<Copy k="widget.description">
  Example: A document Claude produces from a project's onboarding template,
  hiring manager notes, and a location-specific leave policy, showing a new
  hire's first-week plan. It opens with a short summary of the role, start
  date, and location, then a day-by-day schedule of morning and afternoon
  activities, a checklist of tasks to complete before day one, and a list of
  what should be true by the end of the first week. Items still needing a
  manager's sign-off are flagged "to confirm." A closing section lists the
  source documents cited and the assumptions Claude made. It demonstrates how
  Claude can draft a practical HR document strictly from provided files while
  being transparent about sourcing, open questions, and assumptions, so the
  person reviewing it can verify and finalize it.
</Copy>
<Copy k="widget.summary">
  Document: Claude's draft first-week plan for a new hire, with a summary,
  day-by-day schedule, pre-arrival checklist, and end-of-week goals, flagging
  unresolved items "to confirm" and listing sources and assumptions used.
</Copy>
`;export{e as default};