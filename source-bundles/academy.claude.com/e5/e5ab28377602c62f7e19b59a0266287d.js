var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* The window is a fictional product screenshot, so the words in it stay English (README § Widget copy). */}

<Copy k="title">See who coordinates the work</Copy>
<Copy k="coordinator">Project coordinator</Copy>
<Copy k="off">Off</Copy>
<Copy k="on">On</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: e9923931dadc58f7 */}
<Copy k="widget.description">
  Simulation: a toggle switches a mock Claude Projects interface between the
  project coordinator being off and on, showing how the learner's role
  changes. With it off, the learner opens a project, picks one task at a time,
  and works through a single chat thread with Claude, reading context files
  and refining drafts conversation by conversation. With it on, Claude runs
  multiple tasks in parallel in the background, organizing them into threads
  marked as working or idle, and surfaces a combined project-level
  conversation where the learner reviews progress and makes decisions rather
  than managing each task. The widget illustrates that the coordinator lets
  the learner focus on overall goals while Claude splits up and advances the
  underlying work itself.
</Copy>
<Copy k="widget.summary">
  Simulation: toggle the project coordinator off and on to compare working one
  task at a time in a single chat with having Claude run multiple tasks in
  parallel, leaving the learner to review progress and make decisions.
</Copy>
`;export{e as default};