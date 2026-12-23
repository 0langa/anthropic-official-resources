var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* A picture of a chat in a made-up clothing shop's app. Leo is the customer. */}

<Copy k="app">Returns help</Copy>
<Copy k="leo">Leo</Copy>
<Copy k="claude">Claude</Copy>
<Copy k="leo1">My rain jacket from order 4821 was delivered on November 2. It's unworn, but a size too small.</Copy>
<Copy k="claude1">Your rain jacket is eligible for return as long as you start the return by December 2 (30 days after the November 2 delivery).</Copy>
<Copy k="leo2">Can I still return it?</Copy>
<Copy k="sent">When Leo sends the question, the app sends Claude all three messages.</Copy>
<Copy k="claude2">Yes, as long as today is December 2 or earlier.</Copy>
<Copy k="knows">So Claude knows that "it" means the rain jacket.</Copy>
<Copy k="box">Write a message</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: bc1fdc1b5a4099d4 */}
<Copy k="widget.description">
  Diagram: a sample chat in a fictional shop's returns-help app shows a
  customer asking about returning an item, Claude replying with the return
  policy as it applies to that item, and the customer then asking a short
  follow-up question using the word "it." Annotations point out that when the
  customer sends this follow-up, the app sends Claude all three
  messages together, not just the new one. A second annotation notes that
  because of this, Claude's reply correctly understands what "it" refers to.
  The widget illustrates why an app must resend the full message history with
  each new turn so Claude can track context like pronouns across a
  conversation.
</Copy>
<Copy k="widget.summary">
  Diagram: a sample chat with a shop's returns app shows a customer asking a
  follow-up question with a pronoun, annotated to show the app sending Claude
  the whole conversation so Claude knows what the pronoun refers to.
</Copy>
`;export{e as default};