Lesson 1 of 13 · Build an MCP serverChoose between direct API calls, a CLI, and an MCP server

# Choose between direct API calls, a CLI, and an MCP server

Lesson 18 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuild-an-mcp-server%2Fchoose-how-claude-reaches-your-system)

A company has an internal API that staff use to book meeting rooms in the company's offices. The staff want to book rooms by asking Claude something like "Find a room for six people tomorrow at 2 p.m." How should Claude reach the room booking API?

Claude could reach the room booking API through direct API calls, a command line tool (CLI), or an MCP server.

**Only a hosted MCP server would work in chat, in Claude Code, and in apps the company builds.** Direct API calls would work only within the app, and a CLI would work mainly in Claude Code.

## Three ways for Claude to reach your API[](https://academy.claude.com/courses/build-an-mcp-server/choose-how-claude-reaches-your-system)

Here's how Claude would book a room through direct API calls, a CLI, or an MCP server:

- **Direct API calls** would come from an app the company builds with the Claude API, such as a help page on the company intranet. The help page would offer Claude a `book_room` tool and book the room through the room booking API directly.
- **A CLI** would let developers book rooms by typing a command in a terminal, such as `rooms book --people 6 --at 14:00`. Claude Code would run that same command on a developer's computer. If the CLI already exists, the company wouldn't need to build anything new.
- **An MCP server** would give Claude a `book_room` tool and book the room through the room booking API. MCP (Model Context Protocol) is an open-source standard, so any app that supports MCP can use the same server.

The company would host a remote MCP server on the internet so that chat on the web and on phones can reach it. Hosting would take a little more work up front. A local MCP server would run on one person's computer instead, where Claude Code or the Claude desktop app could use it but chat on the web or on a phone couldn't.



To use the MCP server, the help page would send the server's URL to the Claude API with each request. The API's [MCP connector(opens in new tab)](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector) would then connect to the server for the help page. The MCP connector is in beta and can't reach a local MCP server. Amazon Bedrock and some other cloud platforms don't offer the MCP connector. On those platforms, the help page would need its own code to connect to the server.

## Pick between direct API calls, a CLI, and an MCP server[](https://academy.claude.com/courses/build-an-mcp-server/choose-how-claude-reaches-your-system)

To choose, find the row that matches the people who need your system:

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">If the people who need your system use</th><th class="border-b border-strong p-sm text-left font-medium">Then use</th></tr></thead><tbody><tr><td class="border-b p-sm">Chat in the Claude app, on the web, desktop, or phone</td><td class="border-b p-sm">A remote MCP server</td></tr><tr><td class="border-b p-sm">Claude Code, and your system has no CLI</td><td class="border-b p-sm">A local or remote MCP server</td></tr><tr><td class="border-b p-sm">Claude Code on their own computers, and your system already has a CLI</td><td class="border-b p-sm">The CLI</td></tr><tr><td class="border-b p-sm">Only one app that you build with the Claude API</td><td class="border-b p-sm">Direct API calls</td></tr><tr><td class="border-b p-sm">More than one of these</td><td class="border-b p-sm">A remote MCP server</td></tr></tbody></table>

The company's staff ask Claude in chat on their computers and phones, so the company should build a remote MCP server.

Quick check

Support staff at an online store use Claude in chat on their phones. The staff want Claude to look up customer orders. The store's developers want Claude Code to look up the same orders, and they already have a CLI for the order system. What should the store build?

Have Claude Code run the existing CLI  Build a remote MCP server  Build a local MCP server  Build an app that makes direct API calls

## Checks for a remote MCP server or a CLI[](https://academy.claude.com/courses/build-an-mcp-server/choose-how-claude-reaches-your-system)

If you choose a remote MCP server, check three things first:

1. Chat in the Claude app connects to a remote MCP server from Anthropic's cloud, not from your own computer. So the server has to be reachable over the public internet, on the standard HTTPS port (443). A server on a private network, behind a VPN, or blocked by a firewall won't connect.
2. A remote MCP server with no sign-in accepts requests from anyone who has its URL. Anyone with the room booking server's URL could book rooms. So add a sign-in before real users connect.
3. On Claude's Team and Enterprise plans, an Owner of the organization adds a remote MCP server for everyone in it. In the Claude app, members can use the server only after an Owner adds it, so check with an Owner before you build.



If only a firewall blocks Claude, the company can let [Anthropic's IP addresses(opens in new tab)](https://platform.claude.com/docs/en/api/ip-addresses) through it. If the MCP server has to stay on a private network, an Enterprise organization can ask its Anthropic account team for [MCP tunnels(opens in new tab)](https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/overview).

If you choose a CLI, check two things first:

1. Claude can do anything the CLI's saved sign-in allows. If the room booking CLI is signed in as an admin who can cancel any booking, Claude can cancel any booking too. Because Claude Code can run commands on its own, sign the CLI in with an account that can do only what Claude needs.
2. Claude Code can also work in a cloud session, which starts on a new virtual machine with a copy of your code. So a CLI set up on your own computer can be missing or signed out there.

## Key takeaways[](https://academy.claude.com/courses/build-an-mcp-server/choose-how-claude-reaches-your-system)

- A remote MCP server lets Claude use your system in chat, in Claude Code, and in apps you build with the Claude API.
- A CLI fits when people use only Claude Code, and direct API calls fit when only one app needs your system.
- Chat connects to a remote MCP server from Anthropic's cloud, so the server must be reachable over the public internet.
- Require a sign-in on your MCP server, and sign your CLI in with an account that can do only what Claude needs.

Was this helpful?
