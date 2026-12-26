Lesson 3 of 14 · Deploying Claude Enterprise with confidence: The five decisions that shape your rolloutPrerequisites

# Prerequisites

Lesson 310 min

In this lessonBy the end, you’ll be able to

- Locate the three places you’ll work from as an admin and what you’ll do in each
- Identify the different roles in a Claude Enterprise organization
- Confirm the six prerequisites your group structure depends on, and which four are must-dos before setup

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fdeploying-claude-enterprise-with-confidence%2Fprerequisites)

You’ve named the owners and stakeholders for each decision. Before you actually make the first one, you’ll cover three areas of groundwork, taking each in turn:

1. **Where you’ll be working:** the three places you’ll administer Claude Enterprise.
2. **Who can do what:** the roles that gate every action in your organization settings.
3. **The prerequisite check:** six items to confirm before you choose a group structure, then domain claiming, a setting you can’t undo.

Your identity team may already have much of this in place for other systems. Your task here is to know what still needs to be in place and who owns getting it there.

## Where you’ll be working[](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/prerequisites)

You administer Claude Enterprise from three places. Knowing which holds what keeps you from fruitlessly hunting for settings. A fourth, Claude Code’s managed settings, belongs to your platform lead (Lesson 6).

- **Organization settings**: most of the controls in this course — groups and roles, connectors, governance, spend, and visibility. You go here to change what a group is allowed to do.
- **Your identity provider (IdP), such as Okta, Microsoft Entra ID, or equivalent: group definitions and membership**, which Claude reads through the identity sync. You go here to change who is in a group.
- **Claude Console:** API keys and developer access, run as a separate organization with its own admin model. You go here to manage API access, which the settings above don’t govern.

A common mix-up is between the first two: if your groups sync, you change membership in your identity provider and permissions in Organization settings.

## Who can do what[](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/prerequisites)

