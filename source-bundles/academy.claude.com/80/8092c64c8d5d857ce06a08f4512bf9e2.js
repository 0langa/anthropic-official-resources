var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* A diagram with three boxes: the organization limit sits above the group limit, and the individual limit takes priority over the group limit. */}

<Copy k="caption">The organization limit is a monthly cap for everyone and sits above group limits. A group limit applies to each member separately. An individual limit caps one person, takes priority over the group limit, and is best kept for exceptions.</Copy>
<Copy k="organization.title">Organization limit</Copy>
<Copy k="organization.body1">Optional monthly cap for everyone.</Copy>
<Copy k="organization.body2">At this limit, every member's new requests are blocked.</Copy>
<Copy k="above">sits above</Copy>
<Copy k="group.title">Group limit</Copy>
<Copy k="group.body1">Applies to each member separately.</Copy>
<Copy k="group.body2">Not a shared budget.</Copy>
<Copy k="priority">takes priority over</Copy>
<Copy k="individual.title">Individual limit</Copy>
<Copy k="individual.body1">A monthly cap for one person.</Copy>
<Copy k="individual.body2">Keep it for exceptions.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 66d99cd81efb6dd9 */}
<Copy k="widget.description">
  Diagram: three connected boxes show how an organization's three spend limits
  relate. The organization limit is an optional monthly cap for everyone, and
  it sits above the group limit. Once the organization reaches it, every
  member's new requests are blocked. The group limit applies to each member of
  a group separately and isn't a shared budget. The individual limit is a
  monthly cap for one person, takes priority over the group limit, and is best
  kept for exceptions. The goal is to teach Owners how the three limits fit
  together.
</Copy>
<Copy k="widget.summary">
  Diagram: three connected boxes show how organization, group, and individual
  spend limits relate, with the organization limit capping everyone and the
  individual limit overriding the group limit for one person.
</Copy>
`;export{e as default};