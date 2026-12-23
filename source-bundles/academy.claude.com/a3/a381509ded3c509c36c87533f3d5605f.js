var e=`---
kind: widget-copy
---

<Copy k="aria">Add or remove the tags and read the reply</Copy>
<Copy k="tags">Add tags</Copy>
<Copy k="swap">Swap the policies</Copy>
<Copy k="prompt">The prompt your app sends</Copy>
<Copy k="reply">The text Claude returns</Copy>
<Copy k="says.plain">No tags: Claude assumed which policy was new and sent two summaries.</Copy>
<Copy k="says.plainSwapped">No tags, policies swapped: Claude said it wasn't sure which policy was new and sent two summaries.</Copy>
<Copy k="says.tagged">Tags: Claude sent one summary of the new policy.</Copy>
<Copy k="says.taggedSwapped">Tags, policies swapped: Claude sent one summary of the new policy.</Copy>
<Copy k="key.guess">Claude's assumptions or uncertainty</Copy>
<Copy k="key.note">Additional note</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: ed8fd0e1b27ad2c9 */}
<Copy k="widget.description">
  Explorer: this widget shows a shop's returns-policy prompt beside one reply
  from Claude. The learner adds or removes XML tags around the
  instructions and the two policies, and swaps the order of the policies. In the
  replies shown without tags, Claude assumed or was unsure which policy was new
  and sent two summaries. With named tags, it sent one summary of the new
  policy, whichever policy came first. The aim is to see that named tags help
  Claude tell the parts apart.
</Copy>
<Copy k="widget.summary">
  Explorer: add or remove the tags in a returns-policy prompt, swap its two
  policies, and read Claude's reply to each version.
</Copy>
`;export{e as default};