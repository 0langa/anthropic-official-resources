# Zero Trust for AI agents

We share a security framework for deploying autonomous AI agents in the enterprise, covering the new threat landscape, a tiered Zero Trust architecture, and defensive operations built for AI-accelerated attacks.

- Category [Best practices](https://claude.com/resources/best-practices)
- Product Claude Security
- Date May 27, 2026
- Reading time 4 min
- ShareCopy link

Frontier AI models are compressing the timeline between vulnerability and exploit from months to hours. Defenders who adopt these tools find and fix bugs faster; attackers who adopt them, or who simply wait for defenders' patches and reverse-engineer them into exploits, move faster too. This is not a future concern: models can already find serious vulnerabilities that traditional tooling and human reviewers have missed for years.

This acceleration matters twice for any organization deploying agents. The infrastructure your agents run on is exposed to AI-accelerated offense like the rest of your estate, and the agents themselves introduce autonomy to interpret goals, select tools, and execute multi-step operations. Traditional access controls won't prevent [agents from misusing legitimate permissions](https://claude.com/resources/articles/enterprise-guide-to-securing-coding-agents), and monitoring needs to account for attacks designed to succeed through persistence rather than exploitation.

[Zero Trust](https://en.wikipedia.org/wiki/Zero_trust_architecture)—trust nothing, verify everything, and assume breach has already occurred—gives security leaders a proven foundation to address this. But the principles need new shape for agentic systems: identities that are cryptographically rooted, permissions scoped per task, memory protected against poisoning, and defensive operations that run at the speed of autonomous attackers.

To help security and risk leaders build for this shift, we put together a practical framework for deploying autonomous AI agents in the enterprise.

In this guide, we share:

- The security considerations unique to agentic systems, including tool access, autonomous decision-making, context persistence, and multi-agent coordination
- The current threat landscape for agents, including prompt injection, tool poisoning, identity and privilege abuse, memory poisoning, and supply chain attacks
- A three-tier Zero Trust framework (Foundation, Advanced, and Optimized) mapped to organizational maturity and risk tolerance
- An eight-phase implementation workflow covering identity, access scoping, sandboxing, input and output controls, and memory safeguards
- How to run agentic security operations (Agentic SOAR) fast enough to contend with AI-accelerated attackers
- Compliance alignment for regulated industries including healthcare, finance, and government

The organizations best positioned for this shift will be the ones whose fundamentals are strong enough that AI-assisted scanning finds fewer bugs in the first place, and whose agent deployments are architected for breach from day one.

Check it out, [here](https://claude.com/resources/guides/zero-trust-for-ai-agents).

Get started with [Claude Security](https://claude.com/product/claude-security) today.

## Keep exploring

Explore more product news and best practices for teams building with Claude.

[Explore all resources](https://claude.com/resources)

[Article Dec 16, 2026

### How the Claude Code team uses Artifacts

Some artifacts serve a purpose for a short period of time, others become lasting tools a team comes back to. This is how the Claude Code team tells them apart and keeps the lasting ones up to date.](https://claude.com/resources/articles/how-the-claude-code-team-uses-artifacts)[Article Dec 16, 2026

### Rethinking Claude Code best practices

Our best practices moved from the prompt to your setup. Here’s how to set up long-running sessions that are more secure, stay on task, and end up with code that passes your checks.

Claude Code

(opens in new tab)](https://claude.dev/blog/rethinking-claude-code-best-practices/)[Article Dec 14, 2026

### Don't let infrastructure slow down your agent build

Enterprise agent projects are rarely delayed because the agent is too hard to build. More often, they are blocked on data, access, and infrastructure.

Claude Platform](https://claude.com/resources/articles/dont-let-infrastructure-slow-down-your-agent-build)[Article Dec 11, 2026

### Giving defenders the advantage in the AI transition

Anthropic Cybersecurity Lead Michael Moore shares steps security teams can take now to defend against AI-enabled attacks, and why he thinks AI will favor defenders in the long run.

Claude Enterprise](https://claude.com/resources/articles/giving-defenders-the-advantage-in-the-ai-transition)[Article Dec 8, 2026

### Our PRs doubled every 45 days. Here's how code review kept up.

How we decide which changes need a human reviewer: across the Claude Code CLI and the Claude apps, reverts fell by about two thirds while we landed more than seven times as many changes.

Claude Code

(opens in new tab)](https://claude.dev/blog/our-prs-doubled-every-45-days/)[Article Dec 8, 2026

### Unhobbling agent harnesses

Common harness anti-patterns that hobble frontier models, and two commands in the claude-api skill, harness-audit and prompt-audit, to help you find and fix them.

Claude Platform 1 more: Claude CodeClaude Code

(opens in new tab)](https://claude.dev/blog/unhobbling-agent-harnesses/)

View more

## Transform how your organization operates with Claude

[See pricing](https://claude.com/pricing)[Contact sales](https://claude.com/contact-sales)

### Get the developer newsletter

Product updates, how-tos, community spotlights, and more. Delivered monthly to your inbox.

Please provide your email address if you'd like to receive our monthly developer newsletter. By submitting, you acknowledge the Anthropic [Privacy Policy(opens in new tab)](https://www.anthropic.com/legal/privacy) and can unsubscribe at any time.
