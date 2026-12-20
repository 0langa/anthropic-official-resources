Lesson 12 of 13 · AI capabilities and limitationsWhen Properties Collide

# When Properties Collide

Lesson 1220 min

In this lessonBy the end, you’ll be able to

- Recognize that most AI failures involve two or more properties interacting
- Diagnose common failure patterns (hallucinated citations, long-conversation drift, confidently wrong math, agreeable bad premises) by identifying which properties are at play
- Apply a targeted fix based on which property is the limiting factor

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fai-capabilities-and-limitations%2Fwhen-properties-collide)

## Diagnosing AI failures[](https://academy.claude.com/courses/ai-capabilities-and-limitations/when-properties-collide)

Embedded media: https://www.youtube-nocookie.com/embed/SPkg5WRfnEE?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

When Properties Collide · 3 min

SummaryTranscript

The four properties don't operate in isolation. Most real failures are two of
them intersecting. Once you can name which two, you know which fix to reach
for.

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=SPkg5WRfnEE)

## Two properties meeting: diagnosing what went wrong[](https://academy.claude.com/courses/ai-capabilities-and-limitations/when-properties-collide)

Simulation: drag any two of four AI property nodes, such as Next Token Prediction and Knowledge, close together to reveal the failure mode their interaction causes and a targeted fix, showing that most AI failures come from two properties colliding.

### When Properties Collide

Most real-world AI failures are two properties meeting at the same time.

![](https://academy.claude.com/assets/v1/pictoInference-erlax6xg.png)Next Token PredictionGenerates what sounds right![](https://academy.claude.com/assets/v1/pictoGlobe-m728bgxx.png)KnowledgeKnows what it was trained on![](https://academy.claude.com/assets/v1/pictoChip-n1862015.png)Working MemoryAttends to what's nearby![](https://academy.claude.com/assets/v1/pictoKnobs-l02c6wf6.png)SteerabilityFollows the loudest instruction

drag two properties near each other to see what happens when they collide

## Key takeaways[](https://academy.claude.com/courses/ai-capabilities-and-limitations/when-properties-collide)

- **Real-world failures are usually two properties interacting**, not one.
- **Diagnostic pairs to recognize:**
  - Next Token Prediction + Knowledge (hallucinated specifics)
  - Working Memory + Steerability (long-conversation drift)
- **Naming the properties at play** points you straight to the fix: verify specifics, re-supply context, offload to code execution, or invite pushback.
- **This diagnostic move is Discernment applied.** You evaluate better when you know what kind of wrong you're looking at.

## Exercises[](https://academy.claude.com/courses/ai-capabilities-and-limitations/when-properties-collide)

### The Failure Diagnosis

Why? Most real-world AI failures aren't one property acting up. They're two properties meeting at the same time. Naming which two changes the fix entirely.

Think back across your experience with AI (including what you've observed during this course). Identify two or three times an AI output genuinely disappointed or surprised you. For each one, describe it in a sentence or two: what you asked, what you got, what was disappointing or surprising.

1. **Walk through each event with the AI.** Describe what happened and ask: "Based on the four properties (Next Token Prediction, Knowledge, Working Memory, Steerability), which ones were likely at play here, and why?"
2. **Evaluate its diagnosis against what you now know.** Do you agree? If not, push back. (Remember the sycophancy fingerprint from Lesson 3: the AI may agree with your framing too readily. If you think it's wrong, say so.)
3. **For each diagnosis, ask:** "Given that diagnosis, what's the most targeted fix?" If you can, test the adjustment right now on a similar task.

Now look at your Lesson 1 task list with all its accumulated annotations (property tags from Lesson 2, verification scores from Lesson 4, knowledge flags from Lesson 5, context needs from Lesson 6, goal statements from Lesson 7). For the tasks that gave you the most trouble, name which two properties were colliding. Write the diagnosis next to each one.

## Lesson reflection[](https://academy.claude.com/courses/ai-capabilities-and-limitations/when-properties-collide)

- Did naming the property pair change what fix you'd reach for? Before this course, would you have tried a different (less effective) fix?
- Which property pairing do you think you'll encounter most often in your day-to-day work?

## What's next[](https://academy.claude.com/courses/ai-capabilities-and-limitations/when-properties-collide)

In the final lesson, we consolidate what you've built, connect it back to the 4D Framework as a complete system, and point you to where to go deeper.

Was this helpful?
