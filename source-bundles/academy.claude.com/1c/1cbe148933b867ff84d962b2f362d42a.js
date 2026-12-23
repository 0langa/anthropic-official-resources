var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* What a screen reader says for each numbered dot. {n} is the step's number. */}

<Copy k="goTo">Go to step {n}</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 5008a23f20e18777 */}
<Copy k="widget.description">
  Navigation widget: a row of four numbered markers connecting the tutorial's
  four sections, each linking to one of the headings (letting Claude Duet
  automate routine to-dos, keeping work moving while away, tailoring Claude
  Duet to how you work, and taking on work you couldn't do before). The
  current section's marker and the connecting line up to it are visually
  distinguished from the ones still ahead, showing progress through the
  tutorial. It doesn't teach a concept itself but orients the learner within
  the lesson's four-part structure, letting them jump directly to any section.
</Copy>
<Copy k="widget.summary">
  Navigation: a row of four numbered markers linking to the tutorial's four
  sections, with the current one highlighted, so a learner can jump to any
  part of the lesson.
</Copy>
`;export{e as default};