var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* Each story is a message to Claude Duet, then the notification it sends later. A "part" labels a line of the message. */}

<Copy k="examples">Four example prompts</Copy>
<Copy k="copyAndTry">Copy and try it</Copy>
<Copy k="duet">Claude Duet</Copy>
<Copy k="tonight">Tonight</Copy>
<Copy k="part.task">The task</Copy>
<Copy k="part.timing">Timing</Copy>
<Copy k="part.timedTask">Task and timing</Copy>
<Copy k="part.priority">Priority</Copy>
<Copy k="part.involvement">Your involvement</Copy>
<Copy k="story1.line1">Stay on top of my inbox.</Copy>
<Copy k="story1.line2">Draft replies to my routine emails each morning.</Copy>
<Copy k="story1.line3">Give me client emails to review first.</Copy>
<Copy k="story1.line4">Don’t send any until I approve.</Copy>
<Copy k="story1.when">The next morning</Copy>
<Copy k="story1.reply">I drafted 12 replies for you to review. Start with Sam, who needs a quote by noon. I used the rates you agreed on in May.</Copy>
<Copy k="story2.line1">Watch my email for the contract due Friday.</Copy>
<Copy k="story2.line2">Check twice a day until then.</Copy>
<Copy k="story2.line3">This is important, so remind me as soon as you see it.</Copy>
<Copy k="story2.line4">I’ll sign it myself.</Copy>
<Copy k="story2.when">Three days later</Copy>
<Copy k="story2.reply">The contract arrived, and it’s due tomorrow. Check page 4 before you sign, because the price went up by $2,000.</Copy>
<Copy k="story3.line1">Once all my work purchases have arrived, draft an expense report.</Copy>
<Copy k="story3.line2">Check once a day until then.</Copy>
<Copy k="story3.line3">It isn’t urgent.</Copy>
<Copy k="story3.line4">Tell me when it’s ready to submit.</Copy>
<Copy k="story3.when">Nine days later</Copy>
<Copy k="story3.reply">Your last order arrived, so the expense report is ready to submit. I found six receipts, and you’re owed $842.</Copy>
<Copy k="story4.line1">On days when my calendar isn’t full, send me an article or podcast on negotiating.</Copy>
<Copy k="story4.line2">Ask me how I’d apply it.</Copy>
<Copy k="story4.when">On a lighter day</Copy>
<Copy k="story4.reply">You meet your vendor tomorrow, so today’s article is about first offers. What price would you start with?</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: f3ec3ee044e1a910 */}
<Copy k="widget.description">
  Explorer: this widget presents four example prompts that a learner could
  send to Claude Duet, each built from labeled parts such as the task, its
  timing, its priority, and how much the person wants to stay involved (for
  instance, approving results before anything is sent). For each example, it
  shows a simulated phone notification arriving the next morning or days
  afterward, illustrating how Claude Duet reports back once the work is done.
  The four examples cover different everyday routines: staying on top of an
  inbox, watching for a time-sensitive document, compiling something once a
  condition is met, and sharing learning material on quieter days. The goal is
  to show how a single, well-specified prompt can let Claude Duet handle an
  ongoing routine on its own, checking in only with the relevant update.
</Copy>
<Copy k="widget.summary">
  Explorer: browse four example prompts to Claude Duet, each breaking down the
  task, timing, priority, and desired involvement, then see a simulated
  notification showing how Claude Duet reports back once the routine is
  handled.
</Copy>
`;export{e as default};