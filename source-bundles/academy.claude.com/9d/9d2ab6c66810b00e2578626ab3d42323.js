var e=`---
kind: widget-copy
---

{/* A short film of the first-week plan after it is shared. The hiring manager
    comments that the start date has moved, the reader, who owns the doc, asks
    Claude in the thread to move the plan, and Claude moves each date by a week. Each *.from text is replaced by its *.to text, so keep each pair a
    week apart. training has no .from text: it appears only after Claude's edit.
    {hire} and {first} are a person's name and stay as written. {label} is the
    bold lead from short.label. The film puts "@Claude" before the posted
    request itself, so the ask key holds only the reader's words. "Send to Claude"
    should match the localized Claude product where one exists. Translate only
    the text between the tags. */}

<Copy k="title">First-week plan: {hire}</Copy>
<Copy k="date">Sep 8, 2026</Copy>

<Copy k="short.label">In short:</Copy>
<Copy k="short">
  {label} {first} joins Data Platform in the London office from {date}. Laptop
  and accounts are requested.
</Copy>
<Copy k="start.from">Monday 21 September</Copy>
<Copy k="start.to">Monday 28 September</Copy>

<Copy k="week.heading">The week</Copy>
<Copy k="week.head1">Day</Copy>
<Copy k="week.head2">Morning</Copy>
<Copy k="mon.from">Mon 21</Copy>
<Copy k="mon.to">Mon 28</Copy>
<Copy k="week.mon">Welcome, office tour, laptop setup</Copy>
<Copy k="tue.from">Tue 22</Copy>
<Copy k="tue.to">Tue 29</Copy>
<Copy k="week.tue">Security training {note}</Copy>
<Copy k="training.to">(no session this week, to confirm)</Copy>
<Copy k="fri.from">Fri 25</Copy>
<Copy k="fri.to">Fri 2 Oct</Copy>
<Copy k="week.fri">First project review</Copy>

<Copy k="before.heading">Before day one</Copy>
<Copy k="before.laptop">Laptop and badge ready from {date}</Copy>
<Copy k="laptop.from">Thursday 17 September</Copy>
<Copy k="laptop.to">Thursday 24 September</Copy>
<Copy k="before.buddy">Onboarding buddy still to confirm</Copy>

<Copy k="comment">Rosa now starts on Monday 28 September.</Copy>
<Copy k="ask">Move the plan a week and flag anything that no longer fits.</Copy>
<Copy k="reply">
  Done. I moved each date by a week. The 29th has no security training session,
  so I marked it to confirm.
</Copy>

<Copy k="step1">Share</Copy>
<Copy k="step2">Comment</Copy>
<Copy k="step3">You ask Claude</Copy>
<Copy k="step4">Claude edits</Copy>

<Copy k="caption1">You share the plan with the hiring manager only.</Copy>
<Copy k="caption2">
  The hiring manager selects the start date and leaves a comment.
</Copy>
<Copy k="caption3">
  You reply with Send to Claude checked, and ask Claude to move the plan.
</Copy>
<Copy k="caption4">
  Claude makes the change in the doc and replies in the thread.
</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 695adfb805a01966 */}
<Copy k="widget.description">
  Walkthrough: this shows a shared first-week onboarding plan moving through a
  collaborative editing cycle in a Claude doc. The owner shares the plan with
  a hiring manager only; the manager selects a start date in the plan and
  leaves a comment noting the new date; the owner replies in the thread, with
  "Send to Claude" checked, asking Claude to shift the whole plan by a week
  and flag anything that no longer fits; Claude then updates each date
  throughout the doc and replies in the thread explaining the change,
  including noting an item that now needs confirming. It teaches how people
  can edit or comment on a shared doc, and how replying to a comment with
  Claude enabled lets Claude make the requested edits directly in that
  document.
</Copy>
<Copy k="widget.summary">
  Walkthrough: a shared onboarding plan moves through a collaborative cycle as
  a hiring manager comments on a date and the owner asks Claude, via the
  comment thread, to shift the plan and flag anything that no longer fits.
</Copy>
`;export{e as default};