var e=`---
kind: widget-copy
---

{/* Generated from the widget's COPY object by \`bun run --cwd apps/academy widget-copy-generate\`. Edit COPY in the .tsx, never this file. */}

{/* Follow-ups that improve a slide. The words under "slide" are on the slide, so keep them short. */}

<Copy k="title">Turn a first draft into a finished slide</Copy>
<Copy k="done">You turned Claude’s first draft into one you’re ready to present.</Copy>
<Copy k="why">{name} {text}</Copy>
<Copy k="named">{name}:</Copy>
<Copy k="big.name">Description</Copy>
<Copy k="big.say">Make the main point clear from the back of the room.</Copy>
<Copy k="big.why">You said what a good slide looks like.</Copy>
<Copy k="june.name">Discernment</Copy>
<Copy k="june.say">June looks low. Is that the whole month?</Copy>
<Copy k="june.why">You checked a number before sharing it.</Copy>
<Copy k="next.name">Delegation</Copy>
<Copy k="next.say">I’ve decided the warehouse gets new lights next.</Copy>
<Copy k="next.why">You made a decision that’s yours to make.</Copy>
<Copy k="know.name">Diligence</Copy>
<Copy k="know.say">I checked the bills, and it’s not clear whether it was the lights. Just say costs are down.</Copy>
<Copy k="know.why">You made sure you can back up what you share.</Copy>
<Copy k="slide.lights">New lights cut our energy costs</Copy>
<Copy k="slide.costs">Our energy costs are down</Copy>
<Copy k="slide.lower">lower than January</Copy>
<Copy k="slide.month1">Jan</Copy>
<Copy k="slide.month2">Feb</Copy>
<Copy k="slide.month3">Mar</Copy>
<Copy k="slide.month4">Apr</Copy>
<Copy k="slide.month5">May</Copy>
<Copy k="slide.month6">Jun</Copy>
<Copy k="slide.projected">Projected</Copy>
<Copy k="slide.next">New lights next:</Copy>
<Copy k="slide.office">{next} the main office</Copy>
<Copy k="slide.warehouse">{next} the warehouse</Copy>
<Copy k="aria.slide">Slide on a meeting room screen: {title}. {costs} {where}.</Copy>
<Copy k="aria.lower">40% lower than January. {costs}</Copy>
<Copy k="aria.months">Monthly costs from January to June.</Copy>
<Copy k="aria.projected">Monthly costs from January to June, with June projected.</Copy>

{/* Written from this widget's copy or code by \`node apps/academy/scripts/describe-widgets.ts\`, run at the
    repository root. Run it again after you edit its copy or code. described-from: a24cf0a62ddc2001 */}
<Copy k="widget.description">
  Exercise: a slide for a board presentation starts as a rough first draft,
  and the learner selects four prompts, each representing one of the four Ds
  of AI fluency: Delegation, Description, Discernment, and Diligence, to steer
  Claude toward a finished version. Each prompt can be toggled on or off, and
  the slide's title, chart, and footer line update to reflect which habits
  have been applied, while a short note explains what that habit accomplished.
  The goal is to see how applying all four habits together turns a generic,
  questionable first draft into a slide the learner can confidently present,
  reinforcing that steering means deciding, describing, checking, and taking
  responsibility for Claude's output.
</Copy>
<Copy k="widget.summary">
  Exercise: select four prompts, each representing a habit of steering Claude,
  to watch a rough slide draft change as you apply Delegation, Description,
  Discernment, and Diligence together.
</Copy>
`;export{e as default};