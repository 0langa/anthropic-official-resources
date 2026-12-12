var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

<Copy k="lead">Compare the same job in a chat and with an agent.</Copy>
<Copy k="source">A made-up example.</Copy>
<Copy k="title">New papers this week</Copy>
<Copy k="chat.pick">In a chat</Copy>
<Copy k="chat.note">You direct every step</Copy>
<Copy k="chat.ask1">Find this week’s new papers.</Copy>
<Copy k="chat.ask2">Keep the ones about my field.</Copy>
<Copy k="chat.ask3">Check the links.</Copy>
<Copy k="chat.ask4">Now write the report.</Copy>
<Copy k="chat.reply1">I found 12.</Copy>
<Copy k="chat.reply2">That leaves 5.</Copy>
<Copy k="chat.reply3">One was broken. I fixed it.</Copy>
<Copy k="chat.say">You sent four messages. Claude waited for you after each one.</Copy>
<Copy k="agent.pick">With an agent</Copy>
<Copy k="agent.note">You give the goal</Copy>
<Copy k="agent.ask">Send me a report on this week’s new papers in my field.</Copy>
<Copy k="agent.step1">Searched and found 12 papers</Copy>
<Copy k="agent.step2">Kept the 5 about your field</Copy>
<Copy k="agent.step3">Checked the links and fixed a broken one</Copy>
<Copy k="agent.step4">Wrote the report</Copy>
<Copy k="agent.say">You sent one message. Claude took each step, checked the result and decided what to do next.</Copy>
<Copy k="done">Here’s your report on 5 new papers.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: ef301def58a69391 */}
<Copy k="widget.description">
  Simulation: a made-up Claude chat window shows the same task, compiling a
  weekly report of new papers in a field, done two ways, with a toggle to
  switch between them. In the chat version, the user sends several separate
  messages, one per step, with Claude replying and waiting after each before
  being told what to do next. In the agent version, the user sends a single
  message describing the goal, and Claude works through a sequence of steps on
  its own, checking results and deciding what comes next, before delivering
  the finished report. The comparison teaches that an agent differs from
  ordinary chat by taking a goal and carrying out multiple steps autonomously,
  rather than needing direction at every stage.
</Copy>
<Copy k="widget.summary">
  Simulation: toggle between a chat and an agent handling the same weekly
  research report task, comparing step-by-step direction versus a single goal
  Claude pursues on its own through multiple steps.
</Copy>
`;export{e as default};