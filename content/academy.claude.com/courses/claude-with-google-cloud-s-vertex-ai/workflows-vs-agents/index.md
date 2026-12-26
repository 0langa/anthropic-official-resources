Lesson 66 of 66 · Claude on Google CloudWorkflows vs agents



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Workflows vs agents

Lesson 662 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Fworkflows-vs-agents)

Embedded media: https://www.youtube-nocookie.com/embed/7HrSnofHIns?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=7HrSnofHIns)

When building AI-powered applications, you'll need to choose between two main architectural patterns: workflows and agents. Each has distinct advantages and trade-offs that make them suitable for different scenarios.

![Side by side comparison of workflows and agents, with a summary, benefits and downsides for each, described below.](https://academy.claude.com/assets/media/a3bd1241321dbde88a34137efc0d46c07aab7d8c6b4d893fe5d2f04b2259a7be.png)

## Workflows[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/workflows-vs-agents)

Workflows are a predefined series of calls to Claude designed to solve a known problem or set of problems. Think of them as a recipe - you know exactly what ingredients you need and what steps to follow.

You'll want to use workflows when you can picture the flow of steps ahead of time. The key insight is breaking down a big task into much smaller, more specific subtasks.

### Benefits of Workflows[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/workflows-vs-agents)

- Claude can focus on one subtask at a time, generally leading to higher accuracy
- Far easier to evaluate and test, since you know each exact step
- More predictable and reliable execution

### Downsides of Workflows[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/workflows-vs-agents)

- Far less flexible - dedicated to solving specific types of tasks
- Generally more constrained user experience - you need to know the exact inputs to the flow

## Agents[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/workflows-vs-agents)

With agents, Claude is given a set of basic tools and we expect it to formulate a plan to use these tools to complete a task. Instead of following a predetermined path, Claude creatively figures out how to handle challenges.

### Benefits of Agents[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/workflows-vs-agents)

- Allow for more flexible user experience
- Far more flexible task completion - Claude can combine tools in unexpected ways to complete a wide variety of tasks
- Can create their own inputs based on user queries and ask for more input when needed

### Downsides of Agents[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/workflows-vs-agents)

- Lower successful task completion rate compared to workflows
- More challenging to instrument, test, and evaluate since you often don't know what series of steps the agent will execute

## Choosing the Right Approach[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/workflows-vs-agents)

While agents are really interesting from a technical perspective, remember that your primary goal as an engineer is to solve problems reliably. Users probably don't care that you've built a fancy agent - they want a product that works 100% of the time.

The general recommendation is to always focus on implementing workflows where possible, and only resort to agents when they are truly required. Workflows give you the predictability and reliability that most production applications need, while agents provide flexibility for scenarios where the exact solution path can't be predetermined.

Was this helpful?
