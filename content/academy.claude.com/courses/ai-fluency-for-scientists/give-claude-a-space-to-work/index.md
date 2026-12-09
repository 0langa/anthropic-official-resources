# AI Fluency for Scientists (beta)

A structured program that teaches you how to approach your work in an AI-fluent way.

40 lessons3 hrNo completion badge

[Continue course](https://academy.claude.com/courses/ai-fluency-for-scientists/give-claude-a-space-to-work)[Sign in to save progress](https://academy.claude.com/login?returnTo=%2Fcourses%2Fai-fluency-for-scientists)

![](https://academy.claude.com/assets/v1/thumbnail.light-o07wukcy.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-jtivm6ws.png)

What you’ll learnBy the end of this course, you’ll be able to

- Get help analyzing sensitive data without sharing the data
- Ask for answers you can check, with the code, assumptions and sources shown
- Hand off a whole workflow, and test whether you can trust the result

Each lesson takes 2 to 7 minutes, and most of them are hands-on exercises in Claude.

## What you will build[](https://academy.claude.com/courses/ai-fluency-for-scientists/give-claude-a-space-to-work)

- A workspace where Claude already knows your research, so you stop explaining it
- An agent that finds the new papers in your field and reports to you every week
- A five-task benchmark that shows whether a new model is better at your work

## Who this course is for[](https://academy.claude.com/courses/ai-fluency-for-scientists/give-claude-a-space-to-work)

Working scientists in the life sciences: bench, computational or clinical. No AI experience needed.

## Lay the groundwork

Before you give an AI your work, develop a plan for how you will collaborate with it and what data you feel comfortable sharing with it. By the end of this section you will have an understanding of different approaches for collaborating with AI, and rules for what you want to share.

- [1Set a daily reminder2 min](https://academy.claude.com/courses/ai-fluency-for-scientists/set-a-daily-reminder)
- [2See how scientists are using AI3 min](https://academy.claude.com/courses/ai-fluency-for-scientists/see-how-scientists-use-ai)
- [3Come up with starting use cases for AI5 min](https://academy.claude.com/courses/ai-fluency-for-scientists/come-up-with-use-cases)
- [4Read your AI tool’s privacy policy3 min](https://academy.claude.com/courses/ai-fluency-for-scientists/read-the-privacy-policy)
- [5Decide what data you can share with AI5 min](https://academy.claude.com/courses/ai-fluency-for-scientists/decide-what-data-to-share)
- [6Check whether your team can get verified for life sciences work3 min](https://academy.claude.com/courses/ai-fluency-for-scientists/check-life-sciences-verification)

## Give AI the context and goals it needs

AIs tend to give generic answers unless they have context about your work. This section shows you what an AI needs to know to be helpful, and how to make that context persist between sessions. By the end of this section you will have an AI that already knows your research, your methods and your goals, plus five experiments to try with it.

- [7Give the AI the right context5 min](https://academy.claude.com/courses/ai-fluency-for-scientists/give-the-right-context)
- [8Set a clear goal for you and for the AI5 min](https://academy.claude.com/courses/ai-fluency-for-scientists/set-a-clear-goal)
- [9Change how you ask questions to get answers you can validate5 min](https://academy.claude.com/courses/ai-fluency-for-scientists/ask-for-answers-you-can-validate)
- [10Give Claude persistent context7 min](https://academy.claude.com/courses/ai-fluency-for-scientists/give-claude-persistent-context)
- [11Learn how Claude’s memory works3 min](https://academy.claude.com/courses/ai-fluency-for-scientists/learn-how-memory-works)
- [12

  # Give Claude a space to work

  3 min](https://academy.claude.com/courses/ai-fluency-for-scientists)

  Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

  Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fai-fluency-for-scientists%2Fgive-claude-a-space-to-work)

  You can give Claude standing instructions. Claude already has a set of standing instructions built in, called its **system prompt**. You can [read Claude’s system prompt here(opens in new tab)](https://platform.claude.com/docs/en/release-notes/system-prompts). The system prompt is part of Claude’s context, so it is sent along with every message you send.

  There are other ways to give Claude standing instructions that are more flexible than adding global instructions. These include:

  - **A folder with files that Claude can reference.** It can be a Claude project, a connected third-party cloud drive, or a folder on your computer. Use this approach for context you want Claude to access selectively.
  - **A skill.** This is a set of standing instructions you can trigger when helpful.
  - **Claude’s memory.** If it is turned on, Claude takes notes on important things you share and includes those notes in its context.

  ## What is included in Claude's context window?[](https://academy.claude.com/courses/ai-fluency-for-scientists/give-claude-a-space-to-work)

  <table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">What</th><th class="border-b border-strong p-sm text-left font-medium">Who writes it, and when Claude reads it</th></tr></thead><tbody><tr><td class="border-b p-sm"><strong>System prompt</strong></td><td class="border-b p-sm">Anthropic writes it. It is in every chat.</td></tr><tr><td class="border-b p-sm"><strong>Global instructions</strong></td><td class="border-b p-sm">You write them. They are in every chat.</td></tr><tr><td class="border-b p-sm"><strong>Memory</strong></td><td class="border-b p-sm">Claude writes the notes, if memory is turned on. They are in every chat.</td></tr><tr><td class="border-b p-sm"><strong>A folder with files</strong></td><td class="border-b p-sm">You and Claude write them. Claude reads a file when the task needs it. In a Claude project, it can read all of them in every chat.</td></tr><tr><td class="border-b p-sm"><strong>A skill</strong></td><td class="border-b p-sm">Instructions for one kind of job. Claude loads them when the skill is triggered.</td></tr><tr><td class="border-b p-sm"><strong>Your message</strong></td><td class="border-b p-sm">You write it. It comes after the standing instructions.</td></tr></tbody></table>

  The system prompt, your instructions and memory take up room in every chat. A skill takes up little room until it is used. So do files, unless they are in a Claude project.

  ## Try it in Claude[](https://academy.claude.com/courses/ai-fluency-for-scientists/give-claude-a-space-to-work)

  In this exercise you will set up a folder with files where Claude can track important context about your work.

  1. Go to your course chat.

  My goal is to ensure you have the context you need about my work, my goals, my preferences, etc. without me having to tell you every time. I would like to set this up as a folder structure that you have read and write access to. First, give me three different options for where we can create this folder.

  Copy prompt

  2. Now, have a conversation with Claude. Ask any clarifying questions, and continue until Claude has set up a set of folders for you. If you want it to connect to a third-party cloud provider, ask it for a step-by-step guide on how to do that.
  3. Don’t worry about getting the folder structure exactly right. It’s very easy to change later.

  ## Key takeaway[](https://academy.claude.com/courses/ai-fluency-for-scientists/give-claude-a-space-to-work)

  You likely have context that is relevant to some, but not all, of your conversations. Claude can keep this context organized in folders so it can pull it only when relevant.

  Was this helpful?

  [Done](https://academy.claude.com/courses/ai-fluency-for-scientists)
- [13Let Claude interview you7 min](https://academy.claude.com/courses/ai-fluency-for-scientists/let-claude-interview-you)
- [14Learn from other scientists: what they use AI for2 min](https://academy.claude.com/courses/ai-fluency-for-scientists/what-other-scientists-use-ai-for)

## Build good habits for working with AI

How you work with an AI affects the result as much as what you ask for. These habits apply to any task and any AI tool, and they keep you in control of your work and your decisions. By the end of this section you will have seven habits that get you better results from any AI tool, while the thinking and the decisions stay yours.

- [15Treat the first output as a draft5 min](https://academy.claude.com/courses/ai-fluency-for-scientists/treat-the-first-output-as-a-draft)
- [16Break a workflow down into steps5 min](https://academy.claude.com/courses/ai-fluency-for-scientists/break-a-workflow-into-steps)
- [17Decide roles for you and the AI7 min](https://academy.claude.com/courses/ai-fluency-for-scientists/decide-roles-for-you-and-the-ai)
- [18Try speaking out loud5 min](https://academy.claude.com/courses/ai-fluency-for-scientists/try-speaking-out-loud)
- [19Use AI to model decisions, not to decide5 min](https://academy.claude.com/courses/ai-fluency-for-scientists/use-ai-to-model-decisions)
- [20Write with AI, and stay accountable for what you send7 min](https://academy.claude.com/courses/ai-fluency-for-scientists/write-with-ai)
- [21Find out what you have to disclose3 min](https://academy.claude.com/courses/ai-fluency-for-scientists/find-out-what-to-disclose)
- [22Learn from other scientists: their top lessons2 min](https://academy.claude.com/courses/ai-fluency-for-scientists/other-scientists-top-lessons)

## Learn to work agentically

In a chat, you direct every step, so the AI saves you time only while you are there. This section shows you how to hand over a whole workflow, and how to know whether you can trust the result. By the end of this section you will have a tested skill that does part of your work the way you would, and an agent that reports on your field every week.

- [23Learn what a skill is5 min](https://academy.claude.com/courses/ai-fluency-for-scientists/learn-what-a-skill-is)
- [24Do the work, then ask for the skill5 min](https://academy.claude.com/courses/ai-fluency-for-scientists/do-the-work-then-ask-for-the-skill)
- [25Scope a skill for your own work5 min](https://academy.claude.com/courses/ai-fluency-for-scientists/scope-a-skill)
- [26Test your skill and make one improvement5 min](https://academy.claude.com/courses/ai-fluency-for-scientists/test-your-skill)
- [27Write an eval for your skill5 min](https://academy.claude.com/courses/ai-fluency-for-scientists/write-an-eval-for-your-skill)
- [28Give Claude an outcome, not instructions3 min](https://academy.claude.com/courses/ai-fluency-for-scientists/give-claude-an-outcome)
- [29Learn what an agent is7 min](https://academy.claude.com/courses/ai-fluency-for-scientists/learn-what-an-agent-is)
- [30Learn from other scientists: their favorite skills and agents2 min](https://academy.claude.com/courses/ai-fluency-for-scientists/other-scientists-skills-and-agents)

## Find the edge of Claude's evolving capabilities

AI capabilities are advancing rapidly. To be truly AI literate, you'll need to stay adaptive, keep an experimental mindset, and learn to think bigger about what's possible. By the end of this section you will have a first-hand sense of how far AI can go today, and a more ambitious version of one of your own ideas.

- [31Find the limit: try something you expect to fail5 min](https://academy.claude.com/courses/ai-fluency-for-scientists/find-the-limit)
- [32Think more ambitiously: level up your ideas2 min](https://academy.claude.com/courses/ai-fluency-for-scientists/think-more-ambitiously)
- [33Push the visualization capabilities: ask what it can show you5 min](https://academy.claude.com/courses/ai-fluency-for-scientists/push-visualization)
- [34Push the data capabilities: bring your data together3 min](https://academy.claude.com/courses/ai-fluency-for-scientists/push-data)
- [35Learn from other scientists: how they push the limits2 min](https://academy.claude.com/courses/ai-fluency-for-scientists/how-other-scientists-push-the-limits)

## Set benchmarks for the progress that matters to you

New models come out often, and their public scores say little about your own work. This section gives you a repeatable way to measure whether AI is getting better at the tasks you care about, and to decide in advance what you will do when it is. By the end of this section you will have your own benchmark, so when a new model comes out you can tell in minutes whether it is better at your work.

- [36Learn what a benchmark is3 min](https://academy.claude.com/courses/ai-fluency-for-scientists/learn-what-a-benchmark-is)
- [37Build a small benchmark from your own work7 min](https://academy.claude.com/courses/ai-fluency-for-scientists/build-a-small-benchmark)
- [38Run it twice3 min](https://academy.claude.com/courses/ai-fluency-for-scientists/run-your-benchmark-twice)
- [39Decide what each score would change3 min](https://academy.claude.com/courses/ai-fluency-for-scientists/decide-what-each-score-would-change)
- [40Learn from other scientists: the benchmarks they built2 min](https://academy.claude.com/courses/ai-fluency-for-scientists/benchmarks-other-scientists-built)
