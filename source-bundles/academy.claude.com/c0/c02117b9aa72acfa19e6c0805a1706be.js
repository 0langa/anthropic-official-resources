var e=`---
kind: widget-copy
---

{/* Learner-facing copy for CacheMarker.tsx (see academy-web
    src/components/mdx/WidgetCopy.tsx). Keys are machine identifiers:
    translate ONLY the text between the tags. \`{name}\` tokens are runtime
    placeholders and must survive verbatim. Field names (cache_control and
    the two usage fields) are product syntax and stay in the widget. */}

<Copy k="task">Add {marker} to any block.</Copy>
<Copy k="prefix">Prefix</Copy>
<Copy k="part.system">System prompt</Copy>
<Copy k="part.user">User message</Copy>
<Copy k="block.job">Instructions</Copy>
<Copy k="block.policy">Returns policy</Copy>
<Copy k="block.customer">Customer's name and orders</Copy>
<Copy k="block.question">Customer's question</Copy>
<Copy k="changes">changes</Copy>
<Copy k="long">long enough to cache</Copy>

<Copy k="move.down">Move name and orders</Copy>
<Copy k="move.up">Move name and orders</Copy>
<Copy k="aria.move.down">Move the customer's name and orders down, into the user message</Copy>
<Copy k="aria.move.up">Move the customer's name and orders up, to the top of the system prompt</Copy>

<Copy k="result.read">
  The prefix is the same in both requests, so the second request reads it from the cache.
</Copy>
<Copy k="result.customer">
  The second request is for a different customer, whose name and orders are inside the prefix. So the second request writes a new prefix to the cache instead of reading the old one.
</Copy>
<Copy k="result.question">
  The customer's question is inside the prefix and changes with every request. So the second request writes a new prefix to the cache instead of reading the old one.
</Copy>
<Copy k="result.short">
  This prefix is shorter than the minimum length, so nothing is cached.
</Copy>
<Copy k="aria.prefix">The prefix includes {blocks}.</Copy>

<Copy k="usage.caption">The usage field for two requests in a row, for two different customers, starting with an empty cache</Copy>
<Copy k="usage.counted">Field in usage</Copy>
<Copy k="usage.first">First request</Copy>
<Copy k="usage.second">Second request</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 6cc5ab291f763533 */}
<Copy k="widget.description">
  Simulation: a customer support request has four blocks: instructions, a
  returns policy, the customer's name and orders, and the customer's question.
  The learner adds the cache_control marker to any block, and moves the name
  and orders between the system prompt and the user message. The simulation
  shows the prefix, which is everything up to and including the marked block.
  A table shows cache_creation_input_tokens and cache_read_input_tokens for
  two requests in a row, for two different customers. The second request reads
  from the cache only if the prefix is the same in both requests and is long
  enough to cache. So text that changes between requests belongs after the
  marker.
</Copy>
<Copy k="widget.summary">
  Simulation: choose which block gets the cache_control marker, and where a
  customer's name and orders go in the request. Then see whether a second
  request, for a different customer, reads the prefix from the cache.
</Copy>
`;export{e as default};