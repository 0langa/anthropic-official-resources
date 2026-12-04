var e=`---
kind: widget-copy
---

{/* A short film of slide 3 of the review deck after it is shared. The slide's
    words are in _shared.copy.mdx. The manager comments on the slide title,
    the reader, who owns the deck, asks Claude in the thread for the figure,
    Claude adds a stage-weighted figure in four places and replies, then the
    sales engineer retypes one date. Keep the figures as they are, because they
    match the slide. "Send to Claude" should match the localized
    Claude product where one exists. Translate only the text between the
    tags. */}

<Copy k="title">Enterprise West: Q3 FY27 review</Copy>

<Copy k="comment">Leadership will ask for this weighted.</Copy>
<Copy k="ask">Add the weighted figure next to the 3.2x.</Copy>
<Copy k="reply">
  Done. The title now also shows 1.4x weighted, using the probabilities in your
  stage definitions.
</Copy>

<Copy k="step1">Share</Copy>
<Copy k="step2">Comment</Copy>
<Copy k="step3">You ask Claude</Copy>
<Copy k="step4">Claude edits</Copy>
<Copy k="step5">Fix by hand</Copy>

<Copy k="caption1">You share the deck with your team.</Copy>
<Copy k="caption2">Your manager leaves a comment on the slide title.</Copy>
<Copy k="caption3">
  You reply with Send to Claude checked, and ask Claude to add the figure.
</Copy>
<Copy k="caption4">
  Claude works out the weighted figure and updates the title, the chart, and the
  footer.
</Copy>
<Copy k="caption5">
  Your sales engineer double-clicks the date and types the correct one.
</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 1bee79fa3d63a93d */}
<Copy k="widget.description">
  Film: a sales deck's coverage slide is shared with a manager and a sales
  engineer for collaborative review. The user shares the deck, then the
  manager comments on the slide title that leadership will want the figure
  weighted. The user replies with Send to Claude checked, asking Claude to add
  it next to the multiple of plan. Claude works out the weighted figure from
  the stage probabilities and updates the title, chart, and footer to match.
  Afterward, the sales engineer corrects a date on the slide by hand. It
  teaches that teammates can comment on a shared deck, route requests to
  Claude for edits grounded in existing data like stage weights, and still
  make small manual fixes themselves.
</Copy>
<Copy k="widget.summary">
  Film: the user shares a pipeline review slide with a manager and sales
  engineer, who comment and edit it; Claude updates the figure from stage
  probabilities while the engineer fixes a date by hand.
</Copy>
`;export{e as default};