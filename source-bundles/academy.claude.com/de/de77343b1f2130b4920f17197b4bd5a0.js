var e=`---
kind: widget-copy
---

{/* Slide 3 of a territory review deck, shown in ReviewDeck.tsx and in the
    WorkTogether.tsx film. It shows open sales pipeline against the quarter's
    plan, by sales stage, then the four largest deals. In the film Claude
    replaces each *.from text with its *.to text, which adds the stage-weighted
    figure, so keep each pair the same apart from that addition. {plan} is the
    text of slide.heading.from or slide.heading.to. {br} is a line break. {day}
    is the day of the month. {report} is a report name and stays as
    written. Commit and upside are forecast categories in a
    CRM. Translate only the text between the tags. */}

<Copy k="slide.kicker">Q4 coverage</Copy>
<Copy k="slide.heading">Q4 pipeline is {plan}{br}and two deals are 51% of it</Copy>
<Copy k="slide.heading.from">3.2x plan,</Copy>
<Copy k="slide.heading.to">3.2x plan (1.4x weighted),</Copy>

<Copy k="slide.stage.negotiation">Negotiation</Copy>
<Copy k="slide.stage.proposal">Proposal</Copy>
<Copy k="slide.stage.evaluation">Evaluation</Copy>
<Copy k="slide.stage.discovery">Discovery</Copy>
<Copy k="slide.rest">Seven smaller deals</Copy>
<Copy k="slide.plan">Q4 plan $425K</Copy>
<Copy k="slide.total.from">Open pipeline $1,360K</Copy>
<Copy k="slide.total.to">Open pipeline $1,360K, weighted $601K</Copy>

<Copy k="slide.head1">Account</Copy>
<Copy k="slide.head2">Stage</Copy>
<Copy k="slide.head3">Amount</Copy>
<Copy k="slide.head4">Next step</Copy>
<Copy k="slide.head5">Risk</Copy>
<Copy k="slide.corvale.next">Security review ends Oct {day}</Copy>
<Copy k="slide.northfell.next">Pilot results review, Oct 13</Copy>
<Copy k="slide.pinecrest.next">None booked. Commit in Q2, now upside</Copy>
<Copy k="slide.bramwell.next">Technical workshop, Oct 21</Copy>
<Copy k="slide.risk.ok">On track</Copy>
<Copy k="slide.risk.watch">Watch</Copy>
<Copy k="slide.risk.risk">At risk</Copy>

<Copy k="slide.source.from">Source: Salesforce {report}, pulled Sep 30. Plan: Q2 deck</Copy>
<Copy k="slide.source.to">
  Source: Salesforce {report}, pulled Sep 30. Plan: Q2 deck. Weights: stage definitions
</Copy>
`;export{e as default};