# Claude Enterprise Administrator Guide

Walk through the four phases of a successful Claude Enterprise deployment: Technical Setup, Change Management & Launch, Enablement & Training, and Scaling Adoption. Includes Claude Code seat configuration and a complete resource directory.

20 minClaude

[Open Claude](https://claude.ai/new)

![](https://academy.claude.com/assets/v1/thumbnail.light-din0sfxj.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-lul6z3c2.png)

*Deployment, Configuration, and Adoption Playbook*

This guide walks you through the four phases of a successful Claude Enterprise deployment: Technical Setup, Change Management & Launch, Enablement & Training, and Scaling Adoption. It also covers Claude.ai and Claude Code access controls, configuration options, and seat management.

This guide covers the steps. The course [Deploying Claude Enterprise with confidence(opens in new tab)](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence) covers the five decisions that shape your rollout and helps you record them in a rollout plan.

## Phase 1: Technical Setup[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

**Complete these technical configuration steps before launching Claude to your organization.**

### Authentication & Access[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

**Follow these steps to configure SSO:**

Claude Enterprise supports SAML 2.0 and OIDC (OpenID Connect) for single sign-on (SSO). See [Setting Up SSO(opens in new tab)](https://support.claude.com/en/articles/13132885-setting-up-single-sign-on-sso) for detailed configuration steps.

1. **Verify your domain:** Single sign-on can't be configured until the domain is verified.
2. **Test SSO:** Configure with a small pilot group before broad rollout.
3. **Enforce SSO:** Require SSO for all access once configuration is validated.

### User Provisioning Options[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Choose your provisioning method based on your organization's needs. See [User Provisioning Overview(opens in new tab)](https://support.claude.com/en/articles/13133195-setting-up-jit-or-scim-provisioning) for setup instructions.

1. **SCIM (recommended):** System for Cross-domain Identity Management enables automatic sync from your identity provider (IdP). See [SCIM Setup Guide(opens in new tab)](https://support.claude.com/en/articles/13133195-setting-up-jit-or-scim-provisioning).
2. **Just-in-Time (JIT):** Users are created upon first SSO login. Simple to set up but offers less control over access.
3. **Manual:** Admin-managed invitations via the [Admin Console(opens in new tab)](https://support.claude.com/en/articles/13133750-managing-members-on-team-and-enterprise-plans). Best for small, controlled pilots.

Claiming is separate from verifying, and optional. **Decide whether to claim your domain:** Turning claiming on moves the personal accounts on your verified domain into your organization. Without it, those accounts stay outside your organization; restricted organization creation still stops new ones, so turn that setting on either way. Claiming needs restricted organization creation, enforced SSO, and SCIM or JIT provisioning, and it cannot be reversed. See [Claim and migrate accounts on your domain(opens in new tab)](https://support.claude.com/en/articles/14625619-claim-and-migrate-accounts-on-your-domain).



**Example: Phased Rollout with SCIM**

Many organizations use SCIM for a phased rollout approach:

1. Start with a pilot group of 50-100 users synced via SCIM
2. Monitor adoption and gather feedback for 2–4 weeks
3. Gradually expand SCIM groups to include additional departments
4. Enable organization-wide access once processes are established

### Security & Compliance[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Claude Enterprise includes robust security and compliance features designed for enterprise environments:

Review security details at the [Anthropic Trust Center(opens in new tab)](https://trust.anthropic.com/) and in the [Enterprise Plan Overview(opens in new tab)](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan).

1. **Data retention:** Conversations are retained per your policy and exportable via the [Compliance API(opens in new tab)](https://support.claude.com/en/articles/13015708-access-the-compliance-api), which also provides activity logging for security monitoring alongside [Audit Logs(opens in new tab)](https://support.claude.com/en/articles/9970975-how-to-access-audit-logs).
2. **No model training:** Your organization's data is not used to train Claude models by default.
3. **Role-based access:** Primary Owner, Owner, Admin, and User roles set each member's baseline permissions, and on Enterprise plans custom roles assigned to groups control feature access group by group. See [Member Roles Guide(opens in new tab)](https://support.claude.com/en/articles/9267276-roles-and-permissions).

### Pre-Launch Checklist[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

If your organization has it, [your account advisor(opens in new tab)](https://claude.ai/admin-settings/account-advisor?source=academy), the AI assistant in your organization settings, can help you work through this list.

- Important considerations before setting up Identity Management — [Important Considerations(opens in new tab)](https://support.claude.com/en/articles/10276682-important-considerations-before-enabling-single-sign-on-sso-and-jit-scim-provisioning)
- Domain verified, then SSO configured and tested — [Setting Up SSO(opens in new tab)](https://support.claude.com/en/articles/13132885-setting-up-single-sign-on-sso)
- User provisioning configured — [Provisioning Guide(opens in new tab)](https://support.claude.com/en/articles/13133195-setting-up-jit-or-scim-provisioning)
- Security review completed with IT and information security teams
- Data retention policies documented
- Compliance API and Audit log access configured — [Compliance API(opens in new tab)](https://support.claude.com/en/articles/13015708-access-the-compliance-api) and [Audit Logs(opens in new tab)](https://support.claude.com/en/articles/9970975-how-to-access-audit-logs)
- Set up Connectors — [Information on Connectors(opens in new tab)](https://support.claude.com/en/articles/11176164-pre-built-web-connectors-using-remote-mcp)
- Admin roles assigned — [Member Roles(opens in new tab)](https://support.claude.com/en/articles/9267276-roles-and-permissions)
- The unified Claude experience reviewed — [The unified Claude experience: what admins need to know(opens in new tab)](https://academy.claude.com/tutorials/unified-claude-experience-for-admins)
- Claude Code seat configuration completed (see next section)
- Claude desktop app pre-installed on developer machines, with Claude Code turned on in it (see next section)

### Claude Code Access & Seat Configuration[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

#### Understanding Claude Enterprise Seat Types for Claude Code

Claude Enterprise offers different seat types depending on your pricing model. The following table summarizes the options and their Claude Code access implications:

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">Pricing Model</th><th class="border-b border-strong p-sm text-left font-medium">Seat Type</th><th class="border-b border-strong p-sm text-left font-medium">Claude Code Access</th></tr></thead><tbody><tr><td class="border-b p-sm">Seat-Based (Legacy)</td><td class="border-b p-sm">Standard</td><td class="border-b p-sm">No</td></tr><tr><td class="border-b p-sm">Seat-Based (Legacy)</td><td class="border-b p-sm">Premium</td><td class="border-b p-sm">Yes</td></tr><tr><td class="border-b p-sm">Usage-Based</td><td class="border-b p-sm">Chat</td><td class="border-b p-sm">No</td></tr><tr><td class="border-b p-sm">Usage-Based</td><td class="border-b p-sm">Chat + Code</td><td class="border-b p-sm">Yes</td></tr><tr><td class="border-b p-sm">Usage-Based</td><td class="border-b p-sm">Claude Enterprise</td><td class="border-b p-sm">Yes</td></tr></tbody></table>

#### Admin Steps to Enable Claude Code

Follow these steps to enable Claude Code access for your users:

1. **Go to Organization settings > Members** in your Claude Enterprise admin console.
2. **For legacy seat-based plans:** Assign Premium seats to users who need Claude Code access. Only Owners and Primary Owners can purchase more seats; Admins and above can change a member's seat type.
3. **For usage-based plans:** Make sure each user who needs Claude Code has a seat type that includes it; [Use Claude Code with your Team or Enterprise plan(opens in new tab)](https://support.claude.com/en/articles/11845131-use-claude-code-with-your-team-or-enterprise-plan) lists which seats do. Then set spend limits for the organization, for groups, or for individual members; with none set, spend isn't capped. [See how spend limits work.(opens in new tab)](https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide)

#### Pre-install Claude Code for your developers

Ask the team that manages developer devices to do two things before launch:

- **Pre-install the Claude desktop app.** The desktop app includes Claude Code in its Code tab, so developers don't need Node.js or the CLI to start. Deploy it through your device management tool. See [Deploy Claude Desktop for macOS(opens in new tab)](https://support.claude.com/en/articles/12611117-deploy-claude-desktop-for-macos) and [Deploy Claude Desktop for Windows(opens in new tab)](https://support.claude.com/en/articles/12622703-deploy-claude-desktop-for-windows). On Windows, an MSIX uploaded to Intune as a line-of-business app installs per user and fails for users without admin rights, so follow the article's steps for a machine-wide install. On Ubuntu and Debian, install from the apt repository described in [Claude Desktop on Linux (beta)(opens in new tab)](https://code.claude.com/docs/en/desktop-linux).
- **Give developers a one-command install for the terminal.** The CLI is a separate install, and the command for each operating system is in the next section. If you have a custom development environment, creating a "one click" way to install Claude Code is key to growing adoption. See [Best practices for organizations(opens in new tab)](https://code.claude.com/docs/en/third-party-integrations).

Then check that Claude Code is turned on in the app. The Desktop setting in your [Claude Code admin settings(opens in new tab)](https://claude.ai/admin-settings/claude-code) controls whether members can use Claude Code in the desktop app. It needs to be on, and it's off by default in organizations that have HIPAA enabled. A device policy can also turn Claude Code off in the app. [Enterprise configuration for the desktop app(opens in new tab)](https://code.claude.com/docs/en/desktop) covers both.

#### User Authentication for Claude Code

Share the following steps with end users to connect Claude Code to their enterprise account:

**In the Claude desktop app**

- **Open the Claude desktop app.** If it isn't on your machine yet, [download the desktop app(opens in new tab)](https://claude.ai/claude-code/desktop-download).
- **Sign in via Enterprise SSO** with your corporate credentials.
- **Select the Code tab.**

**In the terminal**

- **Install Claude Code:** Run the command below that corresponds to your operating system to install Claude Code.
  - **macOS / Linux / WSL:** `curl -fsSL https://claude.ai/install.sh | bash`
  - **Windows (PowerShell):** `irm https://claude.ai/install.ps1 | iex`
- **Start Claude Code:** Type "claude" in your terminal.
- **Select login method:** Choose "Claude account with subscription".
- **Authenticate via Enterprise SSO** with your corporate credentials.
- **Your seat subscription will be linked to Claude Code** automatically upon successful authentication.



**Troubleshooting**

- If already logged in via a different account, run `/logout` first, then `/login`
- Run "claude update" if not seeing the enterprise auth option
  - Restart terminal after updates
  - Console API key users switching to access via Claude Enterprise seats: Run `/logout`, then `/login` and select "Claude account with subscription"
- In the desktop app, if the Code tab shows a 403 error, see [authentication troubleshooting(opens in new tab)](https://code.claude.com/docs/en/desktop)

#### Admin Monitoring for Claude Code

Monitor and manage Claude Code usage across your organization:

- Navigate to Analytics > Claude Code to view usage analytics
- Monitor usage across all surfaces (Claude.ai + Claude Code)



**Important**

Claude Code access requires a Premium seat (legacy model), or a Chat + Code or Claude Enterprise seat (usage-based model). Standard and Chat-only seats do NOT include Claude Code access.

For organizations migrating from Console/API-based Claude Code access, users must re-authenticate via Enterprise SSO to link their subscription.

## Phase 2: Change Management & Launch[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

A successful Claude deployment requires thoughtful change management to drive adoption and demonstrate value.

### Define Success Metrics[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Establish clear metrics to measure the success of your Claude deployment:

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">Metric Category</th><th class="border-b border-strong p-sm text-left font-medium">Metric</th><th class="border-b border-strong p-sm text-left font-medium">Target</th><th class="border-b border-strong p-sm text-left font-medium">Measurement Method</th></tr></thead><tbody><tr><td class="border-b p-sm">Activity</td><td class="border-b p-sm">Weekly Active Users</td><td class="border-b p-sm">70% of licensed seats</td><td class="border-b p-sm">Admin Dashboard</td></tr><tr><td class="border-b p-sm">Activity</td><td class="border-b p-sm">Messages per User per Week</td><td class="border-b p-sm">25+ messages</td><td class="border-b p-sm">Usage Analytics</td></tr><tr><td class="border-b p-sm">Activity</td><td class="border-b p-sm">Feature Adoption (Projects, Artifacts)</td><td class="border-b p-sm">40% of active users</td><td class="border-b p-sm">Feature Analytics</td></tr><tr><td class="border-b p-sm">Impact</td><td class="border-b p-sm">Time Saved per User per Week</td><td class="border-b p-sm">3+ hours</td><td class="border-b p-sm">User Survey</td></tr><tr><td class="border-b p-sm">Impact</td><td class="border-b p-sm">User Satisfaction Score</td><td class="border-b p-sm">4.0+ / 5.0</td><td class="border-b p-sm">Quarterly Survey</td></tr><tr><td class="border-b p-sm">Impact</td><td class="border-b p-sm">Tasks Augmented by Claude</td><td class="border-b p-sm">5+ per week</td><td class="border-b p-sm">User Self-Report</td></tr></tbody></table>

### Identify & Enable Champions[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Champions are enthusiastic early adopters who can help drive adoption across their teams:

- Select 2–3 champions per department or team
- Provide champions with early access and advanced training
- Equip champions with talking points and demo guidance
- Create a champions Slack channel or Teams group for peer support
- Recognize and reward champion contributions to adoption

### Launch Communications[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Plan a multi-channel communication strategy for your launch:

- **Pre-Launch (2 weeks before):** Communications highlighting benefits and use cases
- **Launch Day:** Executive announcement, getting started guide, training schedule
- **Post-Launch (Week 1):** Tips and tricks, success stories from pilot users
- **Ongoing:** Weekly tips, monthly newsletters, quarterly business reviews

## Phase 3: Enablement & Training[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Provide comprehensive training resources to help users get the most from Claude.

### Structured Training Programs[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Deploying Claude is a technical milestone, but adoption depends on whether people know how to use it effectively. A structured training program ensures users move past initial curiosity into productive, habitual use — and reduces the support burden on your IT and champion teams.

- **All-Staff 101 Sessions:** Workshops (30–60 min) covering the basics — navigating the interface, writing effective prompts, and using core features like Projects and Artifacts. Run at launch and repeat for new hire cohorts.
- **Department-Level Enablement:** Targeted sessions built around each team's actual workflows, with an executive sponsor to signal leadership support. Partner with team leads to identify high-value use cases and provide ready-to-use prompt templates. Schedule a follow-up 2–4 weeks later to address questions from real usage.
- **Office Hours:** Weekly or biweekly drop-in sessions where users bring real work and get hands-on help from champions. Especially valuable in the first 30–60 days.
- **LMS Integration:** If your organization uses an LMS, package Claude training into trackable courses to monitor enablement coverage and tie completion to access or feature rollout milestones.

### Self-Service Learning Resources[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Direct users to these Anthropic-provided learning resources:

- [Claude Academy(opens in new tab)](https://academy.claude.com/) — Interactive courses covering Claude fundamentals, prompt engineering, and advanced features
- [Use Case Library(opens in new tab)](https://academy.claude.com/all) — Curated examples of Claude applications across different business functions
- [Help Center(opens in new tab)](https://support.claude.com/) — Comprehensive documentation and FAQs on Claude Enterprise
- [Docs Site(opens in new tab)](https://platform.claude.com/docs/en/home) — Comprehensive support for Claude Code and API use

### Feature-Specific Guides[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Ensure users understand key enterprise features:

[**Projects**(opens in new tab)](https://support.claude.com/en/articles/9517075-what-are-projects)**:** Organize conversations by topic, client, or workflow. Projects maintain context across conversations and can be shared with team members.

[**Artifacts**(opens in new tab)](https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them)**:** Create and iterate on documents, code, analyses, and visualizations within conversations. Artifacts can be exported and shared.

[**Skills**(opens in new tab)](https://support.claude.com/en/articles/12512176-what-are-skills)**:** Skills are folders of instructions, scripts, and resources that Claude loads dynamically to improve performance on specialized tasks.

[**Enterprise Search**(opens in new tab)](https://support.claude.com/en/articles/12489464-using-enterprise-search)**:** Connect internal knowledge bases and documents to Claude for organization-specific answers. Supports various file formats and integrations.

### Claude Code Training Resources[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Provide these resources to help users get started with Claude Code:

- [Quick Start Guide(opens in new tab)](https://code.claude.com/docs/en/overview)
- [Claude Code Walkthrough(opens in new tab)](https://academy.claude.com/courses/claude-code-in-action)
- [Mastering Claude Code in 30 minutes(opens in new tab)](https://www.youtube.com/watch?v=6eBSHbLKuN0)
- [Claude Code — DeepLearning.ai Short Course(opens in new tab)](https://www.deeplearning.ai/short-courses/claude-code-a-highly-agentic-coding-assistant/)
- [Claude Code Best Practices(opens in new tab)](https://www.anthropic.com/engineering/claude-code-best-practices)
- [Building and Prototyping with Claude Code(opens in new tab)](https://www.youtube.com/watch?v=DAQJvGjlgVM)

### Internal Support Channels[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Establish ongoing support infrastructure for your Claude users:

- Dedicated Slack/Teams channel for Claude questions and tips
- Weekly office hours with champions or power users
- IT helpdesk integration for access and technical issues
- Monthly user group meetings to share best practices
- Dedicated Claude Code support channel for developer-specific questions

## Phase 4: Scaling Adoption[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

After initial deployment, focus on expanding usage, building internal ownership, and demonstrating sustained value across the organization.

### Expanding Across Teams[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Prioritize teams with strong use case fit and willing champions. For each new team:

- Conduct a brief needs assessment to identify high-value workflows
- Provision seats (including Claude Code for developer teams) and deliver tailored onboarding
- Appoint a local champion to drive adoption and share early wins across the organization

### Measuring Impact[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Shift from tracking activity metrics to demonstrating business value. Focus on outcomes that matter to leadership:

- Track adoption (active users, department penetration, feature usage) via the Admin dashboards and API
- Measure productivity gains (hours saved, tasks augmented) through periodic user surveys
- Pair quantitative data with qualitative examples – short case studies from team leads illustrating real impact
- Establish a regular reporting cadence (e.g., quarterly business reviews) to keep stakeholders informed

### Feature Rollout & Governance[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Introduce advanced capabilities gradually so teams can build confidence without feeling overwhelmed. A natural progression might move from core features (Projects, Artifacts, Connectors) to intelligence features (Enterprise Search, Research) to integrations (Claude Code, Skills) and finally to automation (scheduled tasks, custom connectors).

As usage grows, revisit your governance posture:

- Review data retention policies, audit log cadences, and project visibility defaults
- Maintain an allowlist of approved connectors and extensions, routing new requests through your standard IT governance process
- Configure usage guardrails to manage consumption as the user base expands

### Sustaining Momentum[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Long-term success depends on building internal ownership and feedback loops:

- Designate a program owner and consider forming a lightweight Center of Excellence to curate prompts, Skills, and playbooks
- Run periodic user surveys, champion roundtables, and usage analytics reviews to surface what's working and what needs attention
- Refresh training materials quarterly to reflect new features and lessons learned
- Incorporate Claude onboarding into your standard new hire orientation
- At each phase of rollout, consider a brief retrospective:
  - What use cases emerged?
  - What barriers remain?
  - What should change for the next phase?

## Appendix: Resource Directory[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

A comprehensive directory of support, training, and enablement resources for Claude Enterprise administrators and end users.

### Getting Started[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

**Essential resources for new deployments and first-time users:**

- [Getting started with Claude(opens in new tab)](https://support.claude.com/en/articles/8114491-getting-started-with-claude) — First steps, basic navigation, and starting your first conversation
- [What are some things I can use Claude for?(opens in new tab)](https://support.claude.com/en/articles/7996845-what-are-some-things-i-can-use-claude-for) — Common use cases including writing, analysis, coding, research, and creative tasks
- [What is the Enterprise plan?(opens in new tab)](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan) — Enterprise features including SSO, SCIM, audit logs, custom retention, and dedicated support
- [Release Notes(opens in new tab)](https://support.claude.com/en/articles/12138966-release-notes) — Chronological log of new features, improvements, and changes across all Claude products
- [How to get support(opens in new tab)](https://support.claude.com/en/articles/9015913-how-to-get-support) — Contacting Anthropic support, submitting tickets, and self-service resources

### Training & Enablement[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

**Resources to upskill your organization on Claude:**

- [Claude Academy(opens in new tab)](https://academy.claude.com/) — Self-paced courses on prompt engineering, Claude features, and best practices
- [Prompt Engineering Guide(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview) — Comprehensive documentation on advanced prompt engineering techniques
- [Introduction to Prompt Design(opens in new tab)](https://support.claude.com/en/articles/7996853-introduction-to-prompt-design) — Foundational prompt engineering principles
- [Claude Enterprise Help Center(opens in new tab)](https://support.claude.com/) — Central hub for all Claude help articles and documentation
- [Use Case Library(opens in new tab)](https://www.anthropic.com/customers) — Real-world examples of how organizations use Claude

### Identity & Access Management[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

- [Identity Management(opens in new tab)](https://support.claude.com/en/collections/17270717-identity-management-sso-jit-scim) — SSO setup (SAML 2.0 / OIDC), JIT and SCIM provisioning, and IdP migration
- [Restrict access with IP allowlisting(opens in new tab)](https://support.claude.com/en/articles/13200993-restrict-access-to-claude-with-ip-allowlisting) — Network-level access control by restricting Claude to approved IP ranges
- [Enforce Tenant Restrictions(opens in new tab)](https://support.claude.com/en/articles/13198485-enforce-network-level-access-control-with-tenant-restrictions) — Prevent users from accessing unauthorized Claude organizations from your network
- [Configuring session security settings(opens in new tab)](https://support.claude.com/en/articles/13163631-configuring-session-security-settings) — Session timeout, re-authentication, and session management policies

### User & Seat Management[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

- [Managing members on Team and Enterprise plans(opens in new tab)](https://support.claude.com/en/articles/13133750-managing-members-on-team-and-enterprise-plans) — Inviting, removing, and managing user roles from the admin console
- [Roles and Permissions(opens in new tab)](https://support.claude.com/en/articles/9267276-roles-and-permissions) — Primary Owner, Owner, Admin, and User permission levels
- [Purchasing and managing seats(opens in new tab)](https://support.claude.com/en/articles/13393991-purchasing-and-managing-seats-on-enterprise-plans) — Seat allocation, scaling, and license management
- [Find and join your organization(opens in new tab)](https://support.claude.com/en/articles/13566435-find-and-join-a-team-or-enterprise-organization) — How end users discover and join their company's Claude organization
- [Migrating individual accounts to Enterprise(opens in new tab)](https://support.claude.com/en/articles/9267400-can-individuals-with-pro-or-max-plan-accounts-migrate-them-to-team-or-enterprise-plan-organizations) — Migration paths and data handling when transitioning plan types
- [What happens to a user's data when removed?(opens in new tab)](https://support.claude.com/en/articles/12053672-what-happens-to-a-user-s-data-when-they-are-removed-from-a-team-or-enterprise-organization) — Data retention and cleanup policies when removing users

### Governance & Compliance[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

- [Exporting organization data(opens in new tab)](https://support.claude.com/en/articles/13346720-how-can-i-export-my-organization-s-data) — Bulk data export for compliance, migration, or backup
- [Usage analytics(opens in new tab)](https://support.claude.com/en/articles/12883420-usage-analytics-for-team-and-enterprise-plans) — Dashboard for tracking adoption, usage patterns, and seat utilization
- [Audit logs(opens in new tab)](https://support.claude.com/en/articles/9970975-how-to-access-audit-logs) — Track user activity, conversation events, and admin changes
- [Custom Data Retention Controls(opens in new tab)](https://support.claude.com/en/articles/10440198-custom-data-retention-controls-for-enterprise-plans) — Configure retention windows from 30 days to indefinite
- [Compliance API(opens in new tab)](https://support.claude.com/en/articles/13015708-how-can-i-access-the-compliance-api) — Programmatic access for DLP, eDiscovery, and regulatory needs
- [HIPAA-ready Enterprise plans(opens in new tab)](https://support.claude.com/en/articles/13296973-hipaa-ready-enterprise-plans) — HIPAA compliance capabilities, BAA availability, and healthcare configuration
- [Business Associate Agreements (BAA)(opens in new tab)](https://support.claude.com/en/articles/8114513-business-associate-agreements-baa-for-commercial-customers) — How to request and execute a BAA with Anthropic
- [Security & Compliance Overview (Trust Center)(opens in new tab)](https://trust.anthropic.com/) — Certifications (SOC 2 Type II, CSA STAR), pen test reports, and compliance documentation

### Billing & Usage[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

- [Enterprise billing(opens in new tab)](https://support.claude.com/en/articles/11526368-how-am-i-billed-for-my-enterprise-plan) — Billing structure, invoicing, and payment options
- [Usage credits(opens in new tab)](https://support.claude.com/en/articles/12005970-manage-usage-credits-for-team-and-seat-based-enterprise-plans) — Buying and tracking usage credits, and reviewing members' requests for more
- [Usage limits and best practices(opens in new tab)](https://support.claude.com/en/articles/9797557-usage-limit-best-practices) — Tips for staying within limits and optimizing conversation efficiency

### Admin Controls[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

- [Project visibility and sharing(opens in new tab)](https://support.claude.com/en/articles/9519189-project-visibility-and-sharing) — Admin controls for project sharing policies
- [Control project sharing for your organization(opens in new tab)](https://support.claude.com/en/articles/9927533-control-project-sharing-for-your-organization) — Turn off project sharing or public projects, for the whole organization or by role
- [Managing user feedback settings(opens in new tab)](https://support.claude.com/en/articles/10504844-managing-user-feedback-settings-on-team-and-enterprise-plans) — Configure whether user feedback is shared with Anthropic
- [Cowork for Enterprise(opens in new tab)](https://support.claude.com/en/articles/13455879-cowork-for-team-and-enterprise-plans) — Enabling and configuring Cowork mode for your organization
- [Set up and manage the new unified Claude experience for your Enterprise organization(opens in new tab)](https://support.claude.com/en/articles/17444462) — Turning it on, role access, and which settings apply
- [Visual and interactive content controls(opens in new tab)](https://support.claude.com/en/articles/13663666-visual-and-interactive-content-for-team-and-enterprise-plans) — Admin controls for visual content generation features

### Projects & Knowledge Management[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

- [What are projects?(opens in new tab)](https://support.claude.com/en/articles/9517075-what-are-projects) — Persistent workspaces for grouping conversations, uploading reference files, and setting custom instructions
- [How can I create and manage projects?(opens in new tab)](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects) — Creating projects and organizing them across different roles and workflows
- [RAG for projects(opens in new tab)](https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects) — How Claude searches uploaded project files for grounded, accurate responses
- [Chat search and memory(opens in new tab)](https://support.claude.com/en/articles/11817273-using-claude-s-chat-search-and-memory-to-build-on-previous-context) — Search past conversations and let Claude remember key details across sessions

### Content Creation & Artifacts[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

- [What are artifacts?(opens in new tab)](https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them) — What artifacts are, the kinds Claude makes, and how to edit and share them
- [Artifacts admin guide for Team and Enterprise plans(opens in new tab)](https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans) — Which templates members can use, who can share outside the organization, and where to change each setting
- [Create and edit files with Claude(opens in new tab)](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude) — Generate Word docs, spreadsheets, presentations, and other file types
- [Visual and interactive content(opens in new tab)](https://support.claude.com/en/articles/13641943-visual-and-interactive-content) — Charts, diagrams, interactive web apps, and visual outputs
- [Uploading files to Claude(opens in new tab)](https://support.claude.com/en/articles/8241126-uploading-files-to-claude) — Supported file types, size limits, and best practices

### Research & Reasoning[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

- [Using Research(opens in new tab)](https://support.claude.com/en/articles/11088861-using-research-on-claude) — Deep research mode that searches the web and synthesizes findings into comprehensive reports
- [Web search(opens in new tab)](https://support.claude.com/en/articles/10684626-enabling-and-using-web-search) — Real-time web search to supplement Claude's knowledge with current information
- [Extended thinking(opens in new tab)](https://support.claude.com/en/articles/10574485-using-extended-thinking) — Step-by-step reasoning for complex problems
- [When to use search vs. thinking vs. Research(opens in new tab)](https://support.claude.com/en/articles/11095361-when-should-i-use-web-search-extended-thinking-and-research) — Decision guide for choosing the right tool

### Skills & Customization[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

- [What are Skills?(opens in new tab)](https://support.claude.com/en/articles/12512176-what-are-skills) — Reusable instruction sets that teach Claude specialized workflows and domain expertise
- [How to create custom Skills(opens in new tab)](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills) — Build skills through natural conversation or manual configuration
- [Provisioning Skills for your organization(opens in new tab)](https://support.claude.com/en/articles/13119606-provisioning-and-managing-skills-for-your-organization) — Deploy skills across teams and manage the organizational skills catalog

### Cowork & Desktop Agent[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

- [Get started with Claude Cowork(opens in new tab)](https://support.claude.com/en/articles/13345190-getting-started-with-cowork) — How Claude creates files, runs code, and automates workflows in Cowork
- [Using Cowork safely(opens in new tab)](https://support.claude.com/en/articles/13364135-using-cowork-safely) — Safety guidelines and sandboxing details

### Personalization[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

- [Personalization features(opens in new tab)](https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features) — Memory, preferred name, and options that shape Claude's responses
- [Language preferences(opens in new tab)](https://support.claude.com/en/articles/10769299-how-to-use-claude-in-your-preferred-language) — Multilingual support and language settings

### Enterprise Search & Data[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

- [Using Enterprise Search(opens in new tab)](https://support.claude.com/en/articles/12489464-using-enterprise-search) — Search across connected organizational data sources within Claude

### Integration Overview[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

- [When to use desktop vs. web connectors(opens in new tab)](https://support.claude.com/en/articles/11725091-when-to-use-desktop-and-web-connectors) — Comparison of web-based (Remote MCP) and desktop connector architectures
- [Interactive Connectors(opens in new tab)](https://support.claude.com/en/articles/13454812-using-interactive-connectors-in-claude) — Connectors that let Claude take actions (not just read data) in external tools
- [Claude Tag(opens in new tab)](https://claude.com/docs/claude-tag/overview) — Use Claude Tag to bring Claude into Slack

### Pre-Built Connectors[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

**Ready-to-use integrations with popular enterprise tools:**

- [Google Drive(opens in new tab)](https://support.claude.com/en/articles/10166901-using-the-google-drive-integration) — Access, search, and reference Google Drive files in conversations
- [GitHub(opens in new tab)](https://support.claude.com/en/articles/10167454-using-the-github-integration) — Browse repos, review PRs, search code, and manage issues
- [Microsoft 365(opens in new tab)](https://support.claude.com/en/articles/12542951-enabling-and-using-the-microsoft-365-connector) — Connect Outlook, OneDrive, Teams, and other M365 services
- [Microsoft 365 Security Guide(opens in new tab)](https://support.claude.com/en/articles/12684923-microsoft-365-connector-security-guide) — Data handling, permissions, and security architecture for the M365 connector
- [All pre-built web connectors(opens in new tab)](https://support.claude.com/en/articles/11176164-pre-built-web-connectors-using-remote-mcp) — Full list of available pre-built connectors using Remote MCP

### Custom Connectors[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

**Build your own connectors for proprietary or specialized tools:**

- [Building custom connectors(opens in new tab)](https://claude.com/docs/connectors/building) — Technical guide for developing and deploying Remote MCP server connectors
- [Building desktop extensions with MCPB(opens in new tab)](https://claude.com/docs/connectors/building/mcpb) — MCPB tooling for installable desktop extensions

### Desktop & Browser[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

- [Claude Desktop(opens in new tab)](https://support.claude.com/en/collections/16163169-claude-desktop) — Installation, enterprise deployment (Windows/macOS via MDM), managed configuration, and extension allowlists
- [Claude in Chrome(opens in new tab)](https://support.claude.com/en/collections/18031491-claude-in-chrome) — Browser extension setup, permissions, admin controls, safety best practices, and troubleshooting

### Mobile[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

- [Claude Mobile Apps(opens in new tab)](https://support.claude.com/en/collections/9387080-claude-mobile-apps) — iOS and Android installation, voice mode, dictation, widgets, and shortcuts

### Productivity Suites[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

- [Claude in Excel(opens in new tab)](https://support.claude.com/en/articles/12650343-using-claude-in-excel) — AI-powered formulas, data analysis, and chart creation within Excel
- [Claude in PowerPoint(opens in new tab)](https://support.claude.com/en/articles/13521390-using-claude-in-powerpoint) — Generate and edit slide decks directly inside PowerPoint

### Developer Tools[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

- [Claude in Xcode(opens in new tab)](https://support.claude.com/en/articles/12293051-using-claude-in-xcode) — Code completion, debugging, and refactoring in Apple's Xcode IDE
- [Claude in Microsoft Foundry(opens in new tab)](https://support.claude.com/en/articles/12864745-using-claude-in-microsoft-foundry) — Access Claude models through Microsoft Foundry

### Claude Code Setup & Configuration[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

- [Claude Code(opens in new tab)](https://support.claude.com/en/collections/14445694-claude-code) — Team/Enterprise setup, model configuration, security reviews, and usage analytics
- [Using Claude Code with Team or Enterprise Plan(opens in new tab)](https://support.claude.com/en/articles/11845131-using-claude-code-with-your-team-or-enterprise-plan) — Configuration and deployment for organizational plans
- [Claude Code Usage Analytics(opens in new tab)](https://support.claude.com/en/articles/12157520-claude-code-usage-analytics) — Track adoption and usage across your organization
- [Claude Code Troubleshooting(opens in new tab)](https://support.claude.com/en/articles/12386420-claude-code-faq) — Common issues, fixes, and debugging steps

### Claude Code Training[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

- [Claude Academy — Claude Code in Action(opens in new tab)](https://academy.claude.com/courses/claude-code-in-action) — Self-paced course on Claude Code workflows

### Function-Specific Guides[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

**Share these guides with team leads to accelerate adoption in their departments:**

- [Claude for Engineering Teams(opens in new tab)](https://academy.claude.com/all) — Code review, debugging, architecture, and technical workflows
- [Claude for Marketing Teams(opens in new tab)](https://academy.claude.com/all) — Content creation, campaign analysis, and brand voice
- [Claude for Sales Teams(opens in new tab)](https://academy.claude.com/all) — Outreach drafting, research, and pipeline management
- [Claude for Product Management(opens in new tab)](https://academy.claude.com/all) — PRDs, competitive analysis, and user research synthesis
- [Claude for Human Resources(opens in new tab)](https://academy.claude.com/all) — Policy drafting, interview prep, and employee communications

### Industry Solutions[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

**Specialized resources and connectors for regulated and vertical industries:**

- [Claude for Financial Services(opens in new tab)](https://academy.claude.com/tutorials/getting-started-with-claude-for-financial-services) — Getting started, workflows, prompting strategies, skills, and market data connectors (FactSet, S&P Global, Moody's, Morningstar, PitchBook, LSEG, Aiera, Daloopa)
- [Claude for Life Sciences(opens in new tab)](https://academy.claude.com/tutorials/getting-started-with-claude-for-life-sciences) — Getting started plus connectors for BioRender, PubMed, Benchling, Synapse.org, 10x Genomics, and Scholar Gateway
- [Claude for Education(opens in new tab)](https://support.claude.com/en/collections/12630177-claude-for-education) — Admin deployment guide, Canvas LTI integration, FERPA-compliant data controls, and end-user FAQs
- [Claude for Nonprofits(opens in new tab)](https://academy.claude.com/tutorials/getting-started-with-claude-for-nonprofits) — Getting started plus connectors for Benevity, Blackbaud, and Candid

### Privacy & Data Handling[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

- [Privacy practices(opens in new tab)](https://support.claude.com/en/articles/10035659-where-can-i-learn-more-about-anthropic-s-privacy-practices) — How Anthropic handles user data, model training, and privacy controls
- [Who can view my conversations?(opens in new tab)](https://support.claude.com/en/articles/8325621-i-would-like-to-input-sensitive-data-into-my-chats-with-claude-who-can-view-my-conversations) — Data visibility, access controls, and conversation privacy by plan type
- [Data ownership for teams(opens in new tab)](https://support.claude.com/en/articles/9265372-who-owns-and-manages-the-data-of-my-team) — Data ownership policies for organizational plans
- [Data Processor vs. Controller(opens in new tab)](https://support.claude.com/en/articles/9267385-does-anthropic-act-as-a-data-processor-or-controller) — GDPR role clarification for Anthropic's data handling
- [Data deletion for Enterprise(opens in new tab)](https://support.claude.com/en/articles/9796617-can-you-delete-data-that-i-sent-via-team-and-enterprise-plans) — Data deletion requests and processes for organizational plans
- [Data Processing Addendum (DPA)(opens in new tab)](https://support.claude.com/en/articles/7996862-how-do-i-view-and-sign-your-data-processing-addendum-dpa) — Where to view the DPA, which is automatically incorporated into the Commercial Terms of Service
- [Safeguards(opens in new tab)](https://support.claude.com/en/collections/4078535-safeguards) — Usage policy, safeguard appeals, agent guidelines, content reporting, and vulnerability reporting

### Troubleshooting[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

**Common issues and resolution guides:**

- [Understanding error messages(opens in new tab)](https://support.claude.com/en/articles/12466728-understanding-claude-error-messages) — Decode common error messages and their solutions
- [Incorrect or misleading responses(opens in new tab)](https://support.claude.com/en/articles/8525154-claude-is-providing-incorrect-or-misleading-responses-what-s-going-on) — Understanding hallucinations and how to get more accurate answers
- [Content filtering errors(opens in new tab)](https://support.claude.com/en/articles/9205721-why-am-i-receiving-an-output-blocked-by-content-filtering-policy-error) — Why outputs may be blocked and how to adjust your approach

### Video Tutorials[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

**Share these video walkthroughs with your team for visual, hands-on learning.**

#### Getting Started Videos

- [Getting started with Claude.ai(opens in new tab)](https://support.claude.com/en/articles/12997377-getting-started-with-claude-ai) — Interface walkthrough, first conversation, and key features
- [Collaborate with your team in Claude artifacts(opens in new tab)](https://academy.claude.com/tutorials/collaborate-with-your-team-in-claude-artifacts) — Creating and using artifacts in conversations
- [Intro to Projects(opens in new tab)](https://support.claude.com/en/articles/9945648-intro-to-projects) — Setting up and managing projects
- [Intro to Connectors(opens in new tab)](https://support.claude.com/en/articles/13123742-intro-to-connectors) — Connecting external tools and data sources
- [Using Research(opens in new tab)](https://support.claude.com/en/articles/11106443-using-research) — Demo of deep research capabilities

#### Feature Deep Dives

- [Connect your tools for a smarter AI companion(opens in new tab)](https://support.claude.com/en/articles/11817150-connect-your-tools-to-unlock-a-smarter-more-capable-ai-companion) — Setting up integrations for enhanced capabilities
- [Create and edit files to eliminate busy work(opens in new tab)](https://support.claude.com/en/articles/12143746-create-and-edit-files-with-claude-to-eliminate-hours-of-busy-work) — Document automation with Claude's file creation features
- [Prototype AI apps with artifacts(opens in new tab)](https://academy.claude.com/tutorials/build-custom-artifacts-with-claude) — Building functional app prototypes using artifacts
- [Teach Claude your way of working using skills(opens in new tab)](https://support.claude.com/en/articles/12580051-teach-claude-your-way-of-working-using-skills) — Creating and applying skills for consistent outputs
- [Create a skill through conversation(opens in new tab)](https://support.claude.com/en/articles/12599426-how-to-create-a-skill-with-claude-through-conversation) — Building skills via natural conversation
- [Claude in Chrome(opens in new tab)](https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome) — Walkthrough of the Claude in Chrome extension

#### Integration Tutorials

- [Using the GitHub integration(opens in new tab)](https://support.claude.com/en/articles/10167454-use-the-github-integration) — GitHub connector setup and usage
- [Using the Google Docs integration(opens in new tab)](https://support.claude.com/en/articles/10166901-using-the-google-drive-integration) — Working with Google Docs in Claude

#### Function & Industry Videos

- [Claude for Engineering(opens in new tab)](https://academy.claude.com/all) — Code review, debugging, architecture, and technical workflows
- [Claude for Marketing(opens in new tab)](https://academy.claude.com/all) — Content creation, campaign analysis, and brand voice
- [Claude for Sales(opens in new tab)](https://academy.claude.com/all) — Outreach drafting, research, and pipeline management
- [Claude for Product Management(opens in new tab)](https://academy.claude.com/all) — PRDs, competitive analysis, and user research synthesis
- [Claude for Human Resources(opens in new tab)](https://academy.claude.com/all) — Policy drafting, interview prep, and employee communications

Was this helpful?

## Up next

- [Claude 101

  ·Course·13 lessons·1 quiz·2.5 hr

  ·Course](https://academy.claude.com/courses/claude-101)[Start Claude 101](https://academy.claude.com/courses/claude-101)
