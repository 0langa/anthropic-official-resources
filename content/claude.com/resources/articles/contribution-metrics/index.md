# Understand Claude Code’s impact with contribution metrics

- Category [Product updates](https://claude.com/resources/product-updates)
- Product Claude Code
- Date January 29, 2026
- Reading time 3 min
- ShareCopy link

Today, we're introducing contribution metrics in Claude Code, available in public beta. Engineering teams can now measure how Claude Code impacts their team’s velocity, tracking PRs shipped and code committed with Claude's help.

## **How we're shipping at Anthropic**

Engineering teams at Anthropic use Claude Code extensively, and contribution data has helped us quantify its impact. As Claude Code adoption has increased internally, we've seen a 67% increase in PRs merged per engineer per day. Across teams, 70–90% of code is now being written with Claude Code assistance.

While pull requests alone are an incomplete measure of developer velocity, we’ve found them to be a close proxy for what engineering teams care about: shipping features, fixing bugs, and delighting users faster.

The new contribution metrics in Claude Code help you measure this impact in your own organization.

## **Measure velocity with Claude Code**

By integrating with GitHub, contribution metrics surface the following data points:

- **Pull requests merged**: Track PRs created with and without Claude Code assistance
- **Code committed**: See lines of code committed to your repositories with and without Claude Code assistance
- **Per-user contribution data**: Identify adoption patterns across your team

Contribution data is calculated by matching Claude Code session activity with GitHub commits and PRs. We calculate this conservatively, and only code where we have high confidence in Claude Code's involvement is counted as assisted.

![](https://assets.claude.com/006b8b641d3888dd312c8bd9ff3aeb6cf8773323.png)![](https://assets.claude.com/b76efb0d26f9a49a9823e47bc9b4dd17284eaf87.png)

The metrics appear in your existing Claude Code analytics dashboard, accessible to workspace admins and owners. No external tools or data pipelines are required. Simply install our GitHub App and authenticate to your organization’s GitHub account, and metrics will automatically populate on the dashboard.

Contribution metrics are designed to complement your existing engineering KPIs. Use them alongside DORA metrics, sprint velocity, or other measures to understand directional changes from bringing Claude Code to your team.

## **Getting started**

Code contribution metrics are available now in beta for Claude Team and Enterprise customers. To enable them:

1. Install the [Claude GitHub App](https://github.com/apps/claude) for your organization
2. Navigate to [Admin settings > Claude Code](http://claude.ai/admin-settings/claude-code) and toggle on GitHub Analytics
3. Authenticate to your GitHub organization

Metrics begin populating automatically as your team uses Claude Code. View the [documentation](https://code.claude.com/docs/en/analytics) for detailed setup instructions and guidance on interpreting your metrics.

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
