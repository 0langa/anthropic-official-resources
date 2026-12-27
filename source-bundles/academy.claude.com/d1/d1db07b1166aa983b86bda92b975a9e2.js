var e=`---
kind: widget-copy
---

{/* Learner-facing copy for FigConnectorTools.tsx (see academy-web
    src/components/mdx/WidgetCopy.tsx). The figure depicts the English admin
    page, and its words live in the widget. This file carries the figure's
    accessible description plus the generated widget description and summary. */}

<Copy k="aria">A connector's Tools tab in Organization settings. Each tool has three settings: always allow, ask, or block. The two read-only tools use the default, so users can choose any of the three. The two Write/delete tools are set to Blocked for all users.</Copy>

{/* Written from this widget's copy or code by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy or code. described-from: 787be05b2238d09b */}
<Copy k="widget.description">
  Illustration: a mockup of a connector's Tools tab in Organization settings,
  showing how administrators set per-tool permission restrictions for a
  connector. Each listed tool (example read-only and write/delete actions) can
  be set to always allow, ask, or block, and a default restriction applies to
  any unconfigured tool, including ones the connector adds later. The
  illustration shows read-only tools left on the default, which lets users
  choose any of the three options, while write/delete tools are blocked for
  all users. It teaches that connector permissions are set per tool, with a
  fallback default, and that restricting risky write or delete actions while
  allowing safer lookups is one way to configure a newly added connector.
</Copy>
<Copy k="widget.summary">
  Illustration: a mockup of a connector's Tools tab, showing per-tool
  permission settings of always allow, ask, or block, plus a default for
  unconfigured tools, demonstrating how to restrict risky write or delete
  actions while allowing safer lookups.
</Copy>
`;export{e as default};