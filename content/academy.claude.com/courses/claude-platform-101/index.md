[All courses](https://academy.claude.com/courses)

# Claude Platform 101

Build Claude into your product, from your first API call to an agent that works on its own.

Free course13 lessons · 1.5 hr

[Start course](https://academy.claude.com/courses/claude-platform-101/what-is-the-claude-platform)[Sign in to save progress](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-platform-101)

[![](https://academy.claude.com/assets/v1/hero-g80qwh4e.png)Lesson 1 · What is the Claude Platform?6 min](https://academy.claude.com/courses/claude-platform-101/what-is-the-claude-platform)

## What you’ll be able to do

[01Make your first API callSend a request, read the response, and choose which Claude model to use.Lessons 1–3Start at lesson 1](https://academy.claude.com/courses/claude-platform-101/what-is-the-claude-platform)[02Build an agentGive Claude tools, run it in a loop until the task is done, and control how much it thinks.Lessons 4–6Start at lesson 4](https://academy.claude.com/courses/claude-platform-101/the-agent-loop-explained)[03Extend your agentLet Claude search the web, follow your procedures, use other apps, and handle longer tasks.Lessons 7–10Start at lesson 7](https://academy.claude.com/courses/claude-platform-101/built-in-tools)[04Build a managed agentRun an agent on Anthropic’s servers with Claude Managed Agents (beta), and have Claude Code write your API calls.Lessons 11–13Start at lesson 11](https://academy.claude.com/courses/claude-platform-101/what-are-managed-agents)

LessonsLessonsAbout this courseAbout this course

## Lessons

Go in order, or jump to the one you need.

### What is the Claude Platform?

[![](https://academy.claude.com/assets/v1/what-is-the-claude-platform-bcwbwq6q.png)What is the Claude Platform?Lesson 1 · Read and watch · 6 minStart](https://academy.claude.com/courses/claude-platform-101/what-is-the-claude-platform)[![](https://academy.claude.com/assets/v1/your-first-api-call-ihjcxn1r.png)Your first API callLesson 2 · Read and watch · 5 min](https://academy.claude.com/courses/claude-platform-101/your-first-api-call)[![](https://academy.claude.com/assets/v1/choosing-the-right-model-n9bbf7se.png)Choose the right Claude model for each taskLesson 3 · Read · 5 min](https://academy.claude.com/courses/claude-platform-101/choosing-the-right-model)

### Teaching your agent

[![](https://academy.claude.com/assets/v1/the-agent-loop-explained-jtw9z1zu.png)The agent loop explainedLesson 4 · Read and watch · 7 min](https://academy.claude.com/courses/claude-platform-101/the-agent-loop-explained)[![](https://academy.claude.com/assets/v1/what-is-tool-use-cjfr6quu.png)What is tool use?Lesson 5 · Read and watch · 8 min](https://academy.claude.com/courses/claude-platform-101/what-is-tool-use)[![](https://academy.claude.com/assets/v1/what-is-thinking-h9sdjv4j.png)What is thinking?Lesson 6 · Read and watch · 5 min](https://academy.claude.com/courses/claude-platform-101/what-is-thinking)

### Extending your agent

[![](https://academy.claude.com/assets/v1/built-in-tools-fj3wm5zh.png)Built-in toolsLesson 7 · Read and watch · 6 min](https://academy.claude.com/courses/claude-platform-101/built-in-tools)[![](https://academy.claude.com/assets/v1/t10-hxxj8cb1.png)SkillsLesson 8 · Read and watch · 6 min](https://academy.claude.com/courses/claude-platform-101/skills)[![](https://academy.claude.com/assets/v1/mcp-8i0lhj47.png)MCPLesson 9 · Read and watch · 6 min](https://academy.claude.com/courses/claude-platform-101/mcp)[![](https://academy.claude.com/assets/v1/t6-m5s3yink.png)Context managementLesson 10 · Read and watch · 6 min](https://academy.claude.com/courses/claude-platform-101/context-management)

### Managed Agents

[![](https://academy.claude.com/assets/v1/what-are-managed-agents-iw5yplr8.png)What are managed agents?Lesson 11 · Read and watch · 7 min](https://academy.claude.com/courses/claude-platform-101/what-are-managed-agents)[![](https://academy.claude.com/assets/v1/building-your-first-managed-agent-j8pxgofl.png)Building your first managed agentLesson 12 · Read and watch · 8 min](https://academy.claude.com/courses/claude-platform-101/building-your-first-managed-agent)

### Building with Claude Code

[![](https://academy.claude.com/assets/v1/building-with-claude-code-mp6mqqk0.png)Building with Claude CodeLesson 13 · Read and watch · 5 min](https://academy.claude.com/courses/claude-platform-101/building-with-claude-code)

### Finish

[![](https://academy.claude.com/assets/v1/t13-c8nl6syh.png)Claude Platform 101 quizQuiz · 3 min](https://academy.claude.com/courses/claude-platform-101/claude-platform-101-quiz)

## About this course

There's a wide gap between chatting with Claude in a browser tab and building Claude into something you ship. A chat answers a question and the thread ends there. An application sends Claude structured requests, hands it tools, lets it act on real systems, and runs that loop for one user or a million. The Claude Platform exists to close that gap, and it's a different skill from prompting. Getting value out of it means understanding what's in a request, how an agent decides what to do, and where the costs and limits live.

This course teaches developers to build on the Claude Platform from the ground up, whether you've made a few API calls or have only used Claude through a chat window. We start from first principles: what an API request contains, what an agent loop is, how the context window bounds what Claude can see, and how tools and permissions decide what it can do. The techniques later in the course then land as understanding instead of a list of calls to copy.

You'll send your first request and read the response, then choose the right model for a job (Fable, Opus, Sonnet, or Haiku) and weigh the cost-and-latency trade-off on your own examples instead of guessing. From there you'll build the agent loop by hand to see how Claude acts, observes, and decides, then collapse that hand-written loop with the SDK's Tool Runner once you understand what it does for you. You'll give Claude reach through tool use and let it reason through hard problems with extended thinking.

The middle of the course extends an agent beyond your own code: Anthropic's built-in tools (web search, code execution, web fetch) that run on Anthropic's infrastructure, Skills that package a procedure once and reuse it across calls, MCP servers that connect Claude to third-party tools without writing a schema, and the context-management patterns that keep a long-running agent inside the window and affordable past turn ten.

The final section hands work off. You'll learn when to run your own loop and when to let Anthropic run a sandboxed, managed agent for you, then build one end to end, consuming the event stream as Anthropic runs the loop and reports back. A standalone lesson shows you how to build with the API using Claude Code itself, which is also why the rest of the course matters: you need to know what good code looks like to review what an agent writes for you. Most lessons include a code demo you can adapt for your own projects.

## Recommended prerequisites

Comfort reading and writing code in at least one language, plus basic command-line familiarity. Most demos use the Python SDK (`anthropic`, installed with pip). The lessons "Your first API call", "Choose the right Claude model for each task", "What is tool use?" and "Building with Claude Code" use the TypeScript SDK (`@anthropic-ai/sdk`) with Node and npm. You don't need to be an expert in either language, but you should be able to follow along and run a script. You'll need a Claude Console account and an API key from platform.claude.com. Before your first API call, check that you have credit on the [Billing page(opens in new tab)](https://platform.claude.com/spending/billing) in the Claude Console. If you have none, add credit there. You don't need prior experience building with LLMs.

The demos call the Claude API. Later lessons use code execution, Agent Skills, the MCP connector, and Claude Managed Agents. [Claude Models on Google Cloud (Google managed)(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/google-managed) doesn't support those features. [Amazon Bedrock(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock) doesn't support code execution, Agent Skills, or the MCP connector. It does offer Claude Managed Agents, operated by AWS with [a different client and setup(opens in new tab)](https://platform.claude.com/docs/en/managed-agents/amazon-bedrock), so the managed agent demo won't run there as written. Check the list for your platform if you build on either one.

## Who this is for

Developers who've used Claude in a chat window and want to build it into their own applications, whether you're adding AI features to an existing product or prototyping an agent from scratch. If you've sent a handful of API calls but stalled at "how do I make this act on its own" or "how do I connect it to my real systems," this course is the bridge from a single request to a production agent. You don't need prior agent experience; each lesson builds on the one before it.

## What you’ll learn

By the end of this course, you’ll be able to

- Send your first API request with messages.create and read the structured response
- Choose the right Claude model for a task, starting with Opus and trying the model on real examples
- Build the agent loop by hand, then collapse it with the SDK's Tool Runner once you understand what it does for you
- Give Claude reach through tool use and let it reason through hard problems with extended thinking
- Extend an agent with Anthropic's built-in tools (web search, code execution, web fetch), Skills, and MCP servers
- Keep a long-running agent inside the context window and affordable with the four context-management patterns
- Build a managed agent end to end, consuming the event stream as Anthropic runs the loop and reports back
- Build with the API using Claude Code itself, and review the code an agent writes for you

## Who this is for

Developers who are new to the Claude API and want to add Claude to their own apps. No AI experience needed.

## Before you start

If you can write code and use the command line, you’re ready. The demos use Python and TypeScript, but you don’t need to be an expert in either. To code along, you need a Claude Console account with credit and an API key. Lesson 9’s demo also needs a Linear account, and lesson 13’s needs Claude Code.

## Who this is for

Developers who are new to the Claude API and want to add Claude to their own apps. No AI experience needed.

## Before you start

If you can write code and use the command line, you’re ready. The demos use Python and TypeScript, but you don’t need to be an expert in either. To code along, you need a Claude Console account with credit and an API key. Lesson 9’s demo also needs a Linear account, and lesson 13’s needs Claude Code.
