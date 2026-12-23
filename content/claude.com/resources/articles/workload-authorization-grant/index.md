# Workload Authorization Grant: an open standard for secure agent access

- Category [Product updates](https://claude.com/resources/product-updates)
- Product Claude Managed Agents, Claude Tag
- Date December 8, 2026
- Reading time 5 min
- ShareCopy link

Today we're introducing support for Workload Authorization Grant (WAG), an open standard built on OAuth that lets agents access tools and systems with a traceable identity and scoped access. This gives enterprises more control and visibility over their agents, making it easier to scale them securely.

WAG is co-authored by Anthropic and is supported in Claude Tag and Claude Managed Agents in beta.

## **Agents need their own credentials for scalable and secure access to systems**

Authorization today often assumes a person is behind every request. This works when an agent acts for one person and can use their sign-in, but it breaks down when agents work on behalf of teams and organizations, where they often rely on a shared API key or a service account. When credentials aren't tied to a single agent:

- Systems can't tell which agent is calling
- Agents often get more access than they need
- Cutting off one agent means replacing the key for all of them

With WAG, each agent gets its own short-lived credential from its platform, such as Claude Tag or Claude Managed Agents. The agent presents it to a system's authorization server, which checks that it came from a trusted platform and returns an access token. There are no shared keys, and access is scoped to the agent's permissions.

![](https://assets.claude.com/ad97449b42696d0167a462f2a3a7d2a9e41f7530.png)

This approach gives enterprises more visibility and control. Each agent can be traced across systems and given only the access required. With no shared key, access can easily be revoked without affecting other deployments.

## **Agent platforms, MCP servers, and identity providers add support**

WAG is an open standard, so any agent platform, MCP server or identity provider can adopt it:

- **Agent platforms** issue WAGs so agents can operate across an organization with access their security team can see and control. Claude Managed Agents issues WAGs from a credential vault, so long-running agents can reach MCP servers without stored API keys. In Claude Tag, admins use [federated agent access](https://claude.com/docs/claude-tag/admins/federated-access/overview) to choose which Slack channels can reach a system.
- **MCP servers** accept WAGs so agents can take actions in them, with every request tied to a specific agent. Datadog and PostHog support WAG in their MCP servers. Datadog's agents, built on Claude Managed Agents, use WAG to sign in to its MCP server and complete tasks for users.
- **Identity providers** sit between agents and MCP servers, so a server only needs to trust a company's identity provider, rather than every agent platform separately. Defakto, an agentic IdP, supports WAG today, and Okta is building support.

CVS Health uses WAG to connect agents built on Claude Managed Agents to its internal MCP servers. By adding this setup to its supported reference architecture, teams across the organization can build agents without an administrator setting each one up by hand.

## **Built as an open standard**

WAG is proposed as an [IETF draft](https://datatracker.ietf.org/doc/html/draft-carleton-workload-authz-grant), co-authored by engineers from Anthropic, Defakto, Okta, OpenAI, and Ping Identity. It builds on OAuth, the standard most apps already use to grant access. We encourage developers of agent platforms and MCP servers to learn more about supporting WAG.

## **Getting started**

WAG is available today as a public beta in Claude Tag and a private beta in Claude Managed Agents for [hosted](https://platform.claude.com/docs/en/managed-agents/overview) and [self-hosted](https://platform.claude.com/docs/en/managed-agents/self-hosted) deployments. To get started, [explore the docs](https://claude.com/docs/claude-tag/admins/federated-access/authorization-server) for Claude Tag or [request access](https://claude.com/form/workload-authorization-grants) for Claude Managed Agents.

If you're building an MCP server, you can learn how to [accept WAGs](https://platform.claude.com/docs/en/managed-agents/accept-workload-authorization-grants) from Claude Managed Agents, or add support for any agent platform using the [protocol extension](https://github.com/modelcontextprotocol/ext-auth/blob/main/specification/experimental/workload-identity-federation.mdx).

To adopt WAG in an agent platform or other tool, read the [specification](https://datatracker.ietf.org/doc/draft-carleton-workload-authz-grant/) and follow its development on [GitHub](https://github.com/pcarleton/draft-carleton-workload-authz-grant).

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
