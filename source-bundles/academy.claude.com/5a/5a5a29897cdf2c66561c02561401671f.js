var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* Each answer adds a line to one message to Claude Duet.
    In "toward", {goal} is a goal's "phrase" or the reader's own words. */}

<Copy k="piece1.name">Your role</Copy>
<Copy k="piece1.question">What’s your role?</Copy>
<Copy k="piece2.name">Your goal</Copy>
<Copy k="piece2.question">What’s your goal?</Copy>
<Copy k="piece3.name">A routine</Copy>
<Copy k="piece3.question">Which routine would help most?</Copy>
<Copy k="piece4.name">Your updates</Copy>
<Copy k="piece4.question">How do you want updates?</Copy>
<Copy k="piece5.name">Something new</Copy>
<Copy k="piece5.question">What else could you ask for?</Copy>
<Copy k="choose">Choose what goes in your prompt</Copy>
<Copy k="chooseRole">Choose your role</Copy>
<Copy k="review">Edit any line, then copy your prompt</Copy>
<Copy k="finish">See my prompt</Copy>
<Copy k="back">Back</Copy>
<Copy k="toward">Help me {goal} by the end of next month. Draft a plan, check progress each morning, and if we’re behind, work out what to try next.</Copy>
<Copy k="towardDated">Help me {goal}. Draft a plan, check progress each morning, and if we’re behind, work out what to try next.</Copy>
<Copy k="once">{line} If I’ve already asked for any of this, don’t set it up twice.</Copy>
<Copy k="copied">Copied</Copy>
<Copy k="own.name">Write my own</Copy>
<Copy k="own.phrase">[goal]</Copy>
<Copy k="own.label">Your own goal</Copy>
<Copy k="own.placeholder">Help me…</Copy>
<Copy k="unsure.name">Not sure yet</Copy>
<Copy k="unsure.line">Help me choose a goal based on my recent work. Then draft a plan, check progress each morning, and if we’re behind, work out what to try next.</Copy>
<Copy k="update1.swap1.name">A timeline</Copy>
<Copy k="update1.swap1.line">Draw a timeline of what’s affected whenever a deadline changes. Ask me before you contact anyone.</Copy>
<Copy k="update1.swap2.name">A diagram</Copy>
<Copy k="update1.swap2.line">Draw a diagram of who’s waiting on what whenever work gets stuck. Ask me before you contact anyone.</Copy>
<Copy k="update2.swap1.name">Yes-or-no questions</Copy>
<Copy k="update2.swap1.line">From now on, write my project updates as yes-or-no questions. Ask me before you contact anyone.</Copy>
<Copy k="update2.swap2.name">A table</Copy>
<Copy k="update2.swap2.line">From now on, write my project updates as a table. Ask me before you contact anyone.</Copy>
<Copy k="update3.swap1.name">Alerts about risks</Copy>
<Copy k="update3.swap1.line">Put this goal first. If something’s at risk, notify me and take the first step. Ask me before you contact anyone.</Copy>
<Copy k="owner.name">Business owner</Copy>
<Copy k="owner.line">I run a business.</Copy>
<Copy k="owner.goal1.name">Find ten new customers</Copy>
<Copy k="owner.goal1.phrase">find ten new customers</Copy>
<Copy k="owner.goal2.name">Sell in five more shops</Copy>
<Copy k="owner.goal2.phrase">sell in five more shops</Copy>
<Copy k="owner.goal3.name">Get more repeat orders</Copy>
<Copy k="owner.goal3.phrase">get more repeat orders</Copy>
<Copy k="owner.goal4.name">Prepare for my busy season</Copy>
<Copy k="owner.goal4.phrase">prepare for my busy season</Copy>
<Copy k="owner.routine1">Stay on top of my inbox. Draft replies to my customers’ emails each morning. Give me order problems to review first. Don’t send any until I approve.</Copy>
<Copy k="owner.routine2">Watch my email for bills and renewals. Check each morning. Remind me three days before one is due. I’ll pay them myself.</Copy>
<Copy k="owner.routine3">Once unpaid invoices are a week late, draft reminders. Check each Monday, and start with the largest. Don’t send any until I approve.</Copy>
<Copy k="owner.routine4">On days when my calendar isn’t full, send me an article or podcast on pricing. Ask me how I’d apply it.</Copy>
<Copy k="sales.name">Salesperson</Copy>
<Copy k="sales.line">I work in sales.</Copy>
<Copy k="sales.goal1.name">Find three new clients</Copy>
<Copy k="sales.goal1.phrase">find three new clients</Copy>
<Copy k="sales.goal2.name">Close my five biggest deals</Copy>
<Copy k="sales.goal2.phrase">close my five biggest deals</Copy>
<Copy k="sales.goal3.name">Renew my top ten clients</Copy>
<Copy k="sales.goal3.phrase">renew my top ten clients</Copy>
<Copy k="sales.goal4.name">Book 20 sales calls</Copy>
<Copy k="sales.goal4.phrase">book 20 sales calls</Copy>
<Copy k="sales.routine1">Stay on top of my sales calls. Each morning, write a brief for that day’s calls. Start with my biggest deal. I’ll choose which questions to ask.</Copy>
<Copy k="sales.routine2">Watch for client contracts that end soon. Check each Monday. Remind me 60 days before one ends. I’ll call the client myself.</Copy>
<Copy k="sales.routine3">Once leads have gone three days without replying, draft follow-ups. Check each morning, and start with anyone who asked for a quote. Don’t send any until I approve.</Copy>
<Copy k="sales.routine4">On days when my calendar isn’t full, send me an article or podcast on negotiating. Ask me how I’d apply it.</Copy>
<Copy k="marketing.name">Marketer</Copy>
<Copy k="marketing.line">I work in marketing.</Copy>
<Copy k="marketing.goal1.name">Launch our new campaign</Copy>
<Copy k="marketing.goal1.phrase">launch our new campaign</Copy>
<Copy k="marketing.goal2.name">Get 200 event sign-ups</Copy>
<Copy k="marketing.goal2.phrase">get 200 event sign-ups</Copy>
<Copy k="marketing.goal3.name">Get 500 new subscribers</Copy>
<Copy k="marketing.goal3.phrase">get 500 new subscribers</Copy>
<Copy k="marketing.goal4.name">Launch in a new country</Copy>
<Copy k="marketing.goal4.phrase">launch in a new country</Copy>
<Copy k="marketing.routine1">Stay on top of my campaigns. Summarize how they’re doing each morning. Show me any drop in sign-ups first. Don’t change a budget until I approve.</Copy>
<Copy k="marketing.routine2">Watch for the approvals my campaign needs. Check each day until it launches. If one is late, remind me as soon as you see it. I’ll follow up myself.</Copy>
<Copy k="marketing.routine3">The day after each of my webinars, draft follow-ups to the attendees. Start with anyone who asked a question. Don’t send any until I approve.</Copy>
<Copy k="marketing.routine4">On days when my calendar isn’t full, send me an article or podcast on copywriting. Ask me how I’d apply it.</Copy>
<Copy k="product.name">Product manager</Copy>
<Copy k="product.line">I’m a product manager.</Copy>
<Copy k="product.goal1.name">Launch our new product</Copy>
<Copy k="product.goal1.phrase">launch our new product</Copy>
<Copy k="product.goal2.name">Decide what to build</Copy>
<Copy k="product.goal2.phrase">decide what to build</Copy>
<Copy k="product.goal3.name">Reduce cancellations</Copy>
<Copy k="product.goal3.phrase">reduce cancellations</Copy>
<Copy k="product.goal4.name">Fix our top three complaints</Copy>
<Copy k="product.goal4.phrase">fix our top three complaints</Copy>
<Copy k="product.routine1">Stay on top of new customer feedback. Group it by theme each morning. Show me complaints first. Don’t file any tickets until I approve.</Copy>
<Copy k="product.routine2">Watch for work that could delay my launch. Check each day until we launch. This is important, so tell me as soon as you see it. I’ll decide what to cut.</Copy>
<Copy k="product.routine3">Once a feature is released, draft replies to the people who requested it. Check each Friday, and start with the oldest request. Don’t send any until I approve.</Copy>
<Copy k="product.routine4">On days when my calendar isn’t full, send me an article or podcast on user research. Ask me how I’d apply it.</Copy>
<Copy k="engineering.name">Engineer</Copy>
<Copy k="engineering.line">I’m an engineer.</Copy>
<Copy k="engineering.goal1.name">Release our new feature</Copy>
<Copy k="engineering.goal1.phrase">release our new feature</Copy>
<Copy k="engineering.goal2.name">Fix our ten worst bugs</Copy>
<Copy k="engineering.goal2.phrase">fix our ten worst bugs</Copy>
<Copy k="engineering.goal3.name">Update our docs</Copy>
<Copy k="engineering.goal3.phrase">update our docs</Copy>
<Copy k="engineering.goal4.name">Learn a new codebase</Copy>
<Copy k="engineering.goal4.phrase">learn a new codebase</Copy>
<Copy k="engineering.routine1">Stay on top of new bug reports. Sort them and find duplicates each morning. Show me crashes first. Don’t close any until I approve.</Copy>
<Copy k="engineering.routine2">Watch for the code reviews my release needs. Check twice a day until we release. Remind me about the oldest first. I’ll merge the code myself.</Copy>
<Copy k="engineering.routine3">Once all my changes have merged, draft release notes. Check once a day until then. It isn’t urgent. Tell me when the draft is ready to review.</Copy>
<Copy k="engineering.routine4">On days when my calendar isn’t full, send me an article or podcast on system design. Ask me how I’d apply it.</Copy>
<Copy k="any.name">Something else</Copy>
<Copy k="any.line">Ask me about my role.</Copy>
<Copy k="any.goal1.name">Finish my biggest project</Copy>
<Copy k="any.goal1.phrase">finish my biggest project</Copy>
<Copy k="any.goal2.name">Find three new clients</Copy>
<Copy k="any.goal2.phrase">find three new clients</Copy>
<Copy k="any.goal3.name">Plan a team event</Copy>
<Copy k="any.goal3.phrase">plan a team event</Copy>
<Copy k="any.goal4.name">Get better at presenting</Copy>
<Copy k="any.goal4.phrase">get better at presenting</Copy>
<Copy k="any.routine1">Stay on top of my inbox. Draft replies to my routine emails each morning. Give me client emails to review first. Don’t send any until I approve.</Copy>
<Copy k="any.routine2">Watch my email for the contract due Friday. Check twice a day until then. This is important, so remind me as soon as you see it. I’ll sign it myself.</Copy>
<Copy k="any.routine3">Once all my work purchases have arrived, draft an expense report. Check once a day until then. It isn’t urgent. Tell me when it’s ready to submit.</Copy>
<Copy k="any.routine4">On days when my calendar isn’t full, send me an article or podcast on negotiating. Ask me how I’d apply it.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 3c1713e5f75647ea */}
<Copy k="widget.description">
  Exercise: this builder assembles a single prompt for Claude Duet, piece by
  piece, drawing on choices made earlier in the lesson. The learner selects a
  role, a goal, a routine worth automating, a preferred way to receive
  updates, and one new kind of request to add. Each choice contributes one
  line to a draft message, which the learner can then edit freely before
  copying it to use with Claude Duet. The goal is to show how a well-formed
  Duet prompt combines a role, a concrete goal with a timeframe, a recurring
  routine, communication preferences, and an open-ended ask, reinforcing the
  lesson's ideas about tailoring ongoing, semi-autonomous work to how the
  learner actually works.
</Copy>
<Copy k="widget.summary">
  Exercise: build a single Claude Duet prompt by choosing a role, goal,
  routine, update preference, and new request, then edit and copy the
  assembled lines, showing how these pieces combine into a tailored prompt.
</Copy>
`;export{e as default};