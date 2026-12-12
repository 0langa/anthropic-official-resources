var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* One prompt, with its {role} and {area} blanks filled in three ways. */}

<Copy k="little.label">Not enough</Copy>
<Copy k="little.role">biologist</Copy>
<Copy k="little.area">cancer</Copy>
<Copy k="little.why">“Cancer” could mean screening, drug discovery or bench research. Claude can’t tell which, so it may not surface the most helpful information.</Copy>
<Copy k="right.label">Just right</Copy>
<Copy k="right.role">postdoc in an academic lab</Copy>
<Copy k="right.area">why breast tumors stop responding to hormone therapy, using patient-derived organoids and live imaging</Copy>
<Copy k="right.why">This gives the question, the model system and the method. Claude can judge what is relevant, and it can still find something this person wouldn’t have searched for.</Copy>
<Copy k="much.label">Too much</Copy>
<Copy k="much.role">third-year postdoc in an academic lab</Copy>
<Copy k="much.area">why ER-positive breast tumors stop responding to tamoxifen, using 12 patient-derived organoid lines imaged every 6 hours on a spinning-disk confocal and segmented in CellProfiler, which is slow, so I think deep-learning segmentation is where AI would help most</Copy>
<Copy k="much.why">More information can bias Claude. It gives weight to every detail you include, so the results can get too narrow.</Copy>
<Copy k="prompt">“I'm a {role} and my work focuses on {area}.”</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 992f60f67b3984b6 */}
<Copy k="widget.description">
  Comparison: this widget shows the same sentence template, "I'm a [role] and
  my work focuses on [area]," filled in three different ways to illustrate how
  much context to give Claude when describing a scientist's work. One version
  gives too little detail, leaving a key term ambiguous so Claude can't tell
  what is meant. Another gives a balanced amount: the research question, the
  model system, and the method, enough for Claude to judge relevance while
  still surfacing unexpected findings. A third overloads the prompt with
  excessive specifics, which can bias Claude toward overly narrow results.
  Each version includes a short explanation of why it works or fails, teaching
  that context should be sufficient but not excessive.
</Copy>
<Copy k="widget.summary">
  Comparison: shows the same self-introduction prompt filled in with too
  little, a balanced amount, and too much context, each with an explanation,
  teaching how much detail helps Claude judge relevance without biasing its
  answer.
</Copy>
`;export{e as default};