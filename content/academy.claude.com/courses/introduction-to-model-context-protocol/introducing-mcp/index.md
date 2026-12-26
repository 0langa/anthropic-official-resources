Lesson 1 of 10 · Introduction to Model Context ProtocolIntroducing MCP



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Introducing MCP

Lesson 12 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fintroduction-to-model-context-protocol%2Fintroducing-mcp)

Embedded media: https://www.youtube-nocookie.com/embed/36b3CsWvcIw?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=36b3CsWvcIw)

Model Context Protocol (MCP) is a communication layer that provides Claude with context and tools without requiring you to write a bunch of tedious integration code. Think of it as a way to shift the burden of tool definitions and execution away from your server to specialized MCP servers.

![Our server's MCP Client connects to two MCP Servers that each hold tools, prompts and resources and call an outside service.](https://academy.claude.com/assets/media/756f4e95014aed5979d5f87c2da8ea56b75c516a1e6879becbf224de8c1c4803.png)

When you first encounter MCP, you'll see diagrams showing the basic architecture: an MCP Client (your server) connecting to MCP Servers that contain tools, prompts, and resources. Each MCP Server acts as an interface to some outside service.

## The Problem MCP Solves[](https://academy.claude.com/courses/introduction-to-model-context-protocol/introducing-mcp)

Let's say you're building a chat interface where users can ask Claude about their GitHub data. A user might ask "What open pull requests are there across all my repositories?" To handle this, Claude needs tools to access GitHub's API.

![Mockup of the sample chat app: the user question quoted above, an AI reply showing three dots, and a Send button.](https://academy.claude.com/assets/media/5148da8be952ac4f34dff0ecef9640cadcb7f14a249ac7890445fcda84dd6a81.png)

GitHub has massive functionality - repositories, pull requests, issues, projects, and tons more. Without MCP, you'd need to create an incredible number of tool schemas and functions to handle all of GitHub's features.

![Our server holding eight GitHub tools such as get_repos and search_issues, each with its own schema and function.](https://academy.claude.com/assets/media/8a56e2bfc0864037ea772066e4ebe028a9b70455fcf69753f162234bc0791b30.png)

This means writing, testing, and maintaining all that integration code yourself. That's a lot of effort and ongoing maintenance burden.

## How MCP Works[](https://academy.claude.com/courses/introduction-to-model-context-protocol/introducing-mcp)

MCP shifts this burden by moving tool definitions and execution from your server to dedicated MCP servers. Instead of you authoring all those GitHub tools, an MCP Server for GitHub handles it.

![Our server holds the get_repos tool with its "schema" and "fn", and exchanges messages with an empty MCP Server and Claude.](https://academy.claude.com/assets/media/4ae6049ccbd84c2451d768fc2bda25d2352d406e28e01124efe63d1339f26b62.png)

The MCP Server wraps up tons of functionality around GitHub and exposes it as a standardized set of tools. Your application connects to this MCP server instead of implementing everything from scratch.

## MCP Servers Explained[](https://academy.claude.com/courses/introduction-to-model-context-protocol/introducing-mcp)

MCP Servers provide access to data or functionality implemented by outside services. They act as specialized interfaces that expose tools, prompts, and resources in a standardized way.

![Our server talks both ways with Claude and a GitHub MCP server whose get_repos tool, a schema and a function, calls GitHub.](https://academy.claude.com/assets/media/6007c0bb43df548f5718d979f8f3edf520d95cd5d9cd10924de5c1d115d0a274.png)

In our GitHub example, the MCP Server for GitHub contains tools like `get_repos()` and connects directly to GitHub's API. Your server communicates with the MCP server, which handles all the GitHub-specific implementation details.

## Common Questions[](https://academy.claude.com/courses/introduction-to-model-context-protocol/introducing-mcp)

### Who authors MCP Servers?[](https://academy.claude.com/courses/introduction-to-model-context-protocol/introducing-mcp)

Anyone can create an MCP server implementation. Often, service providers themselves will make their own official MCP implementations. For example, AWS might release an official MCP server with tools for their various services.

### How is this different from calling APIs directly?[](https://academy.claude.com/courses/introduction-to-model-context-protocol/introducing-mcp)

MCP servers provide tool schemas and functions already defined for you. If you want to call an API directly, you'll be authoring those tool definitions on your own. MCP saves you that implementation work.

### Isn't MCP just the same as tool use?[](https://academy.claude.com/courses/introduction-to-model-context-protocol/introducing-mcp)

This is a common misconception. MCP servers and tool use are complementary but different concepts. MCP servers provide tool schemas and functions already defined for you, while tool use is about how Claude actually calls those tools. The key difference is who does the work - with MCP, someone else has already implemented the tools for you.

The benefit is clear: instead of maintaining a complex set of integrations yourself, you can leverage MCP servers that handle the heavy lifting of connecting to external services.

Was this helpful?
