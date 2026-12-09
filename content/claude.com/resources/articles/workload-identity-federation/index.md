# Secure access to the Claude Platform with Workload Identity Federation

- Category [Product updates](https://claude.com/resources/product-updates)
- Product Claude Platform
- Date June 17, 2026
- Reading time 3 min
- ShareCopy link

Workload Identity Federation (WIF) is now generally available on the Claude Platform. WIF is compatible with any OIDC-compliant identity provider and covers all Claude API endpoints, including when accessing the endpoints through our first-party SDKs and Claude Code.

With WIF for workloads and [ant auth login](https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart) for interactive sessions, developers never have to handle a static API key when building with the Claude Platform.

## How Workload Identity Federation works

WIF replaces static API keys with short-lived, scoped credentials issued at request time. Whether you're a two-person startup running GitHub Actions or an enterprise with detailed credential policies, you can now authenticate with the Claude Platform the same way you authenticate with the rest of your stack.

With WIF, there are no static Anthropic credentials to create, rotate, or leak. Workloads authenticate with the identity they already have: an AWS IAM role, a GCP or Kubernetes service account, an Azure managed identity, a GitHub Actions token, Okta, or other OIDC-compliant providers.

We're also introducing service accounts to the Claude Platform, so each workload can have its own identity, roles, and audit trail instead of a shared API key. First, a federation rule binds an external identity to a service account. Then, when a workload requests access, the Claude Platform verifies the workload's signed OIDC token, matches its claims against your federation rules, and issues a short-lived access token bounded by the service account's roles. Every exchange and request is recorded against that service account in your audit logs.

## Set up your first workload in minutes

The [Claude Console](https://platform.claude.com/) has a guided setup flow for configuring workload identities. The setup validates each step and finishes with a test command that confirms your workload can authenticate.

![](https://assets.claude.com/5d448ff75e736480f667947f5f1ee47befa8f566.png)

## Run your whole organization without static keys

WIF is compatible with the [Admin API](https://platform.claude.com/docs/en/build-with-claude/administration-api) for organization management. Federation rules can be configured for least-privilege access through fine-grained scopes.

Federation configuration is also fully programmatic for organizations operating at scale. New Admin API endpoints let you create and update issuers, service accounts, and federation rules.

## Getting started

API keys work alongside WIF, so you can migrate one workload at a time. Read the setup [guides](https://platform.claude.com/docs/en/build-with-claude/workload-identity-federation) for each identity provider, or open the [Claude Console](https://platform.claude.com/) to connect your first workload.

## Related articles

Explore more product news and best practices for teams building with Claude.

[Article Dec 9, 2026

### Claude Enterprise supports Microsoft Purview sensitivity labels (MIP)

Claude Enterprise Claude apps](https://claude.com/resources/articles/microsoft-purview-sensitivity-labels)[Article Dec 8, 2026

### Claude Tag is now generally available in Slack

Tag @Claude in Slack like a teammate or have it monitor a channel to triage, investigate, and finish work alongside your team.

Claude Tag](https://claude.com/resources/articles/claude-tag-generally-available-in-slack)[Article Dec 8, 2026

### Workload Authorization Grant: an open standard for secure agent access

Claude Managed Agents Claude Tag](https://claude.com/resources/articles/workload-authorization-grant)[Article Dec 8, 2026

### Bringing QuickBooks Financial Platform into Claude

Intuit’s QuickBooks and Accountant Suite plugins let businesses and accountants manage their books in Claude and review changes before they're saved.

Claude](https://claude.com/resources/articles/intuit-quickbooks-in-claude)

## Transform how your organization operates with Claude

[See pricing](https://claude.com/pricing)[Contact sales](https://claude.com/contact-sales)

### Get the developer newsletter

Product updates, how-tos, community spotlights, and more. Delivered monthly to your inbox.

Please provide your email address if you'd like to receive our monthly developer newsletter. You can unsubscribe at any time.
