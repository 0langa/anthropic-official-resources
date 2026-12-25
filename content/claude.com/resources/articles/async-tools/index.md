# Keep agents working while they wait for tools

- Category [Product updates](https://claude.com/resources/product-updates)
- Product Claude Platform, Claude Managed Agents
- Date December 9, 2026
- Reading time 3 min
- ShareCopy link

Today we're launching async tools, generally available in the Messages API. Async tools are also available in Claude Managed Agents, which is in public beta. With async tools, waiting for one tool no longer holds up the rest of the task, so Claude can keep working while a build or test run finishes.

## How async tools work

Without async tools, Claude waits for the result of every tool call before it continues. With async tools, your application can tell Claude that a result is coming later, so Claude can move on to other work. For example, say you ask Claude to run a 20-minute test suite and write unrelated release notes. Instead of waiting for the tests to finish, Claude can write the notes while they run.

Embedded media: https://assets.claude.com/280fc0d51e0cb21b8040eb32e9803ae7a3a76bda.mp4

Your application tells Claude that the tests are still running, and Claude moves on to the release notes. When the tests finish, your application sends the results, and Claude can look into any failures.

Running tests, analyzing large datasets, and searching across many documents are good uses for async tools, as long as Claude has other work to do while tool calls run. You can keep your existing tool definitions and decide, call by call, which results to send later.

In Claude Managed Agents, turn on async tools when you create a session, and Claude and its subagents can keep working while their tools run. Claude can also respond to your messages in the meantime.

## Getting started

Async tools are available on Claude Opus 4.8 and newer models. You can use async tools in both the Messages API and Claude Managed Agents on the Claude Platform, Claude Platform on AWS, and Claude Models on Google Cloud (Anthropic managed). On Amazon Bedrock, Claude Models on Google Cloud (Google managed), and Microsoft Foundry, async tools are available only in the Messages API.

To add async tools to your agent, [read the documentation](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools).

## Keep exploring

Explore more product news and best practices for teams building with Claude.

[Explore all resources](https://claude.com/resources)

[Article Dec 21, 2026

### Claude Opus 5.6 and Claude Sonnet 5.6

More thorough, more perceptive models for the work teams do most. Claude Opus 5.6 brings new depth to complex coding and 3D design, and Claude Sonnet 5.6 can bring higher quality to everyday reports, reviews, and bug fixes.

Claude apps 2 more: Claude Code and Claude PlatformClaude CodeClaude Platform

(opens in new tab)](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)[Article Dec 21, 2026

### Turn ideas into physical objects with Claude 3D Builds

Go from idea to 3D model with Claude 3D Builds, now in beta.

Claude apps](https://claude.com/resources/articles/claude-3d-builds)[Article Dec 17, 2026

### Offer zero data retention with Enterprise Frontier Safeguards to your eligible customers

Claude Platform](https://claude.com/resources/articles/offer-zero-data-retention-with-enterprise-frontier-safeguards)[Article Dec 17, 2026

### Talk instead of type with Claude in more apps and languages

Dictate in almost any app on your computer, have Claude help you write, and translate conversations out loud.

Claude apps](https://claude.com/resources/articles/talk-instead-of-type)[Article Dec 16, 2026

### Let users sign up and connect to your plugin with their Claude account

Developers can now add Claude as a sign in option for their plugin. Available today in beta.

Claude apps](https://claude.com/resources/articles/connect-plugins-with-claude-account)[Article Dec 16, 2026

### Advancing Claude for Microsoft 365

Claude Enterprise](https://claude.com/resources/articles/claude-for-microsoft-365-enterprise)

View more

## Transform how your organization operates with Claude

[See pricing](https://claude.com/pricing)[Contact sales](https://claude.com/contact-sales)

### Get the developer newsletter

Product updates, how-tos, community spotlights, and more. Delivered monthly to your inbox.

Please provide your email address if you'd like to receive our monthly developer newsletter. By submitting, you acknowledge the Anthropic [Privacy Policy(opens in new tab)](https://www.anthropic.com/legal/privacy) and can unsubscribe at any time.
