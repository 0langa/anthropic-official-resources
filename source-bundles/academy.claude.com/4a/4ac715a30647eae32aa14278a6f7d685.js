var e=`---
kind: widget-copy
---

{/* Learner-facing copy for PickTheExamples.tsx. Translate only the text
    between the tags, and keep each placeholder as it is. The examples,
    reviews, and replies are data and stay in the widget. */}

<Copy k="aria">Pick the examples and read Claude's reply</Copy>
<Copy k="sets">Examples in the prompt</Copy>
<Copy k="set.none">None</Copy>
<Copy k="set.one">One</Copy>
<Copy k="set.tips">Three with tips</Copy>
<Copy k="set.varied">Four varied</Copy>
<Copy k="empty">The prompt has instructions but no examples.</Copy>
<Copy k="column.review">Review</Copy>
<Copy k="column.reply">Sam's reply</Copy>
<Copy k="reviews">New review</Copy>
<Copy k="review.five">Five stars</Copy>
<Copy k="review.split">Split bag</Copy>
<Copy k="reply">Claude's reply as Sam</Copy>
<Copy k="length.none">{count} words</Copy>
<Copy k="length.some">{count} words ({base} without examples)</Copy>
<Copy k="says.five.none">Sam's own replies are shorter: 17 words or fewer.</Copy>
<Copy k="says.five.one">One example brings the reply closer to Sam's length and tone.</Copy>
<Copy k="says.five.tips">Claude copies the pattern and adds a tip nobody asked for.</Copy>
<Copy k="says.five.varied">These examples end in different ways, and Claude adds no tip.</Copy>
<Copy k="says.split.none">Sam's own replies are much shorter: 17 words or fewer.</Copy>
<Copy k="says.split.one">Claude replies the way Sam does: problem, apology, then good news.</Copy>
<Copy k="says.split.tips">Claude doesn't always copy the pattern. This reply has no tip.</Copy>
<Copy k="says.split.varied">No example mentions a split bag, but Claude keeps Sam's tone.</Copy>

{/* Written from this widget's copy by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy. described-from: 7c706c8e73b2b966 */}
<Copy k="widget.description">Explorer: Claude answers reviews as a shop's coffee roaster. The learner picks a review and a set of examples, then reads Claude's reply. The choices are no examples, one example, three that end with a brewing tip, or four varied examples. The replies shown are shorter with examples than without. When every example ends with a tip, Claude sometimes adds a tip too. The aim is to see that Claude can copy a pattern the examples share.</Copy>
<Copy k="widget.summary">Explorer: Pick a review and a set of examples to see how Claude's reply changes.</Copy>
`;export{e as default};