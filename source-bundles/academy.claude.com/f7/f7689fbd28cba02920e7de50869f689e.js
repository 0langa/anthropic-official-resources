var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

<Copy k="folder.title">A folder with files that Claude can reference.</Copy>
<Copy k="folder.body">It can be a Claude project, a connected third-party cloud drive, or a folder on your computer. Use this approach for context you want Claude to access selectively.</Copy>
<Copy k="skill.title">A skill.</Copy>
<Copy k="skill.body">This is a set of standing instructions you can trigger when helpful.</Copy>
<Copy k="memory.title">Claude’s memory.</Copy>
<Copy k="memory.body">If it is turned on, Claude takes notes on important things you share and includes those notes in its context.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 53601b18f171f3b1 */}
<Copy k="widget.description">
  Reference list: this widget lays out three ways to give Claude standing
  instructions beyond global instructions, each shown with a labelled entry.
  The first is a folder of files Claude can reference, which can be a Claude
  project, a connected cloud drive, or a local folder, useful for context
  Claude should access selectively rather than always. The second is a skill,
  a set of standing instructions Claude loads only when triggered for a
  particular kind of job. The third is Claude's memory, which, when turned on,
  lets Claude take notes on important things shared with it and carry those
  notes into future context. Together these illustrate flexible alternatives
  to fixed instructions for supplying Claude with ongoing context.
</Copy>
<Copy k="widget.summary">
  Diagram: lists three flexible ways to give Claude standing instructions
  beyond global instructions—a folder of files, a skill, and memory—explaining
  when each is loaded into context.
</Copy>
`;export{e as default};