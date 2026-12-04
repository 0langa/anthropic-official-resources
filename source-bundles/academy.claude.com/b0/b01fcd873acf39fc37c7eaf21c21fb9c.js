var e=`---
kind: widget-copy
---

{/* A one-page design a seller sends to a customer, written for the customer's
    CFO. "You" and "your" are the customer, Northfell. "We" is the seller,
    Ledgerline. {northfell} and {seller} are company names and stay as written.
    {few} is the text of heading.few, drawn in green. {label} is the text of
    next.label, in bold. Keep the figures as they are. Translate only the text
    between the tags. */}

<Copy k="title">Northfell pilot one-pager</Copy>
<Copy k="artboard">Pilot results · US Letter</Copy>
<Copy k="kicker">Pilot results for {northfell}</Copy>
<Copy k="heading">
  Your accounts payable team now reviews {few}, down from 42
</Copy>
<Copy k="heading.few">6 invoices in 100</Copy>
<Copy k="sub">
  Pilot weeks 1 to 6: 18,420 supplier invoices at Reno and Tacoma.
</Copy>

<Copy k="proof1.value">94%</Copy>
<Copy k="proof1.label">matched to purchase orders with no manual review</Copy>
<Copy k="proof1.note">Before the pilot: 58%</Copy>
<Copy k="proof2.value">1.9 days</Copy>
<Copy k="proof2.label">median time from receipt to approval</Copy>
<Copy k="proof2.note">Before the pilot: 6.4 days</Copy>
<Copy k="proof3.value">$86,400</Copy>
<Copy k="proof3.label">held before payment as duplicate or over-billed</Copy>
<Copy k="proof3.note">41 invoices in six weeks</Copy>

<Copy k="plan.heading">Plan to a decision</Copy>
<Copy k="plan.row1.date">Oct 13</Copy>
<Copy k="plan.row1.step">The pilot closes and we review results</Copy>
<Copy k="plan.row1.owner">Both teams</Copy>
<Copy k="plan.row2.date">Oct 20</Copy>
<Copy k="plan.row2.step">We return your security questionnaire</Copy>
<Copy k="plan.row2.owner">{seller}</Copy>
<Copy k="plan.row3.date">Oct 30</Copy>
<Copy k="plan.row3.step">The agreement is ready for signature</Copy>
<Copy k="plan.row3.owner">Both legal teams</Copy>

<Copy k="next">
  {label} join the results review on October 13, where we go through these
  numbers with your accounts payable team.
</Copy>
<Copy k="next.label">Next step:</Copy>
<Copy k="contact">Account Executive</Copy>
<Copy k="sources">
  Sources: {northfell} pilot report of September 26, and the controller’s email
  of September 22.
</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: b70ab63f188a9898 */}
<Copy k="widget.description">
  Mockup: a one-page, letter-sized customer leave-behind built from a sales
  pilot, designed for a CFO who wasn't in the meetings. It opens with a
  headline stating the pilot's outcome, then shows three results, two of them
  as before-and-after figures, with a short note on each, covering matching
  accuracy, processing speed, and amounts held for review. Below that sits a
  dated plan toward a decision, each step paired with who owns it, then a
  named next step and the account executive's contact details. A footer cites
  the pilot report and a customer email as sources. It teaches how to turn
  internal pipeline and meeting detail into an external-facing summary that
  states only customer-safe facts with their sources, for a reader who needs
  the outcome, not the process.
</Copy>
<Copy k="widget.summary">
  Mockup: a one-page customer leave-behind built from a sales pilot, with a
  headline outcome, three pilot results, a dated plan with owners,
  and a contact, all sourced. It teaches how to turn internal pipeline details
  into a customer-safe summary.
</Copy>
`;export{e as default};