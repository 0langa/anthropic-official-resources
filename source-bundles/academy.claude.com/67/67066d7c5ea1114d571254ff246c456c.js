var e=`---
kind: widget-copy
---

{/* Learner-facing copy for CreateOrStream.tsx (see academy-web
    src/components/mdx/WidgetCopy.tsx). Keys are machine identifiers:
    translate ONLY the text between the tags. The two method names, the
    recorded reply, and its timings live in the .tsx and are not
    translated. */}

<Copy k="alt">
  Animation of two screens side by side, after the same request. Under
  messages.create, a spinner turns until the whole reply appears at once, after
  3.8 seconds. Under messages.stream, the first words appear after 1.6 seconds,
  and the rest follows while the other screen still shows its spinner. Both
  replies are drawn to finish at the same time.
</Copy>
<Copy k="play">Play</Copy>
<Copy k="pause">Pause</Copy>
<Copy k="replay">Replay</Copy>

{/* Written from this widget's copy or code by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy or code. described-from: 6b03740495911f78 */}
<Copy k="widget.description">
  Animation: this figure shows the tutorial's request sent two ways, side by
  side. Both screens start on a spinner. After 1.6 seconds the messages.stream
  screen shows the first words of the reply, and the rest follows a few words
  at a time. The messages.create screen keeps its spinner until 3.8 seconds,
  when the whole reply appears at once. Both
  replies are drawn to finish at the same time, so the only
  difference is when the words start. It plays once when it comes into view,
  then stops. One button pauses it, plays it, or replays it. With reduced
  motion it stands still, with the spinner on one screen and the first words
  on the other, until Play is pressed.
</Copy>
<Copy k="widget.summary">
  Animation: the same request sent with messages.create and with
  messages.stream, side by side.
</Copy>
`;export{e as default};