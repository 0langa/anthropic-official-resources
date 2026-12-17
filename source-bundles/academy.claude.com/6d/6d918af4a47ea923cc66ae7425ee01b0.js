var e=`# When Properties Collide

Over the last few lessons, we've covered four properties that shape how AI systems behave. Next token prediction, knowledge, working memory, and steerability. Now you have four lenses, but they don't exist in isolation. They're interconnected. Most real-world AI surprises aren't single-property failures. They're two properties meeting at the same time. And when you can name which two, the fix becomes obvious.

You asked Claude about a niche topic, and it gave you a paper title, author names, sounds great. Then you go to look it up, and it doesn't exist. This is next token prediction meeting knowledge. Next token prediction is doing what it always does, generating what a plausible answer looks like. A good citation has a title in the right cadence, a journal that sounds real, names that fit the field. Meanwhile, there's a knowledge gap underneath, and the model doesn't know the gap is there. It can't tell the difference between what it knows and what it's generating.

When you observe this, verify specifics independently. Or better, use a tool with source grounding so the model is retrieving real documents rather than generating citation-shaped text.

You set up careful constraints at the start of a long conversation. 20 messages later, Claude is ignoring half of them. This is working memory meeting steerability. Your early context has faded, either pushed out of the window or just receiving less attention than what you said recently. And because steerability works by following whatever instructions are most salient right now, your later messages are quietly overwriting the earlier ones. Resupply critical context. Or if the conversation has gotten unwieldy, start a fresh one and put the essentials up front.

Even before starting your conversation with AI, ask, "Which properties am I looking at with the task I'm trying to accomplish?" That question comes first because the diagnosis determines the fix. A knowledge problem and a working memory problem can produce outputs that look similar on the surface, but they need completely different responses. If you jump straight to, "How do I fix my prompt?" you're guessing. If you name the properties first, you're operating strategically.

This diagnostic step is Discernment in action. Naming the property level failure is exactly what turns vague dissatisfaction into a targeted iteration. You move from, "That wasn't quite right," to, "I need to reground this in a source," or "I need to invite pushback."

And it feeds back into Delegation. If you keep seeing the same compound failure on the same kind of task, that's signal. It tells you which task types to restructure, which to break into smaller pieces, which to keep for yourself. The patterns you diagnose today shape how you delegate tomorrow.
`;export{e as default};