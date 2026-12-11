# Claude Platform 101

Build on the Claude Platform from your first API call, so Claude can become part of your product.

13 lessons1.5 hr1 quizCompletion badge

[Start course](https://academy.claude.com/courses/claude-platform-101/what-is-the-claude-platform)[Sign in to save progress](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-platform-101)

![](https://academy.claude.com/assets/v1/thumbnail.light-l85piyo4.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-itkqw1mx.png)

13 lessons · 1 quizClaude Platform 101

What you’ll learnBy the end of this course, you’ll be able to

- Send your first API request with messages.create and read the structured response
- Choose the right model for a job (Fable, Opus, Sonnet, or Haiku) by running a simple evaluation and weighing cost and latency
- Build the agent loop by hand, then collapse it with the SDK's Tool Runner once you understand what it does for you
- Give Claude reach through tool use and let it reason through hard problems with extended thinking
- Extend an agent with Anthropic's built-in tools (web search, code execution, web fetch), Skills, and MCP servers
- Keep a long-running agent inside the context window and affordable with the four context-management patterns
- Build a managed agent end to end, consuming the event stream as Anthropic runs the loop and reports back
- Build with the API using Claude Code itself, and review the code an agent writes for you

There's a wide gap between chatting with Claude in a browser tab and building Claude into something you ship. A chat answers a question and the thread ends there. An application sends Claude structured requests, hands it tools, lets it act on real systems, and runs that loop for one user or a million. The Claude Platform exists to close that gap, and it's a different skill from prompting. Getting value out of it means understanding what's in a request, how an agent decides what to do, and where the costs and limits live.

This course teaches developers to build on the Claude Platform from the ground up, whether you've made a few API calls or have only used Claude through a chat window. We start from first principles: what an API request contains, what an agent loop is, how the context window bounds what Claude can see, and how tools and permissions decide what it can do. The techniques later in the course then land as understanding instead of a list of calls to copy.

You'll send your first request and read the response, then choose the right model for a job (Fable, Opus, Sonnet, or Haiku) and weigh the cost-and-latency trade-off on your own examples instead of guessing. From there you'll build the agent loop by hand to see how Claude acts, observes, and decides, then collapse that hand-written loop with the SDK's Tool Runner once you understand what it does for you. You'll give Claude reach through tool use and let it reason through hard problems with extended thinking.

The middle of the course extends an agent beyond your own code: Anthropic's built-in tools (web search, code execution, web fetch) that run on Anthropic's infrastructure, Skills that package a procedure once and reuse it across calls, MCP servers that connect Claude to third-party tools without writing a schema, and the context-management patterns that keep a long-running agent inside the window and affordable past turn ten.

The final section hands work off. You'll learn when to run your own loop and when to let Anthropic run a sandboxed, managed agent for you, then build one end to end, consuming the event stream as Anthropic runs the loop and reports back. A standalone lesson shows you how to build with the API using Claude Code itself, which is also why the rest of the course matters: you need to know what good code looks like to review what an agent writes for you. Most lessons include a code demo you can adapt for your own projects.

## Recommended prerequisites[](https://academy.claude.com/courses/claude-platform-101)

Comfort reading and writing code in at least one language, plus basic command-line familiarity. Most demos use the Python SDK (`anthropic`, installed with pip). The lessons "Your first API call", "Choosing the right model", "What is tool use?" and "Building with Claude Code" use the TypeScript SDK (`@anthropic-ai/sdk`) with Node and npm. You don't need to be an expert in either language, but you should be able to follow along and run a script. You'll need a Claude Console account and an API key from platform.claude.com. Before your first API call, check that you have credit on the [Billing page(opens in new tab)](https://platform.claude.com/spending/billing) in the Claude Console. If you have none, add credit there. You don't need prior experience building with LLMs.

The demos call the Claude API. Later lessons use code execution, Agent Skills, the MCP connector, and Claude Managed Agents. [Claude Models on Google Cloud (Google managed)(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/google-managed) doesn't support those features. [Amazon Bedrock(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock) doesn't support code execution, Agent Skills, or the MCP connector. It does offer Claude Managed Agents, operated by AWS with [a different client and setup(opens in new tab)](https://platform.claude.com/docs/en/managed-agents/amazon-bedrock), so the managed agent demo won't run there as written. Check the list for your platform if you build on either one.

## Who this is for[](https://academy.claude.com/courses/claude-platform-101)

Developers who've used Claude in a chat window and want to build it into their own applications, whether you're adding AI features to an existing product or prototyping an agent from scratch. If you've sent a handful of API calls but stalled at "how do I make this act on its own" or "how do I connect it to my real systems," this course is the bridge from a single request to a production agent. You don't need prior agent experience; each lesson builds on the one before it.
