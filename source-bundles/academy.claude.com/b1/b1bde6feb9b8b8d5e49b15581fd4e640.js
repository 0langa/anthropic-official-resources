var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* A conversation with Claude. The first message is put together one sentence at a time. */}

<Copy k="title">Make a printer guide with Claude</Copy>
<Copy k="hint">Write a message…</Copy>
<Copy k="goal">Set the goal</Copy>
<Copy k="context">Bring the context</Copy>
<Copy k="want.name">What you want</Copy>
<Copy k="want.say">Can you make a one-page guide for our printer?</Copy>
<Copy k="good.name">What good looks like</Copy>
<Copy k="good.say">Just the steps with pictures would be great.</Copy>
<Copy k="know.name">What only you know</Copy>
<Copy k="know.say">Most people in the office just need to scan.</Copy>
<Copy k="files.name">What’s in your files</Copy>
<Copy k="files.say">I’ve attached the manual.</Copy>
<Copy k="files.file">Printer manual</Copy>
<Copy k="first.doing">Thinking…</Copy>
<Copy k="first.reply">Here’s a first draft of your guide.</Copy>
<Copy k="refine.name">Refine the draft</Copy>
<Copy k="refine.say">I like this! Can you make the pictures bigger?</Copy>
<Copy k="refine.doing">Thinking…</Copy>
<Copy k="refine.reply">I made the pictures bigger.</Copy>
<Copy k="verify.name">Verify the result</Copy>
<Copy k="verify.say">I think our manual is a few years old. Can you search the web for a newer one?</Copy>
<Copy k="verify.doing">Searching the web…</Copy>
<Copy k="verify.reply">I found a newer manual, so I updated step 4.</Copy>
<Copy k="share">Share</Copy>
<Copy k="shared">Shared with your team</Copy>
<Copy k="aria.claude">Claude:</Copy>
<Copy k="aria.you">You:</Copy>
<Copy k="aria.chat">Conversation</Copy>
<Copy k="aria.guide">A one-page guide with four steps</Copy>

{/* Written from this widget's copy or code by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy or code. described-from: 089a41fcb197ce69 */}
<Copy k="widget.description">
  Walkthrough: the user builds a message to Claude by adding pieces that set a
  goal (what they want, and what good looks like) and bring context (what's in
  their files, and what only they know), which together form a request for a
  one-page printer guide. Claude replies with a draft guide shown alongside
  the conversation. The user then sends follow-up messages to refine the draft
  and to verify it by asking Claude to check for a newer source, watching the
  guide update after each one, before sharing the finished guide. It
  demonstrates how setting a clear goal, supplying context, refining through
  feedback, and verifying results combine into one real conversation with
  Claude.
</Copy>
<Copy k="widget.summary">
  Walkthrough: build a message to Claude by adding a goal and context, then
  watch Claude draft a one-page printer guide, refine it with feedback, and
  verify it before sharing, showing how these steps combine in one
  conversation.
</Copy>
`;export{e as default};