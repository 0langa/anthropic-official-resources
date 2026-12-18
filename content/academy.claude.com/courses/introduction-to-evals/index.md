[All courses](https://academy.claude.com/courses)

# Introduction to evals

Test Claude on your own data, so you know which model and prompt to use.

Free course4 lessons · 1 hr

[Start course](https://academy.claude.com/courses/introduction-to-evals/when-to-use-what-model)[Sign in to save progress](https://academy.claude.com/login?returnTo=%2Fcourses%2Fintroduction-to-evals)

[![](https://academy.claude.com/assets/v1/hero-febiom3m.png)Lesson 1 · When to use what model12 min](https://academy.claude.com/courses/introduction-to-evals/when-to-use-what-model)

## What you’ll be able to do

[01Choose the right modelSet an accuracy target, then find the most cost-effective model that meets it.Lesson 1Start at lesson 1](https://academy.claude.com/courses/introduction-to-evals/when-to-use-what-model)[02Build a small evalTurn your data into test cases, then grade Claude’s answers with code and an LLM judge.Lesson 2Start at lesson 2](https://academy.claude.com/courses/introduction-to-evals/build-a-minimum-viable-eval)[03Improve your promptLook at what Claude got wrong, then fix your prompt before you pay for a larger model.Lesson 3Start at lesson 3](https://academy.claude.com/courses/introduction-to-evals/iterate-the-prompt-before-you-upgrade-the-model)[04Keep testing after launchTest every prompt change before you merge it, and check live traffic for drops in accuracy.Lesson 4Start at lesson 4](https://academy.claude.com/courses/introduction-to-evals/evals-in-production)

LessonsLessonsAbout this courseAbout this course

## Lessons

Go in order, or jump to the one you need.

### Before launch

[![](https://academy.claude.com/assets/v1/when-to-use-what-model-j6ti3pij.png)When to use what modelLesson 1 · Read and watch · 12 minStart](https://academy.claude.com/courses/introduction-to-evals/when-to-use-what-model)[![](https://academy.claude.com/assets/v1/build-a-minimum-viable-eval-jte2oun8.png)Build a minimum viable evalLesson 2 · Read and watch · 14 min](https://academy.claude.com/courses/introduction-to-evals/build-a-minimum-viable-eval)[![](https://academy.claude.com/assets/v1/iterate-the-prompt-before-you-upgrade-the-model-c2m373sa.png)Iterate the prompt before you upgrade the modelLesson 3 · Read and watch · 11 min](https://academy.claude.com/courses/introduction-to-evals/iterate-the-prompt-before-you-upgrade-the-model)

### After launch

[![](https://academy.claude.com/assets/v1/evals-in-production-h64o1704.png)Evals in production: CI, batch, and driftLesson 4 · Read and watch · 11 min](https://academy.claude.com/courses/introduction-to-evals/evals-in-production)

### Finish

[![](https://academy.claude.com/assets/v1/t13-c8nl6syh.png)Course quizQuiz · 12 min](https://academy.claude.com/courses/introduction-to-evals/course-quiz)

## About this course

No published model comparison has seen your prompt. An eval is a test on your own cases that gives you a number to decide from. Each of the four main lessons shows a short video, then how Meridian, a fictional engineering consultancy, built and ran an eval for one prompt. In three of those four, you find the line of its code, prompt, or workflow file that does each job. There's no script to download. Afterwards you build your own eval the same way. You leave able to choose a model and prompt from evidence and keep checking after launch. Pass the graded quiz to earn your completion badge.

## Who this course is for

This course is for you if you have a working prompt and no graded eval. The lessons stick to prompts that run as a single call to the Messages API. It doesn't cover evaluating agents or measure latency.

## Prerequisites

Take Claude Platform 101 first unless you can call the Messages API and read the response. The code is Python, plus one GitHub Actions workflow in YAML in the "Evals in production" lesson. Reading them is enough. That lesson assumes you know pull requests and CI checks. Your own eval needs a Claude Console account, an API key, and real inputs with expected answers.

The code calls the Claude API. The Batch API in "Evals in production" isn't available on [Amazon Bedrock(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock) or [Claude Models on Google Cloud (Google managed)(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/google-managed). On Google managed, the judge in "Build a minimum viable eval" runs only if your organization's policy [allows structured outputs(opens in new tab)](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude/structured-outputs).

## What you’ll learn

By the end of this course, you’ll be able to

- Set an accuracy floor from what one wrong answer would cost you
- Pick the lowest-cost model that clears your floor, by cost per completed task
- Build a small set of cases from your own data, with expected answers
- Grade exact fields with code and free text with an LLM judge and a rubric
- Fix the prompt from its failed cases before you upgrade the model
- Block a merge when the smoke eval on a pull request scores too low
- Run the full suite through the Batch API when no one is waiting
- Catch drift by grading a nightly sample of live traffic

## Who this is for

Developers who already have a prompt and want to measure how accurate Claude’s answers are. The course covers tasks that Claude finishes in one API call, not agents that take many steps.

## Before you start

You should be able to call the Messages API and read Python. Lesson 4 assumes you know how pull requests and CI checks work. To build your own eval, you need a Claude Console API key and real inputs to test your prompt on.

## Who this is for

Developers who already have a prompt and want to measure how accurate Claude’s answers are. The course covers tasks that Claude finishes in one API call, not agents that take many steps.

## Before you start

You should be able to call the Messages API and read Python. Lesson 4 assumes you know how pull requests and CI checks work. To build your own eval, you need a Claude Console API key and real inputs to test your prompt on.
