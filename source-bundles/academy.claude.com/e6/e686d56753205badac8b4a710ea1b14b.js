var e=`---
kind: widget-copy
---

{/* The words on a fictional company's launch graphics, which both embeds in
    this folder draw. {product} and {customer} are names: they stay as written.
    stat.*.number is set very large, next to its unit and label, so keep all
    three short. Translate only the text between the tags. */}

<Copy k="board.square">LinkedIn square, 1200 × 1200</Copy>
<Copy k="board.wide">LinkedIn wide, 1200 × 628</Copy>
<Copy k="board.page">Sales one-pager, US Letter</Copy>

<Copy k="headline.first">A week of shadowing, now one afternoon.</Copy>

<Copy k="brand.eyebrow">Customer story</Copy>
<Copy k="brand.story">Customer story: {customer}</Copy>
<Copy k="brand.quote">
  “Our new hires used to shadow someone for a week before they touched a live
  shipment. Now it’s one afternoon.”
</Copy>
<Copy k="brand.role">Operations manager, {customer}</Copy>
<Copy k="brand.line">{product} gets a new hire working in one afternoon.</Copy>

<Copy k="stat.before.value">5 days</Copy>
<Copy k="stat.before.number">5</Copy>
<Copy k="stat.before.unit">days</Copy>
<Copy k="stat.before.label">Shadowing before</Copy>
<Copy k="stat.after.value">1 afternoon</Copy>
<Copy k="stat.after.number">1</Copy>
<Copy k="stat.after.unit">afternoon</Copy>
<Copy k="stat.after.label">Shadowing now</Copy>

<Copy k="page.gap">{customer} logo goes here</Copy>
<Copy k="page.how">How {customer} set it up</Copy>
<Copy k="page.step1">Role checklists came from the team’s own SOP folder.</Copy>
<Copy k="page.step2">Managers sign off each checklist step in the app.</Copy>
<Copy k="page.step3">It runs alongside the HR system already in place.</Copy>
<Copy k="page.cta">Book a 20-minute walkthrough</Copy>
`;export{e as default};