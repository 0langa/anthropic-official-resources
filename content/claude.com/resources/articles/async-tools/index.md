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

[Article Dec 16, 2026

### Let users sign up and connect to your plugin with their Claude account

Developers can now add Claude as a sign in option for their plugin. Available today in beta.

Claude apps](https://claude.com/resources/articles/connect-plugins-with-claude-account)[Article Dec 16, 2026

### Advancing Claude for Microsoft 365

Claude Enterprise](https://claude.com/resources/articles/claude-for-microsoft-365-enterprise)[Article Dec 15, 2026

### Making Claude Science easier to use and share

Researchers can now use Claude Science alongside their other projects and tools in Claude.

Claude Science](https://claude.com/resources/articles/claude-science-easier-to-use-and-share)[Article Dec 15, 2026

### Bringing Salesforce into Claude

Sellers can now research companies, prep for calls, review pipeline, and draft CRM updates with our new Salesforce in Claude plugin.

Claude Enterprise](https://claude.com/resources/articles/salesforce-in-claude)[Article Dec 14, 2026

### Introducing a model router for Claude Enterprise

Claude Enterprise 1 more: Claude appsClaude apps](https://claude.com/resources/articles/auto-model-router)[Article Dec 14, 2026

### Make your own phone widgets with Claude

You can now ask Claude to build custom widgets for your iPhone, iPad, or Android Home Screen. Widgets are available in beta on Pro, Max, and Ultra plans. Update the Claude app to get started.

Claude apps](https://claude.com/resources/articles/make-widgets)

View more

## Transform how your organization operates with Claude

[See pricing](https://claude.com/pricing)[Contact sales](https://claude.com/contact-sales)

### Get the developer newsletter

Product updates, how-tos, community spotlights, and more. Delivered monthly to your inbox.

Please provide your email address if you'd like to receive our monthly developer newsletter. By submitting, you acknowledge the Anthropic [Privacy Policy(opens in new tab)](https://www.anthropic.com/legal/privacy) and can unsubscribe at any time.
