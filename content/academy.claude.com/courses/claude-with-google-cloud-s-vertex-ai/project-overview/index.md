Lesson 22 of 66 · Claude on Google CloudProject overview



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Project overview

Lesson 222 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Fproject-overview)

Embedded media: https://www.youtube-nocookie.com/embed/YukUpBmQ04s?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=YukUpBmQ04s)

We're going to build a practical project that teaches Claude how to set reminders for future dates. This might sound simple at first, but it reveals several interesting challenges that we'll solve using custom tools.

![In a chat, a user asks for a reminder for a doctor's appointment a week from Thursday, a goal that takes 3 to 4 custom tools.](https://academy.claude.com/assets/media/0b1a7a20c9a0a4d57723e9c95065d706990ddccabbba00944372d861507b1785.png)

The goal is to have a conversation like this: you tell Claude "Set a reminder for my doctor's appointment. It's a week from Thursday," and Claude responds "OK, I will remind you." To make this work, we need to understand why this is actually harder than it looks.

## Why This Is Challenging[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/project-overview)

Claude has some built-in knowledge about dates and times, but it also has some significant limitations:

- Claude might know the current date, but not the exact time
- Claude doesn't always handle time-based addition well, especially if looking many days into the future
- Claude doesn't know how to set a reminder!

![The three limitations above, beside a chat mockup of the reminder request and the reply "OK, I will remind you".](https://academy.claude.com/assets/media/5794a6fc8bd5562b3626d7108435489fd6c4eba4a3a300715c958b9ae766abae.png)

These limitations mean that even a simple request like "set a reminder for 24 hours from now" becomes problematic. Claude doesn't know what "24 hours from now" actually means without knowing the current time. And even if it could calculate the right date, it has no mechanism to actually create a reminder.

## Tools We Need[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/project-overview)

To solve these problems, we'll create three custom tools that work together:

![The three tools to build: get the current date time, add duration to date time, and set a reminder, described below.](https://academy.claude.com/assets/media/d1042ce4670eec51e35842b37d919f53d8285a0da854a7661546e4e3b3ef62eb.png)

## Get the Current Date Time[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/project-overview)

This is our starting tool - it gives Claude access to both the current date and the exact time. This solves the problem of Claude not knowing when "now" actually is.

## Add Duration to Date Time[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/project-overview)

This tool handles the math of adding time periods to dates. Instead of relying on Claude to correctly calculate "what date is 379 days from January 13th, 1973," we give it a reliable tool that can handle these calculations accurately.

## Set a Reminder[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/project-overview)

Finally, we need a way for Claude to actually create reminders. This tool will provide the mechanism that Claude lacks for setting up future notifications.

We'll implement these tools one at a time, starting with the datetime tool to understand how tool calling works, then building up to the more complex functionality. By the end, Claude will be able to handle natural language requests about setting reminders and convert them into actual scheduled notifications.

Was this helpful?
