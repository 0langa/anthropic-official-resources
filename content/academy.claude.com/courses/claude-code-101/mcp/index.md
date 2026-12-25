Lesson 11 of 12 · Claude Code 101MCP

# MCP

Lesson 116 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-code-101%2Fmcp)

Embedded media: https://www.youtube-nocookie.com/embed/kkBFmwkDzdo?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

MCP

SummaryTranscript

Model Context Protocol (MCP) is an open standard that lets Claude Code
connect to external tools and data sources. When you ask a question, Claude
automatically understands when it should use those tools to better handle
your query.

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=kkBFmwkDzdo)

A lot of your context lives outside your codebase — in databases, productivity apps, or public repositories. MCP bridges that gap.

## What Can You Do With It?[](https://academy.claude.com/courses/claude-code-101/mcp)

First, it's important to understand the concept of "tools" in agentic AI. Tools give agents like Claude Code the ability to perform actions that help them complete tasks more effectively. This is different from typical AI, where you just get a text response back.

For example, if your team uses Linear for project management, you can add a Linear MCP server to bring in the details of your specific issues. If you need up-to-date documentation for a dependency, a docs MCP server like Context7 can provide that to Claude Code.

![Claude Code querying a Linear MCP server to retrieve issue details for a ticket](https://academy.claude.com/assets/media/9545fe7bf32af537692fdce0f7976beec41704e25cb7331717ba4e24a2f7cc3e.jpg)

![Claude Code using the Context7 MCP server to look up the latest shadcn/ui documentation](https://academy.claude.com/assets/media/512be14fb76997a5f69f3c1db90636b2e7a424390fb0e0e96685aecdb6aef0aa.jpg)

## Adding an MCP Server[](https://academy.claude.com/courses/claude-code-101/mcp)

You can add MCP servers with the `claude mcp add` command. There are two main types:

![Running claude mcp add to add an HTTP Linear MCP server from the terminal](https://academy.claude.com/assets/media/1ea8559fe4df7c8929b66903a721dfc8aa5bdcb3b7636be7106c20e03ed75e55.jpg)

- **HTTP servers** are for remote services. These are hosted by the service provider and connect over the network.
- **Stdio servers** are for local processes that run on your machine.

![Running claude mcp add to add a local stdio MCP server with a Python script](https://academy.claude.com/assets/media/87e84009c9b73b365b0bedcbd2cdaaf90f44bf1c674df0210105348f94f060d4.jpg)

You can manage your servers with `/mcp` inside a Claude Code session to see what's connected, check status, and disable servers you don't need. Add only servers you trust, since a server can [direct Claude to run code(opens in new tab)](https://code.claude.com/docs/en/mcp).

![The /mcp command showing connected MCP servers and their status](https://academy.claude.com/assets/media/0c88203902f435dce76711f898a32263be12d2877c2c1b466d5fe24d0cef7eea.jpg)

## Scoping Servers[](https://academy.claude.com/courses/claude-code-101/mcp)

MCP servers can be scoped in three ways:

1. **Local** — only available in the current project, just for you.
2. **User** — available across all your projects.
3. **Project** — uses a `.mcp.json` file that you check into version control so anyone on the codebase gets the exact same servers automatically.

## Context Costs[](https://academy.claude.com/courses/claude-code-101/mcp)

MCP servers add their tool names and instructions to your context window, even when you're not actively using them. Each connected server takes some space, so run `/mcp` to see what's connected and disable anything you're not actively using.

![The /mcp server detail view with options to view tools, reconnect, or disable a server](https://academy.claude.com/assets/media/0b59a0ace894a2644b4929dc381f30f8d10b6c06d491940c14c8945de692fd26.jpg)

If a tool has a CLI equivalent (like `gh` for GitHub or `aws` for AWS), the CLI is more context-efficient because it doesn't add a listing for each tool.

You might also benefit from pairing an MCP server with a **Skill** that teaches Claude how to use the server's tools well. A Skill has a name and description loaded into context, and Claude only loads the full skill contents when it determines it needs to use it.

Tool search is on by default, so Claude Code keeps the full definition of each MCP tool out of your context until Claude needs it.

## Recap[](https://academy.claude.com/courses/claude-code-101/mcp)

MCP connects Claude Code to your external tools and data sources. Add servers with `claude mcp add`. Scope them to your project with `.mcp.json` so your team gets them automatically. And keep an eye on context usage by disabling servers you're not actively using.

Was this helpful?


## Video transcript

# MCP

Correction: The video says MCP servers add their tool definitions to your context window, and that tool search starts once they exceed 10% of it. Tool search is on by default, so only tool names and server instructions load at the start. The words in brackets, at 2:02, 2:31, and 2:54, correct what the video says.

Model Context Protocol is an open standard that lets Claude Code connect to external tools and data sources. When you ask a question, Claude will automatically understand when it should use those tools to better understand your query.

Context is one of the most important parts when working with Claude Code. A lot of your context lives elsewhere, like your databases, your productivity apps, or in public repositories. This is where MCP comes in.

First, it's important to understand the concept of tools when talking about agentic AI. Tools give agents like Claude Code the ability to perform actions in order for them to better complete their tasks. This is different from other AI where you just get an output back directly in text usually.

For example, if your team is using Linear as their project management software, you can add a Linear MCP server to bring in the details of your specific issues. If you want to get up-to-date documentation of a dependency that you're working with, then the Context7 MCP server will provide Claude Code with that. There are also hundreds of different connectors at claude.com/connectors.

You can add MCP servers with the Claude MCP add command. There are two main types. HTTP servers are for remote services. These are hosted by the service provider and connect over the network. STDIO servers are for local processes that run on your machine.

You can manage your servers with the /mcp inside a Claude Code session to see what's connected, the status, and disable servers that you don't want to use.

MCP servers can be scoped in three different ways. One, local means it's only available in the current project for you. Two, the user, which means it's available across all your projects. And three, project scope uses a .mcp.json file that you check into your version control, so anyone working on the code base gets the exact same servers automatically.

Now, one thing to be aware of is that MCP servers add [their tool names and instructions] to your context window, even when you're not using them. So if you have a lot of servers configured, this eats into your available context. Run the /mcp command to see what's connected and disable anything that you're not actively using or don't think that you're going to use.

If a tool has a CLI equivalent like gh for GitHub or AWS for AWS, the CLI is more context efficient because it doesn't add [a listing for each tool]. You also might benefit from using a skill in the scenario. A skill has a name and a description that is loaded into context. Similar to MCP, when Claude thinks it needs to use that skill, it then decides to load it into the context window, which is where you could put the command line interface tools.

[Tool search is on by default, so Claude Code keeps the full definition of each MCP tool out of your context until Claude needs it.]

Now a quick recap. MCP connects Claude Code to your external tools and data sources. Add servers with Claude MCP add, scope them to your project with .mcp.json so that your team gets them automatically, and keep an eye on the context usage by disabling servers that you're not actively using.

