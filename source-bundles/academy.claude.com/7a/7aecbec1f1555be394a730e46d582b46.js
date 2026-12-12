var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* \`ask\` is the feedback, and \`reply\` the list as Claude rewrote it. */}

<Copy k="lead">Give the same draft three kinds of feedback.</Copy>
<Copy k="source">Real replies, recorded December 8, 2026, with a word limit.</Copy>
<Copy k="title">My three experiments</Copy>
<Copy k="draft">I’m a postdoc studying drug resistance in breast tumor organoids. These are three experiments I plan to try with AI:</Copy>
<Copy k="experiment1">Use AI to help with my literature review.</Copy>
<Copy k="experiment2">Use AI to speed up image analysis.</Copy>
<Copy k="experiment3">Use AI to improve my writing.</Copy>
<Copy k="vague.pick">Vague</Copy>
<Copy k="vague.note">Say “better”</Copy>
<Copy k="vague.ask">Make these better.</Copy>
<Copy k="vague.reply1">Have AI summarize recent papers on breast tumor organoid drug resistance into a table of mechanisms, drugs, and models, then verify key claims.</Copy>
<Copy k="vague.reply2">Train an AI model to segment organoids in my microscopy images and measure size and viability, checking results against 50 hand-annotated images.</Copy>
<Copy k="vague.reply3">Ask AI to critique my next manuscript draft for clarity and logic, then compare reviewer feedback and editing time against my last paper.</Copy>
<Copy k="specific.pick">Specific</Copy>
<Copy k="specific.note">Say what you need</Copy>
<Copy k="specific.ask">Can you help me make these more concrete and grounded in my actual challenges? I miss new papers, outlining organoids by hand takes me two days per experiment, and my PI rewrites my discussion sections.</Copy>
<Copy k="specific.reply1">Set up a weekly AI search for new breast organoid drug-resistance papers and get short summaries, so I stop missing key studies.</Copy>
<Copy k="specific.reply2">Train an AI tool to outline organoids, check it against my hand outlines, and cut two days of work to hours.</Copy>
<Copy k="specific.reply3">Have AI compare my past discussion drafts with my PI's rewrites, find what changes, and fix those issues before submitting.</Copy>
<Copy k="expert.pick">Another expert</Copy>
<Copy k="expert.note">Borrow a point of view</Copy>
<Copy k="expert.ask">If you were an expert in behavior change, how would you revise these so that I actually do them?</Copy>
<Copy k="expert.reply1">Every Monday after lab meeting, ask AI to summarize three new organoid drug-resistance papers; log what changed your thinking.</Copy>
<Copy k="expert.reply2">Next imaging batch, have AI draft a segmentation script for one plate; compare against your manual counts before Friday.</Copy>
<Copy k="expert.reply3">After each writing session, paste one paragraph into AI asking for clarity edits; keep a doc tracking accepted changes.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 046da75382b24a9d */}
<Copy k="widget.description">
  Simulation: a Claude chat window shows one researcher's draft list of
  planned AI-assisted experiments, then lets the learner switch between three
  kinds of feedback given on that same draft, each shown as a real recorded
  exchange. One option gives vague feedback (just saying the list should be
  "better"), another gives specific feedback naming the researcher's actual
  obstacles, and a third asks Claude to revise the list as an expert in
  behavior change would. Switching between them updates Claude's reply live,
  so the learner can compare how each kind of feedback reshapes the same draft
  differently. The goal is to show that how you phrase feedback on an AI's
  output changes the quality and direction of its revision, encouraging
  deliberate, specific, or perspective-shifting feedback during iteration.
</Copy>
<Copy k="widget.summary">
  Simulation: switch between vague, specific, and expert-perspective feedback
  on the same draft list of experiments to see how Claude's revision changes
  depending on how the feedback is phrased.
</Copy>
`;export{e as default};