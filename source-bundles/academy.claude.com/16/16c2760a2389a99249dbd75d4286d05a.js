var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* Ways to improve four kinds of artifact. The words in the pictures of Claude stay in English. */}

<Copy k="title">Improve an artifact with Claude</Copy>
<Copy k="send">Send the message.</Copy>
<Copy k="docs.name">Docs</Copy>
<Copy k="docs.ask">Turn our meeting notes into a one-page plan.</Copy>
<Copy k="docs.either">Select the comment or send the message.</Copy>
<Copy k="docs.change">Select the comment.</Copy>
<Copy k="slides.name">Slides</Copy>
<Copy k="slides.ask">Turn that plan into a deck for Thursday’s meeting.</Copy>
<Copy k="slides.either">Choose a slide or send the message.</Copy>
<Copy k="slides.change">Choose a slide.</Copy>
<Copy k="design.name">Design</Copy>
<Copy k="design.ask">Mock up how people would order ahead and choose a pickup time.</Copy>
<Copy k="design.either">Try the buttons or send the message.</Copy>
<Copy k="design.change">Try the buttons.</Copy>
<Copy k="sheets.name">Sheets</Copy>
<Copy k="sheets.ask">Show how many people wait in line each day in a spreadsheet.</Copy>
<Copy k="sheets.either">Fill in Sunday or send the message.</Copy>
<Copy k="sheets.change">Fill in Sunday.</Copy>
<Copy k="aria.kinds">Kinds of artifact</Copy>
<Copy k="aria.chat">Chat with Claude</Copy>
<Copy k="aria.send">Send: {message}</Copy>
<Copy k="aria.comment">Open the comment</Copy>
<Copy k="aria.slides">Slides</Copy>
<Copy k="aria.slide">Slide {number}: {title}</Copy>
<Copy k="aria.sheet">Spreadsheet</Copy>
<Copy k="aria.sunday">Fill in Sunday</Copy>
<Copy k="aria.added">You added: {text}</Copy>
<Copy k="aria.table">Claude put the numbers in a table.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 1c4337785971aa38 */}
<Copy k="widget.description">
  Simulation: lets the learner explore four kinds of artifact a doc, a slide
  deck, a design mockup, and a spreadsheet and try two ways of improving each
  one built from a shared example about reducing checkout wait times. For each
  artifact, the learner can either send a chat message asking Claude to make a
  specific change, or make a small edit directly inside the artifact itself
  (such as selecting a comment, choosing a slide, trying design buttons, or
  filling in a missing spreadsheet value). Either path updates the artifact in
  place. The goal is to show that improving an artifact doesn't require
  starting over, and that a learner can refine work either by directing Claude
  through conversation or by editing the artifact by hand, with both
  approaches building on the same shared copy.
</Copy>
<Copy k="widget.summary">
  Simulation: switch between a doc, slide deck, design mockup, and
  spreadsheet, and improve each by sending Claude a chat message or editing it
  directly, showing both paths update the same shared artifact.
</Copy>
`;export{e as default};