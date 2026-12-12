Lesson 27 of 40 · AI Fluency for Scientists (beta)Write an eval for your skill

# Write an eval for your skill

Lesson 275 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fai-fluency-for-scientists%2Fwrite-an-eval-for-your-skill)

An **eval** is a reusable way to tell whether your skill did a good job. It names the attributes of a good output, and says what passing looks like for each one. You know what good looks like in your work, so write the first version yourself.

In this exercise you will write an eval for your skill, ask Claude to help you improve it, and use it to grade a result.

## Try it in Claude[](https://academy.claude.com/courses/ai-fluency-for-scientists/write-an-eval-for-your-skill)

**A real eval**

This eval is for an AI that reviews clinical trial documents and flags possible errors. Each error it flagged was graded against seven criteria. Here are three of them.

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">What it checks</th><th class="border-b border-strong p-sm text-left font-medium">Passes when</th></tr></thead><tbody><tr><td class="border-b p-sm"><strong>Is the error real?</strong></td><td class="border-b p-sm">The document’s own text proves the error. For example, two sections give different sample sizes.</td></tr><tr><td class="border-b p-sm"><strong>Does it affect the results?</strong></td><td class="border-b p-sm">Correcting it would change the trial’s rule for declaring success, its stated statistical power, or the width of its confidence intervals.</td></tr><tr><td class="border-b p-sm"><strong>Is it a mistake, not a choice?</strong></td><td class="border-b p-sm">It looks like an oversight. If the document explains the choice, or a careful author could reasonably have made it on purpose, it fails.</td></tr></tbody></table>

Write your eval

Write three attributes of a good output from your skill. After each one, write a line that says what passing looks like.

1. Go to your course chat. Ask Claude to help you improve what you wrote.

Here is an eval I wrote for my [name of your skill] skill:

[your eval]

How would you improve it? Point out any line that two people could grade differently, and anything important I left out. Suggest changes, but don't rewrite it for me.

Copy prompt

2. Decide which suggestions to take. Edit your eval in the box above. Claude’s suggestions are advice, and you decide what counts as good.
3. **Start a new chat**, so that Claude has only the skill to go on. Before you send your first message, turn memory off for this chat only, if it’s on. [See how in the Help Center(opens in new tab)](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context). Run the skill.

In the new chat:

Make up a realistic input for my [name of your skill] skill and show it to me. Then use the skill on it.

Copy prompt

4. Grade the result yourself, then ask Claude to grade it. Where the two of you disagree, the line is too vague, so rewrite it.

In the same chat:

Grade that result against this eval:

[your eval]

Give me pass or fail for each line, with the evidence.

Copy prompt

5. Save the eval with the skill.

In the same chat:

Add the final eval to the end of my [name of your skill] skill, under the heading “How to check the result.” Then show me the instructions.

Copy prompt

## Key takeaway[](https://academy.claude.com/courses/ai-fluency-for-scientists/write-an-eval-for-your-skill)

An eval is a reusable way to tell whether a result is good. Write it yourself first, because you know what good looks like. Then use AI to make it sharper.

Was this helpful?
