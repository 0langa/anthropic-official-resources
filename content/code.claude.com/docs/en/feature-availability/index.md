# Feature availability
Source: https://code.claude.com/docs/en/feature-availability

Compare which Claude Code features work on each Anthropic subscription plan, the Anthropic Console, and cloud providers such as Amazon Bedrock and Google Cloud.

The Claude Code CLI works on every provider. For setup instructions per provider, see the [Enterprise deployment overview](/docs/en/third-party-integrations). To skip straight to what is missing on your provider, see the [summary by provider](#summary-by-provider) tabs.

In the tables below, ✓ means available, ✗ means not available, and "See note" links to a footnote for partial support. A qualifier after ✓ narrows availability to that subset, and "Admin-enabled" means the feature is off until an organization admin turns it on.

## Availability by model provider

How you authenticate determines which features Claude Code can reach. For a single list of what is missing on your provider, see the [summary by provider](#summary-by-provider) tabs. To find your column in the tables:

* **Claude subscription**: you sign in with a claude.ai account on the Pro, Max, Ultra, Team, or Enterprise plan
* **Anthropic Console**: you authenticate with an Anthropic API key or by [signing in to a Console account without one](/docs/en/authentication#sign-in-without-an-api-key)
* **Amazon Bedrock**: you use Claude models from the Amazon Bedrock model catalog and set `CLAUDE_CODE_USE_BEDROCK`. The [Mantle endpoint](/docs/en/amazon-bedrock#use-the-mantle-endpoint) (`CLAUDE_CODE_USE_MANTLE`) is covered by this column
* **Claude Platform on AWS**: you bought Claude through AWS Marketplace but call the Anthropic API, and set `CLAUDE_CODE_USE_ANTHROPIC_AWS`
* **Google Cloud (Anthropic managed)**: you use [Claude Models on Google Cloud (Anthropic managed)](/docs/en/claude-models-on-google-cloud-anthropic-managed) and set `CLAUDE_CODE_USE_ANTHROPIC_GOOGLE_CLOUD`. You reach the Anthropic-operated Claude API through your Google Cloud project. To tell the two Google Cloud offerings apart, see [Which offering are you using?](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/overview#which-offering-are-you-using)
* **Google Cloud (Google managed)**: Google-operated as part of Google Cloud's Agent Platform, formerly Vertex AI; you set `CLAUDE_CODE_USE_VERTEX` and use Claude Models on Google Cloud (Google managed)
* **Microsoft Foundry**: Anthropic-operated; you set `CLAUDE_CODE_USE_FOUNDRY`

### Features available on every provider

These work on every provider:

* [CLI](/docs/en/quickstart) and [Agent SDK](/docs/en/agent-sdk/overview)
* [VS Code](/docs/en/vs-code) and [JetBrains](/docs/en/jetbrains) extensions
* [Subagents](/docs/en/sub-agents), [hooks](/docs/en/hooks-guide), [commands](/docs/en/commands), and [skills](/docs/en/skills)
* [CLAUDE.md memory](/docs/en/memory), [plugins](/docs/en/plugins/overview), and [MCP servers](/docs/en/mcp)
* [Checkpoints](/docs/en/checkpointing), [sandboxing](/docs/en/sandboxing), and [Workflows](/docs/en/workflows)
* [OpenTelemetry metrics](/docs/en/monitoring-usage) and the [managed settings file](/docs/en/managed-settings#delivery-mechanisms)

These have provider-specific differences:

* **MCP servers**: [connectors from claude.ai](/docs/en/mcp#use-mcp-servers-from-claude-ai) load only when your claude.ai subscription is the active authentication method. [Tool search](/docs/en/mcp#configure-tool-search) isn't supported on Microsoft Foundry [deployments hosted on Azure](https://platform.claude.com/docs/en/build-with-claude/claude-in-microsoft-foundry#hosting-options). On Google Cloud (Google managed), tool search isn't supported on models earlier than Claude Opus 4.5, Claude Sonnet 4.5, and Claude Haiku 4.5
* **Subagents**: when the parent conversation runs Fable, the built-in [Explore subagent](/docs/en/sub-agents#built-in-subagents) runs on Opus with a Claude subscription, an Anthropic Console account, or an [LLM gateway](/docs/en/llm-gateway) reached through `ANTHROPIC_BASE_URL`. On other providers, including Claude Platform on AWS, it runs on Fable
* **[Commands](/docs/en/commands#all-commands)**:
  * `/design-sync` and `/import` with its `claude import` subcommand form are unavailable on cloud providers and through a [Claude apps gateway](/docs/en/claude-apps-gateway#availability-and-limitations)
  * `/voice` requires a claude.ai account
  * `/list-agents` and its alias `/peers` are available only in sessions where [cross-session messaging is enabled](/docs/en/cross-session-messaging#availability)

### Features that require a Claude subscription

These require signing in with a claude.ai account and are not reachable with an Anthropic Console API key or from a third-party provider:

* [Cloud sessions](/docs/en/claude-code-on-the-web) and Claude Code on mobile
* [Claude Code Desktop](/docs/en/desktop)
* [Cloud scheduled tasks](/docs/en/routines) (`/schedule`)
* [Ultrareview](/docs/en/ultrareview)
* [Code Review](/docs/en/code-review): Team and Enterprise plans
* [PR Steward](/docs/en/pr-steward): Team and Enterprise plans
* [Claude Approvals](/docs/en/approvals): Team and Enterprise plans
* [Remote Control](/docs/en/remote-control)
* [MCP events](/docs/en/mcp#mcp-events)
* [Chrome extension](/docs/en/chrome)
* [Computer use](/docs/en/computer-use)
* [Artifacts](/docs/en/artifacts): Pro, Max, Ultra, Team, and Enterprise plans
* [Voice dictation](/docs/en/voice-dictation)
* The [`/access` command](/docs/en/commands#all-commands)
* The [`/eval-builder` command](/docs/en/eval-builder)

Desktop is the partial exception: [gateway routing can be configured in the app or by an administrator](/docs/en/llm-gateway-connect#desktop-app). [Claude Desktop on 3P](https://claude.com/docs/third-party/claude-desktop/overview) also runs the Code tab on [its supported cloud providers](https://claude.com/docs/third-party/claude-desktop/configuration#inferenceprovider) or a self-hosted LLM gateway. It also runs the Code tab on the [Claude API](https://claude.com/docs/third-party/claude-desktop/claude-api) with an Anthropic Console API key. For per-plan availability of these features, see [Availability by subscription plan](#availability-by-subscription-plan).

### CLI capabilities that vary by provider

These features work in the local CLI but depend on a server-side capability that not every provider exposes.

<table>
  <thead>
    <tr>
      <th>Feature</th>
      <th>Claude subscription</th>
      <th>Anthropic Console</th>
      <th>Amazon Bedrock</th>
      <th>Claude Platform on AWS</th>
      <th>Google Cloud (Anthropic managed)</th>
      <th>Google Cloud (Google managed)</th>
      <th>Microsoft Foundry</th>
    </tr>
  </thead>

  <tbody>
    <tr>
      <td>[Web search](/docs/en/tools-reference#websearch-tool-behavior)</td>
      <td>✓</td>
      <td>✓</td>
      <td>✗</td>
      <td>✓</td>
      <td>✓</td>
      <td>See note <sup>[1](#fn1)</sup></td>
      <td>✓</td>
    </tr>

    <tr>
      <td>[Fast mode](/docs/en/fast-mode)</td>
      <td>✓ ([Owner-enabled](/docs/en/fast-mode#enable-fast-mode-for-your-organization) on Team and Enterprise)</td>
      <td>✓ (Opus 5 needs provisioning)</td>
      <td>✗</td>
      <td>✗</td>
      <td>✓ ([With conditions](/docs/en/fast-mode#use-fast-mode-on-claude-models-on-google-cloud-anthropic-managed))</td>
      <td>✓ ([With conditions](/docs/en/fast-mode#use-fast-mode-on-agent-platform))</td>
      <td>✗</td>
    </tr>

    <tr>
      <td>[Auto mode](/docs/en/auto-mode-config)</td>
      <td>✓</td>
      <td>✓</td>
      <td>✓ <sup>[2](#fn2)</sup></td>
      <td>✓</td>
      <td>✓</td>
      <td>✓ <sup>[2](#fn2)</sup></td>
      <td>✓ <sup>[2](#fn2)</sup></td>
    </tr>

    <tr>
      <td>[Advisor](/docs/en/advisor) (deprecated): turns off starting in January 2027</td>
      <td>✓</td>
      <td>✓</td>
      <td>✗</td>
      <td>✓ (Claude Code v2.1.300 or later)</td>
      <td>✓ (Claude Code v2.1.300 or later)</td>
      <td>✗</td>
      <td>✗</td>
    </tr>

    <tr>
      <td>[Code Mode](/docs/en/code-mode)</td>
      <td>✓ (experimental, [requirements apply](/docs/en/code-mode#requirements))</td>
      <td>✓ (experimental, [requirements apply](/docs/en/code-mode#requirements))</td>
      <td>✓ (experimental, [requirements apply](/docs/en/code-mode#requirements))</td>
      <td>✓ (experimental, [requirements apply](/docs/en/code-mode#requirements))</td>
      <td>✓ (experimental, [requirements apply](/docs/en/code-mode#requirements))</td>
      <td>✓ (experimental, [requirements apply](/docs/en/code-mode#requirements))</td>
      <td>✓ (experimental, [requirements apply](/docs/en/code-mode#requirements))</td>
    </tr>

    <tr>
      <td>[Cross-session messaging](/docs/en/cross-session-messaging)</td>
      <td>✓ <sup>[5](#fn5)</sup></td>
      <td>✓ (same machine) <sup>[5](#fn5)</sup></td>
      <td>✓ (same machine) <sup>[5](#fn5)</sup></td>
      <td>✓ (same machine) <sup>[5](#fn5)</sup></td>
      <td>✓ (same machine) <sup>[5](#fn5)</sup></td>
      <td>✓ (same machine) <sup>[5](#fn5)</sup></td>
      <td>✓ (same machine) <sup>[5](#fn5)</sup></td>
    </tr>

    <tr>
      <td>[Channels](/docs/en/channels)</td>
      <td>✓</td>
      <td>✓</td>
      <td>✗</td>
      <td>✗</td>
      <td>✗</td>
      <td>✗</td>
      <td>✗</td>
    </tr>

    <tr>
      <td>[GitHub Actions](/docs/en/github-actions)</td>
      <td>✓</td>
      <td>✓</td>
      <td>✓</td>
      <td>✗</td>
      <td>✗</td>
      <td>✓</td>
      <td>✓</td>
    </tr>

    <tr>
      <td>[GitLab CI/CD](/docs/en/gitlab-ci-cd)</td>
      <td>✓</td>
      <td>✓</td>
      <td>✓</td>
      <td>✓</td>
      <td>✓</td>
      <td>✓</td>
      <td>✓</td>
    </tr>
  </tbody>
</table>

### Admin and analytics

Organization-level controls and usage visibility.

<table>
  <thead>
    <tr>
      <th>Feature</th>
      <th>Claude subscription</th>
      <th>Anthropic Console</th>
      <th>Amazon Bedrock</th>
      <th>Claude Platform on AWS</th>
      <th>Google Cloud (Anthropic managed)</th>
      <th>Google Cloud (Google managed)</th>
      <th>Microsoft Foundry</th>
    </tr>
  </thead>

  <tbody>
    <tr>
      <td>[Analytics dashboard and API](/docs/en/analytics)</td>
      <td>✓ (dashboard: Team and Enterprise; API: Enterprise)</td>
      <td>✓ <sup>[4](#fn4)</sup></td>
      <td>✗</td>
      <td>✗</td>
      <td>✗</td>
      <td>✗</td>
      <td>✗</td>
    </tr>

    <tr>
      <td>[Server-managed settings](/docs/en/server-managed-settings)</td>
      <td>✓ (Team and Enterprise)</td>
      <td>See [Platform availability](/docs/en/server-managed-settings#platform-availability)</td>
      <td>✗</td>
      <td>✗</td>
      <td>✗</td>
      <td>✗</td>
      <td>✗</td>
    </tr>

    <tr>
      <td>[Zero Data Retention](/docs/en/zero-data-retention)</td>
      <td>✓ (qualified Enterprise accounts)</td>
      <td>✓ (qualified accounts)</td>
      <td>See note <sup>[3](#fn3)</sup></td>
      <td>✓ (qualified accounts)</td>
      <td>✓ (on request)</td>
      <td>See note <sup>[3](#fn3)</sup></td>
      <td>See note <sup>[3](#fn3)</sup></td>
    </tr>
  </tbody>
</table>

<sup>1</sup> On Google Cloud (Google managed), web search is available for Opus 4, Sonnet 4, Haiku 4.5, and later models.\
&#xA;<sup>2</sup> On Amazon Bedrock, Google Cloud (Google managed), and Microsoft Foundry, auto mode with Opus 4.6 or Sonnet 4.6 requires Claude Code v2.1.328 or later. With Haiku 5.5, it requires v2.1.293 or later. See [Auto mode on Bedrock, Agent Platform, or Foundry](/docs/en/permission-modes#enable-auto-mode-on-bedrock-agent-platform-or-foundry) for the supported models.\
&#xA;<sup>3</sup> Subject to your agreement with the cloud provider.\
&#xA;<sup>4</sup> Dashboard and API only. [Contribution metrics](/docs/en/analytics#enable-contribution-metrics) requires a claude.ai Team or Enterprise organization.\
&#xA;<sup>5</sup> Requires Claude Code v2.1.224 or later on macOS and Linux, including Linux inside WSL 2. On native Windows, requires Claude Code v2.1.234 or later. With API key authentication, messaging is same-machine only. On Amazon Bedrock, Claude Platform on AWS, Google Cloud (Anthropic managed), Google Cloud (Google managed), and Microsoft Foundry, messaging is same-machine only and requires Claude Code v2.1.248 or later. Claude can find your [cloud sessions](/docs/en/claude-code-on-the-web) and your sessions on other machines only from a session that is connected to [Remote Control](/docs/en/remote-control). To connect, you need a claude.ai sign-in and the other [Remote Control requirements](/docs/en/remote-control#requirements). See [Message sessions on other machines](/docs/en/cross-session-messaging#message-sessions-on-other-machines).

> [!NOTE]
>
> If you authenticate through an [LLM gateway](/docs/en/llm-gateway), feature availability matches the underlying provider the gateway forwards to, except for the features Claude Code itself turns off. Whenever `ANTHROPIC_BASE_URL` points at a host other than `api.anthropic.com`, Claude Code turns off features such as [Remote Control](/docs/en/remote-control#requirements), whatever the gateway forwards. Some features, such as the [Advisor](/docs/en/advisor#requirements), work only if the gateway forwards requests intact.
>
> For how the requests Claude Code sends differ between an Amazon Bedrock- or Agent Platform-format gateway, an `ANTHROPIC_BASE_URL` gateway, and a Claude apps gateway sign-in, see [client behavior by connection method](/docs/en/llm-gateway-protocol#how-the-connection-method-changes-client-behavior).

### Summary by provider

Each tab lists what is unavailable or partially supported on that provider, with alternatives where one exists. See also the [provider-specific differences](#features-available-on-every-provider). On Amazon Bedrock, Google Cloud (Google managed), Microsoft Foundry, and Claude Platform on AWS, error reporting and telemetry to Anthropic are off by default. See [default behaviors by API provider](/docs/en/data-usage#default-behaviors-by-api-provider) for what traffic still reaches Anthropic and how to opt out.

> [tab] Amazon Bedrock
>
> **Not available:** all [features that require a Claude subscription](#features-that-require-a-claude-subscription), plus [web search](/docs/en/tools-reference#websearch-tool-behavior), [fast mode](/docs/en/fast-mode), [Advisor](/docs/en/advisor), [Channels](/docs/en/channels), the [analytics dashboard](/docs/en/analytics), [server-managed settings](/docs/en/server-managed-settings), and the [`/design-sync` and `/import` commands](/docs/en/commands#all-commands).
>
> **Partial support:**
>
> * [Desktop](/docs/en/desktop): only via [Claude Desktop on 3P](https://claude.com/docs/third-party/claude-desktop/overview)
> * [Auto mode](/docs/en/permission-modes#enable-auto-mode-on-bedrock-agent-platform-or-foundry): Opus 4.6 and Sonnet 4.6 require Claude Code v2.1.328 or later, and Haiku 5.5 requires v2.1.293 or later
> * [Cross-session messaging](/docs/en/cross-session-messaging): between your sessions on this machine only <sup>[5](#fn5)</sup>
> * [Zero Data Retention](/docs/en/zero-data-retention): subject to your AWS agreement
>
> **Alternatives:** for scheduling, use [`/loop`](/docs/en/scheduled-tasks) instead of `/schedule`. For cloud sessions, use [GitHub Actions](/docs/en/github-actions) or [GitLab CI/CD](/docs/en/gitlab-ci-cd). For web lookups, use the [WebFetch tool](/docs/en/tools-reference#webfetch-tool-behavior) with a specific URL.

> [tab] Claude Platform on AWS
>
> **Not available:** all [features that require a Claude subscription](#features-that-require-a-claude-subscription), plus [fast mode](/docs/en/fast-mode), [Channels](/docs/en/channels), [GitHub Actions](/docs/en/github-actions), the [analytics dashboard](/docs/en/analytics), [server-managed settings](/docs/en/server-managed-settings), and the [`/design-sync` and `/import` commands](/docs/en/commands#all-commands).
>
> **Available here, not on Amazon Bedrock:** [web search](/docs/en/tools-reference#websearch-tool-behavior), plus the [Advisor](/docs/en/advisor) in Claude Code v2.1.300 or later.
>
> **Partial support:**
>
> * [Desktop](/docs/en/desktop): via [Claude Desktop on 3P](https://claude.com/docs/third-party/claude-desktop/configuration#inferenceprovider). Requires Claude Desktop v19.9903.0 or later
> * [Cross-session messaging](/docs/en/cross-session-messaging): between your sessions on this machine only <sup>[5](#fn5)</sup>
>
> **Alternatives:** for scheduling, use [`/loop`](/docs/en/scheduled-tasks) instead of `/schedule`. For cloud sessions, use [GitLab CI/CD](/docs/en/gitlab-ci-cd).

> [tab] Google Cloud (Anthropic managed)
>
> **Not available:** all [features that require a Claude subscription](#features-that-require-a-claude-subscription), plus [Channels](/docs/en/channels), [GitHub Actions](/docs/en/github-actions), the [analytics dashboard](/docs/en/analytics), [server-managed settings](/docs/en/server-managed-settings), and the [`/design-sync` and `/import` commands](/docs/en/commands#all-commands).
>
> **Available here, not on Google Cloud (Google managed):** the [Advisor](/docs/en/advisor) in Claude Code v2.1.300 or later.
>
> **Partial support:**
>
> * [Desktop](/docs/en/desktop): via [Claude Desktop on 3P](https://claude.com/docs/third-party/claude-desktop/configuration#inferenceprovider). Requires Claude Desktop v19.9903.0 or later
> * [Fast mode](/docs/en/fast-mode#use-fast-mode-on-claude-models-on-google-cloud-anthropic-managed): Opus 5.5 and later, and Fable 5.2
> * [Cross-session messaging](/docs/en/cross-session-messaging): between your sessions on this machine only <sup>[5](#fn5)</sup>
> * [Zero Data Retention](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/anthropic-managed#data-retention): available on request. Contact your Anthropic account representative
>
> **Alternatives:** for scheduling, use [`/loop`](/docs/en/scheduled-tasks) instead of `/schedule`.

> [tab] Google Cloud (Google managed)
>
> If you set `CLAUDE_CODE_USE_VERTEX` to use Claude Code with Google Cloud's Agent Platform, you're on this provider.
>
> **Not available:** all [features that require a Claude subscription](#features-that-require-a-claude-subscription), plus [Advisor](/docs/en/advisor), [Channels](/docs/en/channels), the [analytics dashboard](/docs/en/analytics), [server-managed settings](/docs/en/server-managed-settings), and the [`/design-sync` and `/import` commands](/docs/en/commands#all-commands).
>
> **Partial support:**
>
> * [Desktop](/docs/en/desktop): via [Claude Desktop on 3P](https://claude.com/docs/third-party/claude-desktop/overview)
> * [Web search](/docs/en/tools-reference#websearch-tool-behavior): Opus 4, Sonnet 4, Haiku 4.5, and later models
> * [Fast mode](/docs/en/fast-mode#use-fast-mode-on-agent-platform): Opus 5.6 and Fable 5.2 in the global region and the US and EU multi-regions, or standard speed if Agent Platform refuses fast mode
> * [Auto mode](/docs/en/permission-modes#enable-auto-mode-on-bedrock-agent-platform-or-foundry): Opus 4.6 and Sonnet 4.6 require Claude Code v2.1.328 or later, and Haiku 5.5 requires v2.1.293 or later
> * [Cross-session messaging](/docs/en/cross-session-messaging): between your sessions on this machine only <sup>[5](#fn5)</sup>
> * [Zero Data Retention](/docs/en/zero-data-retention): subject to your Google Cloud agreement
>
> **Alternatives:** for scheduling, use [`/loop`](/docs/en/scheduled-tasks) instead of `/schedule`. For cloud sessions, use [GitHub Actions](/docs/en/github-actions) or [GitLab CI/CD](/docs/en/gitlab-ci-cd).

> [tab] Microsoft Foundry
>
> **Not available:** all [features that require a Claude subscription](#features-that-require-a-claude-subscription), plus [fast mode](/docs/en/fast-mode), [Advisor](/docs/en/advisor), [Channels](/docs/en/channels), the [analytics dashboard](/docs/en/analytics), [server-managed settings](/docs/en/server-managed-settings), and the [`/design-sync` and `/import` commands](/docs/en/commands#all-commands).
>
> **Partial support:**
>
> * [Desktop](/docs/en/desktop): only via [Claude Desktop on 3P](https://claude.com/docs/third-party/claude-desktop/overview)
> * [Auto mode](/docs/en/permission-modes#enable-auto-mode-on-bedrock-agent-platform-or-foundry): Opus 4.6 and Sonnet 4.6 require Claude Code v2.1.328 or later, and Haiku 5.5 requires v2.1.293 or later
> * [Cross-session messaging](/docs/en/cross-session-messaging): between your sessions on this machine only <sup>[5](#fn5)</sup>
> * [Zero Data Retention](/docs/en/zero-data-retention): subject to your Azure agreement
>
> **Alternatives:** for scheduling, use [`/loop`](/docs/en/scheduled-tasks) instead of `/schedule`. For cloud sessions, use [GitHub Actions](/docs/en/github-actions) or [GitLab CI/CD](/docs/en/gitlab-ci-cd).

> [tab] Anthropic Console
>
> **Not available:** all [features that require a Claude subscription](#features-that-require-a-claude-subscription).
>
> Everything in [CLI capabilities that vary by provider](#cli-capabilities-that-vary-by-provider) is available, except that [fast mode](/docs/en/fast-mode) with Claude Opus 5 requires [provisioned access](/docs/en/fast-mode#enable-fast-mode-for-your-organization). [Server-managed settings](/docs/en/server-managed-settings) that you configure in a claude.ai Team or Enterprise organization don't reach a session that authenticates with a Console API key. See [Platform availability](/docs/en/server-managed-settings#platform-availability) for how to cover those sessions.
>
> **Partial support:**
>
> * [Desktop](/docs/en/desktop): via [Claude Desktop on 3P with the Claude API](https://claude.com/docs/third-party/claude-desktop/claude-api)

## Availability by subscription plan

If you authenticate through a cloud provider or an Anthropic Console API key, this section does not apply to you. When you sign in with a claude.ai account, your plan determines which of the features below are available.

In Enterprise organizations with the [HIPAA configuration](/docs/en/hipaa-setup) applied, some features in this table are turned off.

| Feature | Pro | Max | Ultra | Team | Enterprise |
| :- | :- | :- | :- | :- | :- |
| [Cloud sessions](/docs/en/claude-code-on-the-web) | ✓ | ✓ | ✓ | ✓ | ✓ <sup>[6](#fn6)</sup> |
| [Cloud scheduled tasks](/docs/en/routines) | ✓ | ✓ | ✓ | ✓ | ✓ |
| [`/big-bets`](/docs/en/claude-code-on-the-web#big-bets) | ✗ | ✓ | ✓ | [Premium seats](https://support.claude.com/en/articles/9266767-what-is-the-team-plan) | Owner-enabled <sup>[6](#fn6)</sup> |
| [Remote Control](/docs/en/remote-control) | ✓ | ✓ | ✓ | Owner-enabled | Owner-enabled |
| Voice calls in [Desktop, claude.ai/code](/docs/en/desktop#talk-to-claude-in-a-voice-call), and [mobile cloud sessions](/docs/en/mobile#start-and-monitor-cloud-sessions) | ✓ | ✓ | ✓ | ✓ | ✗ |
| [Channels](/docs/en/channels) | ✓ | ✓ | ✓ | Admin-enabled | Admin-enabled |
| [Skills from MCP servers](/docs/en/mcp#requirements-for-skills-from-mcp-servers) | ✓ | ✓ | ✓ | Admin-enabled | Admin-enabled |
| [MCP events](/docs/en/mcp#mcp-events) | ✓ | ✓ | ✓ | ✗ | ✗ |
| Computer use ([CLI](/docs/en/computer-use)) | ✓ | ✓ | ✓ | Owner-enabled | Owner-enabled |
| [Code Review](/docs/en/code-review) | ✗ | ✗ | ✗ | ✓ | ✓ |
| [PR Steward](/docs/en/pr-steward) | ✗ | ✗ | ✗ | ✓ | ✓ |
| [Claude Approvals](/docs/en/approvals) | ✗ | ✗ | ✗ | ✓ | ✓ |
| [Artifacts](/docs/en/artifacts) | ✓ | ✓ | ✓ | ✓ | ✓ |
| [Analytics dashboard and contribution metrics](/docs/en/analytics) | ✗ | ✗ | ✗ | ✓ | ✓ |
| [Enterprise Analytics API](/docs/en/analytics#access-data-programmatically) | ✗ | ✗ | ✗ | ✗ | ✓ |
| [Server-managed settings](/docs/en/server-managed-settings) | ✗ | ✗ | ✗ | ✓ | ✓ |
| [SSO](https://support.claude.com/en/articles/9266767-what-is-the-team-plan) | ✗ | ✗ | ✗ | ✓ | ✓ |
| SCIM | ✗ | ✗ | ✗ | ✗ | ✓ |
| [Compliance API](https://platform.claude.com/docs/en/api/compliance) | ✗ | ✗ | ✗ | ✗ | ✓ |
| [Zero Data Retention](/docs/en/zero-data-retention) | ✗ | ✗ | ✗ | ✗ | ✓ <sup>[7](#fn7)</sup> |

<sup>6</sup> On Enterprise, requires [a seat that includes Claude Code](https://support.claude.com/en/articles/11845131-use-claude-code-with-your-team-or-enterprise-plan). See [Use Claude Code in the cloud](/docs/en/claude-code-on-the-web).\
&#xA;<sup>7</sup> Not included in the standard Enterprise plan. Requires separate enablement by Anthropic for qualified accounts. See [Zero Data Retention](/docs/en/zero-data-retention).

For pricing and the full plan comparison, see [Team plans](https://support.claude.com/en/articles/9266767-what-is-the-team-plan) and [Enterprise plans](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan).

### Ultra plan

Ultra is the new name for the Max 20x plan, and Max is the new name for Max 5x. To check which plan you're on, see your subscription on claude.ai.

In Claude Code, Max and Ultra have the same features, listed in the Max and Ultra columns of the [availability table](#availability-by-subscription-plan). For usage limits and pricing, see the [Claude pricing page](https://claude.com/pricing).

## Model availability

For which Claude models and context-window sizes are available per provider and region, see [Model configuration](/docs/en/model-config) and the [Models overview](https://platform.claude.com/docs/en/about-claude/models/overview). Vision, PDF input, and extended thinking are model capabilities rather than Claude Code features and work on every provider that offers the model. [Prompt caching](/docs/en/prompt-caching) works the same way on most providers; on Amazon Bedrock, support varies by model.

## Related resources

* [Enterprise deployment overview](/docs/en/third-party-integrations): compare authentication, billing, and regions across providers
* Provider setup guides: [Amazon Bedrock](/docs/en/amazon-bedrock), [Claude Platform on AWS](/docs/en/claude-platform-on-aws), [Claude Models on Google Cloud (Anthropic managed)](/docs/en/claude-models-on-google-cloud-anthropic-managed), [Google Cloud's Agent Platform](/docs/en/google-vertex-ai), [Microsoft Foundry](/docs/en/microsoft-foundry)
* [Platforms and integrations](/docs/en/platforms): where Claude Code runs, including the CLI, Desktop, IDE extensions, web, mobile, and CI/CD
