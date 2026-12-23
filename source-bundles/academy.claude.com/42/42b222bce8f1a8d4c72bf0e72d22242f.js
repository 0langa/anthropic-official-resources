var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* A picture of two steps. Each one shows the app's list of messages as a box of labels. */}

<Copy k="step1">Send Claude the list, plus the new message.</Copy>
<Copy k="step2">After Claude replies, add the new message and the reply to the list.</Copy>
<Copy k="list">The list</Copy>
<Copy k="leo1">Leo's first message</Copy>
<Copy k="claude1">Claude's first reply</Copy>
<Copy k="new">New message</Copy>
<Copy k="leo2">Leo's question</Copy>
<Copy k="claude2">Claude's second reply</Copy>
<Copy k="sent">Sent to Claude</Copy>
<Copy k="added">Added to the list</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: b5b03a046b8926e1 */}
<Copy k="widget.description">
  Diagram: a two-step picture of how an app maintains a saved list of chat
  messages so Claude can remember a conversation. In step one, the app has a
  list containing an earlier message and reply; it sends Claude that whole
  list plus a new message, shown bracketed as what gets sent. In step two,
  once Claude answers, the app appends both the new message and Claude's reply
  to the saved list, shown bracketed as what gets added. The diagram teaches
  that the message list itself is never altered except by adding to it, and
  that each call sends the full accumulated history, not just the latest
  message, which is how Claude appears to remember prior turns.
</Copy>
<Copy k="widget.summary">
  Diagram: a two-step picture showing an app sending Claude its saved list of
  messages plus a new one, then adding the new message and Claude's reply to
  that same list, teaching how Claude appears to remember a conversation.
</Copy>
`;export{e as default};