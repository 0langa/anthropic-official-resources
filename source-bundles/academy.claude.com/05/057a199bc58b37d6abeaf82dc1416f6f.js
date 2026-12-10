var e=`---
kind: widget-copy
---

{/* A Claude dashboard of one cost center's budget against actuals, built on
    connected ledger data. The figures are in the .tsx. The fiscal year, FY26,
    runs from July to June, so March is its ninth month. "To confirm" matches
    the same words in the doc and the slides. Owners are job roles. {rows} and
    {months} are lists of names and values, for screen readers. Translate only
    the text between the tags. */}

<Copy k="title">Commercial operations: budget vs. actuals</Copy>
<Copy k="updated">Updated 12m ago</Copy>

<Copy k="filter1">Cost center 410</Copy>
<Copy k="filter2">March 2026</Copy>
<Copy k="filter3">Over 10% or $10,000</Copy>

<Copy k="kpi.actual">Actual</Copy>
<Copy k="kpi.actual.note">+$125,800 vs. Feb</Copy>
<Copy k="kpi.budget">Budget</Copy>
<Copy k="kpi.budget.note">Same as February</Copy>
<Copy k="kpi.over">Over budget</Copy>
<Copy k="kpi.over.delta">15.2%</Copy>
<Copy k="kpi.over.note">of budget</Copy>
<Copy k="kpi.year">FY26 to date</Copy>
<Copy k="kpi.year.delta">1.5%</Copy>
<Copy k="kpi.year.note">of budget</Copy>

<Copy k="lines.title">Variance to budget by line, March</Copy>
<Copy k="lines.takeaway">
  Four of seven lines cross the threshold, and they are $121,000 over.
</Copy>
<Copy k="lines.threshold">$10,000</Copy>
<Copy k="lines.label">Bar chart of variance to budget by line: {rows}.</Copy>
<Copy k="line.travel">Travel</Copy>
<Copy k="line.insurance">Insurance</Copy>
<Copy k="line.contractors">Contractors</Copy>
<Copy k="line.events">Events</Copy>
<Copy k="line.facilities">Facilities</Copy>
<Copy k="line.software">Software</Copy>
<Copy k="line.salaries">Salaries and benefits</Copy>

<Copy k="trend.title">Actual against budget by month, $K</Copy>
<Copy k="trend.takeaway">
  The year was $14,500 under budget through February. March put it over.
</Copy>
<Copy k="trend.label">
  Line chart of actual and budget by month, in thousands of dollars: {months}.
</Copy>
<Copy k="trend.point">{month}: actual {actual}, budget {budget}</Copy>
<Copy k="trend.actual">Actual</Copy>
<Copy k="trend.budget">Budget</Copy>
<Copy k="month1">Jul</Copy>
<Copy k="month2">Aug</Copy>
<Copy k="month3">Sep</Copy>
<Copy k="month4">Oct</Copy>
<Copy k="month5">Nov</Copy>
<Copy k="month6">Dec</Copy>
<Copy k="month7">Jan</Copy>
<Copy k="month8">Feb</Copy>
<Copy k="month9">Mar</Copy>

<Copy k="table.title">Lines over the threshold</Copy>
<Copy k="col1">Line and what posted</Copy>
<Copy k="col2">Budget</Copy>
<Copy k="col3">Actual</Copy>
<Copy k="col4">Variance</Copy>
<Copy k="col5">Status</Copy>
<Copy k="col6">Budget owner</Copy>
<Copy k="status">To confirm</Copy>
<Copy k="travel.posted">Hotels and flights, March 12 to 14</Copy>
<Copy k="travel.owner">Head of sales</Copy>
<Copy k="insurance.posted">Annual premium posted in full</Copy>
<Copy k="insurance.owner">Controller</Copy>
<Copy k="contractors.posted">Three agency invoices, two dated February</Copy>
<Copy k="contractors.owner">Operations lead</Copy>
<Copy k="events.posted">Venue deposit, May customer summit</Copy>
<Copy k="events.owner">Events lead</Copy>

{/* Written from this widget's copy or code by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy or code. described-from: ac7ee75a5e96b436 */}
<Copy k="widget.description">
  Simulation: a Claude-built dashboard presenting a cost center's monthly
  budget against actuals through a recent close, filtered by cost center,
  month, and a materiality threshold defined as variance over 10% or a dollar
  amount. It shows key totals (actual, budget, amount over budget, and
  fiscal-year-to-date position), a bar chart comparing variance to budget
  across expense lines with threshold markers, a trend line of actual versus
  budget by month showing the year moving from under to over budget, and a
  table listing only lines that cross the threshold, each with budget, actual,
  variance, status, and an owner to confirm. It teaches how a dashboard
  surfaces material variances needing explanation and ownership, built from
  connected ledger data so the numbers stay current as the team checks them
  through the close.
</Copy>
<Copy k="widget.summary">
  Simulation: a Claude-built dashboard shows a cost center's monthly budget
  against actuals, with key totals, a variance-by-line chart, and a trend
  line, flagging only lines that cross a materiality threshold for owner
  confirmation.
</Copy>
`;export{e as default};