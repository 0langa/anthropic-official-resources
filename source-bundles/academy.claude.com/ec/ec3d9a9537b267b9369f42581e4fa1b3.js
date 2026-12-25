var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* You edit the agenda Claude drafts for one call, then turn your edits into a skill for the next call. The words inside the pictured window stay in English. */}

<Copy k="title">Turn the edits you always make into a skill</Copy>
<Copy k="first.name">First call</Copy>
<Copy k="first.text">You edit Claude’s draft</Copy>
<Copy k="next.name">Next call</Copy>
<Copy k="next.text">Claude uses your skill</Copy>
<Copy k="see.draft">See Claude’s draft</Copy>
<Copy k="see.edits">See your edits</Copy>
<Copy k="said.edit">Claude wrote a draft.</Copy>
<Copy k="said.skill">Claude wrote a skill from your edits.</Copy>
<Copy k="said.done">Claude wrote the next agenda with your skill.</Copy>
<Copy k="said.priorities">Claude put the priorities first.</Copy>
<Copy k="said.table">Claude put the discussion and feedback in a table.</Copy>
<Copy k="said.checklist">Claude added a checklist of action items.</Copy>
<Copy k="said.saved">You saved the skill.</Copy>
<Copy k="aria.calls">Call</Copy>
<Copy k="aria.comment">Open your comment</Copy>
<Copy k="aria.window">Claude’s window</Copy>
<Copy k="aria.conversation">Conversation</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 11e9535c5e5fad88 */}
<Copy k="widget.description">
  Walkthrough: a simulated Claude window shows two calls side by side. In the
  first call, Claude drafts an agenda, and the user adds edits one by one,
  such as putting priorities first, turning discussion and feedback into a
  table, and adding a checklist of action items. Once all edits are made, the
  user asks Claude to turn them into a reusable skill and saves it. In the
  second call, Claude applies that saved skill automatically and produces a
  new agenda already in the user's preferred format, without the edits being
  repeated. It teaches that a skill captures a recurring pattern of
  corrections so Claude can apply that approach on its own in future, similar
  work.
</Copy>
<Copy k="widget.summary">
  Walkthrough: step through two simulated calls with Claude, editing a draft
  agenda, turning those edits into a saved skill, and watching Claude apply it
  automatically on the next call. It teaches how a skill captures recurring
  edits for future work.
</Copy>
`;export{e as default};