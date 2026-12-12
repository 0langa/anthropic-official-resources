var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* Screen readers hear \`heard\` when both chats have been asked 40 times. */}

<Copy k="lead">Ask both ways, 40 times each.</Copy>
<Copy k="source">Left: 40 real replies, each in a new chat, recorded December 8, 2026. Right: a random number generator running in your browser, so it changes each time.</Copy>
<Copy k="title">New chat</Copy>
<Copy k="pick">Pick a random number between 1 and 10.</Copy>
<Copy k="make">Make a random number generator and use it.</Copy>
<Copy k="did">Wrote and ran code</Copy>
<Copy k="tally">Tally of 40 chats</Copy>
<Copy k="sevens">Picked 7 in {n} of {total}</Copy>
<Copy k="ask">Ask 40 times</Copy>
<Copy k="again">Ask 40 times again</Copy>
<Copy k="heard">{pick} {picked}. {make} {made}.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 355d587f7ca2bd3f */}
<Copy k="widget.description">
  Simulation: two side-by-side chat windows replay asking Claude to pick a
  random number between 1 and 10, one by direct prompt and one by asking
  Claude to write and run its own random-number-generating code, each repeated
  over many new chats. A tally below each window builds a bar chart of how
  often each number appeared, along with a running count of how often 7 came
  up. A button lets the learner redraw the code-generated set, which varies
  each time, while the direct-prompt set stays fixed from real recorded
  replies. The comparison teaches that asking Claude directly tends to produce
  the single statistically likeliest answer, while asking it to write and
  execute code yields a genuinely random result, showing how the phrasing of a
  question changes how the AI arrives at its answer.
</Copy>
<Copy k="widget.summary">
  Simulation: two chat windows repeat asking Claude for a random number, one
  directly and one by having Claude write and run code, tallying results
  across many chats to compare the distributions, with a button to redraw the
  code-based set.
</Copy>
`;export{e as default};