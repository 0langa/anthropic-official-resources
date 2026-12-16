var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* A chat in which Claude made a 3D viewer from one structure file, beside the
     viewer itself. \`hintMouse\` or \`hintTouch\` shows, by the pointer in use. */}

<Copy k="lead">Here is what Claude made from one file.</Copy>
<Copy k="source">A real reply and the viewer Claude built, recorded December 10, 2026, with a word limit and technical limits for the viewer. The viewer was adapted to fit this page. Data: entry 4HHB in the Protein Data Bank (Fermi and Perutz), public domain (CC0).</Copy>
<Copy k="title">Hemoglobin structure</Copy>
<Copy k="ask">Can you visualize this for me?</Copy>
<Copy k="did">Read 1 file</Copy>
<Copy k="reply">Here’s an interactive 3D viewer of haemoglobin 4HHB: four chains as colored backbone traces with the four haem groups and their iron atoms. Drag to rotate and pinch to zoom. The buttons switch to an all-atom view, show water, or hide chains.</Copy>
<Copy k="heading">4HHB · Human deoxyhaemoglobin</Copy>
<Copy k="hintMouse">Drag to rotate · Ctrl+scroll to zoom</Copy>
<Copy k="hintTouch">Swipe sideways to rotate · pinch to zoom</Copy>
<Copy k="model">3D model of human deoxyhaemoglobin, 4HHB: four protein chains as colored backbone traces, with four haem groups and their iron atoms</Copy>
<Copy k="keys">Arrow keys rotate it, and the plus and minus keys zoom.</Copy>
<Copy k="controls">What the viewer shows</Copy>
<Copy k="allAtoms">All atoms</Copy>
<Copy k="chainA">A α1</Copy>
<Copy k="chainB">B β1</Copy>
<Copy k="chainC">C α2</Copy>
<Copy k="chainD">D β2</Copy>
<Copy k="heme">Heme</Copy>
<Copy k="water">Water</Copy>
<Copy k="spin">Spin</Copy>

{/* Written from this widget's copy or code by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy or code. described-from: d94cc54024c55e1e */}
<Copy k="widget.description">
  Simulation: an interactive 3D viewer of hemoglobin, built by Claude from a
  single structure file (Protein Data Bank entry 4HHB) after being asked to
  visualize it. A chat exchange shows the file being attached and Claude's
  reply describing what it made; beside it sits the actual rotatable, zoomable
  model showing the protein's four chains as colored backbone traces along
  with its four haem groups and their iron atoms. Controls let the learner
  toggle an all-atom view, show or hide water, show or hide individual chains,
  and start or stop automatic spinning. The goal is to show what Claude can
  produce visually from raw scientific data.
</Copy>
<Copy k="widget.summary">
  Simulation: a rotatable, zoomable 3D model of hemoglobin that Claude built
  from a single structure file, with toggles for an all-atom view, water,
  individual chains, and spinning, showing how Claude can turn raw scientific
  data into an interactive figure.
</Copy>
`;export{e as default};