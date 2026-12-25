var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

<Copy k="title">Choose an example</Copy>
<Copy k="again">Select any part to see it again.</Copy>
<Copy k="searched">Searched the web</Copy>
<Copy k="quote">“{words}”</Copy>
<Copy k="from.name">What Claude works from</Copy>
<Copy k="from.text">What it already knows, what you bring, and what it looks up</Copy>
<Copy k="thinks.name">How Claude thinks</Copy>
<Copy k="makes.name">What Claude produces</Copy>
<Copy k="makes.text">Real work in the format you need</Copy>
<Copy k="plan.name">Next year’s plan</Copy>
<Copy k="plan.file1">Next year’s plan</Copy>
<Copy k="plan.file2">Sales</Copy>
<Copy k="plan.file3">Van quote</Copy>
<Copy k="plan.ask">Can you play out three versions of next year, so we can see if our plan holds up?</Copy>
<Copy k="plan.thinks">It reasons through challenging problems with you</Copy>
<Copy k="plan.says">If it’s a slow year, buying the van in May leaves you short. August or later works in all three versions.</Copy>
<Copy k="plan.title">Three versions of next year</Copy>
<Copy k="plan.kind">Data</Copy>
<Copy k="plan.van">Buy the van in</Copy>
<Copy k="plan.may">May</Copy>
<Copy k="plan.august">August</Copy>
<Copy k="plan.november">November</Copy>
<Copy k="plan.busy">Busy</Copy>
<Copy k="plan.steady">Steady</Copy>
<Copy k="plan.slow">Slow</Copy>
<Copy k="plan.works">Works</Copy>
<Copy k="plan.short">Runs short</Copy>
<Copy k="sales.name">Sales that match</Copy>
<Copy k="sales.file1">Register</Copy>
<Copy k="sales.file2">Card payments</Copy>
<Copy k="sales.file3">Bank</Copy>
<Copy k="sales.ask">Can you help me reconcile these? The totals don’t match.</Copy>
<Copy k="sales.thinks">It plans its own steps</Copy>
<Copy k="sales.says">I lined them up by day, found the one that didn’t match, and checked for bank holidays. Monday’s deposit is on its way.</Copy>
<Copy k="sales.title">Sales, reconciled</Copy>
<Copy k="sales.kind">Spreadsheet</Copy>
<Copy k="sales.column1">Day</Copy>
<Copy k="sales.column2">Register</Copy>
<Copy k="sales.column3">Cards</Copy>
<Copy k="sales.column4">Bank</Copy>
<Copy k="sales.day1">Tue</Copy>
<Copy k="sales.day2">Wed</Copy>
<Copy k="sales.day3">Thu</Copy>
<Copy k="sales.day4">Fri</Copy>
<Copy k="sales.day5">Sat</Copy>
<Copy k="sales.day6">Sun</Copy>
<Copy k="sales.day7">Mon</Copy>
<Copy k="sales.total">Total</Copy>
<Copy k="sales.status">Status</Copy>
<Copy k="sales.match">They match</Copy>
<Copy k="sales.late">On its way</Copy>
<Copy k="calls.name">Practice calls</Copy>
<Copy k="calls.file1">May 4 transcript</Copy>
<Copy k="calls.file2">May 6 transcript</Copy>
<Copy k="calls.file3">Refund policy</Copy>
<Copy k="calls.ask">Can you build a simulation where new hires can practice challenging customer calls?</Copy>
<Copy k="calls.thinks">It works out what you’re after</Copy>
<Copy k="calls.says">They’re new, so the caller reacts to what they say. They can see what helps before they take a real call.</Copy>
<Copy k="calls.title">Practice calls</Copy>
<Copy k="calls.kind">Interactive prototype</Copy>
<Copy k="calls.hold.says">I’ve been on hold for 40 minutes!</Copy>
<Copy k="calls.hold.reply1">I’m so sorry. What happened?</Copy>
<Copy k="calls.hold.reply2">What’s your order number?</Copy>
<Copy k="calls.table.says">My new table came with three legs.</Copy>
<Copy k="calls.table.reply1">I’ll send the fourth one today.</Copy>
<Copy k="calls.table.reply2">What’s your order number?</Copy>
<Copy k="calls.twice.says">I’ve already given it to you. Twice!</Copy>
<Copy k="calls.twice.reply1">I’m sorry. I have it here.</Copy>
<Copy k="calls.twice.reply2">Please hold.</Copy>
<Copy k="calls.thanks.says">Oh! Thank you so much.</Copy>
<Copy k="calls.thanks.reply1">Take another call</Copy>
<Copy k="aria.examples">Examples</Copy>
<Copy k="aria.chat">A conversation with Claude</Copy>
<Copy k="aria.parts">How Claude works</Copy>

{/* Written from this widget's copy or code by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy or code. described-from: 6fc52fd46c4f1db2 */}
<Copy k="widget.description">
  Explorer: learners choose one of three example requests to Claude, such as
  stress-testing a plan, reconciling mismatched figures, or building a
  practice-call simulation, then watch a short animation showing the request
  play out. Each plays through three stages: what Claude works from (its own
  knowledge, what the user provides, and what it looks up), how Claude thinks
  (working out the underlying goal, planning its own steps, or reasoning
  through trade-offs), and what Claude produces (a finished set of charts,
  spreadsheet, or interactive prototype). Learners can revisit any stage
  afterward to see it again. The goal is to show that a request to Claude
  moves through these three stages to reach a usable, editable result, not
  just a single reply.
</Copy>
<Copy k="widget.summary">
  Explorer: choose one of three example requests to Claude, then watch an
  animation of it moving through what Claude works from, how it thinks, and
  what it produces, revisiting any stage afterward.
</Copy>
`;export{e as default};