Every member holds a role, one of the four built-in roles (Primary Owner, Owner, Admin, User) or a custom role you define, and every action in your organization settings is gated by them. The exact capabilities that sit with each built-in role shift as the product evolves. See the [Roles and permissions(opens in new tab)](https://support.claude.com/en/articles/9267276-roles-and-permissions) article for the current capability matrix. Lesson 5 covers the full role picture of User, Admin, and custom roles as part of the group design. The admin side matters now, because it determines who can actually enact the decisions this course walks through.

## The prerequisite check[](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/prerequisites)

The first decision that you’ll make is Structure & Identity. This is the decision that requires the most work to change later, so you want to make sure you’re adequately prepared for it. There are six prerequisites you should have in place before you choose a group structure. Four are must-dos: three block group setup outright, and one is your insurance against locking yourself out. The other two can run in parallel.

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium"><strong>Prerequisite</strong></th><th class="border-b border-strong p-sm text-left font-medium"><strong>Why it matters</strong></th><th class="border-b border-strong p-sm text-left font-medium"><strong>Must-do before setup?</strong></th></tr></thead><tbody><tr><td class="border-b p-sm">At least two members are assigned the Owner role directly, not through a group; if you use IdP role mappings, they are in the group mapped to Owner before you save it</td><td class="border-b p-sm">Keeps a misconfigured group sync from locking your own team out of the settings that would fix it</td><td class="border-b p-sm">Yes: your lockout insurance; do it before you configure single sign-on</td></tr><tr><td class="border-b p-sm">Your domain is verified</td><td class="border-b p-sm">Single sign-on can’t be configured until the domain is verified</td><td class="border-b p-sm">Yes: blocks group setup</td></tr><tr><td class="border-b p-sm">The identity provider connection is configured and single sign-on is enforced</td><td class="border-b p-sm">Claude reads groups from your IdP; no connection, no sync</td><td class="border-b p-sm">Yes: blocks group setup</td></tr><tr><td class="border-b p-sm">The provisioning app is set up in your identity provider</td><td class="border-b p-sm">This is the IdP side of the sync; without it, groups don’t push</td><td class="border-b p-sm">Yes: blocks group setup</td></tr><tr><td class="border-b p-sm">You have a naming convention for the Claude groups you’ll create</td><td class="border-b p-sm">Easy to agree on before groups exist; renaming later just needs a resync</td><td class="border-b p-sm">No: can run in parallel</td></tr><tr><td class="border-b p-sm">The billing owner is identified</td><td class="border-b p-sm">Needed for the contract and for the spend decisions (Lessons 9 and 10)</td><td class="border-b p-sm">No: not needed until the spend decisions</td></tr></tbody></table>

## A closer look at lockout insurance and domain claiming[](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/prerequisites)

Lockout insurance deserves a closer look than the table gives it, and so does a setting that comes after the prerequisites: domain claiming.

Regarding lockout insurance, you should give at least two members the Owner role. Without IdP role mappings, assign them directly by name, so a group-sync error can’t take admin access away. With IdP role mappings, put those same people in the group mapped to Owner before you save the mapping. Once mappings are on, a direct assignment alone won’t restore your access; only the Primary Owner, who is never auto-removed, can.

The Primary Owner deserves special attention because it holds actions no other role can perform, and a couple of them come back later in the course. Give each admin the least-powerful role that covers their job, and keep the Primary Owner out of day-to-day admin duty. If the Primary Owner isn’t you, find out now who should hold this role.

Then there’s domain claiming. People at your company may have already been using Claude on a non-Enterprise account that they signed up for using a work email before your organization existed in Claude. Until you claim your domain, those accounts sit outside your organization, as does everything the members do in them. Verifying the domain proves you own it; claiming is the separate step that moves the personal accounts already on your domain into your organization and sends anyone who signs up on it later straight into your organization through single sign-on. Once the claim’s 30-day window closes, no personal accounts remain on the domain. The help center’s [domain-claiming(opens in new tab)](https://support.claude.com/en/articles/14625619-claim-and-migrate-accounts-on-your-domain) and [account-migration(opens in new tab)](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization) articles carry the exact steps.

Domain claiming is optional, and it comes after the prerequisites for a reason: turning it on requires these to be in place first, so that everyone on the domain has a way to sign in once their account moves:

- Your domain is verified
- “Restrict organization creation” is on
- Single sign-on is enforced (not just configured)
- Provisioning is live

“Restrict organization creation” is worth turning on even if you never claim. It becomes available once your domain is verified, and it stops anyone from creating new personal accounts or organizations on it, including Claude Console organizations.

A few callouts to note before you turn claiming on:

- Anyone on the domain who isn’t in your identity provider is locked out once the claim starts, and their personal account is deactivated when the 30-day window closes, so add them to your identity provider before you initiate the claim.
- **It cannot be reversed.**
- Members who already hold a personal account on your domain get a 30-day migration window, starting when you initiate the claim.
- Each of them chooses between bringing their existing conversations and projects into your organization, or starting fresh. Have them [save their work(opens in new tab)](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization) first, because anything that doesn’t move is deleted. If your organization has HIPAA readiness or customer-managed encryption keys turned on, starting fresh is the only option: nothing from a personal account moves over. Either way, custom skills don’t transfer in a personal-account migration, so they should export any they want to keep before migrating. Connected-app authorizations are revoked, so each app is reconnected from their organization account, and any custom connectors re-added there, subject to your organization’s policy; the help center’s [list of what moves(opens in new tab)](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization) has the rest. Anyone who hasn’t chosen when the window closes starts fresh by default.
- The original personal account is deactivated in every case.

Your role here is to make this transition as smooth as possible: forewarn those members before you initiate, so nobody discovers the change only after their old account is gone. Consider sharing the following:

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium"><strong>Message</strong></th><th class="border-b border-strong p-sm text-left font-medium"><strong>What to say</strong></th></tr></thead><tbody><tr><td class="border-b p-sm"><strong>What’s happening</strong></td><td class="border-b p-sm">On [date] we’re bringing accounts on the [company] email domain into the company’s Claude organization. From that date you have a 30-day window to move your account.</td></tr><tr><td class="border-b p-sm"><strong>The choice to make</strong></td><td class="border-b p-sm">Bring your existing conversations and projects into the company’s Claude organization, or start fresh. Either way, <a aria-describedby="_R_2iiv6ncphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization" rel="noopener" target="_blank">save your conversations, projects, files, and custom skills<span class="sr-only" hidden="" id="_R_2iiv6ncphjeq_">(opens in new tab)</span></a> first, because anything that doesn’t move is deleted. Reconnect your apps afterward.</td></tr><tr><td class="border-b p-sm"><strong>The details of the transition</strong></td><td class="border-b p-sm">When the 30-day window closes you start fresh by default, and your current personal account is deactivated.</td></tr><tr><td class="border-b p-sm"><strong>What to expect</strong></td><td class="border-b p-sm">A reminder with your deadline arrives by email and in the product.</td></tr><tr><td class="border-b p-sm"><strong>Questions</strong></td><td class="border-b p-sm">Contact [admin or help channel] for any questions.</td></tr></tbody></table>

In an organization with HIPAA readiness or customer-managed encryption keys turned on, replace “The choice to make” with: “Nothing moves over from your personal account, so save anything you rely on first.”

## Pluto’s prerequisites[](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/prerequisites)

With the prerequisites in place, Pluto chose to turn on domain claiming, and it was the deployment team’s one real hurdle: about forty members, mostly engineers, were already using Claude on Pluto’s email domain (the IT lead sent the notice above two weeks before initiating the claim), and every one of them had moved into Pluto’s organization by the time the 30-day window closed. The identity team verified the domain and connected single sign-on in the first week, the admin roles sit with the IT lead, and the Primary Owner role stays with the CIO, deliberately out of daily use. The identity team also stood up the provisioning app. Two directly assigned Owners and the group naming convention sit with the IT lead, and the billing owner is the CFO’s delegate.

## Set up resources[](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/prerequisites)

These articles cover the groundwork above: SSO, provisioning, the roles matrix, and domain claiming, including what your members with personal accounts will see.

- **[Claim and migrate accounts on your domain(opens in new tab)](https://support.claude.com/en/articles/14625619-claim-and-migrate-accounts-on-your-domain)**: the requirements and steps to claim your domain.
- **[Respond to an Enterprise domain claim on your Claude account(opens in new tab)](https://support.claude.com/en/articles/14625626-respond-to-an-enterprise-domain-claim-on-your-claude-account)**: what your members with personal accounts see, so you can forewarn them.
- **[Move your personal Claude account to a Team or Enterprise organization(opens in new tab)](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization)**: what happens to a member’s skills, connected apps, and history when they migrate.
- **[Roles and permissions(opens in new tab)](https://support.claude.com/en/articles/9267276-roles-and-permissions)**: the current capability matrix for each built-in role.
- **[Set up single sign-on (SSO)(opens in new tab)](https://support.claude.com/en/articles/13132885-set-up-single-sign-on-sso)**: verifying your domain and configuring SSO, which you must enforce, not just configure, before you claim your domain.
- **[Set up JIT or SCIM provisioning(opens in new tab)](https://support.claude.com/en/articles/13133195-set-up-jit-or-scim-provisioning)**: the provisioning that has to be live so everyone on your domain has a way in.

## Lesson activity[](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/prerequisites)

The interactive widget below tracks the six prerequisites: mark each in place or not yet, and copy the result into your companion.

Exercise: mark each of six Claude Enterprise deployment prerequisites as in place or not yet, then read a live verdict on readiness. Teaches which prerequisites must-do before group setup versus which can run in parallel.

**Mark each prerequisite** in place or not yet. Four are must-dos before you set up groups; the other two can run in parallel.

At least two Owners assigned directly by name (with IdP role mappings: in the group mapped to Owner)

Your lockout insurance: a bad group sync can’t lock your team out of the settings that fix it.

In placeNot yet

Domain verified

Single sign-on can’t be configured until the domain is verified.

In placeNot yet

Identity provider connection configured and single sign-on enforced

Claude reads groups from your IdP; no connection, no sync.

In placeNot yet

Provisioning app set up in your identity provider

The IdP side of the sync; without it, groups don’t push.

In placeNot yet

Naming convention for your Claude groups

Easy to agree before groups exist; renaming later just needs a resync.

In placeNot yet

Billing owner identified

Needed for the contract and the spend decisions, not for structure.

In placeNot yet

Mark the four must-dos to read the verdict.Copy for your companion

Run down the six prerequisites and, for each, answer two questions: What is its current status, and who at your company owns getting it done? Any hard block that isn’t in place, and any prerequisite with no owner, must be resolved before you begin deciding settings.

→ Record this in the work-along companion, section Lesson 3.

## Downloads

- 

  ### Work-along companion (Word)

  The editable Word version of the rollout plan you fill in lesson by lesson.

  [Download](https://academy.claude.com/assets/v1/work-along-companion-l928pjew.docx)
- 

  ### Work-along companion (PDF)

  The same rollout plan as a fillable PDF.

  [Download](https://academy.claude.com/assets/v1/work-along-companion-cmpk7hqr.pdf)

## What’s next[](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/prerequisites)

In the next module, you will decide how many Claude Enterprise organizations you run, and design your groups.

Was this helpful?
