var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

<Copy k="lead">Claude had to guess what matters most to you. Change its guess and watch the recommendation.</Copy>
<Copy k="source">Made-up replies and scores. What matters most counts for 60% of the total, and the other two count for 20% each.</Copy>
<Copy k="title">Where to submit my paper</Copy>
<Copy k="ask">Which journal should I submit my paper to? Build a decision model.</Copy>
<Copy k="reply">I scored three journals on reach, speed and cost.</Copy>
<Copy k="model">Decision model</Copy>
<Copy k="kind">Interactive artifact</Copy>
<Copy k="most">What matters most?</Copy>
<Copy k="best">Best fit</Copy>
<Copy k="journal1">Top general journal</Copy>
<Copy k="journal2">Society journal</Copy>
<Copy k="journal3">Fast open-access journal</Copy>
<Copy k="weight">{name} {percent}%</Copy>
<Copy k="reach.name">Reach</Copy>
<Copy k="reach.reply">I guessed that reach matters most to you, so the top journal comes first. Change that if I’m wrong.</Copy>
<Copy k="speed.name">Speed</Copy>
<Copy k="speed.reply">If speed matters most, the fast open-access journal comes first.</Copy>
<Copy k="cost.name">Low cost</Copy>
<Copy k="cost.reply">If cost matters most, the society journal comes first.</Copy>
<Copy k="guess">This recommendation rests on Claude’s guess.</Copy>
<Copy k="changed">Same journals, same scores, different answer. Only you know which matters most, so the decision is yours.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: bc7ecadb1c4ecc61 */}
<Copy k="widget.description">
  Simulation: this widget shows Claude's decision model for choosing among
  three journals, scored on reach, speed, and low cost, with each score
  weighted by which criterion the learner says matters most. The learner
  selects which of the three criteria is most important, and the recommended
  "best fit" journal updates accordingly, since the chosen criterion counts
  for most of the total score while the other two count equally but less. The
  point is that the underlying journals and scores never change, only the
  weighting does, so the same data can justify different recommendations. It
  teaches that a decision model's output depends on assumptions Claude must
  guess, and that only the person deciding knows which factor truly matters
  most, so the final choice stays theirs.
</Copy>
<Copy k="widget.summary">
  Simulation: select which criterion matters most when choosing among three
  journals, and watch Claude's recommendation change, showing that a decision
  model's output depends on assumptions only the decision-maker can judge.
</Copy>
`;export{e as default};