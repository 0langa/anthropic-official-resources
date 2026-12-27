var e=`---
kind: widget-copy
---

{/* Learner-facing copy for SettingPrecedence.tsx (see academy-web
    src/components/mdx/WidgetCopy.tsx). Keys are machine identifiers —
    translate ONLY the text between the tags. \`{name}\` tokens are runtime
    placeholders and must survive verbatim: slash commands, flags, setting
    keys and level names are product syntax filled in by the widget, and
    the config snippets themselves stay in the widget. */}

<Copy k="kicker">Which setting wins</Copy>
<Copy k="title">
  Turn layers on and pick a level for each to see which one takes effect.
</Copy>

<Copy k="layer.env.title">Environment variable</Copy>
<Copy k="layer.env.name">environment variable</Copy>
<Copy k="layer.env.note">
  Wins over everything below, even a running skill or subagent that sets its
  own.
</Copy>
<Copy k="layer.frontmatter.title">Skill or subagent frontmatter</Copy>
<Copy k="layer.frontmatter.name">skill or subagent frontmatter</Copy>
<Copy k="layer.frontmatter.note">
  Only while that skill or subagent is running.
</Copy>
<Copy k="layer.session.title">Set during this session</Copy>
<Copy k="layer.session.name">set during this session</Copy>
<Copy k="layer.session.note">
  What you last set in the session you are in. {effort} and {model} also save
  {low} through {xhigh} for next time; {flag} and {max} end with the session.
</Copy>
<Copy k="layer.settings.title">{key} in settings</Copy>
<Copy k="layer.settings.name">{key} in settings</Copy>
<Copy k="layer.settings.note">
  The level a new session starts at. Takes {low} through {xhigh}, not {max}.
  Opus 5.5 and later models ignore a top-level {key} in your user settings
  file.
</Copy>
<Copy k="layer.aria.level">Layer {n} level</Copy>
<Copy k="layer.aria.switch">Layer {n} on</Copy>
<Copy k="layer.off">off</Copy>

<Copy k="default.title">Model default</Copy>
<Copy k="default.note">
  What you get when nothing above is set. {cmd} resets you to it.
</Copy>
<Copy k="default.always">always on</Copy>
<Copy k="default.value">model default</Copy>

<Copy k="status.winner">In effect</Copy>
<Copy k="status.shadowed">Overridden by layer {n}</Copy>
<Copy k="status.off">Not set</Copy>

<Copy k="result.heading">Effort in effect right now</Copy>
<Copy k="result.from">resolved from layer {n}, {name}</Copy>
<Copy k="result.nothing">nothing set above</Copy>
<Copy k="ignored">{list} {label}</Copy>
<Copy k="ignored.label">ignored</Copy>
<Copy k="ignored.item">{level} from layer {n}</Copy>
<Copy k="cap">
  An organization cap, if you have one, trims the levels available at every
  layer. The order stays the same.
</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 9fc94c16ba76ac2d */}
<Copy k="widget.description">
  Simulation: an interactive diagram of how Claude Code resolves conflicting
  effort-level settings. Four togglable layers, ordered top to bottom by
  precedence (environment variable, skill or subagent frontmatter, a setting
  made during the current session, and the settings file), each with its own
  level picker, sit above a model-default layer that is always on. Switching
  layers on or off and choosing levels updates a result panel showing which
  layer's value is actually in effect and lists any lower-priority values that
  get overridden. It teaches that when multiple methods set an effort level at
  once, the highest-priority active layer wins, shadowing the rest, and that
  an organization-wide cap can still trim which levels are available at every
  layer without changing that order.
</Copy>
<Copy k="widget.summary">
  Simulation: toggle four layers that can set Claude Code's effort level, plus
  an always-on model default, and see which one wins in a result panel. It
  teaches that the highest-priority active layer overrides the rest.
</Copy>
`;export{e as default};