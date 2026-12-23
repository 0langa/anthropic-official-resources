var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* Three tips, each with a prompt and Claude Duet's reply. In a prompt, {pick} is a button that
    shows the "pick" phrase and {stop} is a period that is only copied. */}

<Copy k="stop">.</Copy>
<Copy k="tryIt">Try it with your preferences</Copy>
<Copy k="prompt">Your prompt</Copy>
<Copy k="reply">Reply from Claude Duet</Copy>
<Copy k="change">{pick}. Change this</Copy>
<Copy k="title.visuals">Ask for visuals</Copy>
<Copy k="title.format">Reinforce a format</Copy>
<Copy k="title.priorities">Share your priorities</Copy>
<Copy k="timeline.ask">Draw {pick} of what’s affected whenever a deadline changes.</Copy>
<Copy k="timeline.pick">a timeline</Copy>
<Copy k="timeline.reply">Design is a week late, which moves the launch into your vacation.</Copy>
<Copy k="timeline.away">Vacation</Copy>
<Copy k="timeline.phase1">Design</Copy>
<Copy k="timeline.phase2">Build</Copy>
<Copy k="timeline.phase3">Launch</Copy>
<Copy k="timeline.late">1 week late</Copy>
<Copy k="timeline.was">Was Mar 1</Copy>
<Copy k="timeline.now">Mar 8</Copy>
<Copy k="timeline.tick1">Feb 1</Copy>
<Copy k="timeline.tick2">Feb 15</Copy>
<Copy k="timeline.tick3">Mar 1</Copy>
<Copy k="timeline.tick4">Mar 15</Copy>
<Copy k="diagram.ask">Draw {pick} of who’s waiting on what whenever work gets stuck.</Copy>
<Copy k="diagram.pick">a diagram</Copy>
<Copy k="diagram.reply">Three projects are waiting on one decision from you.</Copy>
<Copy k="diagram.blocker.name">Final price</Copy>
<Copy k="diagram.blocker.who">Your decision</Copy>
<Copy k="diagram.project1.name">Website</Copy>
<Copy k="diagram.project1.who">Sam is waiting</Copy>
<Copy k="diagram.project2.name">Emails</Copy>
<Copy k="diagram.project2.who">Ana is waiting</Copy>
<Copy k="diagram.project3.name">Brochure</Copy>
<Copy k="diagram.project3.who">Leo is waiting</Copy>
<Copy k="questions.ask">From now on, write my project updates as {pick}{stop}</Copy>
<Copy k="questions.pick">yes-or-no questions</Copy>
<Copy k="table.ask">From now on, write my project updates as {pick}{stop}</Copy>
<Copy k="table.pick">a table</Copy>
<Copy k="group1">To decide</Copy>
<Copy k="group2">To review</Copy>
<Copy k="monday.title">Monday’s update</Copy>
<Copy k="monday.question1">Move the launch to March 8?</Copy>
<Copy k="monday.question2">Meet with Sam on Thursday?</Copy>
<Copy k="monday.item1">Launch date</Copy>
<Copy k="monday.item2">Team update</Copy>
<Copy k="tuesday.title">Tuesday’s update</Copy>
<Copy k="tuesday.question1">Use the faster printer?</Copy>
<Copy k="tuesday.question2">Send the new pitch?</Copy>
<Copy k="tuesday.item1">Which printer</Copy>
<Copy k="tuesday.item2">New pitch</Copy>
<Copy k="updated">Updated just now</Copy>
<Copy k="clients.ask">Put {pick} first. If something’s at risk, notify me and take the first step, like building an artifact to make my case.</Copy>
<Copy k="clients.pick">my clients</Copy>
<Copy k="clients.reply">Your biggest client has a new boss who hasn’t seen your work. I made this to show them.</Copy>
<Copy k="clients.file">Client results</Copy>
<Copy k="clients.headline">Our year{br}together</Copy>
<Copy k="clients.caption">Sign-ups are up 32%</Copy>
<Copy k="launch.ask">Put {pick} first. If something’s at risk, notify me and take the first step, like finding me a backup plan.</Copy>
<Copy k="launch.pick">the launch</Copy>
<Copy k="launch.reply">Your signs now arrive after the launch. I found two printers that can deliver in time.</Copy>
<Copy k="launch.file">Backup plan</Copy>
<Copy k="launch.option1.name">Fastest</Copy>
<Copy k="launch.option1.wait">5 days</Copy>
<Copy k="launch.option1.price">$950</Copy>
<Copy k="launch.option2.name">Cheapest</Copy>
<Copy k="launch.option2.wait">8 days</Copy>
<Copy k="launch.option2.price">$880</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 099f53030c2afcd8 */}
<Copy k="widget.description">
  Explorer: this widget presents three expandable tips for tailoring Claude
  Duet with prompts and example replies, each letting the learner toggle
  between two sample requests and see the corresponding reply. Under "Ask for
  visuals," the learner can switch between asking Claude Duet to draw a
  timeline or a diagram whenever a deadline changes or work gets stuck. Under
  "Reinforce a format," the learner can switch between asking for project
  updates as yes-or-no questions or as a table. Under "Share your priorities,"
  the learner can switch between asking Claude Duet to prioritize one kind of
  stakeholder or deadline, with a reply showing Claude Duet flagging a risk
  and taking a first step, such as producing a supporting artifact. The goal
  is to show concrete phrasing for shaping how Claude Duet communicates and
  what it prioritizes.
</Copy>
<Copy k="widget.summary">
  Explorer: three expandable tips show sample prompts for asking Claude Duet
  to visualize work, follow a reply format, or prioritize certain
  stakeholders, each toggling between two example requests and replies.
</Copy>
`;export{e as default};