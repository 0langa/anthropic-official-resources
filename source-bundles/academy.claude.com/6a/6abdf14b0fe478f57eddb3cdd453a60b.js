var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* What each part of the code does, in the order of the code. Text between backticks is code: keep it as it is. */}

<Copy k="code">The ask function. Click a part of the code to see what it does.</Copy>
<Copy k="copyCode">Copy code</Copy>
<Copy k="part1">The app calls \`ask\` whenever a customer writes a message. The \`history\` list contains the earlier messages, and \`new_message\` is what the customer just wrote.</Copy>
<Copy k="part2">The Claude API needs to know who wrote each message. The \`role\` is \`user\` for the customer and \`assistant\` for Claude.</Copy>
<Copy k="part3">This call sends everything to Claude. The \`model\` value picks which Claude model replies, and \`max_tokens\` limits how much Claude can think and write.</Copy>
<Copy k="part4">The system prompt gives Claude instructions for the whole conversation, such as the shop's rules for returns. In your own app, set \`SYSTEM_PROMPT\` to your own instructions.</Copy>
<Copy k="part5">Here's where the app sends Claude the whole conversation: every message in \`history\`, plus the new message at the end.</Copy>
<Copy k="part6">Claude sometimes declines to answer a message for safety reasons. The app leaves that message out of the list, because otherwise Claude would decline later messages too.</Copy>
<Copy k="part7">After Claude replies, the app adds the new message and Claude's reply to the list. Next time, the app sends Claude the longer list.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: bd3aa55a0e59d0ad */}
<Copy k="widget.description">
  Explorer: this widget shows a Python function named ask that sends Claude a
  whole conversation history with each new message, letting a learner select
  each part of the code to reveal an explanation below. It covers how the
  function takes a history list and a new message, formats the new message
  with a role, calls the Claude API with a model and max_tokens limit,
  includes a system prompt with instructions, sends history plus the new
  message together, handles cases where Claude declines to answer for safety
  reasons, and finally appends the new message and Claude's reply back onto
  the list so future calls send an updated, longer history.
</Copy>
<Copy k="widget.summary">
  Explorer: this widget shows a Python ask function that sends Claude a whole
  conversation; selecting each part reveals an explanation of how it builds
  history, calls the API, and saves Claude's reply for future messages.
</Copy>
`;export{e as default};