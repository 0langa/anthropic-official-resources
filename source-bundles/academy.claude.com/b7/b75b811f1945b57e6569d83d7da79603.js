var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* Three ways to edit a welcome guide for visitors to an office. */}

<Copy k="page.title">Welcome</Copy>
<Copy k="page.parking">Parking</Copy>
<Copy k="page.reception">Reception</Copy>
<Copy k="page.hours">8:00 to {close}</Copy>
<Copy k="page.close">5:00</Copy>
<Copy k="page.newClose">4:00</Copy>
<Copy k="page.wifi">Wi-Fi</Copy>
<Copy k="ask.name">Ask in the conversation</Copy>
<Copy k="ask.why">Claude can carry the change through each section.</Copy>
<Copy k="ask.say">“Reorganize this in the order a visitor needs it.”</Copy>
<Copy k="comment.name">Leave Claude a comment</Copy>
<Copy k="comment.why">The comment marks exactly where you mean.</Copy>
<Copy k="comment.say">“Turn this into numbered steps.”</Copy>
<Copy k="self.name">Edit it yourself</Copy>
<Copy k="self.why">You skip describing the change.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: f3cb2f5ea3ff952c */}
<Copy k="widget.description">
  Diagram: Three side-by-side versions of the same sample artifact, a short
  welcome guide for office visitors, each showing a different way to make an
  edit. One version shows asking Claude in conversation to reorganize the
  sections, with Claude carrying the change through each part. Another shows
  leaving Claude a comment pinned to a specific spot, asking it to turn a
  section into numbered steps, so the request is precisely located. The third
  shows editing the text directly yourself, such as changing a listed time,
  skipping the need to describe the change at all. Together they teach that
  the right editing method depends on the size and nature of the change you
  want to make to an artifact.
</Copy>
<Copy k="widget.summary">
  Diagram: Three versions of a sample welcome guide show different ways to
  edit an artifact, asking Claude in conversation, leaving a comment,
  or editing text directly, teaching that the method depends on the change's
  size.
</Copy>
`;export{e as default};