# A new approach to agent security with Claude Managed Agents and NVIDIA

*Note: This blog has been updated from its original version to include additional technical details on Claude Managed Agents.*

- Category [Product updates](https://claude.com/resources/product-updates), [Enterprise](https://claude.com/resources/enterprise-announcements)
- Product Claude Platform
- Date September 28, 2026
- Reading time 4 min
- ShareCopy link

On September 28, NVIDIA announced the [Open Agent Safety Platform (opens in new tab)](https://nvidianews.nvidia.com/news/open-agent-safety-platform), an open software platform and reference system design for strengthening AI security. Anthropic and NVIDIA collaborated to bring additional layers of security and control to the agent stack.

Agents built with Managed Agents already do their work in secure sandboxes, and NVIDIA OpenShell adds extra protection inside that execution environment, controlling what the agent can access and do.

## Secure agents: architecture and sandboxing

### Split the brain from the hands

One risk with agents is that untrusted content can end up in the sandbox alongside the agent. Agents clone repos, read websites, parse tool output, and even install packages, and any of that can include text a model might follow as instructions (prompt injection) or code that runs. The architectural fix the industry is largely converging on is to [split the ‘brain’ from the ‘hands’ (opens in new tab)](https://www.anthropic.com/engineering/managed-agents).

That means the harness, session state, and credentials live outside the sandbox on durable infrastructure, and the sandbox becomes just a tool the agent uses for execution. For anyone building secure agents, this architecture choice is the easy first step. Claude Managed Agents follows these principles, with core capabilities built for secure agent development, and self-hosted sandboxes let you run that execution on infrastructure you control.

### Self-hosted sandboxes with Claude Managed Agents

Managed Agents is built to run in enterprise environments, with self-hosted sandboxes. With a self-hosted sandbox, the agent loop that handles orchestration, context management, and error recovery stays on Anthropic's infrastructure, while each session's tool calls run in an environment you control, either on your own infrastructure or with a managed sandbox provider. Code execution, sensitive files, packages, services, and data stay within your enterprise perimeter, under your own security and runtime controls.

![Image of Claude Managed Agents self-hosted sandboxes](https://assets.claude.com/10402619d2fe571f9ab4e44846896d667e7a6734.png)

Figure 1: Claude Managed Agents self-hosted sandboxes

### NVIDIA OpenShell sets what an agent can reach

NVIDIA [OpenShell (opens in new tab)](https://www.nvidia.com/en-us/ai/openshell/), open source software from NVIDIA, can serve as the runtime for that sandbox. It governs and monitors all AI agent behavior and enforces policies for every action. OpenShell blocks everything unless a rule allows it. It checks each tool an agent tries to use and applies rules to the files, network connections and data the agent accesses. The rules are enforced outside the agent, and OpenShell logs every decision it allows or blocks.

Teams can start with narrow permissions, review the log, and use Claude to tighten the rules toward the least access a task needs. OpenShell's policy prover then uses mathematical proof to confirm what the agent can reach under the rules the team wrote.

![Image of Claude Managed Agents + NVIDIA OpenShell](https://assets.claude.com/5fed8f359097a21aa893263a4b26d9a2ae908b41.png)

Figure 2: Claude Managed Agents + NVIDIA OpenShell

### What teams are building

Companies are already using Managed Agents with self-hosted sandboxes to enhance agent security. [Clay (opens in new tab)](https://claude.com/blog/claude-managed-agents-updates) runs Sculptor, its GTM engineering agent, in a sandbox that lets it mount external file stores and install packages on the fly. [Rogo (opens in new tab)](https://claude.com/blog/claude-managed-agents-updates) serves customers in highly regulated industries, so it runs its agents’ code in isolated microVMs and keeps code and data inside its own perimeter.

**Availability**

Claude Managed Agents is available today in public beta. NVIDIA OpenShell is open source under the Apache 2.0 license and available on [GitHub (opens in new tab)](https://github.com/NVIDIA/OpenShell) and NVIDIA's [developer resources page (opens in new tab)](https://docs.nvidia.com/openshell/latest/about/overview).

Explore our [docs (opens in new tab)](https://platform.claude.com/docs/en/managed-agents/self-hosted-sandboxes) to learn more and follow our [cookbooks (opens in new tab)](https://github.com/anthropics/claude-quickstarts/tree/main/managed-agents/self-hosted-sandboxes/openshell) to set up your sandbox provider.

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

Claude apps](https://claude.com/resources/articles/claude-3d-builds)[Article Dec 18, 2026

### Morgan Stanley works with Claude to investigate financial differences and help fund administration

Morgan Stanley worked with Anthropic to create agents that trace information and investigate exceptions, giving finance and fund specialists more time for work that requires their judgment.](https://claude.com/resources/articles/morgan-stanley-works-with-claude)[Article Dec 17, 2026

### Offer zero data retention with Enterprise Frontier Safeguards to your eligible customers

Claude Platform](https://claude.com/resources/articles/offer-zero-data-retention-with-enterprise-frontier-safeguards)[Article Dec 17, 2026

### How T-Mobile uses Claude to reimagine the customer experience

From launching new wireless experiences to tackling complex engineering challenges in minutes, T-Mobile is using Claude to improve how it builds technology and delivers better customer experiences.

Claude Code](https://claude.com/resources/articles/how-t-mobile-uses-claude)[Article Dec 17, 2026

### Talk instead of type with Claude in more apps and languages

Dictate in almost any app on your computer, have Claude help you write, and translate conversations out loud.

Claude apps](https://claude.com/resources/articles/talk-instead-of-type)

View more

## Transform how your organization operates with Claude

[See pricing](https://claude.com/pricing)[Contact sales](https://claude.com/contact-sales)

### Get the developer newsletter

Product updates, how-tos, community spotlights, and more. Delivered monthly to your inbox.

Please provide your email address if you'd like to receive our monthly developer newsletter. By submitting, you acknowledge the Anthropic [Privacy Policy(opens in new tab)](https://www.anthropic.com/legal/privacy) and can unsubscribe at any time.
