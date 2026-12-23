# Claude Managed Agents for Amazon Bedrock is now available in public preview

Build and deploy agents with Claude under the AWS governance controls you already use on Bedrock.

- Category [Product updates](https://claude.com/resources/product-updates)
- Product Claude Managed Agents
- Date December 2, 2026
- Reading time 4 min
- ShareCopy link

Claude Managed Agents for Amazon Bedrock is now available in public preview. Bedrock customers can build autonomous agents with the infrastructure and data processing managed by AWS.

This release gives AWS customers another way to build with Claude Managed Agents, alongside [Claude Platform on AWS (opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/claude-platform-on-aws).

## Building agents with Claude on Amazon Bedrock

[Claude Managed Agents (opens in new tab)](https://claude.com/resources/articles/claude-managed-agents) is a suite of composable APIs for building and deploying agents at scale, with the harness, security controls, and infrastructure to get long-running agents into production. The harness is tuned to Claude, so tool calls, context handling, and retries match how the model behaves. Teams on Amazon Bedrock can now build with Claude Managed Agents under the governance and infrastructure they already use.

### Bedrock governance

AWS operates Claude Managed Agents for Amazon Bedrock. Your prompts, outputs, agent memory, and session history stay within AWS, and the tools and environment your agents use to run code stay in your own AWS account. Security and compliance teams can govern agents through their usual Bedrock reviews and policies. Encryption at rest, IAM policies, and CloudTrail are included.

### AWS infrastructure

Claude Managed Agents for Amazon Bedrock inherits the same AWS primitives your teams build on today, enabling them to add agents to existing workflows:

- Agent tools run in AgentCore Runtime sandboxes in your own AWS account, with one container per session.
- Agents can use files mounted from your Amazon S3 bucket, and reach MCP tools and internal systems through AgentCore Gateway, which holds credentials and applies the IAM roles you define.

## Ways to use Claude Managed Agents for Amazon Bedrock

Claude Managed Agents is ideal for long-running, complex work that spans many systems.

Developers can build agents to:

- Rewrite codebases in a new language, refactor logic, or replace outdated APIs to modernize legacy systems.
- Manage incidents, patch vulnerabilities, and write detection rules to protect against threats.
- Run experiments, analyze the results, and iterate until they reach the target to speed up research.
- Gather evidence, test controls, and report what needs to be fixed when running audits.

While Claude Managed Agents for Amazon Bedrock can serve any industry, public sector teams in particular will find it effective at putting agents to work on tasks like preparing benefits cases for staff review, document processing, or IT modernization, all under the AWS security controls they already run.

Early access customers include Above Security, Ripple, Nomura Research Institute, and KnowBe4, and they have been building and testing agents for complex, long-running work, including tasks with approval steps.

![NRI](https://assets.claude.com/87eccb62a8552a148a3618d137e3bb04c424966c.svg)

> “Claude Managed Agents for Amazon Bedrock lets us run an advanced agent platform inside the AWS controls we already rely on, such as IAM roles, VPC endpoints, and endpoint policies. In our evaluation, agents ran in a closed VPC with no internet access, and asynchronous business workflows with human approval resumed correctly after waiting overnight. For industries where both data location and where inference runs matter, we expect this service to have a major impact.”

Yuki Kitamura, General Manager, AI Solution Promotion Department

![Ripple](https://assets.claude.com/e0009ab286325bc35ae6ddd45b44fa19d5ec17d1.svg)

> “At Ripple, we’re integrating AI agents into our engineering workflows to accelerate software development while maintaining control over security and approvals. With Claude Managed Agents for Amazon Bedrock, we were able to move from initial testing to running scheduled release and post-deployment review agents in a matter of days.”

Zach Taylor, Senior Staff Engineer

![KnowBe4](https://assets.claude.com/d98d8a4084320b27fa5effc6ba76939dac01c9bb.svg)

> “Security is what KnowBe4 sells, so our agents have to meet the same bar. With Claude Managed Agents for Amazon Bedrock, Amazon Bedrock operates the agent loop and our agents’ tools stay in our own AWS account, all of it with the IAM, VPC, and audit controls we already use. In early testing, we saw measurable improvements to our software factory without building the orchestration ourselves.”

Brandon Vicinus, Senior Director of Enablement Engineering

![Above ](https://assets.claude.com/559a15aa24a4c97b4f1fc1348eae6b4f9c86362e.svg)

> “We moved Discovery, one of our most demanding agents, onto Claude Managed Agents for Amazon Bedrock in a few days. We were able to keep every tool we have already built on AWS, and matched its accuracy at 41% lower model cost with every session leaving a trail in AWS CloudTrail.”

Amir Boldo, CPTO, Above Security

![NRI](https://assets.claude.com/87eccb62a8552a148a3618d137e3bb04c424966c.svg)

> “Claude Managed Agents for Amazon Bedrock lets us run an advanced agent platform inside the AWS controls we already rely on, such as IAM roles, VPC endpoints, and endpoint policies. In our evaluation, agents ran in a closed VPC with no internet access, and asynchronous business workflows with human approval resumed correctly after waiting overnight. For industries where both data location and where inference runs matter, we expect this service to have a major impact.”

Yuki Kitamura, General Manager, AI Solution Promotion Department

![Ripple](https://assets.claude.com/e0009ab286325bc35ae6ddd45b44fa19d5ec17d1.svg)

> “At Ripple, we’re integrating AI agents into our engineering workflows to accelerate software development while maintaining control over security and approvals. With Claude Managed Agents for Amazon Bedrock, we were able to move from initial testing to running scheduled release and post-deployment review agents in a matter of days.”

Zach Taylor, Senior Staff Engineer

![KnowBe4](https://assets.claude.com/d98d8a4084320b27fa5effc6ba76939dac01c9bb.svg)

> “Security is what KnowBe4 sells, so our agents have to meet the same bar. With Claude Managed Agents for Amazon Bedrock, Amazon Bedrock operates the agent loop and our agents’ tools stay in our own AWS account, all of it with the IAM, VPC, and audit controls we already use. In early testing, we saw measurable improvements to our software factory without building the orchestration ourselves.”

Brandon Vicinus, Senior Director of Enablement Engineering

![Above ](https://assets.claude.com/559a15aa24a4c97b4f1fc1348eae6b4f9c86362e.svg)

> “We moved Discovery, one of our most demanding agents, onto Claude Managed Agents for Amazon Bedrock in a few days. We were able to keep every tool we have already built on AWS, and matched its accuracy at 41% lower model cost with every session leaving a trail in AWS CloudTrail.”

Amir Boldo, CPTO, Above Security

![NRI](https://assets.claude.com/87eccb62a8552a148a3618d137e3bb04c424966c.svg)

> “Claude Managed Agents for Amazon Bedrock lets us run an advanced agent platform inside the AWS controls we already rely on, such as IAM roles, VPC endpoints, and endpoint policies. In our evaluation, agents ran in a closed VPC with no internet access, and asynchronous business workflows with human approval resumed correctly after waiting overnight. For industries where both data location and where inference runs matter, we expect this service to have a major impact.”

Yuki Kitamura, General Manager, AI Solution Promotion Department

![Ripple](https://assets.claude.com/e0009ab286325bc35ae6ddd45b44fa19d5ec17d1.svg)

> “At Ripple, we’re integrating AI agents into our engineering workflows to accelerate software development while maintaining control over security and approvals. With Claude Managed Agents for Amazon Bedrock, we were able to move from initial testing to running scheduled release and post-deployment review agents in a matter of days.”

Zach Taylor, Senior Staff Engineer

1/4

## Choosing the right deployment option for your business

AWS customers can run Claude Managed Agents two ways. The difference is who operates the service and processes the data.

**Claude Managed Agents for Amazon Bedrock** is the right fit for enterprises that need AWS as their data processor or want inference kept in a supported geography. AWS operates the service.

**Claude Managed Agents on Claude Platform on AWS** is the right fit for teams that want the full Claude Platform, with new features typically available the day they launch. Anthropic operates the service and processes the data. Access and billing run through your AWS account, and usage counts toward your AWS commitments.

**Claude Managed Agents is also available on the native Claude Platform**, with Anthropic running the infrastructure. You can also run agents in your own environment with self-hosted Claude Managed Agents, in private beta.

## Getting started

There's no additional charge for Claude Managed Agents. You pay existing Amazon Bedrock pricing for Claude model usage, including your agents' usage, and existing pricing for the AWS resources your agents use, all billed through your AWS account.

To learn more and deploy your first agent, read the [Claude Managed Agents documentation (opens in new tab)](https://platform.claude.com/docs/en/managed-agents/amazon-bedrock) or the [Amazon Bedrock documentation (opens in new tab)](https://docs.aws.amazon.com/bedrock/latest/userguide/claude-managed-agents-bedrock.html).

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
