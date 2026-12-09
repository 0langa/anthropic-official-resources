# AI Fluency for Scientists (beta)

A structured program that teaches you how to approach your work in an AI-fluent way.

40 lessons3 hrNo completion badge

[Continue course](https://academy.claude.com/courses/ai-fluency-for-scientists/decide-what-data-to-share)[Sign in to save progress](https://academy.claude.com/login?returnTo=%2Fcourses%2Fai-fluency-for-scientists)

![](https://academy.claude.com/assets/v1/thumbnail.light-o07wukcy.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-jtivm6ws.png)

What you’ll learnBy the end of this course, you’ll be able to

- Get help analyzing sensitive data without sharing the data
- Ask for answers you can check, with the code, assumptions and sources shown
- Hand off a whole workflow, and test whether you can trust the result

Each lesson takes 2 to 7 minutes, and most of them are hands-on exercises in Claude.

## What you will build[](https://academy.claude.com/courses/ai-fluency-for-scientists/decide-what-data-to-share)

- A workspace where Claude already knows your research, so you stop explaining it
- An agent that finds the new papers in your field and reports to you every week
- A five-task benchmark that shows whether a new model is better at your work

## Who this course is for[](https://academy.claude.com/courses/ai-fluency-for-scientists/decide-what-data-to-share)

Working scientists in the life sciences: bench, computational or clinical. No AI experience needed.

## Lay the groundwork

Before you give an AI your work, develop a plan for how you will collaborate with it and what data you feel comfortable sharing with it. By the end of this section you will have an understanding of different approaches for collaborating with AI, and rules for what you want to share.

- [1Set a daily reminder2 min](https://academy.claude.com/courses/ai-fluency-for-scientists/set-a-daily-reminder)
- [2See how scientists are using AI3 min](https://academy.claude.com/courses/ai-fluency-for-scientists/see-how-scientists-use-ai)
- [3Come up with starting use cases for AI5 min](https://academy.claude.com/courses/ai-fluency-for-scientists/come-up-with-use-cases)
- [4Read your AI tool’s privacy policy3 min](https://academy.claude.com/courses/ai-fluency-for-scientists/read-the-privacy-policy)
- [5

  # Decide what data you can share with AI

  5 min](https://academy.claude.com/courses/ai-fluency-for-scientists)

  Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

  Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fai-fluency-for-scientists%2Fdecide-what-data-to-share)

  Some decisions about sharing data with AI are easy. Many are not. Three questions help you decide:

  - **Whose data is it?**
  - **Could the data identify a person?**
  - **Does your agreement with this tool cover this data?**

  In this exercise you will work through seven cases to develop your own sharing rules.

  ## Try it in Claude[](https://academy.claude.com/courses/ai-fluency-for-scientists/decide-what-data-to-share)

  ### Sort seven cases

  Assume that your institution has approved using an AI tool for unpublished research, but not for patient data.

  Drag each card into a bin, or select a card and then its bin.

  - A collaborator’s unpublished data, which they emailed to you
  - A screenshot of an error message, with patient sample IDs in the background
  - Your lab’s own results from a mouse cell line, with no outside agreements
  - Human genomic data that you hold under a controlled-access agreement
  - A table from a rare disease study, with names removed but ages and dates kept
  - A result that your lab may want to patent
  - A script with a password or API key in it

  Share it

  Change it first

  Ask first

  Don’t share it

  7 cards left to sort.

  This is our sort, not a rule. Your institution’s policy and your agreements decide. If you were more cautious than we were, that is fine.

  **Have Claude write the analysis, and run it yourself**

  1. Open [claude.ai(opens in new tab)](https://claude.ai/) and start a new chat. This prompt describes a sample dataset and gives Claude none of it.

  I have a patient dataset that I can't share with you. Each row is one patient. The columns are: age in years, sex, treatment group (A or B), a blood marker at the start, the same marker at 12 weeks, and whether the patient dropped out.

  Make up a stand-in file with 40 rows in this format. Then write code that compares the change in the marker between the two groups, and test it on the stand-in file. Tell me how to run the same code on my real file, on my own computer, outside Claude.

  

  Open in Claude

  2. Look at what you got. You should have code that runs, and you shared no data to get it. To use this on your own work, replace the list of columns with yours. Run the code outside Claude, and check errors and results for patient or other restricted data before you paste them back.
  3. Write your own sharing rules.

  In the same chat:

  I'm a [your role] and my work focuses on [your research area]. List the kinds of material I probably handle. For each one, suggest whether to share it with an AI tool, change it first, ask first, or not share it, based on three questions: whose is it, could it identify a person, and does my agreement with the tool cover it?

  Let me correct the list. Then give it to me as a file called “sharing rules” that I can download.

  Copy prompt

  4. Correct the list, then download the file. Claude doesn’t know your institution’s policy, so mark anything you aren’t sure of as “ask first.” Keep the file where you can find it, because you will give it to Claude later.

  ## Key takeaway[](https://academy.claude.com/courses/ai-fluency-for-scientists/decide-what-data-to-share)

  Before you share anything with an AI tool, ask whose it is, whether it could identify a person, and whether your agreement with the tool covers it.

  Was this helpful?

  [Done](https://academy.claude.com/courses/ai-fluency-for-scientists)
- [6Check whether your team can get verified for life sciences work3 min](https://academy.claude.com/courses/ai-fluency-for-scientists/check-life-sciences-verification)

## Give AI the context and goals it needs

AIs tend to give generic answers unless they have context about your work. This section shows you what an AI needs to know to be helpful, and how to make that context persist between sessions. By the end of this section you will have an AI that already knows your research, your methods and your goals, plus five experiments to try with it.

- [7Give the AI the right context5 min](https://academy.claude.com/courses/ai-fluency-for-scientists/give-the-right-context)
- [8Set a clear goal for you and for the AI5 min](https://academy.claude.com/courses/ai-fluency-for-scientists/set-a-clear-goal)
- [9Change how you ask questions to get answers you can validate5 min](https://academy.claude.com/courses/ai-fluency-for-scientists/ask-for-answers-you-can-validate)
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
