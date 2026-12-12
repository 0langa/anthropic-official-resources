Lesson 25 of 40 · AI Fluency for Scientists (beta)Scope a skill for your own work

# Scope a skill for your own work

Lesson 255 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fai-fluency-for-scientists%2Fscope-a-skill)

Scoping a skill is a bit of an art. A **skill** is a set of written instructions that Claude opens when a job matches it. A well-scoped skill is three things:

- **Useful.** It does something you need, and need often.
- **A good use of what AI can do.** It plays to the AI’s strengths, such as reading, sorting, reshaping and drafting.
- **Verifiable.** You can check whether the result is right.

In this exercise you will scope a skill for your own work, ask Claude to write it, and trim its instructions.

## Try it in Claude[](https://academy.claude.com/courses/ai-fluency-for-scientists/scope-a-skill)

**Examples of well-scoped skills**

A skill can cover one step, or several steps that belong together.

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">The skill</th><th class="border-b border-strong p-sm text-left font-medium">Why it is well scoped</th></tr></thead><tbody><tr><td class="border-b p-sm"><strong>Run clean-up.</strong> Turn this plate-reader export into a table with the columns well, sample, replicate and value. Flag any replicate that differs from the others by more than 20%, and add one summary row per sample. Change no values, and list any rows you couldn’t place.</td><td class="border-b p-sm">You need it after every run. Reshaping and flagging is slow for you and quick for an AI. You can spot-check the values against the export.</td></tr><tr><td class="border-b p-sm"><strong>Bench sheet.</strong> From this protocol and my number of samples, give the volume of each reagent with 10% extra, and show the arithmetic.</td><td class="border-b p-sm">You need it before every experiment. An AI can read a protocol and scale it. The arithmetic is shown, so you can check each line.</td></tr><tr><td class="border-b p-sm"><strong>Reviewer comments.</strong> Split this decision letter into a table with one comment per row, word for word, numbered R1.1, R1.2 and so on. Group the comments that ask for the same thing, and mark each one as new analysis, a text change or a rebuttal. Leave an empty column for my response.</td><td class="border-b p-sm">Every revision starts this way. An AI is good at sorting long text. The comments are word for word, so you can check them against the letter.</td></tr><tr><td class="border-b p-sm"><strong>Methods paragraph.</strong> Turn these bench notes into the methods paragraph for this one assay. Use only what is written, and list what is missing.</td><td class="border-b p-sm">You write one for every assay. An AI drafts well from notes. It uses only what is written, so you can check it against your notes.</td></tr><tr><td class="border-b p-sm"><strong>Action list.</strong> From these meeting notes, list each action, its owner and its due date. Write “unassigned” rather than guess.</td><td class="border-b p-sm">You need it after every meeting. An AI is good at pulling items out of messy notes. You were in the room, so you can tell what is missing.</td></tr></tbody></table>

1. Now think about your own work. What is a skill you might try? If you need ideas, think of the jobs you repeat most often, or look at your “workflow steps” file.

Describe what you want

A sentence or two is enough.

There are two ways to make a skill. You can tell Claude what you want upfront, or you can do the work first and then ask Claude to turn what you did into a skill. For now, ask Claude upfront.

2. Go to your course chat and ask Claude to help you scope it. Claude’s answer is advice, and you know your work better than it does. Push back where you disagree.

I want to make a skill. Here is what I want it to do: [the skill you want]

Help me scope it, so that it is useful, a good use of what you can do, and verifiable. Don't make the skill yet.

Copy prompt

3. Ask Claude to write the skill, then read the instructions. Get rid of anything confusing or unnecessary. Then tell Claude to save the skill, and give it a name you will remember. If Claude can’t save skills for you, ask it for a step-by-step guide.

In the same chat:

Now write the skill. Show me the markdown instructions before you save it.

Copy prompt

4. Give your skill a trigger. This is optional. A trigger is a slash command or a short phrase that runs the skill whenever you want it.

In the same chat:

Give this skill a short trigger, such as a slash command or a phrase, so that I can run it whenever I want. Tell me exactly what to type.

Copy prompt

## Key takeaway[](https://academy.claude.com/courses/ai-fluency-for-scientists/scope-a-skill)

Scoping a skill is a bit of an art. Aim for a skill that is useful, a good use of what AI can do, and verifiable. Then read its instructions, and cut anything confusing or unnecessary.

Was this helpful?
