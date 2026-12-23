var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* In the title, {role} is a menu of the roles' "name" phrases, so each name has to complete that sentence. */}

<Copy k="title">What else you could ask for {role}</Copy>
<Copy k="role">Role</Copy>
<Copy k="todos">Your to-dos</Copy>
<Copy k="tryIt">Try it with any idea above</Copy>
<Copy k="any.name">in any role</Copy>
<Copy k="any.todo1">Weekly update</Copy>
<Copy k="any.todo2">Expense report</Copy>
<Copy k="any.todo3">Client replies</Copy>
<Copy k="owner.name">as a business owner</Copy>
<Copy k="owner.todo1">Orders</Copy>
<Copy k="owner.todo2">Invoices</Copy>
<Copy k="owner.todo3">Customer emails</Copy>
<Copy k="sales.name">as a salesperson</Copy>
<Copy k="sales.todo1">Newsletter</Copy>
<Copy k="sales.todo2">Follow-ups</Copy>
<Copy k="sales.todo3">Referrals</Copy>
<Copy k="marketing.name">as a marketer</Copy>
<Copy k="marketing.todo1">Social posts</Copy>
<Copy k="marketing.todo2">Newsletter</Copy>
<Copy k="marketing.todo3">Weekly report</Copy>
<Copy k="product.name">as a product manager</Copy>
<Copy k="product.todo1">Status update</Copy>
<Copy k="product.todo2">Ticket review</Copy>
<Copy k="product.todo3">Meeting notes</Copy>
<Copy k="engineering.name">as an engineer</Copy>
<Copy k="engineering.todo1">Code reviews</Copy>
<Copy k="engineering.todo2">Bug reports</Copy>
<Copy k="engineering.todo3">Status update</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: e7653aa635f38ead */}
<Copy k="widget.description">
  Explorer: lets the learner pick a role, such as business owner, salesperson,
  marketer, product manager, or engineer, and see a short list of that role's
  routine to-dos alongside six different ideas for proactive work Claude Duet
  could take on beyond those to-dos. Choosing an idea reveals a sample prompt
  the learner could send to request that kind of help. The goal is to
  illustrate how recognizing the underlying goal behind routine tasks (like
  finding new clients or catching problems early) opens up new kinds of work
  Claude Duet can do, tailored to each role's strengths, rather than just
  automating the tasks already on a to-do list.
</Copy>
<Copy k="widget.summary">
  Explorer: choose a role, such as business owner or engineer, to see its
  routine to-dos alongside six ideas for proactive work beyond them, revealing
  a sample prompt for each, showing how Claude Duet can tackle work suited to
  that role's underlying goals.
</Copy>
`;export{e as default};