var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* A diagram. Each arrow's words stand between the two boxes that it joins. */}

<Copy k="caption">Your identity provider has one connection to the parent organization, which sits above your organization and any other Claude organization at your company. The parent holds your verified domains, SSO connection, groups, and provisioning settings. Each organization keeps its own billing and usage. Ask your Anthropic account team or Support to help link another Enterprise organization to the parent.</Copy>
<Copy k="idp.title">Your identity provider</Copy>
<Copy k="idp.note">Okta, Microsoft Entra ID, Google Workspace, or another</Copy>
<Copy k="connection">one connection</Copy>
<Copy k="parent.title">Parent organization</Copy>
<Copy k="parent.body">Holds your verified domains, SSO connection, groups, and provisioning settings</Copy>
<Copy k="parent.note">Each domain belongs to one parent organization</Copy>
<Copy k="above">sits above</Copy>
<Copy k="yours.title">Your organization</Copy>
<Copy k="yours.body">Holds your members, roles, settings, and data</Copy>
<Copy k="other.title">Another organization</Copy>
<Copy k="other.body">Any other Claude organization at your company</Copy>
<Copy k="foot1">Each organization keeps its own billing and usage.</Copy>
<Copy k="foot2">Ask your Anthropic account team or Support to help link another Enterprise organization to the parent.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 7c579d904a1f6787 */}
<Copy k="widget.description">
  Diagram: Shows how an identity provider (such as Okta, Microsoft Entra ID,
  or Google Workspace) connects through a single connection to a parent
  organization, which sits above both your organization and any other Claude
  organization at your company. The parent organization holds verified
  domains, the SSO connection, groups, and provisioning settings, and each
  domain belongs to only one parent. Your organization itself holds members,
  roles, settings, and data. Each organization keeps its own billing and
  usage. The diagram notes that your Anthropic account team or Support can
  help link another Enterprise organization to the parent, teaching the
  relationship between identity management and individual organizations in a
  multi-organization company setup.
</Copy>
<Copy k="widget.summary">
  Diagram: Shows a single identity provider connection feeding a parent
  organization that sits above your organization and any other organization at
  your company, holding domains, SSO, groups, and provisioning while billing
  stays separate.
</Copy>
`;export{e as default};