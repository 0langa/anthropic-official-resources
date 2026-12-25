Lesson 1 of 65 · Claude with Amazon BedrockOverview of Claude Models



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Overview of Claude Models

Lesson 12 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-amazon-bedrock%2Foverview-of-claude-models)

Embedded media: https://www.youtube-nocookie.com/embed/ym7NvIIyzDI?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=ym7NvIIyzDI)

This lesson compares three Claude model families, each optimized for different priorities. All three models share Claude's core capabilities - they can handle text generation, coding, image analysis, and other tasks. The key difference is how they balance intelligence, speed, and cost. The examples in this course use Claude Haiku 4.5.



This page is newer than the video. Where they differ, follow the page.

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">Model</th><th class="border-b border-strong p-sm text-left font-medium">Cost</th><th class="border-b border-strong p-sm text-left font-medium">Latency</th><th class="border-b border-strong p-sm text-left font-medium">Best used for</th></tr></thead><tbody><tr><td class="border-b p-sm">Claude Opus</td><td class="border-b p-sm">High</td><td class="border-b p-sm">Moderate</td><td class="border-b p-sm">Most workloads, including software development, long-running tasks, multi-step planning, and advanced reasoning</td></tr><tr><td class="border-b p-sm">Claude Sonnet</td><td class="border-b p-sm">Medium</td><td class="border-b p-sm">Fast</td><td class="border-b p-sm">Well-scoped tasks in coding, writing and editing, data analysis, image analysis, and process automation</td></tr><tr><td class="border-b p-sm">Claude Haiku</td><td class="border-b p-sm">Low</td><td class="border-b p-sm">Fastest</td><td class="border-b p-sm">High-volume tasks, such as code completion, content moderation, data extraction, translation, and Q&amp;A</td></tr></tbody></table>

## Claude Opus[](https://academy.claude.com/courses/claude-with-amazon-bedrock/overview-of-claude-models)

Opus delivers the highest level of intelligence of the three. It's designed for complex scenarios that require sophisticated reasoning and planning capabilities.

Opus excels at working independently on complex projects for extended periods. It can manage multi-step processes and navigate different requirements without much human intervention. The model supports reasoning, meaning it can provide quick responses for simple tasks or spend time thinking through more complex problems.

The trade-off is moderate latency and higher cost. You're paying more and waiting longer for that extra intelligence.

## Claude Sonnet[](https://academy.claude.com/courses/claude-with-amazon-bedrock/overview-of-claude-models)

Sonnet offers a balanced combination of intelligence, speed, and cost that suits well-scoped tasks.

What makes Sonnet particularly valuable is its strong coding ability combined with fast text generation. Many developers appreciate its ability to make precise edits to complex codebases without breaking existing functionality.

## Claude Haiku[](https://academy.claude.com/courses/claude-with-amazon-bedrock/overview-of-claude-models)

Haiku is Claude's fastest model, built specifically for applications where response time is critical. It's optimized for speed and cost efficiency rather than maximum intelligence.

Haiku does support reasoning: Claude Haiku 4.5 can think through harder problems when you enable extended thinking with a token budget. Most newer Claude models can decide on their own how much reasoning a request needs, but Haiku 4.5 doesn't. In practice, it's ideal for user-facing applications that need real-time interactions, with extended thinking in reserve for the occasional harder task.

## Choosing the Right Model[](https://academy.claude.com/courses/claude-with-amazon-bedrock/overview-of-claude-models)

![Claude Opus, Sonnet and Haiku placed along an arrow running from intelligence on the left to cost and speed on the right.](https://academy.claude.com/assets/media/6aad8c72323f0bce9bd4ab382bdaefdb0f3c387cc58446a2732184687afdee7d.png)

Model selection comes down to understanding the trade-offs between intelligence and cost/speed. Here's how to decide:

- **Choose Opus** as your starting point for most workloads, or whenever intelligence is your top priority. If you have complex tasks requiring strong reasoning capabilities, you're choosing quality over speed and cost.
- **Choose Haiku** when speed matters most. For real-time user interactions or high-volume processing where you need the fastest possible responses.
- **Choose Sonnet** when you need balance. Well-scoped tasks benefit from Sonnet's combination of intelligence, speed, and reasonable cost.

## Using Multiple Models[](https://academy.claude.com/courses/claude-with-amazon-bedrock/overview-of-claude-models)

Many teams don't stick to just one model. Instead, they use different models for different parts of the same application:

- Haiku for user-facing interactions where speed is crucial
- Sonnet for well-scoped tasks in the business logic
- Opus for complex tasks requiring deeper reasoning

This approach lets you optimize each part of your application for its specific requirements while managing overall costs and performance.

Was this helpful?
