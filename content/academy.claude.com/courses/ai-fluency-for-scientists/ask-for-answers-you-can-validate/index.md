# AI Fluency for Scientists (beta)

A structured program that teaches you how to approach your work in an AI-fluent way.

40 lessons3 hrNo completion badge

[Continue course](https://academy.claude.com/courses/ai-fluency-for-scientists/ask-for-answers-you-can-validate)[Sign in to save progress](https://academy.claude.com/login?returnTo=%2Fcourses%2Fai-fluency-for-scientists)

![](https://academy.claude.com/assets/v1/thumbnail.light-o07wukcy.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-jtivm6ws.png)

What you’ll learnBy the end of this course, you’ll be able to

- Get help analyzing sensitive data without sharing the data
- Ask for answers you can check, with the code, assumptions and sources shown
- Hand off a whole workflow, and test whether you can trust the result

Each lesson takes 2 to 7 minutes, and most of them are hands-on exercises in Claude.

## What you will build[](https://academy.claude.com/courses/ai-fluency-for-scientists/ask-for-answers-you-can-validate)

- A workspace where Claude already knows your research, so you stop explaining it
- An agent that finds the new papers in your field and reports to you every week
- A five-task benchmark that shows whether a new model is better at your work

## Who this course is for[](https://academy.claude.com/courses/ai-fluency-for-scientists/ask-for-answers-you-can-validate)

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
- [9

  # Change how you ask questions to get answers you can validate

  5 min](https://academy.claude.com/courses/ai-fluency-for-scientists)

  Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

  Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fai-fluency-for-scientists%2Fask-for-answers-you-can-validate)

  In this module you will learn how to ask a question so that you can validate the AI’s answer.

  When you ask an AI a question, it returns an answer based on statistical probabilities. This is very powerful: the AI has to understand a lot to answer any question at all. But it has limits, too.

  For example, if you ask it to pick a random number between 1 and 10, it often picks 7. Why? Let's look at a random distribution compared to the distribution of how humans would answer that question.

  ## Why 7?[](https://academy.claude.com/courses/ai-fluency-for-scientists/ask-for-answers-you-can-validate)

  Each chart shows how often each number comes up when you ask, “Pick a random number between 1 and 10.”

  ![Three bar charts of the numbers 1 to 10. A random number generator picks each about 10% of the time. People pick 7 about 28% of the time, more than any other number. An AI picks 7 most of the time.](https://academy.claude.com/assets/v1/pick-a-number-l3v8phkj.png)

  With a random number generator, every number is equally likely. People have favorites, and 7 is the most common. AI learned from what people wrote, and it gives the most likely answer.

  The 28% is from Kubovy and Psotka (1976), who asked 558 people for the first digit that came to mind. The other bars for people and for the AI are drawn to show the idea, not measured.

  ## Try it in Claude[](https://academy.claude.com/courses/ai-fluency-for-scientists/ask-for-answers-you-can-validate)

  1. Go ahead and try it. Open [claude.ai(opens in new tab)](https://claude.ai/) and paste this prompt. Try it as many times as you like, in a new chat each time. How often do you get the number 7?

  In a new chat:

  Pick a random number between 1 and 10.

  Copy prompt

  2. Now try this.

  In another new chat:

  Make a small random number generator and use it to pick a random number between 1 and 10.

  Copy prompt

  If you ask the question this way, you will actually get a random number. Claude is no longer predicting the likeliest answer. It writes a short program, runs it, and reports the result.

  So the way you ask a question changes how the AI arrives at its answer. This is important when you want to validate an answer, because you can ask for it in a form that shows the underlying assumptions the AI is making.

  3. Try that on a question that matters to you. Go back to your course chat, where Claude gave you five experiments.

  In your course chat:

  Of the experiments we brainstormed, which is the best to start with?

  Copy prompt

  4. Like the 7, that pick is the likeliest answer, and it rests on assumptions you can’t see yet. Now ask for a model that you can check and edit.

  In the same chat:

  Build me a prioritization model for my five experiments that I can edit. List the assumptions you are making. Let me change any assumption to see how the ranking changes.

  Copy prompt

  5. Change one assumption that is wrong for you. See whether a different experiment comes out on top.

  ## Key takeaway[](https://academy.claude.com/courses/ai-fluency-for-scientists/ask-for-answers-you-can-validate)

  The way you ask a question changes how the AI arrives at its answer. When an answer matters, ask in a way that lets you validate how it got there.

  ## Go deeper[](https://academy.claude.com/courses/ai-fluency-for-scientists/ask-for-answers-you-can-validate)

  - **Coming soon: How can you tell what an AI is thinking?** Shows why an AI’s own account of its reasoning can be wrong, what researchers see when they look inside the model, and when to check the source yourself.
  - **Coming soon: How does an AI learn right from wrong?** Explains how Claude’s character is shaped: learning from text, a written constitution, and feedback in training.

  Was this helpful?

  [Done](https://academy.claude.com/courses/ai-fluency-for-scientists)
- [10Give Claude persistent context7 min](https://academy.claude.com/courses/ai-fluency-for-scientists/give-claude-persistent-context)
- [11Learn how Claude’s memory works3 min](https://academy.claude.com/courses/ai-fluency-for-scientists/learn-how-memory-works)
- [12Give Claude a space to work3 min](https://academy.claude.com/courses/ai-fluency-for-scientists/give-claude-a-space-to-work)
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
