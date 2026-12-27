var e=`---
kind: widget-copy
---

{/* Learner-facing copy for Embed1.tsx — the dictation vs voice mode
    comparison table (see academy-web src/components/mdx/WidgetCopy.tsx).
    Keys are machine identifiers — translate ONLY the text between the
    tags. Rows are the run \`row<n>\` (label + one cell per column); the
    \`pill.*\` values are the product tooltips drawn in the composer
    vignette. */}

<Copy k="aspect">Aspect</Copy>
<Copy k="col.dictation">Dictation</Copy>
<Copy k="col.voice">Voice mode</Copy>
<Copy k="pill.dictation">Dictation</Copy>
<Copy k="pill.voice">Voice mode</Copy>

<Copy k="row1.label">Where to find it</Copy>
<Copy k="row1.dictation">
  The mic in the message box. Available in conversations, tasks, and Code on all
  surfaces
</Copy>
{/* revisit 2027-03-01: voice in Code is in beta, on some plans, and on mobile only in cloud sessions */}
<Copy k="row1.voice">
  Its own button, separate from the dictation mic. Available in
  conversations on all surfaces, and in Code on the web, in the desktop app,
  and in cloud sessions on mobile (in beta, on Pro, Max, Ultra, and Team
  plans). Not available in Cowork if your message box shows Chat and Cowork as
  separate options
</Copy>

<Copy k="row2.label">What your speech becomes</Copy>
<Copy k="row2.dictation">Text in your message to Claude</Copy>
<Copy k="row2.voice">A two-way spoken conversation</Copy>

<Copy k="row3.label">When to choose it</Copy>
<Copy k="row3.dictation">Anything you’d normally type, said faster</Copy>
<Copy k="row3.voice">
  Talking through a judgment call, rehearsing, learning, where you need a
  smart sounding board to engage with you
</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: a305b13046f005fa */}
<Copy k="widget.description">
  Diagram: A side-by-side comparison table of Claude's dictation and voice
  mode features, each column illustrated with a small rendering of the chat
  composer's mic and voice buttons. Rows cover three aspects: where each is
  found (dictation as the mic in the message box across conversations, tasks,
  and Code on all surfaces; voice mode as a separate button in conversations
  on all surfaces, and in Code on the web, in the desktop app, and in cloud
  sessions on mobile, in beta, on
  Pro, Max, Ultra, and Team plans, but not in Cowork if the message box shows
  Chat and Cowork as separate options), what happens to your speech (dictation turns it into editable
  text in your message, while voice mode produces a two-way spoken
  conversation), and when to choose each (dictation for saying what you'd
  normally type, voice mode for thinking aloud, rehearsing, or learning with
  an engaged partner). It teaches that the two tools serve different moments
  rather than being interchangeable.
</Copy>
<Copy k="widget.summary">
  Diagram: A side-by-side table comparing dictation and voice mode on where
  each is found, what your speech becomes, and when to choose it, illustrated
  with composer button icons for each.
</Copy>
`;export{e as default};