var e=`---
kind: widget-copy
---

{/* Copy for CostPerTask.tsx. Translate only the text between the tags.
    \`*.turns\` and \`aria\` repeat the widget's turn counts: edit them together. */}

<Copy k="aria">
  Two small charts. On a clearly defined task, both models finish in one turn
  and the less capable model costs less. On a long or ambiguous task, the less
  capable model takes six turns and the more capable model takes two, so the
  more capable model costs less.
</Copy>

<Copy k="row.less">Less capable model</Copy>
<Copy k="row.more">More capable model</Copy>
<Copy k="tag">Costs less</Copy>
<Copy k="caption">Illustrative</Copy>

<Copy k="clear.title">A clearly defined task</Copy>
<Copy k="clear.less.turns">1 turn</Copy>
<Copy k="clear.more.turns">1 turn</Copy>

<Copy k="long.title">A long or ambiguous task</Copy>
<Copy k="long.less.turns">6 turns</Copy>
<Copy k="long.more.turns">2 turns</Copy>

{/* Written from this widget's copy or code by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy or code. described-from: bcf7cdae2a8c863d */}
<Copy k="widget.description">
  Diagram: Two side-by-side illustrations compare how a less capable model and
  a more capable model handle different kinds of work, measured in the number
  of turns each takes to finish. On a clearly defined task, both models finish
  in a single turn, so the less capable model costs less. On a long or
  ambiguous task, the less capable model needs several turns while the more
  capable model needs fewer, making the more capable model cheaper overall.
  The point is that raw per-token cost isn't the full picture: a pricier model
  can still be more economical per task when it resolves complex or unclear
  work in fewer turns, which is why starting with a more capable model is
  often recommended for such work.
</Copy>
<Copy k="widget.summary">
  Diagram: Two illustrations compare how many turns a less capable and a more
  capable model take on a clear task versus a long or ambiguous one, showing
  which costs less per task overall.
</Copy>
`;export{e as default};