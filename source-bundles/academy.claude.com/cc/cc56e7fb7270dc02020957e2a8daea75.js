var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* \`ask\` is what the scientist sends, and \`reply\` what Claude answers. */}

<Copy k="lead">Pick a kind of work to see an example.</Copy>
<Copy k="source">The percentages are each use’s share of research sessions on Claude, from the report. The chats are made-up examples.</Copy>
<Copy k="scientist">The scientist</Copy>
<Copy k="ai">The AI</Copy>
<Copy k="ideas.pick">Coming up with ideas</Copy>
<Copy k="ideas.share">4% of sessions</Copy>
<Copy k="ideas.title">Organoids stopped responding</Copy>
<Copy k="ideas.ask">Three of my organoid lines stopped responding to the drug after week 4. What could explain it?</Copy>
<Copy k="ideas.reply">Here are three explanations, and a way to test each.</Copy>
<Copy k="ideas.scientist">Noticed the result, and chose which explanation to test.</Copy>
<Copy k="ideas.ai">Suggested explanations and tests.</Copy>
<Copy k="ideas.head1">Explanation</Copy>
<Copy k="ideas.head2">How to test it</Copy>
<Copy k="ideas.why1">Resistant cells took over</Copy>
<Copy k="ideas.why2">The drug degraded</Copy>
<Copy k="ideas.why3">The culture changed</Copy>
<Copy k="ideas.test1">Sequence early and late passages</Copy>
<Copy k="ideas.test2">Repeat with a fresh stock</Copy>
<Copy k="ideas.test3">Compare media and matrix lots</Copy>
<Copy k="data.pick">Gathering data</Copy>
<Copy k="data.share">12% of sessions</Copy>
<Copy k="data.title">Check my plate layout</Copy>
<Copy k="data.did">Read 1 file</Copy>
<Copy k="data.ask">Check this protocol for gaps before I run it.</Copy>
<Copy k="data.reply">All your controls are in the outer wells, where evaporation is highest. This layout spreads them out.</Copy>
<Copy k="data.scientist">Designed the experiment, and ran it at the bench.</Copy>
<Copy k="data.ai">Checked the protocol for gaps.</Copy>
<Copy k="data.plate">A plate with the controls spread among the treated wells. The outer wells hold only buffer.</Copy>
<Copy k="data.control">Control</Copy>
<Copy k="data.treated">Treated</Copy>
<Copy k="data.buffer">Buffer only</Copy>
<Copy k="analysis.pick">Analyzing data</Copy>
<Copy k="analysis.share">34% of sessions</Copy>
<Copy k="analysis.title">Dose response curve</Copy>
<Copy k="analysis.did">Read 3 files, ran code</Copy>
<Copy k="analysis.ask">Combine these plates and plot the dose response.</Copy>
<Copy k="analysis.reply">One well sits far from the rest. I kept it in the data and marked it.</Copy>
<Copy k="analysis.scientist">Checked the well against the lab notebook, and decided whether to exclude it.</Copy>
<Copy k="analysis.ai">Cleaned the data, wrote the code and drew the figure.</Copy>
<Copy k="analysis.chart">Dose response curve with one outlying replicate</Copy>
<Copy k="analysis.alive">% of cells alive</Copy>
<Copy k="analysis.dose">Dose, low to high</Copy>
<Copy k="analysis.outlier">Plate 2, well F7</Copy>
<Copy k="writing.pick">Writing</Copy>
<Copy k="writing.share">32% of sessions</Copy>
<Copy k="writing.title">Abstract edit</Copy>
<Copy k="writing.did">Read 1 file</Copy>
<Copy k="writing.ask">Edit this for clarity. Flag any claim my results don’t support.</Copy>
<Copy k="writing.reply">Two phrases go further than the results you describe.</Copy>
<Copy k="writing.scientist">Wrote the claim, and rewrote it in their own words.</Copy>
<Copy k="writing.ai">Edited for clarity and flagged gaps.</Copy>
<Copy k="writing.draft">Three of twelve lines lost sensitivity by week 4. This {proves} that resistance arises {all} on long-term therapy.</Copy>
<Copy k="writing.draft.proves">proves</Copy>
<Copy k="writing.draft.all">in all patients</Copy>
<Copy k="writing.head1">Phrase</Copy>
<Copy k="writing.head2">Comment</Copy>
<Copy k="writing.phrase1">“proves”</Copy>
<Copy k="writing.phrase2">“in all patients”</Copy>
<Copy k="writing.fix1">Try “suggests”</Copy>
<Copy k="writing.fix2">You tested 12 lines</Copy>

{/* Written from this widget's copy or code by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy or code. described-from: 1cac7eb84b933481 */}
<Copy k="widget.description">
  Explorer: this widget lets the learner pick from four kinds of research work
  that, per Anthropic's report on how researchers use Claude, make up most
  research sessions: coming up with ideas, gathering data, analyzing data, and
  writing, each shown with its share of sessions. For each kind, a mock Claude
  conversation shows a scientist sending a request (sometimes with files
  attached) and Claude responding, illustrated with a table, a plate-layout
  diagram, a dose-response chart, or a marked-up draft. Below each example,
  two labeled summaries state what the scientist did and what the AI did. The
  goal is to show that within any kind of work, effort passes back and forth
  between scientist and AI rather than one side doing it all.
</Copy>
<Copy k="widget.summary">
  Explorer: pick from four kinds of research work, ideas, data gathering,
  analysis, and writing, to see a sample Claude conversation for each, showing
  what the scientist did and what the AI did.
</Copy>
`;export{e as default};