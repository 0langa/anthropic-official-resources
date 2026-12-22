var e=`---
kind: widget-copy
---

{/* Learner-facing copy for ChooseTheMargin.tsx (see academy-web
    src/components/mdx/WidgetCopy.tsx). Keys are machine identifiers:
    translate ONLY the text between the tags. \`{name}\` tokens are runtime
    placeholders and must survive verbatim. Field names are product syntax
    and stay in the widget. */}

<Copy k="aria">An AI agent's requests growing toward the context window</Copy>
<Copy k="aria.chart">One column for each request. The next request would be {n} tokens. The context window is {window} tokens.</Copy>
<Copy k="scene">Your AI agent has already sent five requests. The last solid column is the total from the last response: input_tokens plus output_tokens. The dotted column is the next request.</Copy>
<Copy k="window">Context window {n}</Copy>
<Copy k="mark.limit">Your limit</Copy>
<Copy k="mark.summary">Request for the summary</Copy>
<Copy k="mark.next">Next request</Copy>
<Copy k="reply">Each column is one request. In this example, each reply from Claude adds {n} tokens.</Copy>
<Copy k="limit">Your limit</Copy>
<Copy k="result">Next tool result</Copy>
<Copy k="tokens">{n} tokens</Copy>
<Copy k="send">Send the tool result</Copy>
<Copy k="summarize">Ask for a summary</Copy>
<Copy k="startOver">Start over</Copy>
<Copy k="line.under">The total so far is {sum} tokens, under your limit.</Copy>
<Copy k="line.over">The total is {sum} tokens, past your limit. So ask for a summary. The request for the summary also includes the next tool result.</Copy>
<Copy k="line.swapped">The request for the summary was {sent} tokens, so it fit in the context window. The summary replaces the old messages, so the total drops to {sum} tokens in this example.</Copy>
<Copy k="line.failed">That request was {sent} tokens. That's more than the context window, so the API returned an error.</Copy>
<Copy k="line.tooLate">The request for the summary was {sent} tokens. That's more than the context window, so the API returned an error. Claude has to read the whole conversation to summarize it, so set your limit lower.</Copy>

{/* Written from this widget's copy or code by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy or code. described-from: ec323575cf38843f */}
<Copy k="widget.description">
  Simulation: a chart shows an AI agent's requests growing toward the context
  window, with one column for each request. The learner sets a token limit and
  the size of the next tool result, then sends requests. Once the total passes
  the limit, the learner asks for a summary. If the request for the summary
  fits in the context window, the summary replaces the old messages and the
  total drops. If any request is larger than the context window, the API
  returns an error. The simulation teaches why the limit for compaction needs
  to be well below the context window: Claude has to read the whole
  conversation to summarize it.
</Copy>
<Copy k="widget.summary">
  Simulation: set a token limit for when to ask for a summary, then send tool
  results and watch an AI agent's requests grow. See why your limit needs to
  be well below the context window.
</Copy>
`;export{e as default};