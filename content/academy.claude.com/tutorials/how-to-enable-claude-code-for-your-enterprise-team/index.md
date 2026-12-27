# Claude Enterprise Owner Guide

This guide shows Owners and administrators how to set up and launch Claude Enterprise in five steps.

30 minClaude

[Open Claude](https://claude.ai/new)

![](https://academy.claude.com/assets/v1/thumbnail.light-ff445bf4.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-k3ytvg0u.png)

*Last updated: December 2026*

## How to use this guide[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

This guide explains how to set up [Claude Enterprise(opens in new tab)](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan) and launch it to your teams in five steps. You'll make most changes as an Owner in [Organization settings(opens in new tab)](https://claude.ai/admin-settings). You can open those settings by clicking your initials at the lower left of claude.ai. Use the [search box(opens in new tab)](https://support.claude.com/en/articles/18926031-find-your-way-around-organization-settings) in Organization settings if you can't find a setting.

**Set things up with your account advisor (beta)**: [Your account advisor(opens in new tab)](https://claude.ai/admin-settings/account-advisor?source=academy) is the AI assistant in Organization settings. Links marked "Set this up in your settings" or "Check this in your settings" open the advisor on that task. The advisor isn't available to some organizations, including those that use the HIPAA configuration. You can follow the written steps and help center links if you don't have the advisor.

**Find more admin resources**: The [admins page(opens in new tab)](https://academy.claude.com/collections/admins) on Claude Academy has more courses and guides for your rollout.

**Work through this guide with Claude**: Upload this guide to Claude and ask questions like "What do I need from my security team first?" as you go.

## Your setup checklist[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Set up these ten things in order after you finish [Step 1](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide). The parentheses show where to start in Organization settings.

1. [Add a second Owner](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide) so access doesn't depend on one person (Members).
2. [Verify your domain](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide) to prove your company owns it (Organization and access).
3. [Set up single sign-on](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide) so members use work accounts (Organization and access).
4. [Choose how members are added](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide) to control who joins (Organization and access).
5. [Decide data and security settings](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide) to match company policy (Data and privacy).
6. [Set up roles and groups](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide) to control what each team can use (Groups).
7. [Choose features and models](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide) that fit your teams' work (Capabilities).
8. [Set spend limits](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide) because usage is billed on top of seats (Usage).
9. [Set up connectors](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide) so Claude can reach your work apps (Connectors).
10. [Deploy the apps and open your network](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide) with IT so Claude loads for everyone.

## How Claude Enterprise works[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Your organization is the Claude account that holds your company's members and data. Sign-in settings like [SSO](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide), [SCIM](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide), and domain verification sit in a [parent organization(opens in new tab)](https://support.claude.com/en/articles/10276682-important-considerations-before-enabling-single-sign-on-sso-and-jit-scim-provisioning) one level above your child organization. The parent is created automatically and lets multiple child organizations share one connection to your identity provider (IdP). Your IdP is the system your company uses for employee sign-in.

Diagram: Shows a single identity provider connection feeding a parent organization that sits above your organization and any other organization at your company, holding domains, SSO, groups, and provisioning while billing stays separate.

Your identity provider has one connection to the parent organization, which sits above your organization and any other Claude organization at your company. The parent holds your verified domains, SSO connection, groups, and provisioning settings. Each organization keeps its own billing and usage. Ask your Anthropic account team or Support to help link another Enterprise organization to the parent.

Your identity provider

Okta, Microsoft Entra ID, Google Workspace, or another

one connection

Parent organization

Holds your verified domains, SSO connection, groups, and provisioning settings

Each domain belongs to one parent organization

- sits above

  Your organization

  Holds your members, roles, settings, and data
- sits above

  Another organization

  Any other Claude organization at your company

Each organization keeps its own billing and usage.

Ask your Anthropic account team or Support to help link another Enterprise organization to the parent.

Every member needs a paid license called a [seat(opens in new tab)](https://support.claude.com/en/articles/13393991-purchase-and-manage-seats-on-enterprise-plans). An Enterprise seat includes Claude for everyday work and Claude Code for writing software. [Unified Claude(opens in new tab)](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization) lets members ask questions and hand off multi-step tasks in the same conversation. Some plans have [other seat types(opens in new tab)](https://support.claude.com/en/articles/13393991-purchase-and-manage-seats-on-enterprise-plans) that may not include every product.

Every member also has one of five [roles(opens in new tab)](https://support.claude.com/en/articles/9267276-roles-and-permissions) that control what they can do:

- The **Primary Owner** is the one account that has every permission.
- **Owners** manage members, roles, sign-in, billing, and features.
- **Admins** assign seats and can invite or remove anyone who isn't an Owner or Admin. They can view all analytics except spend.
- Users get every feature that's on for the organization but can't change Organization settings.
- Members set to **Custom** get access only through [custom roles(opens in new tab)](https://support.claude.com/en/articles/13930452-manage-custom-roles-on-enterprise-plans). A custom role is a set of permissions that you create and assign to a group of members.

## Step 1: Gather your launch team[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

[Sign in(opens in new tab)](https://support.claude.com/en/articles/13189465-log-in-to-your-claude-account) at claude.ai with the email address Anthropic invited. If the invitation went to someone else, ask that person to make you an Owner. Plan on [one organization(opens in new tab)](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/one-organization-or-many) unless part of your company must keep its contract, sign-in, or data separate. Splitting or combining organizations later means rebuilding them.



Read [Setup for regulated companies](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide) now if your company will use Claude with protected health information or needs its own encryption keys. Turning on HIPAA or adding a key limits some features and can't be undone.

### Send your requests[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Send these requests first because later steps depend on the answers. You can use the [rollout order chart](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide) to see what to work on while you wait.

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">Who</th><th class="border-b border-strong p-sm text-left font-medium">What to ask for</th></tr></thead><tbody><tr><td class="border-b p-sm">Security and legal</td><td class="border-b p-sm">A <a class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://academy.claude.com/tutorials/claude-enterprise-administrator-guide">security review</a> and a decision on how long to keep data. Your CTO or a senior engineer can run the review if you have no security team.</td></tr><tr><td class="border-b p-sm">IT</td><td class="border-b p-sm">Help with your domain, sign-in, network access, and the desktop app</td></tr><tr><td class="border-b p-sm">An executive sponsor</td><td class="border-b p-sm">One goal for the rollout and a starting monthly budget</td></tr><tr><td class="border-b p-sm">The administrator of each work app</td><td class="border-b p-sm">Approval to connect Claude to apps like Microsoft 365 or Slack</td></tr></tbody></table>

### Plan your launch[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

- **First group**: Choose the people who will get Claude at launch. A company with about 100 members or fewer can bring everyone on together. We suggest that larger companies start with 50 to 100 people from several departments. Include some skeptics so the feedback reflects the wider company.
- **Champions**: These people try Claude early and [help their teammates get started(opens in new tab)](https://academy.claude.com/tutorials/scaling-workflows-with-claude-cowork-at-your-organization). Name two per department and ask their managers to set aside time each week for that work.
- **Test member**: Pick one person in your first group to try your setup before launch. Choose someone who isn't an Owner or Admin so you see what a typical member will get.
- **First tasks**: Ask each team leader for two or three low-risk weekly tasks where a person reviews the result. Write down how long each task takes today so you can measure the time saved later.
- **Usage guidelines**: Work with legal and HR on guidelines that tell members what Claude is for and what information to keep out of it. The guidelines should also say [what member data your company can access](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide).

**Done when**: You've sent your requests and chosen your first group and its tasks.

## Step 2: Set up sign-in[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Work through this step with the people in IT who manage your DNS and your IdP. Companies enrolled in [Centralized Management(opens in new tab)](https://support.claude.com/en/articles/18232924-get-started-with-centralized-management) control sign-in, groups, and the Compliance API at admin.claude.com instead of in Organization settings. You need a role in the parent organization to use that site.

### Add a second Owner[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Add a second Owner before you change sign-in so access to settings doesn't depend on one person. You can [invite someone you trust(opens in new tab)](https://support.claude.com/en/articles/13133750-manage-members-on-team-and-enterprise-plans) as an Owner in Organization settings > Members. Confirm on the same page that the right person is your [Primary Owner(opens in new tab)](https://support.claude.com/en/articles/9267276-roles-and-permissions) because only that account can turn on settings like the [Compliance API](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide).

**Set this up in your settings**: [Add a second Owner(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.add_a_second_owner&else=admin-settings.members&source=academy).

### Verify your domain[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

You need a verified email domain before you can set up single sign-on. Verifying a domain doesn't change anyone's access. Skip the steps below if another Claude organization at your company already verified the domain. In that case you'll need help from Anthropic and that organization's Owner to [link your organization to the same parent(opens in new tab)](https://support.claude.com/en/articles/10276682-important-considerations-before-enabling-single-sign-on-sso-and-jit-scim-provisioning).

**Set this up in your settings**: [Verify your email domains(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.verify_your_email_domains&else=admin-settings.organization&source=academy).

1. Open Organization settings > Organization and access. [Add each domain(opens in new tab)](https://support.claude.com/en/articles/13132885-set-up-single-sign-on-sso) your members use for email and click Verify.
2. Copy the verification value before you leave the screen. Claude shows the value only once.
3. Ask IT to add the value to your DNS. The domain can take up to 48 hours to show as verified.

### Set up single sign-on (SSO)[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

SSO lets members sign in to Claude through your IdP. Setting up SSO doesn't make SSO required. Leave the separate Require SSO for Claude setting off until [Step 5](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide) because turning it on early can lock people out.

**Set this up in your settings**: [Set up single sign-on(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.set_up_single_sign_on&else=admin-settings.organization&source=academy).

1. Click Setup SSO in Organization settings > Organization and access. Keep the setup screen open so you can share its values with IT.
2. Ask IT to use those values to create the Claude application in [Okta(opens in new tab)](https://support.claude.com/en/articles/13917894-okta-sso-setup), [Microsoft Entra ID(opens in new tab)](https://support.claude.com/en/articles/13917889-microsoft-entra-id-sso-setup), [Google Workspace(opens in new tab)](https://support.claude.com/en/articles/13917884-google-workspace-sso-setup), or [another IdP(opens in new tab)](https://support.claude.com/en/articles/13132885-set-up-single-sign-on-sso). The Claude application is the entry in your IdP that controls who can sign in with SSO.
3. Have IT assign your test member and every Owner and Admin to the Claude application.
4. Return to the setup screen and finish the test sign-in.

### Choose how members are added[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

We suggest [SCIM directory sync(opens in new tab)](https://support.claude.com/en/articles/13133195-set-up-jit-or-scim-provisioning) because it updates your members and groups from your IdP automatically. Use just-in-time (JIT) provisioning if your IdP doesn't support SCIM. JIT adds people at their first SSO sign-in. The default method is Invite only and requires you to add each person yourself. You manage groups and remove members by hand unless you use SCIM.



Turning on SCIM removes every member who isn't assigned to the Claude application or whose email isn't on a verified domain. Only the Primary Owner is exempt. Changing a member's email in your IdP later causes SCIM to remove that member and create a new one.

**Set this up in your settings**: [Check your seats(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.check_your_seats&else=admin-settings.organization&source=academy) and [check members before provisioning(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.check_members_before_provisioning&else=admin-settings.members&source=academy). You can then [set up SCIM directory sync(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.set_up_scim_directory_sync&else=admin-settings.organization&source=academy) if you chose SCIM.

1. Check Total seats in Organization settings > Organization and access. Current members and pending invitations each use a seat. Make sure enough seats are left for your first group and its managers.
2. Have IT assign every current member to the Claude application. Wait to assign the rest of your first group because SCIM adds everyone who is assigned and may email them.
3. If you chose SCIM, click Setup SCIM under User provisioning on the Organization and access page and finish the setup with IT. Sign-in can fail unless IT uses the same email attribute for SSO and SCIM.
4. Select your method for adding members under User provisioning and leave "Enable group mappings" off. Group mappings set each member's role from their IdP group and remove anyone who isn't in a mapped group.
5. Save your choice and read the sync preview if one appears. Cancel the sync if the preview shows changes you don't expect.

**Done when**: You've added a second Owner, passed the test sign-in, and chosen how members are added.

## Step 3: Decide who gets what[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Make these choices before your first group arrives because a few are [hard to undo](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide).

### Decide data and security settings[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Work through these four decisions with security and legal. Write down who is responsible for each one so you know who agreed to what.

**Set this up in your settings**: [Prepare your security review(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.prepare_your_security_review&else=admin-settings.capabilities&source=academy) and [review your data settings(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.review_your_data_settings&else=admin-settings.data-privacy-controls&source=academy).

- **[Compliance API(opens in new tab)](https://support.claude.com/en/articles/13015708-access-the-compliance-api)**: This API lets your compliance tools read members' chats and a feed of their activity. The feed never includes activity from before the API was turned on. Turning on the API also means Anthropic [keeps transcripts of sessions that run on members' computers(opens in new tab)](https://platform.claude.com/docs/en/manage-claude/compliance-sessions). The Compliance API documentation explains [how long those transcripts are kept(opens in new tab)](https://platform.claude.com/docs/en/manage-claude/compliance-sessions). The API turns on for every organization under the same parent. Get approval from legal before the Primary Owner turns on the API in Organization settings > API. [Set this up in your settings(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.decide_on_the_compliance_api&else=admin-settings.api-access&source=academy)
- **[Retention period(opens in new tab)](https://support.claude.com/en/articles/10440198-configure-custom-data-retention-controls-for-enterprise-plans)**: Chats, projects, and artifacts are kept indefinitely by default. Setting or shortening a retention period permanently deletes chats, [projects(opens in new tab)](https://support.claude.com/en/articles/9517075-what-are-projects), and [artifacts(opens in new tab)](https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans) that have been inactive for longer than the period you choose. Chats inside a project follow the project's retention period. [Exceptions(opens in new tab)](https://support.claude.com/en/articles/10440198-configure-custom-data-retention-controls-for-enterprise-plans) to deletion include artifacts published with a public link and content that Anthropic may keep for safety or legal reasons. Ask legal about your company's retention policy and any legal holds before you set a period in Organization settings > Data and privacy. [Set this up in your settings(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.decide_on_data_retention&else=admin-settings.data-privacy-controls&source=academy)
- **[Audit logs(opens in new tab)](https://support.claude.com/en/articles/9970975-access-audit-logs)**: These logs record actions in your organization without any chat content. An export can't go back more than 180 days. Choose an Owner to export the last 90 days each month from Organization settings > Data and privacy so you keep a longer record.
- **[External sharing(opens in new tab)](https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans)**: Artifacts are the documents, decks, and apps that Claude makes. Members can share artifacts outside your company if you turn on "External sharing" or "Email invitations outside your organization" in Organization settings > Artifacts. We suggest leaving both settings off while your first group is learning. [Set this up in your settings(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.decide_on_external_sharing&else=admin-settings.artifacts&source=academy)

### Set up roles and groups[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

[Role-based access control (RBAC)(opens in new tab)](https://support.claude.com/en/articles/13930458-set-up-role-based-permissions-on-enterprise-plans) lets you choose which features each group gets by giving the group a custom role. We suggest using RBAC because giving everyone higher-usage products like Claude Code at launch can lead to [unexpected spend(opens in new tab)](https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide). Start with four to six groups based on job functions like Engineering and Sales. Companies that give everyone every feature can leave members on the User role and create groups only for spend limits.

Diagram: shows how custom roles grant capabilities, permissions, connectors, and models, how you assign roles to groups synced via SCIM, and how members set to Custom inherit their groups' combined grants.

Custom roles grant capabilities, permissions, connectors, and models. You assign them to groups, which SCIM can sync from your IdP, and members set to Custom get their groups' roles. Grants add up across roles, and no role takes away what another grants.

A custom role grants

- Capabilities

  such as Unified Claude and Claude Code
- Permissions

  billing, privacy, identity
- Connectors

  per connector or tool
- Models

  model access, effort cap

you define

Custom roles

Grants add up across roles, and no role takes away what another grants

New roles include Unified Claude

you assign to

Groups

Up to 1,000 per organization

Also carry group spend limits

Direct memberships only

members get their groups' roles

Members

If their role is set to Custom, get their groups' custom roles

Members on other roles aren't affected

SCIM sync

Your IdP

users and directory groups



Keep Owners and Admins on their current roles because setting them to Custom removes their Owner or Admin access. A member set to Custom can't use Claude until one of their groups has a custom role.

**Set this up in your settings**: [Create your first groups(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.create_your_first_groups&else=admin-settings.groups&source=academy), [give each group a role(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.give_each_group_a_role&else=admin-settings.roles&source=academy), and [test a custom role(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.test_a_custom_role&else=admin-settings.members&source=academy).

1. [Create your groups(opens in new tab)](https://support.claude.com/en/articles/13799932-manage-groups-and-group-spend-limits-on-enterprise-plans) in Organization settings > Groups or have IT sync new groups through SCIM. IT manages the members of a synced group in your IdP.
2. Invite your test member in Organization settings > Members if you use Invite only. Add your test member to one group after they sign in with SSO. Leave everyone else out of the groups for now.
3. Create a custom role for each group in Organization settings > Roles. Review every tab before you save because new roles start with All capabilities. Anyone who can manage Identity & Access can expand their own access. Give that permission only to trusted staff.
4. Assign each role to its group in Organization settings > Groups.
5. Set your test member to Custom in Organization settings > Members and select View effective role to confirm what they can use.

Custom roles work without [group mappings(opens in new tab)](https://support.claude.com/en/articles/13133195-set-up-jit-or-scim-provisioning). Turning on mappings later overrides each member's role (like User or Custom) and removes anyone who isn't in a mapped group. Don't turn on mappings until IT has put every member in an IdP group that you can map to their current role. Owners and Admins need a mapped group too.

### Choose features and models[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

- **[Unified Claude(opens in new tab)](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization)**: This setting lets Claude take on multi-step tasks in any conversation. Look for "unified" in Organization settings > Capabilities. The setting is on by default for most organizations and for new custom roles. Members set to Custom also need the setting in their role. Read [what changes for saved memories and your reports(opens in new tab)](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization) before you turn the setting on for existing members. We suggest using Unified Claude once security agrees. [Check this in your settings(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.check_chat_and_cowork_unified&else=admin-settings.capabilities&source=academy)
- **Other features**: Compare your settings with [Recommended feature settings](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide) because some defaults differ from what we suggest. The [security center(opens in new tab)](https://support.claude.com/en/articles/18246629-review-your-organization-s-security-posture-with-the-security-center) in Organization settings > Security posture checks more of your settings against Anthropic's recommendations. [Set this up in your settings(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.choose_which_features_are_on&else=admin-settings.capabilities&source=academy)
- **Models**: Claude comes in several models that differ in capability and price. Choose [which models members can use(opens in new tab)](https://support.claude.com/en/articles/15694740-manage-model-access-for-your-organization) and the [default model(opens in new tab)](https://support.claude.com/en/articles/15330088-set-a-default-model-for-your-organization) in Organization settings > Models. We suggest Anthropic's recommended default because it updates automatically when new models are released. Companies that review each model change should choose a specific model instead and opt out of each update the Models page announces. By default Claude remembers a member's choice if they switch models. You can turn on [Efficient mode(opens in new tab)](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization) on the same page to keep Unified Claude on the lower-priced Sonnet and Haiku models. [Set this up in your settings(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.set_a_default_model&else=admin-settings.models&source=academy)

### Set spend limits[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

[Anthropic bills usage on top of seats(opens in new tab)](https://support.claude.com/en/articles/11526368-how-am-i-billed-for-my-enterprise-plan). Nothing caps that spending until you set a limit or run out of prepaid credits on a self-serve plan. Spending can go slightly over a limit before usage pauses. Limits on older seat-based plans cover only the usage beyond what a seat includes.

Set your monthly limits in Organization settings > Usage and decide who approves requests for a higher limit. We suggest [starting low(opens in new tab)](https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide) and raising limits once you see what members spend. Claude Code [averages $150 to $250 per developer per month(opens in new tab)](https://code.claude.com/docs/en/costs) as of December 2026.

Diagram: three connected boxes show how organization, group, and individual spend limits relate, with the organization limit capping everyone and the individual limit overriding the group limit for one person.

The organization limit is a monthly cap for everyone and sits above group limits. A group limit applies to each member separately. An individual limit caps one person, takes priority over the group limit, and is best kept for exceptions.

Organization limit

Optional monthly cap for everyone.

At this limit, every member's new requests are blocked.

sits above

Group limit

Applies to each member separately.

Not a shared budget.

takes priority over

Individual limit

A monthly cap for one person.

Keep it for exceptions.

- **Default limit**: The default covers members who don't have their own limit or a group limit. Set an amount for any seat type that shows "Unlimited" or "Not set." [Set this up in your settings(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.set_a_default_spend_limit&else=admin-settings.usage&source=academy)
- **[Group limit(opens in new tab)](https://support.claude.com/en/articles/13799932-manage-groups-and-group-spend-limits-on-enterprise-plans)**: Set a limit for each group on the By group/tier tab. Enter the amount each member can spend in the field called "Individual limit" or "Member monthly limit." Clear any suggested [pooled budget(opens in new tab)](https://support.claude.com/en/articles/17005973-manage-pooled-group-budgets-on-enterprise-plans) unless you also want one shared limit for the whole group. We suggest choosing Highest limit under Spending defaults so a member of several groups gets the largest amount. Keep your default limit at or below your lowest group limit because [a higher default can override a group's limit(opens in new tab)](https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide). [Set this up in your settings(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.set_group_spend_limits&else=admin-settings.usage&source=academy)
- **Organization limit**: This optional limit blocks every member once your organization reaches it. Set the amount well above what you expect to spend.

**Done when**: You've recorded your data decisions and confirmed that your test member has the right features and spend limit.

## Step 4: Connect your tools[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

You'll need help from IT and your champions for this step.



Organizations that use the HIPAA configuration need to keep protected health information out of [connectors](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide), [plugins](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide), and desktop extensions. The same rule applies to skill names and any actions that [skills](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide) take. [Your business associate agreement doesn't cover those features(opens in new tab)](https://support.claude.com/en/articles/17318731-unified-claude-coverage-for-hipaa-customers).

### Set up connectors[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Connectors are one of the most important parts of your rollout. A connector lets Claude search or act in another app with each member's own permissions. A member can ask Claude to prepare for a meeting from their email and documents without pasting anything in. Set up connectors before launch because they [help drive early adoption(opens in new tab)](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/connectors).

**Use auto-connect wherever you can**: [Auto-connect(opens in new tab)](https://support.claude.com/en/articles/15537633-auto-connect-your-organization-s-apps-to-claude) (also called enterprise-managed auth) lets you authorize a connector once so members are already connected the first time they need it. More than 30 apps like Slack and Notion support auto-connect as of December 2026. Members connect Microsoft 365 and Google Workspace themselves. Auto-connect has two sign-in methods:

- **IdP-managed**: Your IdP signs members in to the app. This method needs SSO through a supported IdP like Okta. Some apps support only this method.
- **Claude-issued**: Claude signs members in by matching their email address and needs no IdP setup. Check with security first because this method doesn't enforce SSO or multi-factor authentication. Remove departing members from both Claude and the app.

Start with the apps your first group uses every day. A new connector appears right away for every member unless their custom roles block it. Anthropic doesn't verify [custom connectors(opens in new tab)](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp). Add one only if you trust it. A custom connector with a shared credential uses that credential's access instead of each member's own permissions.

**Set this up in your settings**: [Set up a connector(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.set_up_a_connector&else=admin-settings.connectors&source=academy) and [turn on auto-connect(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.auto_connect_for_your_teams&else=admin-settings.connectors&source=academy).

1. Check which connectors are already on in Organization settings > Connectors and [add any others you need(opens in new tab)](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities).
2. Ask each app's administrator to review and approve the [Microsoft 365(opens in new tab)](https://support.claude.com/en/articles/12542951-set-up-the-microsoft-365-connector), [Google(opens in new tab)](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors), or [Slack(opens in new tab)](https://claude.com/docs/connectors/slack) connector. Read about [Claude Tag](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide) before you request the Slack connector because the two features use the same Slack app. Tools that send email or edit files can be on by default. Check each connector's tools as soon as the connector is approved.
3. Select each connector on the Connectors page and open the Tools tab shown below. Connect your own account to the app if no tools are listed. We suggest setting the Write/delete tools to Blocked at first so Claude can look things up without changing anything. Check the tab regularly and block any Write/delete tools the connector adds later.
4. Open the Configuration tab of each supported connector and click Set up next to Auto-connect. Finish the setup with the app's administrator and choose which roles get the connector.
5. Have your test member open Plugins or Customize in their sidebar and connect any remaining apps. Then have them ask Claude to find a document.
6. Turn on [Let members request connectors(opens in new tab)](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities) on the Connectors page so you learn which apps to add next.

Illustration: a mockup of a connector's Tools tab, showing per-tool permission settings of always allow, ask, or block, plus a default for unconfigured tools, demonstrating how to restrict risky write or delete actions while allowing safer lookups.

OverviewConfigurationTools

Tool permission restrictions4

Default restriction for unconfigured toolsApplies to tools without a specific restriction below, including tools this connector adds later.Users can choose: Always allow, Ask, or Block



Read-only tools2

Search filesUsers can choose: Always allow, Ask, or Block

Uses default



Read file contentUsers can choose: Always allow, Ask, or Block

Uses default



Write/delete tools2

Create fileTool blocked for all users





Delete fileTool blocked for all users





Members can always choose a stricter setting for a tool than the one you set. Your settings on the Tools tab don't apply to:

- Connectors (MCP servers) that members run on their own computers or add directly to Claude Code
- Desktop extensions
- The separate Microsoft 365 connector that IT can turn on in the desktop app
- The Claude API

### Add skills and plugins[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Give champions and managers early access so they can help prepare the four items below. Have IT assign those people to the Claude application in your IdP. You also need to invite them if you use Invite only. Add each person to a group after they sign in with SSO. Keep any Owners and Admins on their current roles. Find the other people whose group has a custom role and set them to Custom in Organization settings > Members. [Set this up in your settings(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.add_people_for_launch&else=admin-settings.members&source=academy)

- **[Skills(opens in new tab)](https://support.claude.com/en/articles/13119606-provision-and-manage-skills-for-your-organization)**: A skill is a set of instructions and files that teaches Claude a task your team repeats. Turn on plugins and skills in Organization settings > Library > Policy. Library is called "Plugins" or "Plugins & skills" in some organizations. Set Publishing to "Requires review" on the Policy page so you approve what members publish. Any skill you add is on for everyone by default. Have champions write and test two or three skills before you add them. [Set this up in your settings(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.set_up_skills_and_plugins&else=admin-settings.skills&source=academy)
- **[Plugins(opens in new tab)](https://support.claude.com/en/articles/13837433-manage-plugins-for-your-organization)**: A plugin bundles skills and connectors into one package. Review each plugin first because plugins can run commands on members' computers. You can then give the plugin to the groups that need it in Organization settings > Library > Plugins. [Set this up in your settings(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.give_each_group_its_plugins&else=admin-settings.plugins&source=academy)
- **[Organization instructions(opens in new tab)](https://support.claude.com/en/articles/14546867-set-organization-instructions)**: Claude follows these instructions in chats and in Claude Code so members don't have to repeat the same context. Describe your company and its usage guidelines in Organization settings > Organization and access. [Set this up in your settings(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.write_organization_instructions&else=admin-settings.organization&source=academy)
- **[Projects(opens in new tab)](https://support.claude.com/en/articles/9517075-what-are-projects)**: A project is a workspace that holds related chats and files. Ask each team leader to share one that contains the team's reference files. Have team leaders choose a classic project if you've turned on the [new version of projects(opens in new tab)](https://support.claude.com/en/articles/18672918-turn-on-the-new-version-of-projects-for-your-team-or-enterprise-organization) (beta). Projects on the new version can't be shared.

### Deploy the apps and open your network[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Ask IT to allow the [required hosts(opens in new tab)](https://code.claude.com/docs/en/desktop) on your network so members don't see a blank page. IT should also allow [the hosts for Claude Code(opens in new tab)](https://code.claude.com/docs/en/network-config) and sign-in emails from @mail.anthropic.com. Members can use claude.ai with nothing installed but need the desktop app to work with files on their computer.

Desktop extensions are add-ons that give the desktop app access to a member's computer. Members can install any extension until you turn on the [allowlist(opens in new tab)](https://claude.com/docs/connectors/custom/desktop-extensions-admin) in Organization settings > Connectors. Turning on the allowlist disables any extension that isn't on your list or was installed from a file. Add your approved extensions and turn on the allowlist before IT deploys the desktop app for [Windows(opens in new tab)](https://support.claude.com/en/articles/12622703-deploy-claude-desktop-for-windows) or [macOS(opens in new tab)](https://support.claude.com/en/articles/12611117-deploy-claude-desktop-for-macos). IT can also [stop the app from signing in to other organizations(opens in new tab)](https://support.claude.com/en/articles/12622667-enterprise-configuration-for-claude-desktop).

**Set this up in your settings**: [Choose allowed desktop extensions(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.choose_allowed_desktop_extensions&else=admin-settings.connectors&source=academy).

### Prepare Claude Code for developers[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

This section applies if your developers will use Claude Code. Go through the [deployment wizard(opens in new tab)](https://academy.claude.com/products/code/setup/wizard) with your engineering lead and make these decisions before anyone [installs Claude Code(opens in new tab)](https://code.claude.com/docs/en/setup):

- **[Managed settings(opens in new tab)](https://code.claude.com/docs/en/admin-setup)**: These are company rules that control things like how developers sign in and which commands Claude can run. Sessions that use an API key are blocked once you [lock sign-in(opens in new tab)](https://code.claude.com/docs/en/authentication). Ask your engineering lead whether any pipelines use a key before you add that rule. You enter the rules in Organization settings > Claude Code > Managed settings. Have IT deploy the same settings to company devices because a developer on an unmanaged device [can get around those rules(opens in new tab)](https://code.claude.com/docs/en/server-managed-settings).
- **[Cloud sessions(opens in new tab)](https://code.claude.com/docs/en/claude-code-on-the-web)**: These sessions run Claude Code in Anthropic's cloud instead of on a developer's computer. The Compliance API doesn't capture most of them. We suggest turning off cloud sessions in Organization settings > Claude Code until security has reviewed them.
- **[Dynamic workflows(opens in new tab)](https://support.claude.com/en/articles/12386420-claude-code-faq)**: These workflows are on by default and let Claude Code work on one large task for hours. One run can cost more than a typical session. We suggest using Organization settings > Roles to allow workflows only for groups with a higher spend limit. That restriction applies only to members set to Custom. You can turn workflows off for everyone in Organization settings > Claude Code.

**Done when**: You've added your first skills and seen Claude find a document through a connector.

## Step 5: Test and launch[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Start this step once your test member and champions have tried the setup.

### Run a readiness check[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Go through this list with your sponsor to catch gaps before members do. Delay the launch until the first four items are done.

1. Security has signed off or agreed that a small group can start during the review. [Regulated companies](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide) should wait for sign-off.
2. The Compliance API and [Require SSO for Claude](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide) are on if your company needs them at launch. Read [who gets locked out](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide) before you require SSO.
3. You have enough seats and have given each group its role and spend limit.
4. Your test member has signed in and finished a real task with a connector.
5. You've opened a help channel where members can ask questions.
6. You've listed your help desk as the [internal help contact(opens in new tab)](https://support.claude.com/en/articles/18559929-set-an-internal-help-contact-for-your-organization) for members. You've also selected your help desk's group under [Message the Anthropic team(opens in new tab)](https://support.claude.com/en/articles/15263885-designate-support-contacts-for-human-support) so that group can reach a person at Anthropic Support. Both settings are in Organization settings > Organization and access.

### Announce and launch[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Pick a launch day early in the week so help is available in the days that follow.

1. Tell managers first so they can try Claude before their teams do.
2. Have your sponsor announce why your company chose Claude and how to sign in. The announcement should link to your usage guidelines.
3. Ask IT to assign your first group to the Claude application in your IdP early on launch day. SCIM adds those people automatically and JIT adds them at their first sign-in. The Invite only method requires you to add them yourself in Organization settings > Members.
4. Check that each new member is in a group in Organization settings > Groups. Keep any Owners and Admins on their current roles. Find the other new members whose group has a custom role and set them to Custom in Organization settings > Members. Those members can use every enabled feature until you make that change. Repeat this check as more people join. [Set this up in your settings(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.add_people_for_launch&else=admin-settings.members&source=academy)
5. Confirm that one new member can sign in before you tell everyone that Claude is ready.

### Decide whether to require SSO[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Members can sign in by email until an Owner turns on [Require SSO for Claude(opens in new tab)](https://support.claude.com/en/articles/10276682-important-considerations-before-enabling-single-sign-on-sso-and-jit-scim-provisioning). We suggest leaving that setting off until IT has assigned everyone to the Claude application. You can turn the setting on sooner if your company's policy requires SSO.



Requiring SSO locks out anyone on your domains who isn't assigned to the Claude application. The lockout includes personal and Team plan accounts on those domains. An expired IdP certificate or client secret locks out everyone while SSO is required. Work with IT to renew yours early and [update it in Claude(opens in new tab)](https://support.claude.com/en/articles/13132885-set-up-single-sign-on-sso).

**Set this up in your settings**: [Decide whether to require SSO(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.decide_whether_to_require_sso&else=admin-settings.organization&source=academy).

When you're ready to require SSO:

1. Confirm that every Owner has signed in with SSO.
2. Ask anyone who won't be assigned to the Claude application to [export their chats(opens in new tab)](https://support.claude.com/en/articles/9450526-export-your-claude-data).
3. Turn on Require SSO for Claude in Organization settings > Organization and access.

### Train your teams[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Build your training around [AI fluency(opens in new tab)](https://academy.claude.com/courses/ai-fluency-framework-foundations) so members learn which work to hand Claude and how to describe that work clearly. Members also need practice checking the result and taking responsibility for it.

1. Announce each session well ahead so people can make time for it.
2. Ask your sponsor to open the first session so people know that leaders support the rollout.
3. Have each person connect their apps and give Claude one of the team's first tasks so their a-ha moment comes from their own work. End the session by having everyone check the result against a source they trust.
4. Have champions run a follow-up session for each department with examples from its work.
5. Send attendees a recording of each session along with [Claude 101(opens in new tab)](https://academy.claude.com/courses/claude-101) or [Claude Code 101(opens in new tab)](https://academy.claude.com/courses/claude-code-101). Claude Academy lists [upcoming online sessions(opens in new tab)](https://academy.claude.com/webinars) for anyone who wants more.

### Measure your rollout with Analytics[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

[Analytics(opens in new tab)](https://support.claude.com/en/articles/12883420-view-usage-analytics-for-team-and-enterprise-plans) shows who is using Claude and what that usage costs. Smart reports and surveys show what members are getting done. Use all three to find teams that need help and to show your sponsor the results.



Don't use this data to judge anyone's performance or make employment decisions. Smart reports and surveys aren't available with the HIPAA configuration. Smart reports are also unavailable if you use your own encryption keys or a hybrid deployment that runs Claude on your own cloud provider.

### Find the right report[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

[Open Analytics(opens in new tab)](https://claude.ai/analytics/overview) from the menu under your initials to see these reports:

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">Report</th><th class="border-b border-strong p-sm text-left font-medium">What it shows</th></tr></thead><tbody><tr><td class="border-b p-sm">Overview &gt; Who's using Claude?</td><td class="border-b p-sm">Active members and assigned seats with a view by group</td></tr><tr><td class="border-b p-sm">Overview &gt; How are they using Claude?</td><td class="border-b p-sm">Adoption level and which skills and connectors get used. "Top skills" and "Top connectors" don't count Unified Claude activity as of December 2026.</td></tr><tr><td class="border-b p-sm">Overview &gt; What are the results?</td><td class="border-b p-sm">Estimated time saved and counts of work like conversations and pull requests</td></tr><tr><td class="border-b p-sm">Overview &gt; How much is Claude costing?</td><td class="border-b p-sm">Total spend and spend by model</td></tr><tr><td class="border-b p-sm">Claude Chat</td><td class="border-b p-sm">Use of chats, projects, and artifacts</td></tr><tr><td class="border-b p-sm">Unified Claude (look for "unified" under Apps)</td><td class="border-b p-sm">Daily active users. Members who have Unified Claude are counted here instead of under Claude Chat.</td></tr><tr><td class="border-b p-sm"><a aria-describedby="_R_1f70fcphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://support.claude.com/en/articles/12157520-claude-code-usage-analytics" rel="noopener" target="_blank">Claude Code<span class="sr-only" hidden="" id="_R_1f70fcphjeq_">(opens in new tab)</span></a></td><td class="border-b p-sm">Developer adoption and estimated productivity gains. Pull request numbers are in beta and aren't available with zero data retention, your own encryption keys, or the HIPAA configuration. Some HIPAA configurations also turn off Claude Code usage analytics.</td></tr><tr><td class="border-b p-sm"><a aria-describedby="_R_1h70fcphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://support.claude.com/en/articles/14729354-use-analytics-chat-to-ask-claude-about-usage" rel="noopener" target="_blank">Analytics Chat<span class="sr-only" hidden="" id="_R_1h70fcphjeq_">(opens in new tab)</span></a></td><td class="border-b p-sm">Answers to requests like "Show me spend by group"</td></tr></tbody></table>

### Run a smart report[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Claude builds a [smart report(opens in new tab)](https://support.claude.com/en/articles/16893491-get-started-with-smart-reports) by reading a sample of a team's conversations from the last 28 days or less. The report shows what the team uses Claude for and what that work costs at list price. You'll also see where members get stuck and which repeated tasks could become skills. Your organization can run up to 10 reports a month at no charge.

1. Check with legal and HR first because report viewers can read summaries of individual conversations. Reports show "User" instead of a member's name unless an Owner turns on "Allow attribution to individual org members." Even with that setting off, a name can still appear in a report.
2. Turn on Smart reports in Organization settings > Capabilities. The setting is off by default.
3. Click New report in [Analytics > Smart reports(opens in new tab)](https://claude.ai/analytics/insights) and choose one team so the findings are specific to its work. A report usually takes a few hours.
4. Share the report with the team leader and pick one recommendation to act on. You can also [let team leaders run their own reports(opens in new tab)](https://support.claude.com/en/articles/16948886-let-team-members-run-smart-reports-for-specific-groups) if those leaders are set to Custom.

### Survey your members[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

A [survey(opens in new tab)](https://support.claude.com/en/articles/16764057-create-surveys-for-your-organization) appears once for each member as a small card in Claude and takes about 90 seconds to answer. We suggest running your first survey a month after launch so members have real examples to share. Don't promise anonymity because exports include each member's email address.

1. Click New survey in [Analytics > Surveys(opens in new tab)](https://claude.ai/analytics/surveys). Choose the dates and groups along with where the survey appears.
2. Keep the four default questions or write your own. The defaults cover topics like a member's most valuable task and whether Claude saved them time.
3. Schedule the survey and return to the same page to export the responses.

### Record your results[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Agree with your sponsor on a goal you can check. One example is having every group use Claude weekly within eight weeks. Record these measures in a spreadsheet from week one:

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">Measure</th><th class="border-b border-strong p-sm text-left font-medium">What to record</th><th class="border-b border-strong p-sm text-left font-medium">Where to get it</th><th class="border-b border-strong p-sm text-left font-medium">How often</th></tr></thead><tbody><tr><td class="border-b p-sm">Adoption</td><td class="border-b p-sm">Weekly active members divided by assigned seats</td><td class="border-b p-sm">Analytics &gt; Overview</td><td class="border-b p-sm">Weekly</td></tr><tr><td class="border-b p-sm">Spend</td><td class="border-b p-sm">This month's spend against your budget</td><td class="border-b p-sm">Analytics &gt; Overview</td><td class="border-b p-sm">Weekly</td></tr><tr><td class="border-b p-sm">Depth of use</td><td class="border-b p-sm">Total messages in the "See all members" table divided by active members</td><td class="border-b p-sm">Analytics &gt; Overview</td><td class="border-b p-sm">Monthly</td></tr><tr><td class="border-b p-sm">Time saved</td><td class="border-b p-sm">Minutes saved on each task from <a class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://academy.claude.com/tutorials/claude-enterprise-administrator-guide">Step 1</a> multiplied by how often the team does that task</td><td class="border-b p-sm">Team leaders</td><td class="border-b p-sm">Monthly</td></tr><tr><td class="border-b p-sm">Wins and blockers</td><td class="border-b p-sm">One result worth sharing and the top problem for each team</td><td class="border-b p-sm">Smart reports and surveys</td><td class="border-b p-sm">Monthly</td></tr></tbody></table>

Send your sponsor a monthly summary of what changed and what you'll do next. Talk to the team leader if a group is slow to start because [the fix is usually training(opens in new tab)](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/adoption-signals).

Click Export spend report in Analytics > Overview each month because the export goes back only 90 days. The Primary Owner can turn on the [Analytics API(opens in new tab)](https://platform.claude.com/docs/en/manage-claude/analytics-api) in Organization settings > API if you want usage data in your own dashboards.

**Done when**: Most of your first group has finished one task and checked the result.

## Build the habit[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Keep supporting your first group while you prepare the next one. You can see who is using Claude by opening [Analytics(opens in new tab)](https://support.claude.com/en/articles/12883420-view-usage-analytics-for-team-and-enterprise-plans) from the menu under your initials.

- **Reach people who haven't started**: Open the Analytics Chat tab in Analytics and ask which seats haven't been used in 30 days. Each answer lists up to 20 people. Ask their managers to help them try one task. [Open Analytics(opens in new tab)](https://claude.ai/analytics/overview)
- **Keep Claude visible**: Share short tips and recognize your champions in channels people already read. Include colleagues' results so members have something new to try. Ask your learning team to add Claude to new-hire onboarding and your learning management system.
- **Measure results**: Review usage and spend in Analytics each week during the rollout to see which teams need help. Don't use [those numbers(opens in new tab)](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/adoption-signals) to judge anyone's performance. Have the team leaders time their first tasks each month so you can show your sponsor the time saved. [Open Analytics(opens in new tab)](https://claude.ai/analytics/overview)
- **Build team routines**: Help your most active teams add Claude to an existing routine such as a weekly pipeline review. [Open Analytics(opens in new tab)](https://claude.ai/analytics/overview)
- **Share what works**: Ask champions to turn successful tasks into skills that the whole team can install as a plugin. Set this up in your settings: [decide who can publish skills(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.decide_who_can_publish_skills&else=admin-settings.skills&source=academy) and [bundle skills into a plugin(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.bundle_skills_into_a_plugin&else=admin-settings.plugins&source=academy).
- **Add the next group**: You're ready to expand once your first teams use Claude every week. Check your seats and give the next group a role and a spend limit before you repeat [Step 5](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide). Don't set Owners or Admins to Custom. [Set this up in your settings(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.add_your_next_group&else=admin-settings.groups&source=academy)

Your launch team can step back once champions handle most questions. Check your settings against the [Claude changelog(opens in new tab)](https://claude.com/changelog) each quarter because defaults can change. You can [add more features](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide) whenever a team has a task that needs them.

## Get help[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Send how-to questions to your champions and access problems to your help desk.

- **A feature is missing**: Check that the feature is on in Organization settings > Capabilities or on its own settings page. Members set to Custom also need the feature in their role. Select View effective role in Organization settings > Members to see what their roles allow. Check this in your settings: [troubleshoot a missing feature(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.troubleshoot_a_missing_feature&else=admin-settings.capabilities&source=academy) or [check member access(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.check_member_access&else=admin-settings.members&source=academy).
- **A member reached a spend limit**: Open Organization settings > Usage and look under "Blocked by a spend limit" to see who is affected. [Check this in your settings(opens in new tab)](https://claude.ai/admin-settings/account-advisor?subject=topic.check_who_spend_limits_block&else=admin-settings.usage&source=academy)
- **You need help from Anthropic**: Click your initials and select Help > Get help to reach [Support(opens in new tab)](https://support.claude.com/en/articles/9015913-how-to-get-support). If you can't sign in, open the messenger on any help center page and select "I can't login."

## Appendix[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

### Recommended feature settings[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

An Owner can change each of these settings in Organization settings > Capabilities. Decide on [Unified Claude](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide) first because turning on "Cloud code execution and file creation" can also turn on Unified Claude.

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">Feature</th><th class="border-b border-strong p-sm text-left font-medium">Default</th><th class="border-b border-strong p-sm text-left font-medium">What we suggest</th></tr></thead><tbody><tr><td class="border-b p-sm"><a aria-describedby="_R_538efcphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude" rel="noopener" target="_blank">Cloud code execution and file creation<span class="sr-only" hidden="" id="_R_538efcphjeq_">(opens in new tab)</span></a> is required for skills, Unified Claude, and creating artifacts in chat.</td><td class="border-b p-sm">On for new organizations</td><td class="border-b p-sm">On<br/><a aria-describedby="_R_f38efcphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://claude.ai/admin-settings/account-advisor?subject=topic.review_code_execution_settings&amp;else=admin-settings.capabilities&amp;source=academy" rel="noopener" target="_blank">Set this up in your settings<span class="sr-only" hidden="" id="_R_f38efcphjeq_">(opens in new tab)</span></a></td></tr><tr><td class="border-b p-sm"><a aria-describedby="_R_558efcphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://support.claude.com/en/articles/10684626-enable-and-use-web-search" rel="noopener" target="_blank">Web search<span class="sr-only" hidden="" id="_R_558efcphjeq_">(opens in new tab)</span></a> lets Claude look things up online and is required for <a aria-describedby="_R_d58efcphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://support.claude.com/en/articles/11088861-use-research-on-claude" rel="noopener" target="_blank">Research<span class="sr-only" hidden="" id="_R_d58efcphjeq_">(opens in new tab)</span></a>.</td><td class="border-b p-sm">On in most new organizations</td><td class="border-b p-sm">On<br/><a aria-describedby="_R_f58efcphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://claude.ai/admin-settings/account-advisor?subject=topic.decide_on_web_search&amp;else=admin-settings.capabilities&amp;source=academy" rel="noopener" target="_blank">Set this up in your settings<span class="sr-only" hidden="" id="_R_f58efcphjeq_">(opens in new tab)</span></a></td></tr><tr><td class="border-b p-sm"><a aria-describedby="_R_578efcphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context" rel="noopener" target="_blank">Memory<span class="sr-only" hidden="" id="_R_578efcphjeq_">(opens in new tab)</span></a> lets Claude use details from earlier conversations.</td><td class="border-b p-sm">On in most new organizations</td><td class="border-b p-sm">On<br/><a aria-describedby="_R_f78efcphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://claude.ai/admin-settings/account-advisor?subject=topic.decide_on_memory&amp;else=admin-settings.capabilities&amp;source=academy" rel="noopener" target="_blank">Set this up in your settings<span class="sr-only" hidden="" id="_R_f78efcphjeq_">(opens in new tab)</span></a></td></tr><tr><td class="border-b p-sm"><a aria-describedby="_R_598efcphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude" rel="noopener" target="_blank">Allow network egress<span class="sr-only" hidden="" id="_R_598efcphjeq_">(opens in new tab)</span></a> gives network access to the code Claude runs.</td><td class="border-b p-sm">Off for new organizations</td><td class="border-b p-sm">Off<br/><a aria-describedby="_R_f98efcphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://claude.ai/admin-settings/account-advisor?subject=topic.review_code_execution_settings&amp;else=admin-settings.capabilities&amp;source=academy" rel="noopener" target="_blank">Set this up in your settings<span class="sr-only" hidden="" id="_R_f98efcphjeq_">(opens in new tab)</span></a></td></tr><tr><td class="border-b p-sm"><a aria-describedby="_R_5b8efcphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization" rel="noopener" target="_blank">Allow "Skip all approvals" mode<span class="sr-only" hidden="" id="_R_5b8efcphjeq_">(opens in new tab)</span></a> lets members have Claude act without asking first.</td><td class="border-b p-sm">Check your setting</td><td class="border-b p-sm">Off<br/><a aria-describedby="_R_fb8efcphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://claude.ai/admin-settings/account-advisor?subject=topic.decide_on_skipping_approvals&amp;else=admin-settings.capabilities&amp;source=academy" rel="noopener" target="_blank">Set this up in your settings<span class="sr-only" hidden="" id="_R_fb8efcphjeq_">(opens in new tab)</span></a></td></tr><tr><td class="border-b p-sm"><a aria-describedby="_R_5d8efcphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization" rel="noopener" target="_blank">Allow Auto mode<span class="sr-only" hidden="" id="_R_5d8efcphjeq_">(opens in new tab)</span></a> (also called "Automatically approve") lets members have Claude work without asking about each step. <a aria-describedby="_R_dd8efcphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://claude.com/docs/cowork/safety" rel="noopener" target="_blank">Automated safety checks<span class="sr-only" hidden="" id="_R_dd8efcphjeq_">(opens in new tab)</span></a> run before most actions.</td><td class="border-b p-sm">On in most organizations</td><td class="border-b p-sm">Decide with security</td></tr><tr><td class="border-b p-sm"><a aria-describedby="_R_5f8efcphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://support.claude.com/en/articles/13065128-claude-in-chrome-admin-controls" rel="noopener" target="_blank">Claude in Chrome<span class="sr-only" hidden="" id="_R_5f8efcphjeq_">(opens in new tab)</span></a> and the <a aria-describedby="_R_df8efcphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://support.claude.com/en/articles/16635803-set-up-browser-use-in-claude-cowork-for-team-and-enterprise-plans" rel="noopener" target="_blank">built-in browser<span class="sr-only" hidden="" id="_R_df8efcphjeq_">(opens in new tab)</span></a> let Claude act on websites.</td><td class="border-b p-sm">On unless you use HIPAA</td><td class="border-b p-sm">Decide with security<br/><a aria-describedby="_R_ff8efcphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://claude.ai/admin-settings/account-advisor?subject=topic.decide_on_claude_in_chrome&amp;else=admin-settings.browser-extension&amp;source=academy" rel="noopener" target="_blank">Set this up in your settings<span class="sr-only" hidden="" id="_R_ff8efcphjeq_">(opens in new tab)</span></a></td></tr><tr><td class="border-b p-sm"><a aria-describedby="_R_5h8efcphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization" rel="noopener" target="_blank">Computer access<span class="sr-only" hidden="" id="_R_5h8efcphjeq_">(opens in new tab)</span></a> lets Claude use a member's linked computer for scheduled tasks and for tasks on web or mobile.</td><td class="border-b p-sm">Check your setting</td><td class="border-b p-sm">Off until security reviews it</td></tr><tr><td class="border-b p-sm"><a aria-describedby="_R_5j8efcphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork" rel="noopener" target="_blank">Scheduled tasks<span class="sr-only" hidden="" id="_R_5j8efcphjeq_">(opens in new tab)</span></a> let Claude run work in the cloud at set times.</td><td class="border-b p-sm">Check your setting</td><td class="border-b p-sm">Off unless a first task needs them</td></tr></tbody></table>

**Why we suggest keeping network egress off**: A prompt injection attack hides malicious instructions in content that Claude reads. That kind of attack could trick Claude into sending your data to an outside server while network egress is on. Turning off network egress doesn't limit features like the ones below. Work with security to [review them(opens in new tab)](https://support.claude.com/en/articles/13364135-use-claude-cowork-safely) for prompt injection risk:

- Web search and web fetch
- Connectors and desktop extensions
- Artifacts
- Claude in Chrome and the built-in browser

We also suggest turning on [Restrict organization creation(opens in new tab)](https://support.claude.com/en/articles/10276682-important-considerations-before-enabling-single-sign-on-sso-and-jit-scim-provisioning) in Organization settings > Organization and access. The setting stops people from creating new personal accounts or organizations on your verified domains.

### Settings that are hard to undo[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Review this table with your sponsor and name who makes each decision.

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">Setting or decision</th><th class="border-b border-strong p-sm text-left font-medium">Why it's hard to undo</th></tr></thead><tbody><tr><td class="border-b p-sm"><a class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://academy.claude.com/tutorials/claude-enterprise-administrator-guide">HIPAA or your own encryption keys</a></td><td class="border-b p-sm">Both limit some features and can't be reversed.</td></tr><tr><td class="border-b p-sm"><a class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://academy.claude.com/tutorials/claude-enterprise-administrator-guide">Turning on SCIM or group mappings</a></td><td class="border-b p-sm">SCIM removes members who aren't assigned to the Claude application or aren't on a verified domain. Group mappings remove members who aren't in a mapped group.</td></tr><tr><td class="border-b p-sm"><a class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://academy.claude.com/tutorials/claude-enterprise-administrator-guide">Setting or shortening retention</a></td><td class="border-b p-sm">Claude permanently deletes most content that has been inactive for longer than your retention period.</td></tr><tr><td class="border-b p-sm"><a class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://academy.claude.com/tutorials/claude-enterprise-administrator-guide">Compliance API start date</a></td><td class="border-b p-sm">The activity feed never includes earlier activity.</td></tr><tr><td class="border-b p-sm"><a class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://academy.claude.com/tutorials/claude-enterprise-administrator-guide">Requiring SSO</a></td><td class="border-b p-sm">People who aren't assigned to the Claude application can't sign in while the setting is on.</td></tr><tr><td class="border-b p-sm"><a aria-describedby="_R_t8qfcphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://support.claude.com/en/articles/9927533-control-project-sharing-for-your-organization" rel="noopener" target="_blank">Turning off project sharing<span class="sr-only" hidden="" id="_R_t8qfcphjeq_">(opens in new tab)</span></a></td><td class="border-b p-sm">Organization-wide projects become private and stay private.</td></tr><tr><td class="border-b p-sm"><a class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://academy.claude.com/tutorials/claude-enterprise-administrator-guide">Domain claim</a></td><td class="border-b p-sm">You can't reverse a claim after you start it.</td></tr></tbody></table>

### For your security reviewers[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

- **Documents**: Send your reviewers the [Trust Center(opens in new tab)](https://trust.anthropic.com/) and its [security best practices(opens in new tab)](https://trust.anthropic.com/resources?s=3puokpm2aa1nn24nbcp0l&name=unified-claude-security-best-practices). Reviewers should also read the [Unified Claude article(opens in new tab)](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization) and the [data processing addendum(opens in new tab)](https://support.claude.com/en/articles/7996862-how-do-i-view-and-sign-your-data-processing-addendum-dpa).
- **Model training**: By default, Anthropic [doesn't train on what members share(opens in new tab)](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training) in Claude conversations or Claude Code. Exceptions include feedback that members choose to send and the optional [Development Partner Program(opens in new tab)](https://support.claude.com/en/articles/11174108-about-the-development-partner-program).
- **Member data your company can access**: Your company can see each member's usage in Analytics and their actions in audit logs. Conversations are available through the Compliance API or a [data export(opens in new tab)](https://support.claude.com/en/articles/13346720-export-your-organization-s-data). You can run an export if you're the Primary Owner or have a custom role that can manage Privacy settings. Claude can also read a sample of conversations if an Owner turns on [smart reports(opens in new tab)](https://support.claude.com/en/articles/16893491-get-started-with-smart-reports). An Owner can separately turn on [Smart Reports MCP(opens in new tab)](https://support.claude.com/en/articles/19100238-get-started-with-smart-reports-mcp) (beta) so administrators can ask Claude about usage. The Owner can also allow questions about individual conversations. Don't use it to judge anyone's performance. It isn't available with the HIPAA configuration or your own encryption keys.
- **Monitoring**: Your endpoint detection tools can't observe tasks that run in Anthropic's cloud. Those tools need [an approved sensor(opens in new tab)](https://support.claude.com/en/articles/17828685-run-your-endpoint-detection-and-response-edr-sensor-in-claude-cowork-on-claude-desktop) (beta) to see inside the virtual machine that Claude uses on a member's computer. Your security team can use [OpenTelemetry(opens in new tab)](https://support.claude.com/en/articles/14477985-monitor-claude-cowork-activity-with-opentelemetry) and the Compliance API to see what Claude did.

The table below shows where the Compliance API and your retention period apply. Some answers differ if you use the HIPAA configuration or zero data retention. The [Compliance API FAQ(opens in new tab)](https://platform.claude.com/docs/en/manage-claude/compliance-faq) and the [Unified Claude article(opens in new tab)](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization) have the full details.

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">Where Claude runs</th><th class="border-b border-strong p-sm text-left font-medium">Compliance API covers it</th><th class="border-b border-strong p-sm text-left font-medium">Your retention period applies</th></tr></thead><tbody><tr><td class="border-b p-sm">Claude conversations and Unified Claude tasks</td><td class="border-b p-sm">Yes</td><td class="border-b p-sm">Yes</td></tr><tr><td class="border-b p-sm">Claude Code sessions and Claude tasks stored on a member's computer</td><td class="border-b p-sm">Only while the API is on</td><td class="border-b p-sm">Yes for transcripts the API captures, no for copies on the computer</td></tr><tr><td class="border-b p-sm"><a aria-describedby="_R_n92fcphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization" rel="noopener" target="_blank">Claude cloud tasks a member starts outside a conversation<span class="sr-only" hidden="" id="_R_n92fcphjeq_">(opens in new tab)</span></a></td><td class="border-b p-sm">Yes</td><td class="border-b p-sm">No</td></tr><tr><td class="border-b p-sm">Scheduled tasks in the cloud (except Claude Code)</td><td class="border-b p-sm">Yes for each run</td><td class="border-b p-sm">Yes for most runs but not for the scheduled task itself</td></tr><tr><td class="border-b p-sm">Claude Code cloud sessions</td><td class="border-b p-sm">Not for most sessions</td><td class="border-b p-sm">No</td></tr></tbody></table>

### Setup for regulated companies[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Decide on these controls with security before you start Step 3 or set a launch date. Use only test accounts and sample files until security signs off. The first three controls can restrict Unified Claude and other features that this guide suggests.

- **[HIPAA(opens in new tab)](https://support.claude.com/en/articles/13296973-hipaa-ready-enterprise-plans)**: Turning on HIPAA resets certain settings and can't be reversed from Organization settings. Members can permanently lose some cloud tasks and the inactive sessions on their computers. Ask members to [back up their work(opens in new tab)](https://support.claude.com/en/articles/17318731-unified-claude-coverage-for-hipaa-customers) before any HIPAA change. The chat-only HIPAA configuration doesn't cover Unified Claude, Claude Code, or tasks that run outside chat. Moving to a broader configuration can't be undone, and it ends zero data retention for Claude Code if you have it. No configuration covers every feature. Check [what yours covers(opens in new tab)](https://support.claude.com/en/articles/17318731-unified-claude-coverage-for-hipaa-customers) before anyone uses protected health information. Only the Primary Owner can accept the business associate agreement and turn on HIPAA in Organization settings > Data and privacy.
- **[Customer-managed encryption keys(opens in new tab)](https://platform.claude.com/docs/en/manage-claude/cmek)**: This option encrypts certain stored data with a key your company controls. You can't remove or replace the key once you add it. Anthropic can't recover the data if your company deletes the key. Ask your Anthropic account team or [Sales(opens in new tab)](https://claude.com/contact-sales) to turn on the option.
- **Zero data retention**: This option means Anthropic doesn't store Claude Code prompts or responses except where needed to comply with law or combat misuse. The option is available only on qualified accounts and doesn't cover conversations or tasks outside Claude Code. Unified Claude isn't available with zero data retention. Ask your Anthropic account team which models you can use because [some models(opens in new tab)](https://code.claude.com/docs/en/zero-data-retention) require data retention by default.
- **[IP allowlisting(opens in new tab)](https://support.claude.com/en/articles/13200993-restrict-access-to-claude-with-ip-allowlisting)**: An IP allowlist (beta) blocks access to your organization from outside your company's IP ranges. [Some features(opens in new tab)](https://platform.claude.com/docs/en/manage-claude/ip-allowlist) aren't covered. A missing range can lock out both members and Owners. Collect every office and VPN range from IT before you set up the list in Organization settings > Organization and access.
- **Other controls**: Security may also ask for [tenant restrictions(opens in new tab)](https://support.claude.com/en/articles/13198485-enforce-network-level-access-control-with-tenant-restrictions), [inference hooks(opens in new tab)](https://support.claude.com/en/articles/16059458-inference-hooks-overview), or [limits on verified-domain connectors(opens in new tab)](https://support.claude.com/en/articles/15402193-restrict-verified-domain-connectors-to-your-enterprise). [US-only inference(opens in new tab)](https://support.claude.com/en/articles/15422948-enable-us-only-inference-for-your-organization) is another option and is billed at a higher rate.

Security may want a stricter setup at launch. You can start with read-only connectors (or none) and turn off these settings in Organization settings > Capabilities:

- Memory
- [Allow Auto mode(opens in new tab)](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization) (also called "Automatically approve")
- Computer access
- Claude in Chrome and the built-in browser

### Features to add later[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

**More products**: You can add [Claude for Microsoft 365(opens in new tab)](https://claude.com/docs/office-agents/overview), [Claude for Google Workspace(opens in new tab)](https://support.claude.com/en/articles/16951679-use-claude-in-google-docs-sheets-and-slides) (beta), [Claude for Intune(opens in new tab)](https://support.claude.com/en/articles/17203415-set-up-claude-for-intune), and [enterprise search(opens in new tab)](https://support.claude.com/en/articles/12489464-use-enterprise-search) after launch. Check with legal before you add Claude for Microsoft 365 or Claude for Google Workspace because both can keep data outside your retention period. Developers may also want [Code Review(opens in new tab)](https://claude.com/resources/articles/code-review-is-now-generally-available) and [Claude Security(opens in new tab)](https://support.claude.com/en/articles/14661296-use-claude-security) (beta).

**[Claude Tag(opens in new tab)](https://claude.com/docs/claude-tag/admins/setup-overview)**: This feature lets people hand work to @Claude in Slack channels. Launching Claude Tag with its defaults sends a message to your whole Slack workspace and lets anyone there use Claude on your bill. Those people can also have Claude use any account connected to their channel. [Claude Tag's data(opens in new tab)](https://claude.com/docs/claude-tag/concepts/data-lifecycle) can fall outside your retention period and the Compliance API. Look for a separate retention setting for Claude Tag sessions in Organization settings > Data and privacy. Plan to [restrict access(opens in new tab)](https://claude.com/docs/claude-tag/admins/restrict-access) and [set a spend limit(opens in new tab)](https://claude.com/docs/claude-tag/admins/set-spend-limit) when you set up the feature in Organization settings > Claude Tag.

**[Domain claim(opens in new tab)](https://support.claude.com/en/articles/14625619-claim-and-migrate-accounts-on-your-domain)**: A claim closes the personal Claude accounts on your verified domains so those people use your organization instead. You can't reverse a claim. People have 30 days from the start of the claim to move their chats and projects into your organization. They can't move that content if you use HIPAA or your own encryption keys. Closed accounts and any data left in them are deleted under Anthropic's [data retention practices(opens in new tab)](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data). Tell the account holders first and have IT assign them to the Claude application. Finish the five items below before you turn on "Migrate accounts using your domain" in Organization settings > Organization and access.

Diagram: a flow chart orders five prerequisites, verifying the domain, restricting organization creation, setting up SSO, enabling JIT or SCIM, and requiring SSO, before an arrow leads to a final box warning that claiming accounts is irreversible and sets a deadline.

Finish five items in order before you claim accounts: verify your domain, restrict organization creation, set up SSO and test sign-in, turn on JIT or SCIM, and require SSO for Claude. Check Total seats before you start the claim.

Finish the first five before you claim accounts

1. Verify your domain
2. Restrict organization creation
3. Set up SSO

   test sign-in first
4. Turn on JIT or SCIM
5. Require SSO for Claude

   SSO is the only sign-in

Claim accounts

Starting a claim can't be reversed, and it sets one deadline:

each person with a personal account on your domain chooses what happens to their account by that date.

Assign every affected person to the Claude application in your IdP, check Total seats, and tell them first.

### Rollout order chart[](https://academy.claude.com/tutorials/claude-enterprise-administrator-guide)

Each row in this chart shows one team's work from left to right. Each column is one stage of the rollout.

Diagram: a chart showing which team works during each stage of an enterprise rollout, from Start through Launch, with a line after Go or no-go that separates the preparation from the announcement and launch.

Rollout order by stage. Start and Alongside: Owners send requests, set a goal, and name the launch team, first group, and first tasks, while DNS and IdP administrators verify the domain and set up SSO and SCIM. Start through Prepare: security, legal, and HR review and sign off. Decide: Owners choose features, roles, limits, and data settings. Deploy: IT deploys apps, connectors, and Claude Code, and champions test tasks and draft skills and projects. Prepare: Owners prepare members' first day, and the sponsor approves messages. A go or no-go call, the announcement, and launch day follow.

StartAlongsideDecideDeployPrepareGo or no-goAnnounceLaunch

You and your Owners

- StartSign in, send requests
- Start and AlongsideSet a goal, name your team, first group, and first tasks
- DecideDecide features, roles, limits, data
- PreparePrepare members' first day
- AnnounceSend manager note
- LaunchSign-in test, post

Security, legal, and HR

- Start through PrepareSecurity review, retention, and guidelines sign-off

DNS and IdP administrators

- Start and AlongsideVerify domain, set up SSO and SCIM
- LaunchAdd first group

IT and device teams

- DeployDeploy apps, connectors, Claude Code

Champions and team leads

- DeployTest tasks, draft skills, projects
- LaunchRun first session

Sponsor and comms lead

- StartAgree on goal
- PrepareApprove messages
- Go or no-goGo or no-go call
- AnnounceSend the announcement

Was this helpful?

## Up next

- [Claude 101

  ·Course·9 lessons·1 quiz·1.5 hr

  ·Course](https://academy.claude.com/courses/claude-101)[Start Claude 101](https://academy.claude.com/courses/claude-101)
