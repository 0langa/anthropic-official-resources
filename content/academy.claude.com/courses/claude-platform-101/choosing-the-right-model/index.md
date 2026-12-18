Lesson 3 of 13 · Claude Platform 101Choose the right Claude model for each task

# Choose the right Claude model for each task

Lesson 35 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-platform-101%2Fchoosing-the-right-model)

When you add Claude to your app, you choose which Claude model to use. For most tasks, start with Claude Opus, which does well even on complex tasks. For some tasks, start with a faster, less expensive model or a more capable model.

For example, a software company has a help desk app, where customers ask for help with the company's software. Each customer's message is called a ticket. The company wants Claude to do two tasks in the app:

- **Find the cause of each bug** that a customer reports. Claude has to read the ticket and then find the problem in the software's code. The task is complex, so the company starts with Opus.
- **Label each ticket** as billing, bug, or how-to. The task is simple, and the app gets thousands of tickets a day, so the company starts with Haiku.

Here's a ticket in the app, after Claude has done both tasks:

![A ticket in a help desk app. Hana, in Tokyo, writes that the dates in an exported report are all one day early. Below the message is the likely cause, which Opus found: the export changes each date to UTC, so customers in Tokyo see the day before. At the bottom is the ticket's label, Bug, which Haiku chose.](https://academy.claude.com/assets/v1/help-desk-ticket-o2ccz8ok.png)

**If you're not sure which Claude model to use, start with Opus.**

## Compare the Claude models[](https://academy.claude.com/courses/claude-platform-101/choosing-the-right-model)

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">Model</th><th class="border-b border-strong p-sm text-left font-medium">Description</th><th class="border-b border-strong p-sm text-left font-medium">Comparative latency</th></tr></thead><tbody><tr><td class="border-b p-sm">Claude Fable</td><td class="border-b p-sm">For demanding reasoning and long-horizon agentic work</td><td class="border-b p-sm">Moderate</td></tr><tr><td class="border-b p-sm"><strong>Claude Opus</strong></td><td class="border-b p-sm">For long-running agentic coding and knowledge work</td><td class="border-b p-sm">Moderate</td></tr><tr><td class="border-b p-sm">Claude Sonnet</td><td class="border-b p-sm">The best combination of speed and intelligence</td><td class="border-b p-sm">Fast</td></tr><tr><td class="border-b p-sm">Claude Haiku</td><td class="border-b p-sm">For high-volume, latency-sensitive tasks such as classification, extraction, and routing</td><td class="border-b p-sm">Fastest</td></tr></tbody></table>

Latency is how long you wait for an answer.

## Start with Opus for most tasks[](https://academy.claude.com/courses/claude-platform-101/choosing-the-right-model)

Opus makes fewer mistakes on complex tasks than faster, less expensive models do. For example, to find the cause of a bug, Claude has to understand what went wrong for the customer and then find the problem in the software's code. If Claude finds the wrong cause, a developer might spend hours changing the wrong code. So on a complex task, a less expensive model might end up costing you more.

Starting with Opus also shows you what good answers look like. Later, you can try a less expensive model and see whether the answers are just as good.

## Start with a different model for some tasks[](https://academy.claude.com/courses/claude-platform-101/choosing-the-right-model)

Some tasks are a better fit for one of the other models:

- **Haiku, for simple tasks that your app does often or needs done quickly.** Simple tasks include classification (such as labeling a ticket), extraction (such as finding a date in an email), and routing (such as sending a question to the right team). Haiku costs less than Opus for each task, so the savings add up when your app does a task thousands of times a day.
- **Sonnet, for well-scoped tasks.** A well-scoped task is small and clearly defined. For example, after Opus finds the cause of a bug, the company starts with Sonnet to fix the bug. Sonnet is faster and less expensive than Opus.
- **Fable, for the most demanding tasks.** These tasks need a lot of reasoning, and Claude might work on them for hours. For example, the company starts with Fable to study a year of tickets and write a report on which problems to fix first.

If you're not sure which model fits your task, start with Opus.

Quick check

In a travel app, customers describe the vacation they want. Claude then plans each trip, including flights, hotels, and activities that fit the customer's dates and budget. The app plans thousands of trips a day. Which model should the app's developers start with?

Haiku, because the app plans so many trips  Opus, because the task is complex  Fable, because Fable is the most capable model

## Try the model on real examples[](https://academy.claude.com/courses/claude-platform-101/choosing-the-right-model)

After you choose a model, try the model on real examples from your app, and check Claude's answers. For example, the company asks Opus to find the cause of some bugs that the company has already fixed. Then a developer checks whether Claude found the right cause.

If you want Claude's answers to be more accurate, faster, or less expensive, make changes in this order. After each change, try the same examples again.

1. **Change the effort.** [Effort(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/effort) is a setting that controls how much work Claude does on each answer. More effort can make Claude's answers more accurate, and less effort usually makes the answers faster and less expensive.
2. **Change the model.** If changing the effort isn't enough, try a different model. For example, if you started with Opus, try Fable for more accurate answers, or try Sonnet for faster, less expensive answers.

You change the effort and the model in your request. For example, here's how the help desk app asks Opus to find the cause of a bug:

typescript

```
const response = await client.messages.create({
  model: "claude-opus-5-5", // change the model here
  output_config: { effort: "medium" }, // try "low" or "high"
  max_tokens: 16000,
  system: "Find the most likely cause of the bug in the customer's ticket.",
  messages: [{ role: "user", content: ticket + "\n\n" + code }],
});
```

Copy each model's ID from the [models overview(opens in new tab)](https://platform.claude.com/docs/en/models/overview), which lists the current models.

## Key takeaways[](https://academy.claude.com/courses/claude-platform-101/choosing-the-right-model)

- Start with Opus for most tasks, or whenever you're not sure which model to use.
- Start with Haiku for simple tasks that your app does often, Sonnet for well-scoped tasks, and Fable for the most demanding tasks.
- Try the model on real examples. If you need to make a change, change the effort before the model.

Was this helpful?
