var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* A message to Claude Duet. {free} and {ask} are shown in bold, and {br} is a line break. */}

<Copy k="rule">From now on, update my project tracker {free}.{br}{ask} before anything goes to a client.</Copy>
<Copy k="rule.free">without asking</Copy>
<Copy k="rule.ask">Check with me</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 1db7b9e889a871b3 */}
<Copy k="widget.description">
  Example: A prompt that says when to ask first. It shows a sample message a
  user might send Claude Duet to set a standing rule: telling it to update a
  project tracker without asking, but to check in first before anything goes
  to a client. This illustrates how to give Claude Duet a one-time instruction
  that distinguishes routine, low-risk updates it can make on its own from
  higher-stakes actions, like client-facing work, that still need approval
  first. The example demonstrates the lesson's idea that learners can set
  standing rules once, rather than approving every similar action
  individually, starting with easily reversible work and adding more rules
  over time as they review results.
</Copy>
<Copy k="widget.summary">
  Example: A sample message shows how to set a standing rule with Claude Duet,
  naming which routine updates it can make without asking and which still need
  approval first.
</Copy>
`;export{e as default};