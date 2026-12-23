var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* Two chats over the same four days. */}

<Copy k="day1">Mon</Copy>
<Copy k="day2">Tue</Copy>
<Copy k="day3">Thu</Copy>
<Copy k="day4">Fri</Copy>
<Copy k="tasks.title">With tasks</Copy>
<Copy k="tasks.message1">Write the webinar invite.</Copy>
<Copy k="tasks.message2">Check sign-ups.</Copy>
<Copy k="tasks.message3">We’re behind. Write a reminder.</Copy>
<Copy k="tasks.message4">Find more people to invite.</Copy>
<Copy k="goal.title">With a goal</Copy>
<Copy k="goal.message1">Help me get 200 webinar sign-ups.</Copy>
<Copy k="goal.message2">80 have signed up.</Copy>
<Copy k="goal.message3">We’re behind, so I drafted a reminder.</Copy>
<Copy k="goal.message4">I found 40 more people to invite.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: f0d26aa03d601205 */}
<Copy k="widget.description">
  Comparison: two side-by-side message threads spanning the same four days,
  contrasting a webinar handled with individual tasks versus one handled with
  a shared goal. In the tasks version, the user sends each step separately:
  writing an invite, checking sign-ups, sending a reminder when behind, and
  finding more invitees. In the goal version, the user states the outcome
  wanted up front, and Claude Duet reports progress and takes initiative on
  its own, noting when behind and proactively finding more people to invite.
  It illustrates the tutorial's point that sharing a goal rather than issuing
  separate tasks lets Claude Duet plan, monitor progress, and adjust without
  needing each step spelled out.
</Copy>
<Copy k="widget.summary">
  Comparison: two message threads over the same four days show a webinar
  handled with separate tasks versus one handled with a shared goal, where
  Claude Duet reports progress and takes initiative on its own.
</Copy>
`;export{e as default};