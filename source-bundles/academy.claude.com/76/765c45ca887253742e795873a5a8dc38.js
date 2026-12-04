var e=`---
kind: widget-copy
---

{/* A short film of the launch graphics after the design is shared. The brand
    lead comments on a headline, and the reader, who owns the design, asks
    Claude in the thread to change it. Keep the
    title the same as in FirstResult.copy.mdx. Claude replaces headline.first
    (in _shared.copy.mdx) with headline.approved, and the reply quotes
    headline.approved, so keep the two the same. approved-lines.md is a file
    name and stays as written. "Send to Claude" should match the
    localized Claude product where one exists. Translate only the text between
    the tags. */}

<Copy k="title">Fall release launch graphics</Copy>

<Copy k="headline.approved">
  Five days of shadowing, done in one afternoon.
</Copy>

<Copy k="comment">This headline isn’t one of our approved lines.</Copy>
<Copy k="ask">
  Use the closest one from approved-lines.md on all three sizes.
</Copy>
<Copy k="reply">
  Done on all three sizes. I used line 5 of approved-lines.md: “Five days of
  shadowing, done in one afternoon.” It fits on two lines at the same size, so
  nothing else moved.
</Copy>
<Copy k="closing">
  Let’s post the square first, on Tuesday. The wide image can wait for the paid
  campaign.
</Copy>

<Copy k="step1">Share</Copy>
<Copy k="step2">Comment</Copy>
<Copy k="step3">You ask Claude</Copy>
<Copy k="step4">Claude edits</Copy>
<Copy k="step5">Team comment</Copy>

<Copy k="caption1">You share the design with your team, starting with the brand lead.</Copy>
<Copy k="caption2">
  The brand lead leaves a comment on the headline of the square.
</Copy>
<Copy k="caption3">
  You reply with Send to Claude checked, and ask Claude for the closest approved
  line.
</Copy>
<Copy k="caption4">
  Claude changes the headline on all three artboards and replies in the thread.
</Copy>
<Copy k="caption5">
  The growth lead adds a comment for the team, which is not sent to Claude.
</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 27f27549fa874365 */}
<Copy k="widget.description">
  Film: a Claude-made design with three artboards is shared with a brand lead
  and a growth lead, and the three work on it together inside Claude. The
  brand lead leaves a comment flagging that a headline isn't an approved line.
  The user replies with "Send to Claude" checked, asking for the closest
  approved line on all three artboards. Claude updates the headline across all
  three artboards and replies in the thread, and the growth lead adds a
  team-only comment about sequencing the posts, which isn't sent to Claude. It
  shows how teammates and Claude can review, comment on, and revise a shared
  design together, and how a comment reaches Claude only when explicitly sent
  to it.
</Copy>
<Copy k="widget.summary">
  Film: the user shares a Claude design with a brand lead and growth lead, who
  comment on it inside Claude alongside the user. It shows how a flagged
  comment, once sent to Claude, prompts a revision across all artboards, while
  other comments stay team-only.
</Copy>
`;export{e as default};