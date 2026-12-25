Lesson 60 of 65 · Claude with Amazon BedrockAdding MCP servers to Claude Code



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Adding MCP servers to Claude Code

Lesson 605 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-amazon-bedrock%2Fenhancements-with-mcp-servers)

Embedded media: https://www.youtube-nocookie.com/embed/6wM0SFCTGCM?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=6wM0SFCTGCM)

Claude Code has an MCP client built right into it, which means you can connect MCP servers to dramatically expand its functionality. This opens up some really powerful possibilities for customizing your development workflow.

## How MCP Integration Works[](https://academy.claude.com/courses/claude-with-amazon-bedrock/enhancements-with-mcp-servers)

The Model Context Protocol allows Claude Code to connect to external services through MCP servers. Each server can provide tools, prompts, and resources that extend what Claude can do.

![Claude Code's MCP client connects to two MCP servers with tools, prompts and resources, each calling an outside service.](https://academy.claude.com/assets/media/f6811880b277ed7bfb1a1d8680a08e31353b3de4f22b0114a964a98fc6582f76.png)

In this example, we'll connect Claude Code to a custom MCP server that provides a document conversion tool. This will let Claude read and convert PDF and Word documents to markdown format.

![The MCP client inside Claude Code connects to our MCP server, which holds the document_path_to_markdown tool.](https://academy.claude.com/assets/media/0a249b24a1366e1ff3f1dfe3cb525d14f8453cc7f3f8d822304c53bf060ab5f2.png)

## Adding an MCP Server to Claude Code[](https://academy.claude.com/courses/claude-with-amazon-bedrock/enhancements-with-mcp-servers)

Setting up an MCP server is straightforward. First, stop any running Claude Code session, then use the MCP add command:

bash

```
claude mcp add documents -- uv run main.py
```

This command takes two arguments:

- The server name (can be anything you want - "documents" in this case)
- The command to start your MCP server

The `--` marks where your server's command starts. Without it, a command like `npx -y` fails because Claude Code reads `-y` as its own option.

After adding the server, restart Claude Code and it will automatically connect to your MCP server.

## Testing the Integration[](https://academy.claude.com/courses/claude-with-amazon-bedrock/enhancements-with-mcp-servers)

Once connected, Claude can use the tools provided by your MCP server. In our example, we can ask Claude to convert document files to markdown format, and it will automatically use the document conversion tool we created.

![Claude Code runs the MCP tool document_path_to_markdown on mcp_docs.docx, returning markdown with a primitives table.](https://academy.claude.com/assets/media/84fd59d8fe1fdec90ff03bf48b1f850a449680ad1e7c97b6b2d0716e8343e3b8.png)

The tool successfully converts the document content, showing how MCP servers can add entirely new capabilities to Claude Code.

## Popular MCP Servers for Development[](https://academy.claude.com/courses/claude-with-amazon-bedrock/enhancements-with-mcp-servers)

There are many existing MCP servers that can enhance your development workflow:

![Extending Claude with MCP: a table of six MCP servers and what each one lets Claude do, listed below.](https://academy.claude.com/assets/media/e1fbfe9fdc0157c977156bc860ad86a16a82c1467c3135021efb0b90b9bff540.png)

- **[sentry-mcp(opens in new tab)](https://mcp.sentry.dev/)** - Automatically discover and fix bugs logged in Sentry
- **[playwright-mcp(opens in new tab)](https://github.com/microsoft/playwright-mcp)** - Gives Claude browser automation capabilities for testing and troubleshooting
- **[figma-context-mcp(opens in new tab)](https://www.framelink.ai/)** - Exposes Figma designs to Claude
- **[mcp-atlassian(opens in new tab)](https://github.com/sooperset/mcp-atlassian)** - Allows Claude to access Confluence and Jira
- **[firecrawl-mcp-server(opens in new tab)](https://docs.firecrawl.dev/mcp-server)** - Adds web scraping capabilities to Claude
- **[slack-mcp(opens in new tab)](https://docs.slack.dev/ai/slack-mcp-server/)** - Allows Claude to post messages or reply to specific threads

These are project names. A package with the same name may be someone else's, so install each one only with the command on its maker's own page.

## Building Your Custom Workflow[](https://academy.claude.com/courses/claude-with-amazon-bedrock/enhancements-with-mcp-servers)

The real power comes from combining multiple MCP servers that match your specific development needs. For example, you might set up:

- A Sentry server to fetch production error details
- A Jira server to read ticket requirements
- A Slack server to notify your team when work is complete
- Custom servers for your specific tools and processes

This flexibility makes Claude Code incredibly adaptable to different development environments and workflows. Take some time to think about which external services and tools you use regularly - there's likely an MCP server that can integrate them with Claude Code.

Was this helpful?
