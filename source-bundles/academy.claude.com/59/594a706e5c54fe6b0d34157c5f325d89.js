var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* {field} is the name of a field in the API response, stop_reason. {value} is
     the field's value, such as max_tokens. Both stay in English. */}

<Copy k="title">See why your app should check {field}</Copy>
<Copy k="lead">A tenant sends a message about a leak, and two apps each ask Claude to write a repair ticket. One app checks {field}, which says why Claude stopped writing. The other app doesn't.</Copy>
<Copy k="choose">Choose how Claude's reply ends</Copy>
<Copy k="finished">Finished</Copy>
<Copy k="cutOff">Cut off</Copy>
<Copy k="declined">Declined</Copy>
<Copy k="sends">See what Claude sends both apps</Copy>
<Copy k="cutHere">cut off here</Copy>
<Copy k="noTicket">No ticket</Copy>
<Copy k="compare">Compare what the apps do</Copy>
<Copy k="helps">Helps the tenant</Copy>
<Copy k="fails">Doesn't help the tenant</Copy>
<Copy k="unchecked.app">App that doesn't check {field}</Copy>
<Copy k="unchecked.finished.does">Sends a plumber</Copy>
<Copy k="unchecked.finished.why">The ticket is complete, so the app can use it.</Copy>
<Copy k="unchecked.cutOff.does">Stops with an error</Copy>
<Copy k="unchecked.cutOff.why">The app tries to use the ticket, but it's incomplete, so nobody fixes the leak.</Copy>
<Copy k="unchecked.declined.does">Stops with an error</Copy>
<Copy k="unchecked.declined.why">The app tries to use the ticket, but there isn't one, so nobody fixes the leak.</Copy>
<Copy k="checked.app">App that checks {field}</Copy>
<Copy k="checked.finished.does">Sends a plumber</Copy>
<Copy k="checked.finished.why">The app sees {value}, so it uses the ticket.</Copy>
<Copy k="checked.cutOff.does">Asks Claude again</Copy>
<Copy k="checked.cutOff.why">The app sees {value}, so it raises the limit on how much Claude can write. Claude then writes a complete ticket, and the app sends a plumber.</Copy>
<Copy k="checked.declined.does">Asks a person for help</Copy>
<Copy k="checked.declined.why">The app sees {value}, so it sends the tenant's message to the building's manager, who sends a plumber.</Copy>
<Copy k="both">Both apps help the tenant.</Copy>
<Copy k="only">Only the app that checks {field} helps the tenant.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 073785bcdeec2d4c */}
<Copy k="widget.description">
  Explorer: two repair apps get the same reply from Claude, but only one
  checks stop_reason. The learner chooses whether Claude finishes the reply
  (end_turn), gets cut off (max_tokens), or declines (refusal). When Claude
  finishes, both apps use the repair ticket. Otherwise, the app that doesn't
  check stops with an error, because the ticket is incomplete or missing. The
  app that checks can recover. If the reply was cut off, that app asks Claude
  again with a higher limit. If Claude declined, the app asks a person for
  help. The goal is to see why an app should check stop_reason before it uses
  JSON from Claude.
</Copy>
<Copy k="widget.summary">
  Explorer: choose how Claude's reply ends, then compare an app that checks
  stop_reason with one that doesn't. The check lets an app recover when Claude
  gets cut off or declines.
</Copy>
`;export{e as default};