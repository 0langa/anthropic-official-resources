var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* The words under "bar" label a chart, so keep them short. */}

<Copy k="title">Turn on an app, and watch Claude’s one-pager change.</Copy>
<Copy k="connectors">Connectors</Copy>
<Copy k="request">One request to Claude</Copy>
<Copy k="ask">Can you help me make a {what} about cutting down on missed appointments?</Copy>
<Copy k="ask.what">one-pager</Copy>
<Copy k="onePager">Claude’s one-pager</Copy>
<Copy k="original">See original</Copy>
<Copy k="updated">See updated</Copy>
<Copy k="note">You choose which apps to connect, and what Claude can do in each one.</Copy>
<Copy k="chat.name">Team chat</Copy>
<Copy k="chat.say">We talk about cancellations in our team chat.</Copy>
<Copy k="chat.general">Why people miss appointments</Copy>
<Copy k="chat.general.text">Many people simply forget. Others have something come up, or find it hard to reschedule.</Copy>
<Copy k="chat.ours">Why clients don’t make it</Copy>
<Copy k="chat.ours.text">This month, 14 of 22 went to the wrong office.</Copy>
<Copy k="chat.ours.bar1">Wrong office</Copy>
<Copy k="chat.ours.bar2">Forgot</Copy>
<Copy k="chat.ours.bar3">Sick</Copy>
<Copy k="calendar.name">Calendar</Copy>
<Copy k="calendar.say">Check our calendar to see which ones people kept.</Copy>
<Copy k="calendar.general">How often it happens</Copy>
<Copy k="calendar.general.text">Missed appointments happen everywhere, and a reminder is one of the simplest ways to cut them.</Copy>
<Copy k="calendar.ours">Where it happens</Copy>
<Copy k="calendar.ours.text">Four in five were at Lake Street this month.</Copy>
<Copy k="calendar.ours.bar1">Lake Street</Copy>
<Copy k="calendar.ours.bar2">Main Street</Copy>
<Copy k="docs.name">Documents</Copy>
<Copy k="docs.say">Our current reminder is in our docs.</Copy>
<Copy k="docs.general">What helps</Copy>
<Copy k="docs.ours">Our new reminder</Copy>
<Copy k="tip.remind">Text a reminder the day before.</Copy>
<Copy k="tip.office">Tell clients which office to go to.</Copy>
<Copy k="tip.reschedule">Let people reschedule by text.</Copy>
<Copy k="tip.lake">Start with Lake Street clients.</Copy>
<Copy k="tip.waitlist">Keep a waitlist for open times.</Copy>
<Copy k="intro.address">Let’s add the address to the text we send:</Copy>
<Copy k="intro.lake">Let’s start with Lake Street clients:</Copy>
<Copy k="intro.reschedule">Let’s add an easy way to reschedule:</Copy>
<Copy k="reminder.lake">See you tomorrow at 9:00 at our Lake Street office.</Copy>
<Copy k="reminder.office">See you tomorrow at 9:00 at [office address].</Copy>
<Copy k="reminder.reschedule">See you tomorrow at 9:00. Reply to reschedule.</Copy>
<Copy k="headline.none">A reminder helps people keep their appointments</Copy>
<Copy k="headline.chat">Our clients are going to the wrong office</Copy>
<Copy k="headline.calendar">Most of our missed appointments are at Lake Street</Copy>
<Copy k="headline.docs">Our reminder should make it easy to reschedule</Copy>
<Copy k="headline.chat-calendar">Lake Street clients are going to the wrong office</Copy>
<Copy k="headline.chat-docs">Our reminder should say which office to go to</Copy>
<Copy k="headline.calendar-docs">Let’s make it easier to reschedule at Lake Street</Copy>
<Copy k="headline.chat-calendar-docs">Lake Street clients need the address in their reminder</Copy>
<Copy k="lead.none">A text the day before is a simple place to start.</Copy>
<Copy k="lead.chat">It’s the top reason they miss appointments.</Copy>
<Copy k="lead.calendar">That’s the best place to start.</Copy>
<Copy k="lead.docs">Right now, it only gives the time.</Copy>
<Copy k="lead.chat-docs">Clients are going to the wrong one.</Copy>
<Copy k="lead.calendar-docs">Most of our missed appointments are there.</Copy>
<Copy k="lead.chat-calendar-docs">They’re going to the wrong office.</Copy>
<Copy k="status.changed">The one-pager now says: {headline}. {lead}</Copy>
<Copy k="status.original">Showing the original one-pager.</Copy>
<Copy k="status.updated">Showing the one-pager with your apps.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 925f86e5978665aa */}
<Copy k="widget.description">
  Simulation: the learner toggles three connectors, a team chat, a calendar,
  and a document store, on and off, and watches a one-pager Claude has written
  about reducing missed appointments update in response. With no apps
  connected, the one-pager gives general advice; turning on an app swaps in
  specifics drawn from that app, such as why clients miss appointments,
  scheduling data, or an existing reminder draft, and turning on more apps
  combines their details into a more targeted headline and recommendation. A
  toggle can show the original, general version in place of the updated one for
  comparison. The goal is to show that connecting apps lets Claude move from
  generic suggestions to ones grounded in a team's actual information, and
  that the learner controls which apps are connected.
</Copy>
<Copy k="widget.summary">
  Simulation: toggle team chat, calendar, and document connectors on and off
  to see Claude's one-pager about missed appointments shift from general
  advice to specifics drawn from each connected app, and compare it with the
  original version.
</Copy>
`;export{e as default};