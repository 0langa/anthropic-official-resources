# Common agentic design patterns for AI agent workflows—and when to use them

*Practical guidance on agentic design patterns: when to use sequential, parallel, and evaluator-optimizer workflows, plus routing and orchestrator-workers.*

- Category [Best practices](https://claude.com/resources/best-practices)
- Product Claude Platform
- Date March 5, 2026
- Reading time 15 min
- ShareCopy link

Agentic design patterns are reusable ways to structure how large language models (LLMs), tools, and agents work together on a task, from fixed workflows that follow predefined steps to agents that direct their own process. [AI agents](https://www.anthropic.com/research/building-effective-agents) make decisions autonomously, and workflows are how you bring structure to that autonomy. They establish execution patterns that channel agent capabilities toward complex problems requiring coordinated steps, predictable outcomes, and orchestrated timing.

When you need multiple agents working together, the real decision is [which pattern fits your problem](https://claude.com/resources/articles/multi-agent-coordination-patterns).

We've worked with dozens of teams building AI agents, and in production, three workflow patterns come up often: sequential, parallel, and evaluator-optimizer.

Each solves different problems, and picking the wrong one costs you in latency, tokens, or reliability. This piece breaks down all three, with guidance on when each fits and how to combine them, then covers two more patterns worth knowing: routing and orchestrator-workers.

## **What is the difference between an AI workflow and an agent?**

An AI workflow orchestrates LLMs and tools through predefined code paths, while an agent dynamically directs its own process and tool use. Most production systems use workflows to give agent autonomy a predictable structure.

If you've managed a team, you already understand workflows. Think of a manufacturing assembly line: each station has a skilled worker making decisions about their specific tasks, but the overall flow is designed ahead of time—even when individual steps involve dynamic decisions like routing or retries. Agent workflows operate the same way.

Workflows don't replace agent autonomy; they shape where and how agents apply it. **A fully autonomous agent decides everything**: which tools to use, what order to execute tasks, and when to stop. **A workflow provides structure**: it establishes the overall flow, defines checkpoints, and sets boundaries for how agents operate at each step, while still allowing dynamic behavior within those boundaries.

Each step in a workflow can still leverage an agent's reasoning and tool use, but the overall orchestration follows a defined path. A workflow pattern gives you agent intelligence within each step, and a predictable process flows across the entire task.

## **Agent workflow patterns**

In production, we see three workflow patterns come up most often. Think of these as building blocks rather than rigid templates—you'll often combine or nest them as your requirements evolve:

1. **Sequential workflows** — for executing tasks in a fixed order
2. **Parallel workflows** — for running independent tasks across agents simultaneously
3. **Evaluator-optimizer workflows** — for outputs that need iterative refinement

Each workflow type solves specific problems and comes with clear tradeoffs around complexity, cost, and performance.

<table class="DataTable-module-scss-module__1wNx5a__table"><thead><tr><th class="DataTable-module-scss-module__1wNx5a__cell DataTable-module-scss-module__1wNx5a__headerCell text-body-2-serif" scope="col"></th><th class="DataTable-module-scss-module__1wNx5a__cell DataTable-module-scss-module__1wNx5a__headerCell text-body-2-serif" scope="col"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Problem it solves</span></th><th class="DataTable-module-scss-module__1wNx5a__cell DataTable-module-scss-module__1wNx5a__headerCell text-body-2-serif" scope="col"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">When to use</span></th><th class="DataTable-module-scss-module__1wNx5a__cell DataTable-module-scss-module__1wNx5a__headerCell text-body-2-serif" scope="col"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Tradeoff</span></th><th class="DataTable-module-scss-module__1wNx5a__cell DataTable-module-scss-module__1wNx5a__headerCell text-body-2-serif" scope="col"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Benefit</span></th></tr></thead><tbody><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Sequential</strong></span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Tasks have dependencies: step B needs step A's output</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Multi-stage processes, data pipelines, draft-review-polish cycles</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Adds latency (each step waits for the previous one)</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Can improve accuracy by letting each agent focus on one thing</span></td></tr><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Parallel</strong></span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Tasks are independent but doing them one at a time is slow</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Evaluations across multiple dimensions, code review, document analysis</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Costs more (multiple concurrent API calls) and requires an aggregation strategy</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Can lead to faster completion</span></td></tr><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Evaluator-optimizer</strong></span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">First-draft quality isn't good enough</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Technical documentation, customer communications, code generation against specific standards</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Multiplies token usage and adds iteration time</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Can generate better outputs through structured feedback loops</span></td></tr></tbody></table>

Start with the simplest pattern that solves your problem. Default to sequential. Move to parallel when latency is the bottleneck and tasks are independent and add evaluator-optimizer loops only when you can measure the quality improvement.

### **Sequential workflows (prompt chaining)**

Sequential workflows, closely related to prompt chaining, execute tasks in a predetermined order.

Agents at each stage process inputs, make decisions, make tool calls as needed, then pass results to the next stage. The result is a clear chain of operations where outputs flow linearly through the system.

![](https://assets.claude.com/2fdd3b26e1ebfc261a7e6b4eac1b9645affd94e4.png)

**When to use:** Sequential workflows excel when tasks naturally break down into distinct stages with clear dependencies. You're trading some latency for higher accuracy by focusing each agent on a specific subtask instead of trying to handle everything at once.

Use sequential workflows when there are:

- Multi-stage processes where each step depends on the previous output
- Data transformation pipelines where each stage adds specific value
- Tasks that can't be parallelized due to inherent dependencies
- Iterative improvement cycles like draft-review-polish cycles

**When to avoid:** Skip sequential workflows when a single agent can handle the entire task effectively, or when agents need to collaborate rather than hand off work sequentially. If you're forcing a task into sequential steps when it doesn't naturally fit that structure, you're adding unnecessary complexity.

**Example:** Sequential workflows work well when each step involves genuinely different work:

- Generating marketing copy, then translating it into multiple languages—or extracting data from documents, validating it against a schema, and loading it into a database
- Content moderation pipelines also work well sequentially: extract content, classify it, apply moderation rules, then route appropriately

**Pro tip:** First try your pipeline as a single agent, where the steps are just part of the prompt. If that's good enough, you've solved the problem without additional complexity. Only split into a multi-step workflow when a single agent can't handle it reliably.

### **Parallel workflows**

Parallel workflows distribute independent tasks across multiple agents that execute simultaneously. Instead of waiting for one agent to finish before starting the next, you run multiple agents at once and merge their results.

This pattern can deliver speed improvements when tasks don't depend on each other.

The approach resembles the fan-out/fan-in pattern from distributed systems. You send the same or related work to multiple agents, each processes independently, then you aggregate or synthesize their outputs.

Agents don't hand off work to each other—they operate autonomously and produce results that contribute to the overall task.

![](https://assets.claude.com/3c4721f857b04a10946625c9f43254700751e78c.png)

**When to use:** Parallelization makes sense when you can divide work into independent subtasks that benefit from simultaneous processing, or when you need multiple perspectives on the same problem. For complex tasks, handling each consideration with a separate AI call often outperforms trying to juggle everything in one call.

Consider parallel workflows for:

- Sectioning approaches where different agents handle different aspects (like one processing queries while another screens for safety issues)
- Evaluation scenarios where each agent assesses different quality dimensions
- Voting patterns where multiple agents analyze the same content and you aggregate their assessments

**When to avoid:** Don't use parallel workflows when agents need cumulative context or must build on each other's work. Skip this pattern when resource constraints like API quotas make concurrent processing inefficient, or when you lack clear strategies for handling contradictory results from different agents. If result aggregation becomes too complex or degrades output quality, parallelization isn't worth it.

**Example:** Parallel workflows work well for:

- Automating evaluations (each agent checks different quality metrics) or code review (multiple agents examine different vulnerability categories)
- Document analysis is another strong use case: parallelize extraction of key themes, sentiment analysis, and factual verification, then combine the insights

**Pro tip:** Design your aggregation strategy before implementing parallel agents. Will you take the majority vote? Average confidence scores? Defer to the most specialized agent? Having a clear plan for synthesizing results prevents you from collecting conflicting outputs with no way to resolve them.

### **Evaluator-optimizer workflows**

Evaluator-optimizer workflows pair two agents in an iterative cycle: one generates content, another evaluates it against specific criteria, and the generator refines based on that feedback. This continues until the output meets your quality threshold or hits a maximum iteration count.

The key insight is that generation and evaluation are different cognitive tasks. Separating them lets each agent specialize—the generator focuses on producing content, the evaluator focuses on applying consistent quality criteria.

![](https://assets.claude.com/9a59c02f15e74f13749b2ea1d8ce2ca3f7859fb1.png)

**When to use:** This pattern works when you have clear, measurable quality criteria that an AI evaluator can apply consistently, and when the gap between first-attempt and final quality is meaningful enough to justify the extra tokens and latency.

Consider evaluator-optimizer workflows for:

- Code generation with specific requirements (security standards, performance benchmarks, style guidelines)
- Professional communications where tone and precision matter
- Any scenario where first-draft quality consistently falls short of requirements

**When to avoid:** Skip evaluator-optimizer workflows when first-attempt quality already meets your needs—you're burning tokens on unnecessary iterations. Don't use this pattern for real-time applications requiring immediate responses, simple routine tasks like basic classification, or when evaluation criteria are too subjective for an AI evaluator to apply consistently. If deterministic tools exist (like linters for code style), use those instead. Also avoid this pattern when resource constraints outweigh quality improvements.

**Example:** Evaluator-optimizer workflows work well for:

- Generating API documentation (generator writes docs, evaluator checks for completeness, clarity, and accuracy against the codebase)
- Creating customer communications (generator drafts email, evaluator assesses tone and policy compliance)
- Producing SQL queries (generator writes query, evaluator checks for efficiency and security issues)

**Pro tip:** Set clear stopping criteria before you start iterating. Define maximum iteration counts and specific quality thresholds. Without these guardrails, you can end up in expensive loops where the evaluator keeps finding minor issues and the generator keeps tweaking, but quality plateaus well before you stop iterating. Know when good enough is good enough.

## **Other agentic design patterns to know: routing and orchestration**

Beyond the three core workflows, two more agentic design patterns come up often.

### **Routing**

Routing classifies an input and sends it to a specialized follow-up task. Use it when inputs fall into distinct categories that can be classified accurately, such as customer service queries split by type, or easy questions sent to smaller models and hard ones to more capable models. Newer models can often make this call inside a single agent loop, so add a router only when it measurably helps; see [Building agents: When to fold subagents into your main agent loop](https://claude.com/resources/articles/building-agents-when-to-fold-subagents-into-your-main-agent-loop).

### **Orchestrator-workers**

In the orchestrator-workers pattern, a central LLM breaks the task down, delegates to workers, and synthesizes the results. Use it when the subtasks can't be predicted in advance. Unlike parallel workflows, the orchestrator decides the subtasks at run time.

Once you've decided you need multiple agents, these are the coordination options to weigh. For the full comparison, see [Multi-agent coordination patterns: Five approaches and when to use them](https://claude.com/resources/articles/multi-agent-coordination-patterns).

<table class="DataTable-module-scss-module__1wNx5a__table"><thead><tr><th class="DataTable-module-scss-module__1wNx5a__cell DataTable-module-scss-module__1wNx5a__headerCell text-body-2-serif" scope="col"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Coordination option</span></th><th class="DataTable-module-scss-module__1wNx5a__cell DataTable-module-scss-module__1wNx5a__headerCell text-body-2-serif" scope="col"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Tradeoff</span></th></tr></thead><tbody><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Orchestrator-subagent</strong></span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Fits bounded subtasks, but the orchestrator becomes an information bottleneck.</span></td></tr><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Agent teams</strong></span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Fit long-running independent work, but teammates can't easily share findings.</span></td></tr><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Message bus</strong></span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Fits event-driven pipelines, but tracing is harder.</span></td></tr><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Shared state</strong></span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Fits collaborative research, but needs explicit termination to avoid reactive loops.</span></td></tr></tbody></table>

A single agent loop is often the right starting point: add workflow structure only where it measurably improves results.

## **How do you choose the right agentic design pattern?**

The right agentic design pattern depends on your task structure, quality requirements, and resource constraints.

Before choosing a pattern, try the task as a single agent call first. If that meets your quality bar, you're done. If not, identify where it falls short—that tells you which pattern to reach for.

Here are a few questions to help you decide:

- Can a single agent handle this task effectively? If yes, don't use workflows at all.
- Does the task have clear sequential dependencies? Use sequential workflows.
- Can subtasks be processed independently and simultaneously, and would faster completion help? Consider parallel workflows.
- Does quality improve meaningfully with iterative refinement? Consider evaluator-optimizer patterns.
- Do inputs fall into distinct categories that are better handled separately? Consider routing.
- Are the subtasks impossible to predict in advance? Consider orchestrator-workers.

Once you've selected a pattern, consider:

- **Failure handling:** Define fallback behavior and retry logic for each step.
- **Latency and cost constraints:** These determine how many agents you can run and how many iterations you can afford.
- **Measuring improvement:** Set a baseline with a single agent so you can tell whether the workflow actually helps.

**Combining patterns:** These patterns aren't mutually exclusive. You can nest them as complexity demands.

- An evaluator-optimizer workflow might use parallel evaluation where multiple evaluators assess different quality dimensions simultaneously.
- A sequential workflow might include parallel processing at certain stages where multiple independent operations happen before moving to the next step.

The key is matching pattern complexity to actual requirements. Don't add parallel processing because you can—add it when concurrent execution provides clear benefits. Don't implement evaluator-optimizer loops unless they improve output quality in a way you can measure.

## **Evolve your workflows thoughtfully**

Our best advice: start with the simplest pattern that works. If a sequential workflow handles your use case, don't add parallelization. If first-attempt quality is good enough, skip the evaluator-optimizer loop.

These three patterns give you clear upgrade paths as requirements change. A sequential workflow can incorporate parallel processing at bottleneck stages. An agentic approach can add evaluation when quality standards tighten, and because these patterns are modular, you won't need complete rewrites.

For implementation guidance, detailed examples, and advanced patterns including hybrid approaches, check out our full white paper: [*Building effective AI agents: architecture patterns and implementation frameworks*](https://resources.anthropic.com/ty-building-effective-ai-agents).

*Build on the [Claude Platform](https://claude.com/platform/api) today.*

## Keep exploring

Explore more product news and best practices for teams building with Claude.

[Explore all resources](https://claude.com/resources)

[Article Dec 16, 2026

### How the Claude Code team uses Artifacts

Some artifacts serve a purpose for a short period of time, others become lasting tools a team comes back to. This is how the Claude Code team tells them apart and keeps the lasting ones up to date.](https://claude.com/resources/articles/how-the-claude-code-team-uses-artifacts)[Article Dec 16, 2026

### Rethinking Claude Code best practices

Our best practices moved from the prompt to your setup. Here’s how to set up long-running sessions that are more secure, stay on task, and end up with code that passes your checks.

Claude Code

(opens in new tab)](https://claude.dev/blog/rethinking-claude-code-best-practices/)[Article Dec 14, 2026

### Don't let infrastructure slow down your agent build

Enterprise agent projects are rarely delayed because the agent is too hard to build. More often, they are blocked on data, access, and infrastructure.

Claude Platform](https://claude.com/resources/articles/dont-let-infrastructure-slow-down-your-agent-build)[Article Dec 11, 2026

### Giving defenders the advantage in the AI transition

Anthropic Cybersecurity Lead Michael Moore shares steps security teams can take now to defend against AI-enabled attacks, and why he thinks AI will favor defenders in the long run.

Claude Enterprise](https://claude.com/resources/articles/giving-defenders-the-advantage-in-the-ai-transition)[Article Dec 8, 2026

### Our PRs doubled every 45 days. Here's how code review kept up.

How we decide which changes need a human reviewer: across the Claude Code CLI and the Claude apps, reverts fell by about two thirds while we landed more than seven times as many changes.

Claude Code

(opens in new tab)](https://claude.dev/blog/our-prs-doubled-every-45-days/)[Article Dec 8, 2026

### Unhobbling agent harnesses

Common harness anti-patterns that hobble frontier models, and two commands in the claude-api skill, harness-audit and prompt-audit, to help you find and fix them.

Claude Platform 1 more: Claude CodeClaude Code

(opens in new tab)](https://claude.dev/blog/unhobbling-agent-harnesses/)

View more

## Transform how your organization operates with Claude

[See pricing](https://claude.com/pricing)[Contact sales](https://claude.com/contact-sales)

### Get the developer newsletter

Product updates, how-tos, community spotlights, and more. Delivered monthly to your inbox.

Please provide your email address if you'd like to receive our monthly developer newsletter. By submitting, you acknowledge the Anthropic [Privacy Policy(opens in new tab)](https://www.anthropic.com/legal/privacy) and can unsubscribe at any time.
