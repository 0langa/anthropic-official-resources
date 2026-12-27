var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* A diagram. Each arrow's words stand between the two boxes that it joins: you define custom roles, and you assign them to groups. */}

<Copy k="caption">Custom roles grant capabilities, permissions, connectors, and models. You assign them to groups, which SCIM can sync from your IdP, and members set to Custom get their groups' roles. Grants add up across roles, and no role takes away what another grants.</Copy>
<Copy k="grants">A custom role grants</Copy>
<Copy k="grant1.title">Capabilities</Copy>
<Copy k="grant1.note">such as Unified Claude and Claude Code</Copy>
<Copy k="grant2.title">Permissions</Copy>
<Copy k="grant2.note">billing, privacy, identity</Copy>
<Copy k="grant3.title">Connectors</Copy>
<Copy k="grant3.note">per connector or tool</Copy>
<Copy k="grant4.title">Models</Copy>
<Copy k="grant4.note">model access, effort cap</Copy>
<Copy k="define">you define</Copy>
<Copy k="roles.title">Custom roles</Copy>
<Copy k="roles.body">Grants add up across roles, and no role takes away what another grants</Copy>
<Copy k="roles.note">New roles include Unified Claude</Copy>
<Copy k="assign">you assign to</Copy>
<Copy k="groups.title">Groups</Copy>
<Copy k="groups.body">Up to 1,000 per organization</Copy>
<Copy k="groups.limits">Also carry group spend limits</Copy>
<Copy k="groups.note">Direct memberships only</Copy>
<Copy k="get">members get their groups' roles</Copy>
<Copy k="members.title">Members</Copy>
<Copy k="members.body">If their role is set to Custom, get their groups' custom roles</Copy>
<Copy k="members.note">Members on other roles aren't affected</Copy>
<Copy k="sync">SCIM sync</Copy>
<Copy k="idp.title">Your IdP</Copy>
<Copy k="idp.note">users and directory groups</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 1027727f0efbe69c */}
<Copy k="widget.description">
  Diagram: this figure maps how Claude Enterprise access control fits
  together. A custom role grants capabilities (such as Unified Claude and
  Claude Code), permissions (billing, privacy, identity), connectors (per
  connector or tool), and models (model access, effort cap). You define custom
  roles and assign them to groups. An organization can have up to 1,000
  groups, and groups also carry group spend limits. Members whose role is set
  to Custom get their groups' custom roles, while members on other roles
  aren't affected. Groups can be synced from an identity provider through
  SCIM. The key principle shown is that grants add up across roles, and no
  role takes away what another role grants.
</Copy>
<Copy k="widget.summary">
  Diagram: shows how custom roles grant capabilities, permissions, connectors,
  and models, how you assign roles to groups synced via SCIM, and how members
  set to Custom inherit their groups' combined grants.
</Copy>
`;export{e as default};