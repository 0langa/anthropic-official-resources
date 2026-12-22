var e=`---
kind: widget-copy
---

{/* Learner-facing copy for ChangeOneThing.tsx (see academy-web
    src/components/mdx/WidgetCopy.tsx). Keys are machine identifiers:
    translate ONLY the text between the tags. \`{name}\` tokens are runtime
    placeholders and must survive verbatim. The two usage field names
    are product syntax and stay in the widget. */}

<Copy k="scene">Alex has sent two messages about a research paper, and Claude has replied to both. Your app is about to send the whole conversation again, with Alex's third message.</Copy>
<Copy k="box.read">Read from the cache: {n} of {total}</Copy>
<Copy k="box.written">Written to the cache: {n} of {total}</Copy>
<Copy k="price">A write costs {times} times the normal input price</Copy>
<Copy k="task">Change one thing before your app sends Alex's third message</Copy>
<Copy k="change.none">Change nothing</Copy>
<Copy k="change.system">Edit the system prompt</Copy>
<Copy k="change.second">Edit Alex's second message</Copy>
<Copy k="change.pause">Alex pauses for more than five minutes</Copy>
<Copy k="change.added">Alex attaches {count} documents to the third message</Copy>
<Copy k="fix.hour">Try the fix: use a one-hour cache from the first request</Copy>
<Copy k="fix.marker">Try the fix: also add a cache_control marker to Claude's second reply</Copy>
<Copy k="block.system">System prompt</Copy>
<Copy k="block.first">Alex's first message, with the paper</Copy>
<Copy k="block.reply1">Claude's first reply</Copy>
<Copy k="block.second">Alex's second message</Copy>
<Copy k="block.reply2">Claude's second reply</Copy>
<Copy k="block.added">{count} documents</Copy>
<Copy k="block.third">Alex's third message</Copy>
<Copy k="edited">edited</Copy>
<Copy k="marker">marker</Copy>
<Copy k="why.none">No earlier message changed, so the API reads everything the previous request cached.</Copy>
<Copy k="why.system">The system prompt comes before every message. So when the system prompt changes, nothing in the cache matches.</Copy>
<Copy k="why.second">Alex's second message changed, so the cache matches only up to Alex's first message.</Copy>
<Copy k="why.pause">The cache expires five minutes after the start of the previous request, so nothing is left to read after Alex's pause.</Copy>
<Copy k="why.added">The API looks for the cached text only among the last {count} content blocks, and each document is one block. So the cached text from the previous request is too far back.</Copy>
<Copy k="why.hour">A one-hour cache lasts through a pause of up to an hour, but writing to it costs more.</Copy>
<Copy k="why.marker">The API also checks back from Claude's second reply, so it finds the cached text from the previous request.</Copy>
<Copy k="heard">Read from the cache: {n} of {total}.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: af9710e1de88e96c */}
<Copy k="widget.description">
  Simulation: an app is about to send a whole conversation again, with the
  user's next message. First, the learner picks one change: edit the system
  prompt, edit an earlier message, pause for more than five minutes, or attach
  many documents. The simulation shows what the API reads from the cache, what
  the API writes to the cache, and what a write costs. The goal is to see
  three reasons that the API can't read cached text: earlier text changed, the
  cache expired, or the cached text is too many content blocks back. A
  one-hour cache lasts through a longer pause. A second cache_control marker
  lets the API find cached text that is too far back.
</Copy>
<Copy k="widget.summary">
  Simulation: change one thing before your app sends the next message in a
  conversation, and see how much the API reads from the cache. For some
  changes, try a fix: a one-hour cache or a second cache_control marker.
</Copy>
`;export{e as default};