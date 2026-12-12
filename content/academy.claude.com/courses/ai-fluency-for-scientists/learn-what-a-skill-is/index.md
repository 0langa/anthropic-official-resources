Lesson 23 of 40 · AI Fluency for Scientists (beta)Learn what a skill is

# Learn what a skill is

Lesson 235 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fai-fluency-for-scientists%2Flearn-what-a-skill-is)

A skill is a folder that contains a set of written instructions that Claude can follow. Claude reads the full instructions only when a job calls for them. This solves a practical problem. If you reuse a long prompt, such as a funding search, you have to find it and paste it every time. You could add it to your instructions in Settings, but those are added to every chat, whether or not that chat needs them.

In this exercise you will make a simple skill. To make it easy to test, it has one rule: any time you ask Claude for a description of a dog, every word starts with the letter A. You will read the instructions Claude writes, trim them, look at the parts of the skill, and then test it.

## Try it in Claude[](https://academy.claude.com/courses/ai-fluency-for-scientists/learn-what-a-skill-is)

1. Go to your course chat and ask Claude to make the skill. If Claude saves the skill right away, that is fine. The next steps will change it.

I want you to make a skill where every time I ask you to describe a dog, you write a description where every word starts with the letter A.

Copy prompt

2. Ask to see the instructions Claude wrote. A skill’s instructions are a plain text file, written in a simple format called markdown.

In the same chat:

Show me the markdown instructions you wrote as they would appear if I opened the file. My goal is to understand the anatomy of a skill.

Copy prompt



What to look for

- **How much text there is.** There is likely a lot of it, probably far more than the job needs.
- **The golden rule of prompting.** “Key test: Show your prompt to a colleague with minimal context on the task and ask them to follow it. If they’d be confused, Claude will be too.”
- **Your common sense.** As you read through the skill, ask yourself whether Claude really needs all that instruction, or whether it only makes the skill more confusing.

3. Give Claude feedback about how to improve the skill.

In the same chat:

Is all of this really necessary? What if we only kept the first rule and nothing else?

Copy prompt

4. Ask for a diagram of the skill’s parts.

In the same chat:

Now create a diagram to show me all the components of this skill: what each component is and does, and what it actually looks like.

Copy prompt

5. Ask Claude to create the skill. If it already saved one in step 1, it should replace it with the shorter version. If Claude can’t save skills for you, ask it for a step-by-step guide.

In the same chat:

Great, create the skill.

Copy prompt

6. **Start a new chat**, so that Claude can’t see this conversation and only the skill carries over. Before you send your first message, turn memory off for this chat only, if it’s on. [See how in the Help Center(opens in new tab)](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context). You should see an empty chat.

In the new chat:

Describe a dog.

Copy prompt



What to look for

**The first letter of every word.** Every word of the description should start with A. You did not mention the rule in this chat, so Claude can only have taken it from the skill. If the rule was not followed, ask Claude whether it can see the skill.

The figure below shows a whole skill, taken apart: a folder with a name, and inside it a file of written instructions. Its three example skills are everyday ones, made up to show the idea.

## What is inside a skill?[](https://academy.claude.com/courses/ai-fluency-for-scientists/learn-what-a-skill-is)

A skill is an ordinary folder with a text file of instructions inside. The file tells the AI how you want the job done, in plain English. It is written in Markdown, which is ordinary text with a few symbols: # for a heading, - for a list item. The lines at the top say what the skill is called and when to use it.

### Look inside three skills

Day plannerProofreaderPlain English

You type “Plan my day.” The AI opens `day-planner/SKILL.md` and follows it.

markdown

```
---
name: day-planner
description: Use this when I ask you to plan my day.
---

# Day planner

## Steps

- Check my email for anything I need to do.
- Check my calendar for anything I need to do.
- Make one plan for the day, with a time for each thing.

## Keep in mind

- Put anything due today first.
- Say where each thing came from: email or calendar.
- Keep noon to 1:00 free for lunch.
- Don't reply to any email or change my calendar. Only make the plan.
```

You type “Proofread this.” The AI opens `proofreader/SKILL.md` and follows it.

markdown

```
---
name: proofreader
description: Use this when I ask you to proofread something.
---

# Proofreader

## Steps

- Fix spelling, grammar, and punctuation.
- Check that names, dates, and numbers stay the same all the way through.
- List every change, with the old words beside the new.

## Keep in mind

- Leave my wording alone. If a sentence is hard to follow, point it out, but don't rewrite it.
- Use American spelling, and a comma before the "and" in a list.
- Write numbers under 10 as words.
- Never change anything inside quotation marks.
```

You type “Put this in plain English.” The AI opens `plain-english/SKILL.md` and follows it.

markdown

```
---
name: plain-english
description: Use this when I ask you to put something in plain English.
---

# Plain English

## Steps

- Say what it means in three short sentences.
- List anything I have to do, and by when.
- Point out anything that will cost me money, and how much.

## Keep in mind

- I'm not a lawyer or an accountant. Explain any term you can't avoid.
- Quote the exact words behind anything I have to do, so I can find them.
- If a part is unclear, say so. Don't guess.
- Tell me if I should get advice before I sign.
```

These three skills are made up to show the idea.

Read the files: every line is something you could have typed yourself.

## Key takeaway[](https://academy.claude.com/courses/ai-fluency-for-scientists/learn-what-a-skill-is)

A **skill** is a set of written instructions that Claude opens when a job calls for it. You can read it, question it and trim it. Keep only what a colleague would need to do the job.

Was this helpful?
