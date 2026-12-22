var e=`---
kind: widget-copy
---

{/* Learner-facing copy for WhereTokensGo.tsx (see academy-web
    src/components/mdx/WidgetCopy.tsx). Keys are machine identifiers:
    translate only the text between the tags. Words in curly braces are
    placeholders the widget fills at runtime. Keep them exactly as written.
    The sizes in the bar are illustrative and stay in the widget. */}

<Copy k="scene">Each of these AI agents sends Claude a new request each time Claude uses a tool. Pick an agent to see what its requests carry.</Copy>
<Copy k="agents">AI agent</Copy>
<Copy k="agent.tools">Finds failing payments</Copy>
<Copy k="agent.logs">Searches logs</Copy>
<Copy k="agent.table">Reads a large table</Copy>

<Copy k="bar">Tokens in each request (example sizes)</Copy>
<Copy k="dashed">Blue marks the feature you turned on last and what it cuts. A dashed outline marks the tokens it removed.</Copy>
<Copy k="part.definitions">Tool definitions</Copy>
<Copy k="part.finished">Tool results Claude no longer needs</Copy>
<Copy k="part.unneeded">Tool results Claude never needed to read</Copy>
<Copy k="part.rest">Everything else</Copy>
<Copy k="size.largest.all">{part}: the most tokens.</Copy>
<Copy k="size.largest.little">{part}: the most tokens, now mostly cut.</Copy>
<Copy k="size.large.all">{part}: many tokens.</Copy>
<Copy k="size.large.little">{part}: many tokens, now mostly cut.</Copy>
<Copy k="size.small.all">{part}: few tokens.</Copy>
<Copy k="size.small.half">{part}: few tokens, now fewer.</Copy>

<Copy k="aria.fixes">Features</Copy>
<Copy k="fix.search">Tool search</Copy>
<Copy k="fix.editing">Context editing (in beta)</Copy>
<Copy k="fix.script">Programmatic tool calling</Copy>

<Copy k="start">Turn on any feature for any agent and see what gets smaller.</Copy>
<Copy k="line.tools.none">This agent finds out why more payments are failing. It has 60 tools, reads many logs and checks how often each of 30 services fails.</Copy>
<Copy k="line.tools.search">Most of the 60 tool definitions stay out of what Claude reads until Claude looks a tool up. Looking a tool up costs a little speed.</Copy>
<Copy k="line.tools.editing">Once a request passes the token count you chose, the API replaces the oldest logs with a short note.</Copy>
<Copy k="line.tools.script">Code that Claude writes checks the 30 services and passes Claude only the 3 that fail most.</Copy>
<Copy k="line.logs.none">This agent searches logs. Claude reads each log to decide which log to search next.</Copy>
<Copy k="line.logs.search">Tool search cuts nothing here, because this agent has fewer than 10 tools and uses all of them in every request.</Copy>
<Copy k="line.logs.editing">Once a request passes the token count you chose, the API replaces the oldest logs with a short note.</Copy>
<Copy k="line.logs.script">Programmatic tool calling cuts nothing here, because Claude has to read each log to decide which log to search next.</Copy>
<Copy k="line.table.none">This agent fetches a large table, but a simple rule could pick the few rows Claude needs.</Copy>
<Copy k="line.table.search">Tool search cuts nothing here, because this agent has fewer than 10 tools and uses all of them in every request.</Copy>
<Copy k="line.table.editing">Context editing replaces the oldest tool results first. The table is the newest tool result, so the table stays.</Copy>
<Copy k="line.table.script">Code that Claude writes reads the table, so only the rows that the rule keeps reach Claude.</Copy>

<Copy k="announce.largest">Most tokens before any feature: {part}.</Copy>
<Copy k="announce.none">Nothing is smaller.</Copy>
<Copy k="announce.some">Smaller now: {parts}.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 8874c08921b74f0b */}
<Copy k="widget.description">
  Simulation: the learner picks one of three sample AI agents. A bar splits
  the tokens in that agent's requests into four parts: tool definitions, tool
  results Claude no longer needs, tool results Claude never needed to read,
  and everything else. The learner turns on features to see which part gets
  smaller. Tool search cuts tool definitions. Context editing (in beta) cuts
  tool results Claude no longer needs. Programmatic tool calling cuts tool
  results Claude never needed to read. For some agents, a feature cuts
  nothing, and the simulation explains why. The goal is to choose a feature by
  first finding where an agent's tokens go.
</Copy>
<Copy k="widget.summary">
  Simulation: pick one of three AI agents, then turn on tool search, context
  editing (in beta), or programmatic tool calling. See which tokens each
  feature cuts, and why a feature cuts nothing for some agents.
</Copy>
`;export{e as default};