var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* A chart: the columns are the stages of the rollout in order, the rows are teams, and each box is one team's work. Keep the boxes short. On a phone, each box has its stage's name above it, or {from} and {to} when it lasts for more than one. */}

<Copy k="caption">Rollout order by stage. Start and Alongside: Owners send requests, set a goal, and name the launch team, first group, and first tasks, while DNS and IdP administrators verify the domain and set up SSO and SCIM. Start through Prepare: security, legal, and HR review and sign off. Decide: Owners choose features, roles, limits, and data settings. Deploy: IT deploys apps, connectors, and Claude Code, and champions test tasks and draft skills and projects. Prepare: Owners prepare members' first day, and the sponsor approves messages. A go or no-go call, the announcement, and launch day follow.</Copy>
<Copy k="stage1">Start</Copy>
<Copy k="stage2">Alongside</Copy>
<Copy k="stage3">Decide</Copy>
<Copy k="stage4">Deploy</Copy>
<Copy k="stage5">Prepare</Copy>
<Copy k="stage6">Go or no-go</Copy>
<Copy k="stage7">Announce</Copy>
<Copy k="stage8">Launch</Copy>
<Copy k="two">{from} and {to}</Copy>
<Copy k="more">{from} through {to}</Copy>
<Copy k="owners.title">You and your Owners</Copy>
<Copy k="owners.task1">Sign in, send requests</Copy>
<Copy k="owners.task2">Set a goal, name your team, first group, and first tasks</Copy>
<Copy k="owners.task3">Decide features, roles, limits, data</Copy>
<Copy k="owners.task4">Prepare members' first day</Copy>
<Copy k="owners.task5">Send manager note</Copy>
<Copy k="owners.task6">Sign-in test, post</Copy>
<Copy k="security.title">Security, legal, and HR</Copy>
<Copy k="security.task1">Security review, retention, and guidelines sign-off</Copy>
<Copy k="identity.title">DNS and IdP administrators</Copy>
<Copy k="identity.task1">Verify domain, set up SSO and SCIM</Copy>
<Copy k="identity.task2">Add first group</Copy>
<Copy k="devices.title">IT and device teams</Copy>
<Copy k="devices.task1">Deploy apps, connectors, Claude Code</Copy>
<Copy k="champions.title">Champions and team leads</Copy>
<Copy k="champions.task1">Test tasks, draft skills, projects</Copy>
<Copy k="champions.task2">Run first session</Copy>
<Copy k="sponsor.title">Sponsor and comms lead</Copy>
<Copy k="sponsor.task1">Agree on goal</Copy>
<Copy k="sponsor.task2">Approve messages</Copy>
<Copy k="sponsor.task3">Go or no-go call</Copy>
<Copy k="sponsor.task4">Send the announcement</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: a8971293ef9573d2 */}
<Copy k="widget.description">
  Diagram: a chart showing which team works during each stage of an enterprise
  rollout. The stages run Start, Alongside, Decide, Deploy, Prepare, Go or
  no-go, Announce, Launch, and a line after Go or no-go separates the
  preparation from the announcement and launch. Rows show each team's tasks
  and the stages they span. Owners sign in and send requests, set a goal,
  decide on features, roles, limits, and data, prepare members' first day,
  send the manager note, and test sign-in. Security, legal, and HR review
  spans Start through Prepare. DNS and IdP administrators verify the domain
  and set up SSO and SCIM, then add the first group. IT deploys apps,
  connectors, and Claude Code. Champions test tasks and run the first session.
  The sponsor and comms lead agree on the goal, approve messages, make the go
  or no-go call, and send the announcement.
</Copy>
<Copy k="widget.summary">
  Diagram: a chart showing which team works during each stage of an enterprise
  rollout, from Start through Launch, with a line after Go or no-go that
  separates the preparation from the announcement and launch.
</Copy>
`;export{e as default};