var e=`---
kind: widget-copy
---

{/* Learner-facing copy for CutTheStream.tsx (see academy-web
    src/components/mdx/WidgetCopy.tsx). Keys are machine identifiers:
    translate ONLY the text between the tags. \`{name}\` tokens are runtime
    placeholders and must survive verbatim. The question, the recorded
    replies, their timings, and the code (question, partial, rest, reply)
    live in the .tsx and are not translated. */}

<Copy k="aria">Streaming: interrupt a stream and see what your user sees</Copy>
<Copy k="aria.screen">What your user sees</Copy>

<Copy k="status.waiting">Waiting for the first words</Copy>
<Copy k="status.streaming">Streaming</Copy>
<Copy k="status.broke">Stream interrupted</Copy>
<Copy k="status.ended">Stream ended</Copy>

<Copy k="go.send">Send</Copy>
<Copy k="go.cut">Interrupt the stream</Copy>
<Copy k="go.again">Start over</Copy>

<Copy k="send.legend">After the interruption, send</Copy>
<Copy k="send.none">Nothing</Copy>
<Copy k="aria.send.same">The question again</Copy>
<Copy k="aria.send.cont">
  The question, then: Continue from where you left off.
</Copy>
<Copy k="aria.send.resume">
  The question, then: the saved text, with a message that says the
  response was interrupted and asks Claude to continue.
</Copy>

<Copy k="aria.join">How reply is put together</Copy>
<Copy k="aria.join.plain">partial plus rest</Copy>
<Copy k="aria.join.space">partial plus a space plus rest</Copy>
<Copy k="aria.join.rest">rest alone</Copy>

<Copy k="say.sent">Question sent.</Copy>
<Copy k="say.streaming">
  The reply is streaming. The button now interrupts the stream.
</Copy>
<Copy k="say.whole">Stream ended. Your user has the whole reply.</Copy>
<Copy k="say.broke">
  Stream interrupted. Your user sees text that ends: {tail}
</Copy>
<Copy k="say.next">New request sent.</Copy>
<Copy k="say.join">
  Stream ended. Where the two parts meet, your user reads: {text}
</Copy>
<Copy k="say.only">
  Stream ended. Your code keeps only the rest, which starts: {text}
</Copy>
<Copy k="say.gone">Nothing was sent, so there is no rest to show.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 7e9ecc56bfb48b6e */}
<Copy k="widget.description">
  Explorer: interrupt a reply while it streams, and see what the user
  sees. The learner sets what the code sends after the interruption: nothing, the
  question again, the question and a message to continue, or the question and
  the saved text with that message. They set how the code builds the reply:
  the saved text plus the rest, the same with a space between, or the rest
  alone. The goal is to see which request resumes the reply, and to check the
  join, where the two parts meet. A space can be lost, or an added one can
  split a word.
</Copy>
<Copy k="widget.summary">
  Explorer: interrupt a stream, set what your code sends next and how it
  joins the two parts, and read what your user sees.
</Copy>
`;export{e as default};