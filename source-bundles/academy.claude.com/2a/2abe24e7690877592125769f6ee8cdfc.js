var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* A diagram of five steps in order, which lead to a sixth box about the claim. A domain claim brings personal accounts into the organization. */}

<Copy k="caption">Finish five items in order before you claim accounts: verify your domain, restrict organization creation, set up SSO and test sign-in, turn on JIT or SCIM, and require SSO for Claude. Check Total seats before you start the claim.</Copy>
<Copy k="lead">Finish the first five before you claim accounts</Copy>
<Copy k="step1.title">Verify your domain</Copy>
<Copy k="step2.title">Restrict organization creation</Copy>
<Copy k="step3.title">Set up SSO</Copy>
<Copy k="step3.note">test sign-in first</Copy>
<Copy k="step4.title">Turn on JIT or SCIM</Copy>
<Copy k="step5.title">Require SSO for Claude</Copy>
<Copy k="step5.note">SSO is the only sign-in</Copy>
<Copy k="claim.title">Claim accounts</Copy>
<Copy k="claim.warning">Starting a claim can't be reversed, and it sets one deadline:</Copy>
<Copy k="claim.body1">each person with a personal account on your domain chooses what happens to their account by that date.</Copy>
<Copy k="claim.body2">Assign every affected person to the Claude application in your IdP, check Total seats, and tell them first.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 66e2d68ee60af02d */}
<Copy k="widget.description">
  Diagram: a flow chart shows five steps, in order, to finish before an
  organization claims personal Claude accounts on its domain: verify the
  domain, restrict organization creation, set up SSO (testing sign-in first),
  turn on JIT or SCIM, and require SSO for Claude, which makes SSO the only
  sign-in. An arrow leads from these steps to a final box on claiming
  accounts, which warns that starting a claim can't be reversed and sets one
  deadline by which each person with a personal account on the domain chooses
  what happens to it. It tells Owners to assign every affected person to the
  Claude application in their identity provider, check Total seats, and tell
  those people first.
</Copy>
<Copy k="widget.summary">
  Diagram: a flow chart orders five prerequisites, verifying the domain,
  restricting organization creation, setting up SSO, enabling JIT or SCIM, and
  requiring SSO, before an arrow leads to a final box warning that claiming
  accounts is irreversible and sets a deadline.
</Copy>
`;export{e as default};