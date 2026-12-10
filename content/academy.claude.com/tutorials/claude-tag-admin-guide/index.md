# Claude Tag admin guide

Pair your Slack workspace with Claude Tag and decide what systems it can access. This tutorial walks you through the setup flow, covers post-launch oversight, and links to the full documentation for each step.

25 minClaude Tag

![](https://academy.claude.com/assets/v1/thumbnail.dark-hq618sar.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-hq618sar.png)

Claude Tag is Claude working in your team's Slack channels, with its own accounts in your tools. People tag Claude the way they'd tag a colleague, and Claude Tag picks up the work and follows through in the thread. Hand it standing work and it runs on its own: a Monday-morning routine posts its report before anyone opens Slack. Out of the box, anyone in your Slack workspace can tag Claude, whether or not they have a Claude account, and Claude Tag answers using your team's connected tools, from Google Drive to BigQuery to GitHub. By the end of this guide you'll have paired the workspace, decided who can use Claude Tag, connected its tools, capped its spending, and planned the rollout.

## 1. Before you start[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

You will need:

- **A Team or Enterprise plan:** individual plans and third-party deployments don't qualify ([the prerequisites(opens in new tab)](https://claude.com/docs/claude-tag/admins/setup-overview) cover what to do if you don't have one).
- **An Owner (or Primary Owner) in the Claude organization that will hold the pairing:** pairing is Owner-only, and so are access bundles unless you're on Enterprise, where a Claude Tag admin (a member whose custom role has the `Claude Tag Admin` permission) can manage them and a channel manager can create one for their assigned channel (section 4). Owner status in another Claude organization does not apply.
- **A Slack workspace admin:** installs the app and generates the pairing code. On Enterprise Grid, a Grid org admin also qualifies. The code is single-use and expires 15 minutes after generation, so coordinate to be online at the same time. This person can be the same as the Owner.
- **A funded usage balance:** on a Team plan, Claude Tag won't answer in channels until your organization's usage balance is funded. How channel work bills, and the card-billed vs. invoiced difference, is in [Set a spend limit(opens in new tab)](https://claude.com/docs/claude-tag/admins/set-spend-limit).
- **An IP allowlist entry, filed early:** if a connected service restricts by source IP, add Anthropic's published egress range now; enterprise allowlist changes can take days, and every connected service must be reachable from the internet ([network requirements(opens in new tab)](https://claude.com/docs/claude-tag/admins/network-requirements) has the range).
- **A Claude organization without Zero Data Retention (ZDR), customer-managed encryption keys (CMEK), or Anthropic's HIPAA configuration for Claude Code and Cowork in local mode:** none of these permits Claude Tag. If other Claude products need them, ask your account team about a separate Claude organization to hold the Slack pairing.
- **On an Enterprise plan, `Enable Claude Tag` on:** launching Claude Tag (section 3) turns on this switch, at the top of the Claude Tag admin page (`Enable Claude Tag for your organization` on the earlier admin page). While it's off, every mention and direct message (DM) gets a reply that Claude Tag has been turned off for your organization. An Owner can turn it on. Where the Claude Tag docs mention `Enable Claude Tag in Slack` at the top of the Claude Tag admin page, they mean this switch, not the one with that name on the Slack page (section 4).
- **One Claude organization to hold the pairing:** a Slack workspace (or Enterprise Grid) pairs with one Claude organization at a time. If your company has multiple organizations, determine which one holds the pairing before you connect.

### The six decisions you own[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

1. **Where Claude Tag lives:** the paired workspace and which channels it works in (sections 3–4).
2. **Who steers it:** Owners hold the admin controls (on Enterprise, they can share most of them through a custom role); channel members shape their own channel from within it (sections 4–5).
3. **What it can touch:** repositories, credentials, connections, and plugins, organized into access bundles and scoped to different levels (section 4).
4. **How it behaves:** ambient or mention-only, set with the `How Claude participates` choice on each channel's `Configure` page, plus written instructions (section 5).
5. **What it remembers:** channel and workspace memory that you can open, edit, and delete (section 5).
6. **What it costs:** a monthly ceiling for the organization and a limit per channel (section 6).

When a question about Claude Tag comes up later, start by working out which of the six it touches.

## 2. The map: five surfaces, three scopes[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

Claude Tag's settings are spread across several pages in claude.ai and Slack, each controlling a different type of configuration.

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">Surface</th><th class="border-b border-strong p-sm text-left font-medium">Who changes it</th><th class="border-b border-strong p-sm text-left font-medium">What it controls</th></tr></thead><tbody><tr><td class="border-b p-sm">The Claude Tag admin page, under Organization settings › Products</td><td class="border-b p-sm">An Owner (on Enterprise, a Claude Tag admin can manage most of it; section 4)</td><td class="border-b p-sm">Access, custom instructions, the default model, and where Claude Tag may operate, per scope, plus each channel's <code class="cds-inline-code">How Claude participates</code> choice</td></tr><tr><td class="border-b p-sm">The Usage page, under Organization settings › Usage</td><td class="border-b p-sm">An Owner or Admin</td><td class="border-b p-sm">The organization spend limit, per-channel limits, and the per-channel spend breakdown</td></tr><tr><td class="border-b p-sm">The <code class="cds-inline-code">Configure</code> link, in the footer of Claude's replies in Slack (Grid-shared channels have no <code class="cds-inline-code">Configure</code> link)</td><td class="border-b p-sm">Channel members in your Claude organization</td><td class="border-b p-sm">That one channel's <code class="cds-inline-code">How Claude participates</code> choice, its instructions, and its plugins (an Owner or a Claude Tag admin can block member edits to this page)</td></tr><tr><td class="border-b p-sm"><a aria-describedby="_R_2p0jfcphiuq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://claude.ai/customize/connectors/yours" rel="noopener" target="_blank">Personal connectors<span class="sr-only" hidden="" id="_R_2p0jfcphiuq_">(opens in new tab)</span></a> on claude.ai</td><td class="border-b p-sm">Each user</td><td class="border-b p-sm">Which of their own tools apply in their one-to-one direct messages with Claude Tag and, after they allow it, for their own tasks in a channel or group DM</td></tr><tr><td class="border-b p-sm">The Analytics page, under Analytics › Claude Tag</td><td class="border-b p-sm">Anyone who can view the Analytics dashboard</td><td class="border-b p-sm">Read-only: spend to date and projected, spend by channel, and spend by kind of work</td></tr></tbody></table>

Channel memory and individual routines aren't created on a settings page: you shape both by talking to Claude Tag in the channel. An Owner can review both (memory files from the `⋯` menu on a workspace's or channel's page, section 5; routines from the Activity page's Scheduled work tab, section 7). The [settings map(opens in new tab)](https://claude.com/docs/claude-tag/concepts/settings-map) is the one-page reference.

### Access is granted in scopes, and scopes inherit downward[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

Access is packaged into access bundles: named sets of connections, repository grants, domains, plugins, and instructions. Bundles attach to scopes. There are three scopes:

1. **The Slack page:** the organization-wide root that every channel gets.
2. **A workspace:** everything Claude Tag does in that paired workspace.
3. **A single channel:** just that one room.

Scopes stack downward, so a channel sees the union of everything above it plus its own:

1. **Narrower scopes only ever add:** detaching a channel's bundle removes only that channel's additions; the workspace's and the Slack page's bundles still apply there.
2. **Same host, two credentials, the narrowest scope supplies the credential:** channel beats workspace beats the Slack page, with no fallback. If the winning credential returns a 401 or 403, Claude Tag does not quietly retry with the next one.
3. **Custom instructions concatenate top-down:** Slack first, then workspace, then channel. A channel's instructions add to what's set above it.
4. **A thread keeps what it started with:** a running thread keeps the skills, plugins, and custom instructions it began with, while connections and domain rules apply on every request, so a connection added mid-thread works if you name the service. After any configuration change, test from a new top-level thread.



**A bundle on a public channel is open to everyone who joins:** in most workspaces anyone can join a public channel, so the channel's join policy becomes the effective access control. Keep elevated credentials on private-channel scopes. Check who's in a private channel too: one shared with another company through Slack Connect, or one you've opened to guests, includes people outside your organization (see Guests and Slack Connect in section 4). See [per-channel access(opens in new tab)](https://claude.com/docs/claude-tag/admins/attach-to-scope).

## 3. Get live: the setup flow, screen by screen[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

Aside from two moments in Slack itself (installing the app and sending the connect message) and, if you connect GitHub, installing the Claude GitHub App, every setup step runs on one page: claude.ai's Organization settings › Products › Claude Tag (claude.ai/admin-settings). Your pairing is saved if you leave, but your choices on the Launch step aren't.



**Varies by org:** Connect GitHub and Buy usage credits appear only for some organizations, and without Buy usage credits, Launch carries the spend-limit picker. See the [setup steps(opens in new tab)](https://claude.com/docs/claude-tag/admins/setup-overview).

### Step 1. Pair your Slack workspace[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

Pairing takes one code. It links your Claude organization to Slack, and Claude Tag joins the workspace like a new member with its own profile.

1. **Add the Claude app to Slack** from the Slack Marketplace. A Slack workspace admin does this.
2. **Invite Claude and send `@Claude connect`:** in a channel with no guests that belongs only to this workspace, run `/invite @Claude` (Claude posts a short welcome), then send `@Claude connect` as a new message with no other text. Claude Tag can decline to reply in guest channels. Claude replies with a one-time pairing code that only you can see.
3. **Paste the pairing code** into the `Paste the pairing code` field on this screen; `Connected to` and your workspace name appear when it's accepted.
4. **Click `Pair workspace`.**

#### Where Claude Tag can reply

Pairing covers the whole workspace: after launch, people can tag Claude Tag in any channel it has joined. It joins the public channels you select at launch, if the Launch step lists any; after that, members bring it in one channel at a time, and it joins on its own only where an admin has set an auto-join channel-name rule (section 4). To keep it to channels you choose, for a pilot for example, see [Limit Claude Tag to specific channels(opens in new tab)](https://claude.com/docs/claude-tag/admins/restrict-access). How members add it, and how those joins appear in Slack's audit log, is covered in [What the Claude Slack app can access(opens in new tab)](https://claude.com/docs/claude-tag/admins/for-slack-admins).

Illustration: the pairing step of the Claude Tag setup flow, where an Owner pastes the one-time pairing code from Slack.

claude.ai/admin-settings/claude-tag

←Back to app

▦Meridian▾

Organization settings

Notifications

Organization and access

Billing

Usage

Data and privacy

Capabilities

Git providers

People

Members

Groups

Roles

Products

Claude Code

Claude Tag

Activity

Plugins

Plugins & skills

Connectors

Directory

Personal settings

← Overview

1Pair your Slack workspace

2Connect GitHub

3Buy usage credits

4Launch Claude Tag

#

Pair your Slack workspace

This links your organization’s Claude account to Slack. Claude will join Slack like a new member with its own profile.

1

Add the Claude app to Slack

2

Send this message in any channel

@Claude connect

3

Paste the pairing code

workspace\_a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6

Pair workspace

*The console shown is an illustration of a fictional company; all names and numbers are invented.*

#### What access pairing grants

Pairing grants Claude Tag no one's existing access. It takes nothing from:

- The Slack admin who installs the app
- The Owner who redeems the code
- Any workspace member's connected tools

It creates a new participant in Slack, tied to your Claude organization, and that participant has no access to your external systems until an Owner (or, on Enterprise, a Claude Tag admin or a channel manager) adds connections. A member's own connectors are separate: they can serve that member's own requests once the member allows it (see Connections and connectors, below).

#### Pairing on Enterprise Grid

On Slack Enterprise Grid, when a Slack Org Owner or Org Admin sends `@Claude connect`, the reply carries two codes: `workspace_…` pairs one workspace, and `enterprise_…` pairs the whole grid. One-to-one DMs work only for people whose home workspace is paired, so pair the grid if they should work for everyone. [The pairing steps in the setup docs(opens in new tab)](https://claude.com/docs/claude-tag/admins/setup-overview) cover both codes and have the complete walkthrough.

### After launch: Claude Tag's first tools[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

Setup doesn't ask for your other tools: you give Claude Tag access to them after launch ([Give Claude access to your tools(opens in new tab)](https://claude.com/docs/claude-tag/admins/setup-overview)). In those tools, Claude Tag works with its own account, so it acts as itself, not as you.

#### Connections and connectors

**A connection is Claude Tag's; a connector is yours.** The tools you connect on the Claude Tag admin page become connections: Claude Tag's own sign-ins, shared by the workspace or a channel, recording every action under Claude Tag's name for audit and revocation. A connector is a tool on your own claude.ai account, listed under [your connectors(opens in new tab)](https://claude.ai/customize/connectors/yours): private to you, and used in your one-to-one direct messages with Claude Tag.

Claude Tag can also offer to use your connectors for a task you asked for in a channel or group DM, after you allow it, and never for anyone else's request. The boundary otherwise runs both ways: your connectors don't do the channel's shared work, and a channel's connections don't follow anyone into a DM.

### Step 2. Connect GitHub, then choose repositories[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

If your GitHub organization doesn't yet have the [Claude GitHub App(opens in new tab)](https://claude.com/docs/claude-tag/admins/configure-github), this step appears, and an owner of your GitHub organization installs it here ([the setup docs(opens in new tab)](https://claude.com/docs/claude-tag/admins/setup-overview)).

#### Choose repositories

Once the app is installed, you land on the repository picker: one row per GitHub organization, with options to connect all or pick specific ones. These grants attach to the workspace you just paired and apply to every channel Claude Tag works in there; on an Enterprise Grid organization-wide pairing they apply across the whole organization instead.

Treat the picker's grants as a floor: a bundle bound to a workspace or channel adds repositories on top, and narrower scopes only ever add. The real ceiling is upstream of any bundle, in the Claude GitHub App installation's repository selection on github.com.

You can skip this step and grant repositories from the admin page later. See [granting repository access(opens in new tab)](https://claude.com/docs/claude-tag/admins/configure-github).

### After launch: create accounts for Claude Tag's other tools[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

Claude Tag needs its own account in a tool before it can do the channel's shared work there. A member's own connector to that tool can still serve their requests once they allow it. The account is usually an email address Claude Tag can be invited with; some tools that do not support email accounts offer service accounts instead, which serve the same purpose.

#### Create the account and paste its keys

The work is four sub-steps:

1. Create an email address for Claude Tag.
2. Invite it to each tool the way you'd invite a new hire (scoped to only what it needs).
3. Create an API key as Claude Tag in each tool.
4. On the Claude Tag page, under `Claude’s access`, select the `Claude’s connectors` tab, which lists Claude Tag's connections, and add each key. A service's first key is on in every channel once you save it, so read [where a new connection applies(opens in new tab)](https://claude.com/docs/claude-tag/admins/add-connections) first.

[The setup docs(opens in new tab)](https://claude.com/docs/claude-tag/admins/setup-overview) detail each sub-step; work one tool end to end before starting the next.

#### Limit what each account can reach

For the recommended account pattern per service type, and how to limit each account to only the folders, projects, or spaces Claude Tag should reach, see [creating a dedicated account per service(opens in new tab)](https://claude.com/docs/claude-tag/admins/add-connections); the [per-service connection guides(opens in new tab)](https://claude.com/docs/claude-tag/admins/connections/overview) have the exact credential fields and allowed-website values per tool.

### Step 3. Buy usage credits[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

Claude Tag runs on usage credits: its channel messages and tool actions draw from your organization's usage balance.

**Load the credits on this setup screen:**

1. Type an amount ($5 or more).
2. Confirm the total.
3. `Buy now` charges your saved card.

You can skip and fund later from the Usage page, but Claude Tag stays silent in channels until the balance is funded. See [Set a spend limit(opens in new tab)](https://claude.com/docs/claude-tag/admins/set-spend-limit).



**Varies by org:** invoiced organizations, organizations billing in a currency other than US dollars, and organizations with credits already loaded do not see this step. Instead, the Launch screen shows a monthly spend-limit picker ([the setup docs(opens in new tab)](https://claude.com/docs/claude-tag/admins/setup-overview) list the options); "Unlimited" is a choice you'd have to make on purpose.

### Step 4. Launch Claude Tag[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

If the step lists public channels, select at least one; `Launch Claude Tag` stays unavailable until you do. One more decision, unless you paired a whole Enterprise Grid: the `Let members know they can now tag Claude` toggle, which has Claude Tag DM each member to say it's available. Those messages do not count toward billing. The toggle is on by default; turn it off until your pilot channel is running well and you want wider adoption.

**Then press `Launch Claude Tag`.**

## 4. Access and identity[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

After launch, come back to the Claude Tag page (claude.ai's Organization settings › Products › Claude Tag). It's your control room:

- The enable switch for the organization
- The `Who can tag Claude` row, whose `Edit` lets you choose who may use Claude Tag
- The `Direct messages` row, whose `Edit` opens the `Allow direct messages` toggle
- The included-usage meter if you started on a promotion
- Below them, `Claude’s access`, whose `Channels` tab has a page for Slack and for each workspace and channel

### One setting decides who may use Claude Tag[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

**On the Claude Tag page, click `Edit` on the `Who can tag Claude` row, choose an option, and click `Save`.** The setting decides who can use Claude Tag, and it applies to channels and direct messages alike:

- **`Anyone in your connected Slack workspaces` (the default):** anyone in the workspace can use Claude Tag in channels, whether or not they have a Claude account, and so can the other company's people in a Slack Connect channel where it answers. Someone who hasn't connected a Claude account, other than a Slack guest, can also DM Claude Tag one-to-one for a limited time on your organization's bill (section 6); after that, Claude Tag asks them to connect one, and their one-to-one DMs then run on that account (the identity model below). In a group DM they can ask without connecting one, and the per-person limits in section 6 don't apply.
- **`Only members of your organization` on a Team plan, `Only roles with Claude Tag access` on Enterprise:** only Slack users who have connected a Claude account in your organization can use Claude Tag. On Enterprise, their role must also grant Claude Tag access. On a Team plan, people from another company can sometimes still use it in a Slack Connect channel. To stop Claude Tag answering there, set `How should Claude work in channels with guests` to `Restrict`.

On Enterprise, every built-in role already grants the `Claude Tag in Slack` capability, so in an organization with no custom roles, choosing `Only roles with Claude Tag access` simply limits Claude Tag to your organization's members. To narrow further, create a custom role that grants or withholds the capability; see [restrict by role on Enterprise(opens in new tab)](https://claude.com/docs/claude-tag/admins/restrict-access).

The Slack page's `Advanced` tab, under `Access`, has a `Who can tag Claude` row too, and its `Edit` takes you to the setting on the Claude Tag page. If your organization sits under a parent enterprise organization, that `Access` group also offers `Restrict to your verified domains`. Each connected workspace has a `Disconnect` under `Connected workspaces` on the Slack page's `General` tab. Disconnecting starts deleting that workspace's Claude Tag data right away (your access bundles stay), so read [disconnect a workspace(opens in new tab)](https://claude.com/docs/claude-tag/admins/workspaces) before you use it. See [restricting who can use Claude Tag(opens in new tab)](https://claude.com/docs/claude-tag/admins/restrict-access).

### Three settings that are easy to mix up[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">#</th><th class="border-b border-strong p-sm text-left font-medium">Setting</th><th class="border-b border-strong p-sm text-left font-medium">What it controls</th><th class="border-b border-strong p-sm text-left font-medium">Where you set it</th></tr></thead><tbody><tr><td class="border-b p-sm">1</td><td class="border-b p-sm">Who can invoke it</td><td class="border-b p-sm">Which people can address Claude Tag at all</td><td class="border-b p-sm">The <code class="cds-inline-code">Who can tag Claude</code> row on the Claude Tag page (above)</td></tr><tr><td class="border-b p-sm">2</td><td class="border-b p-sm">Where it answers</td><td class="border-b p-sm">Which channels and workspaces respond</td><td class="border-b p-sm">Each scope's enable switch (<code class="cds-inline-code">Enable Claude Tag in Slack</code> on the Slack page, <code class="cds-inline-code">Enable Claude Tag in this workspace</code>, or <code class="cds-inline-code">Enable Claude Tag in this channel</code>); its <code class="cds-inline-code">Claude Tag version</code> under <code class="cds-inline-code">Advanced</code>: New or Inherit (use the parent scope's value); a scope still on Legacy, the earlier per-user Claude in Slack, answers in channels only with a retirement notice (see below); in channels with guests or Slack Connect channels, also <code class="cds-inline-code">How should Claude work in channels with guests</code> (Guests and Slack Connect, below)</td></tr><tr><td class="border-b p-sm">3</td><td class="border-b p-sm">What it can touch</td><td class="border-b p-sm">Credentials and repositories</td><td class="border-b p-sm">Access bundles bound to scopes, the only one of the three that controls credentials</td></tr></tbody></table>

#### Scope switches and Inherit

Turning a scope's switch off stops Claude Tag there; a workspace or channel with its own On setting stays on even when the scope above it is off. On the Enterprise plan, launching setup for a single workspace turns that workspace's own switch on.

To make a scope follow the one above it again, set its `Claude Tag version` under `Advanced` back to `Inherit` while its switch is on, or use the `Use inherited setting` link under its switch (an "Inherited: On" or "Inherited: Off" byline there shows what the scope above passes down until you set the switch yourself).

On the Team plan you usually see a single `Enable Claude Tag in Slack` switch on the Slack page (`Enable Claude Tag` on Default Slack on the earlier admin page) and no per-scope switches (see [the exceptions(opens in new tab)](https://claude.com/docs/claude-tag/admins/workspaces)); it turns Claude Tag on or off in the channels of every connected workspace at once.

#### Guests and Slack Connect

Claude Tag is off in any channel that includes a Slack guest unless the scope's `How should Claude work in channels with guests` is set to `Channel only` or `Full access`. Under `Channel only` and `Full access` alike, guests can read what Claude Tag posts there. Under `Channel only`, treat the channel's own instructions, and those in any bundle attached directly to it, as visible to them; under `Full access`, treat everything the scope inherits as visible too.

The same setting decides whether Claude Tag answers in Slack Connect channels, the ones your workspace shares with another company, so a scope you've opened to guests also answers in its Slack Connect channels. Under `Restrict`, the default, it stays silent there. Under `Channel only` or `Full access`, it answers, but with limited access either way: no memory, skills, repositories, or workspace search, and nothing inherited from the workspace or the organization except a bundle attached specifically for Slack Connect channels.

Where it answers, treat the channel's instructions and everything Claude Tag can use there as available to the other company: their people can read its replies and, unless you're on an Enterprise plan and have set `Who can tag Claude` to `Only roles with Claude Tag access`, ask it for help with its connectors there. Before you turn it on in a Slack Connect channel, or share a channel where it's already on, check the bundles listed on the channel's page and remove the channel from any bundle you don't want used there. For exactly what it can use there, which bundles apply and when it still won't answer, see [Slack Connect channels(opens in new tab)](https://claude.com/docs/claude-tag/admins/restrict-access).

#### Grid-shared channels

Claude Tag answers in a channel shared across your Enterprise Grid's workspaces only when every one of them is paired to your Claude organization, and even then with just the Slack page's settings (workspace and channel bundles, instructions, and memory don't reach it). See [grid-shared channels(opens in new tab)](https://claude.com/docs/claude-tag/admins/restrict-access) for the guest check, the refusal cases, and why there is no per-channel override.

#### The Legacy version

Legacy is the earlier Claude in Slack; skip this if your organization never used it. Legacy no longer answers in the channels of a paired workspace, and you can't switch a scope to it. One-to-one direct messages aren't affected, but Claude Tag doesn't answer group DMs in a workspace still set to Legacy.

A channel still set to Legacy, directly or by inheriting it, answers a mention only with a notice that the legacy bot is retired. To bring Claude Tag back there, set `Claude Tag version` to `New` on the channel, or on the scope it inherits from: its workspace, or the Slack page (Default Slack access on the earlier admin page). See [migrating from the earlier Claude in Slack(opens in new tab)](https://claude.com/docs/claude-tag/admins/migrate-from-earlier).

### Claude's access: pick a scope, read its access[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

Under `Claude’s access`, the `Channels` tab lists your scopes, and each scope has a page of its own.

#### The Channels tab: your scopes

- **The Slack page:** at the top is `Slack`, the organization-wide root. Each paired workspace sits under it with its channels underneath.
- **Channels appear automatically:** whenever Claude Tag is added to a channel in Slack, that channel shows up here as a scope under its workspace, with nothing to create on this page. The search field finds one by channel name or ID.
- **Add the rest yourself:** a public channel Claude Tag isn't in yet can get its page early, from `Channels Claude isn’t in` in the search results; [attach to a channel(opens in new tab)](https://claude.com/docs/claude-tag/admins/attach-to-scope) covers the private-channel caveat.

#### A scope's page

Each scope's page has a `General` tab, with the enable switch and the instructions, and an `Advanced` tab (below). A workspace's or channel's `General` tab also holds `Model`, and a channel's holds `How Claude participates` too:

- **Model:** the model new sessions start on, drawn from the models your organization allows for Claude Code. A scope without its own setting inherits its parent's. For the whole organization, the setting is the `Model` row on the main Claude Tag page.
- **How Claude participates** (a per-channel setting; workspaces and the organization have no such choice): `Respond automatically` by default; pick `Only when @-mentioned` and Claude Tag replies in that channel only when mentioned. Channel members can also change this by asking Claude Tag in Slack, unless `Channel member edits` is set to `Block`.

Each page's `Claude’s access` table lists every connection (shown as a connector), plugin, skill, repository, and bundle that reaches the scope, with an `Inheritance` column saying where each comes from. These are Claude Tag's own connections, not anyone's personal connectors (section 3's boundary). `Add` gives the scope a single item without a bundle, and [check or remove what a place has(opens in new tab)](https://claude.com/docs/claude-tag/admins/attach-to-scope) covers removing each item.

#### Reading a scope's access

A channel's `Claude’s access` table is the resolved answer: every connection and repository this channel ends up with after the channel's bundles, the workspace's, and the root's are unioned together, each labeled with where it came from. When someone asks "Can Claude reach Datadog from this channel?", open the channel's page and read its table instead of reasoning about inheritance. It covers the channel's shared work; a member's own connectors aren't listed there.

Which credential acts on a host is rule-governed: Claude Tag uses the narrowest scope's credential, with no fallback to a broader one. Keep the map just as legible within a scope by binding one credential per host per scope; then the table reads one-to-one, for you and for any security review.

Illustration: a Slack channel's settings page, showing its General tab and Claude's access table, which lists a bundle's contents and individually added items with their type and where each comes from. It teaches that this table is a resolved view to read directly, not a result to reason out from inheritance rules.

claude.ai/admin-settings/claude-tag/channels/cagt\_01Mx7Qd2Rk9WpTz4NbVhJs8Y

←Back to app

▦Meridian▾

Organization settings

Notifications

Organization and access

Billing

Usage

Data and privacy

Capabilities

Git providers

People

Members

Groups

Roles

Products

Claude Code

Claude Tag

Activity

Plugins

Plugins & skills

Connectors

Directory

Personal settings

← Back to Claude Tag

#eng-platform

Add managers⋯

General

Advanced

Enable Claude Tag in this channel

When off, Claude won’t respond to @-mentions here. Direct messages aren’t affected.

Inherited: On

How Claude participates

Channel members can also change this by asking Claude in Slack.

Only when @-mentioned

Respond automatically

Model

Uses Opus (latest) from Slack

Inherit▾

Channel instructions

Deploys happen via meridian/deploy-tools, never by hand. Open PRs against develop.

Claude’s access

⌕Search

TypeAll▾

+ Add

NameTypeInheritance

▾PPlatform team tools

BundleAdded here

DDatadog

Connector

PPagerDuty

Connector

Incident runbooks

Plugin

meridian/deploy-tools

Repository

Release notes

SkillAdded here⋯

meridian/platform

RepositoryInherited from Meridian Engineering

GGitHub

ConnectorInherited from Slack

*The console shown is an illustration of a fictional company; all names and numbers are invented.*

### The rest of a scope's settings live under Advanced[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

A scope's `Advanced` tab holds `Claude Tag version`: New, plus Inherit on workspaces and channels (a scope can no longer be switched to Legacy; see The Legacy version, above). Other `Advanced` settings include:

- **Auto mode allow rules:** plain-sentence rules that pre-approve actions Claude Tag's permission checker would otherwise flag or stop. Rules inherit downward, so keep each one narrow ([auto mode allow rules(opens in new tab)](https://claude.com/docs/claude-tag/admins/customize) has the form and an example).
- **Environment:** the cloud environment the scope's sessions run in, which sets their network access level (see Credentials never reach the sandbox, below).
- **Channel name rules:** two pattern lists on the Slack page and each workspace's page: blocked channel patterns keep Claude Tag out of channels whose names match, and auto-join channel patterns add it to new public ones.
- **How should Claude work in channels with guests:** three values. `Restrict`, the default, means Claude Tag doesn't reply wherever a guest is present; `Channel only` lets it answer with only what's set directly on the channel (its own instructions and connections, plus any bundle attached directly to it; treat those as in use while guests are present, and check the channel's bundles before you open it to guests), with nothing inherited from the workspace or the organization, no memory or skills, and the standard environment in place of the scope's own ([how Channel only works(opens in new tab)](https://claude.com/docs/claude-tag/admins/restrict-access) has the full exclusion list); `Full access` lets Claude Tag use everything the scope gives it. Even on `Full access`, workspace search is unavailable while a guest is present, and `Channel only` takes effect only on scopes set to `New`. This setting also decides whether Claude Tag answers in Slack Connect channels, with limited access (see Guests and Slack Connect, above).
- **Channel member edits:** whether channel members can edit this channel's settings from the `Configure` link in Slack. `Block` on a workspace's page or the Slack page makes the whole `Configure` page read-only for members across every channel beneath it, and Claude Tag declines to change `How Claude participates` when anyone asks in Slack (section 5 has the details). A channel manager (on Enterprise, someone an Owner or a Claude Tag admin has delegated that channel's setup to) can still edit the instructions and the default model, and change `How Claude participates`, regardless of this setting.

Several of these offer Inherit, which follows the scope above. Environment's picker shows `Organization default` when unset even if sessions run on an environment set on the workspace or the Slack page (see [which environment a channel's sessions use(opens in new tab)](https://claude.com/docs/claude-tag/admins/customize)), so check those too when one channel behaves differently from its siblings. See [which settings admins control(opens in new tab)](https://claude.com/docs/claude-tag/admins/customize).

### Inside a bundle, and who can edit what[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

**Click a bundle to open it.** Its page has:

1. **What's in it:** the connections (listed as connectors), repositories, domains, and plugins the bundle carries, each added with `Add`; pick a service, or use `Custom connector` for anything with an API. A connection's `Edit` can narrow what it may do by HTTP method and path ([add a connection(opens in new tab)](https://claude.com/docs/claude-tag/admins/add-connections)). A domain lets a host through with no credential attached. A domain entry takes the host, plus a port when the service isn't on 443, and allows only read requests until you [change its methods(opens in new tab)](https://claude.com/docs/claude-tag/admins/add-connections).
2. **Where it applies:** every place the bundle reaches.
3. **Instructions:** text that rides along wherever the bundle applies.

**Check `Where it applies` before you edit a shared bundle.**

#### Who can do what

The built-in Admin role in your Claude organization can't do any of these:

- Pair a workspace
- Manage access bundles
- Open the Activity page or memory files

Those need an Owner (on Enterprise, a Claude Tag admin can also manage access bundles; see below). Spend limits are the exception: an Owner or Admin can set those on the Usage page. On Enterprise, an Owner can delegate in two ways: a Claude Tag admin can administer most of Claude Tag, and a channel manager takes on the setup of the channels assigned to them (both below). [Delegate Claude Tag administration(opens in new tab)](https://claude.com/docs/claude-tag/admins/restrict-access) has the steps for giving a member the `Claude Tag Admin` permission, including the permissions to add for someone who is an Admin today, because changing their role to Custom takes them off the built-in Admin role.

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">Who</th><th class="border-b border-strong p-sm text-left font-medium">What they can do</th></tr></thead><tbody><tr><td class="border-b p-sm">A Claude Tag admin (Enterprise)</td><td class="border-b p-sm">Most of the Claude Tag admin page: access bundles (create, edit, and attach to the organization, a workspace, or a channel); workspace and channel settings, such as instructions and the default model; the switches that turn Claude Tag on or off for every channel, a workspace, or a channel; a channel's <code class="cds-inline-code">Managed by</code> setting (on the <code class="cds-inline-code">Admin</code> tab of its <code class="cds-inline-code">Configure</code> page), which lets other channels write its instructions; channel managers, if the admin's role also sets <code class="cds-inline-code">Identity &amp; Access</code> to <code class="cds-inline-code">Can manage</code>; and a scope's guest setting, to <code class="cds-inline-code">Restrict</code> or <code class="cds-inline-code">Channel only</code></td></tr><tr><td class="border-b p-sm">A channel manager (Enterprise)</td><td class="border-b p-sm">Create a bundle for an assigned channel and edit that bundle's connections and plugins (not its repositories, domains, or instructions), plus the channel's own instructions and default model, and, from the channel's <code class="cds-inline-code">Configure</code> page, repositories their own GitHub account is an admin of; organization and workspace settings are read-only for them, and they can't pair a workspace</td></tr><tr><td class="border-b p-sm">Channel members</td><td class="border-b p-sm">Work from inside the channel: memory, routines, the <code class="cds-inline-code">Configure</code> page</td></tr></tbody></table>

Even on Enterprise, these stay Owner-only: the switch at the top of the Claude Tag page that turns Claude Tag on or off for the whole organization, `Allow direct messages`, `Who can tag Claude`, pairing or disconnecting workspaces, channel name rules and the bundles on them, `Channels Claude can search`, and `Full access` or `Inherit` for guests.

The full table is in the docs; see [permissions by role(opens in new tab)](https://claude.com/docs/claude-tag/admins/restrict-access).

### The identity model: Claude Tag acts as itself by default[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

In a channel, Claude Tag acts with its own service accounts:

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">Where</th><th class="border-b border-strong p-sm text-left font-medium">Claude Tag's account</th></tr></thead><tbody><tr><td class="border-b p-sm">In Slack</td><td class="border-b p-sm">The Claude app</td></tr><tr><td class="border-b p-sm">On code</td><td class="border-b p-sm">The Claude GitHub App</td></tr><tr><td class="border-b p-sm">In every other tool</td><td class="border-b p-sm">The service account you provisioned</td></tr></tbody></table>

Claude Tag doesn't use the requester's own access for a channel's shared work. Two things follow: every action taken through the channel's connections is attributable to Claude Tag, which makes audit clean; and least privilege becomes a decision you make when you connect each tool. Three points to carry into that decision:

- **Its own accounts:** the channel's own connections give everyone in it the same capability, so the shared work doesn't change based on who asked. (A member's own connectors can additionally serve that member's own task, with their approval.)
- **Grant read broadly, write narrowly:** read-only connections across the tools your teams work in are a sound day-one default. Add write access per team's bundle, only where you want Claude Tag changing things, and revisit as it earns trust.
- **Keep a human as the approver:** pull requests Claude Tag opens are authored by the Claude GitHub App, so required-review branch protection still demands a human approval. But it no longer keeps the asker from approving their own request, because GitHub blocks only the PR's author (under Legacy, the asker was the author). To make sure a second person reviews Claude Tag's work, require two approving reviews in the branch protection rule, and dismiss stale approvals on new commits.

**Direct messages are the exception.** A one-to-one DM has no channel to scope it to, so for someone who has connected a Claude account it runs on that account, with their personal connectors, billed to their seat, and attributed to them, except for pull requests: the Claude GitHub App authors those from DMs too, though it can only reach repositories connected on that user's own account. Someone who hasn't connected a Claude account, other than a Slack guest, can also DM Claude Tag one-to-one for a limited time, on your organization's bill (section 6). That DM runs as Claude Tag itself, with the access bundles a channel they created in that workspace would get and no personal connectors. A group DM, a Slack conversation among several people that includes Claude, works like a channel instead: Claude Tag uses its own service accounts with the workspace's and the organization's access (not any one channel's), and the work bills to your organization.

Channels and group DMs are the shared, service-identity surface and one-to-one DMs are personal, with two exceptions. When a member's own connectors serve their request in a channel or group DM, that work runs with their permissions and under their name. And a one-to-one DM from someone who hasn't connected a Claude account runs as Claude Tag. See [how agent identity works(opens in new tab)](https://claude.com/docs/claude-tag/concepts/agent-identity).

### Credentials never reach the sandbox[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

Each channel task runs in an isolated sandbox, one per thread, and that sandbox holds no keys. In an Anthropic-hosted environment, when the work needs an outside system the request crosses Agent Proxy, the network boundary, which checks it against your rules and attaches the matching credential there. The model and the sandbox are not handed the key.

A request that matches no connection rule, no domain entry, and no environment setting is blocked, and only HTTP and HTTPS cross at all. See [security and data handling(opens in new tab)](https://claude.com/docs/claude-tag/concepts/security-and-data).

**What Claude Tag can reach:** the environment layer starts at the `Trusted access` network level, a documented set of package registries and developer hosts. For broader access, create an organization-shared environment from the Cloud environments page in Organization settings with a more permissive level (`Full access` allows any domain) and pin it on the scope. **Do not create it at claude.ai/code**, where environments belong to your individual account and never appear in the picker.

Allow-all egress, a `*` domain entry with its ports listed, lets any host through on those ports with no credential, for the methods the entry allows; see [allowing all hosts(opens in new tab)](https://claude.com/docs/claude-tag/admins/add-connections).

Web search runs on Anthropic's servers, outside all these layers; [web search vs. network requests(opens in new tab)](https://claude.com/docs/claude-tag/admins/add-connections) explains why Claude Tag can quote a page it can't open.

### For companies that handle PHI[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

If anyone in your Slack workspace handles protected health information (PHI), configure Claude Tag so that it cannot read, search, or connect to places that might include PHI. Claude Tag is not a HIPAA-eligible service under Anthropic's Business Associate Agreement (BAA). Do not submit PHI to Claude Tag.

If your Claude organization has Anthropic's HIPAA configuration applied to Claude Code and Cowork in local mode, Claude Tag isn't available in that organization; ask your account team about a separate Claude organization, without that configuration, to hold the Slack pairing (section 1). The Claude Tag documentation carries the fuller procedures: see [Use Claude Tag at a healthcare organization(opens in new tab)](https://claude.com/docs/claude-tag/admins/healthcare).



**What this setup covers:** Claude Tag is not BAA-covered, and this configuration doesn't change that: it limits where PHI can reach Claude Tag; whether your deployment meets HIPAA requirements is a determination for your compliance team. This guidance addresses PHI under HIPAA; other rules that may apply to health or clinical data in your workspace are not addressed here. Review it with your own privacy and compliance counsel. For questions, ask your Anthropic account team if you have one, or reach Anthropic Support through the Claude Help Center.

#### Retention and deletion

Claude Tag [retains channel memory and session transcripts(opens in new tab)](https://claude.com/docs/claude-tag/concepts/data-lifecycle) (the Zero Data Retention item in section 1), so treat "what Claude can reach" as the boundary to design. Deleting a memory file doesn't delete transcripts, and there is no control that deletes a single thread's transcript.

The deletion controls run from largest to smallest: disconnecting a workspace deletes the workspace's Claude Tag data (sessions and transcripts, memory, channel routines, published artifacts, scopes, and members' account links; the `Disconnect` control itself is under `Connected workspaces` on the Slack page's `General` tab, above), and removing a channel's scope (`Remove this scope` in the `⋯` menu on the channel's page, if the menu lists it) deletes that channel's transcripts, memory, routines, and published artifacts.

Removing a channel's scope doesn't reach what the channel's sessions left elsewhere: notes saved to shared workspace memory or transcripts in other channels (disconnecting the workspace does delete those). And neither control reaches the pages, tickets, and pull requests Claude Tag created in your connected tools; those live in those tools and are yours to clean up.

#### What to do if PHI reaches a channel

If PHI does reach a channel, follow [Anthropic's steps for PHI posted where Claude can read it(opens in new tab)](https://claude.com/docs/claude-tag/admins/healthcare), alongside your own incident-response, HIPAA, retention and legal-hold obligations. When you email Anthropic as part of those steps, leave the PHI itself out.

#### The recommended configuration

- **Run Claude Tag as an allowlist:** turn off `Enable Claude Tag in Slack` at the top of the Slack page's `General` tab (Claude's access › Channels › Slack), set any workspace or channel that has its own On setting back to `Inherit` (the `Use inherited setting` link under its enable switch, or `Claude Tag version` under `Advanced`; on the Enterprise plan, launching setup for a single workspace turns that workspace's switch on), then turn on `Enable Claude Tag in this channel` on only the channels you approve. A mention anywhere else gets a disabled notice instead of a reply. Per-scope switches are an Enterprise-plan capability. A Claude Tag admin can change them and `Enable Claude Tag in Slack` too, so give the `Claude Tag Admin` permission only to people you trust to approve a channel as PHI-free. A Team plan has name-based [blocked channel patterns(opens in new tab)](https://claude.com/docs/claude-tag/admins/restrict-access), and Team plans can't enable HIPAA. If PHI may be present in your workspace and you're on a Team plan, don't deploy Claude Tag in that workspace. Whichever plan you're on, turn off `Allow direct messages` so every interaction happens in channels, where the controls and deletion ladder above apply; the toggle covers group DMs too, and a one-to-one DM from a member who has connected a Claude account runs on that account, with their personal connectors. Turning DMs off doesn't keep members' own connectors out of channels (see "Never connect PHI-bearing systems," below). See [allowing or disabling direct messages(opens in new tab)](https://claude.com/docs/claude-tag/admins/restrict-access).
- **Keep Claude Tag out of PHI's path entirely:** with its own Slack access, Claude Tag can read a channel's full history only where it has been added (a member's own Slack connector is covered in the next bullet), so never invite it to a PHI-bearing channel. It can, however, keyword-search public channels across the workspace from the channels it works in that have no guests and aren't Slack Connect channels; that search is the same keyword search any workspace member has, so the allowlist only keeps PHI out of Claude Tag's reach if your workspace policy already keeps PHI out of public channels. If you can't rely on that policy, pair Claude Tag with a separate Slack workspace that has no PHI rather than one in which PHI may appear. Approve PHI-free channels only. In a Slack Connect channel, one your workspace shares with another company, Claude Tag replies only where the channel's `How should Claude work in channels with guests` value, on the channel or inherited, is `Channel only`, which an Owner or a Claude Tag admin of your Claude organization can choose, or `Full access`, which only an Owner can choose, and then with limited access (see "Guests and Slack Connect," above). And Claude Tag is off by default wherever a Slack guest is present; see [restricting guest channels(opens in new tab)](https://claude.com/docs/claude-tag/admins/restrict-access).
- **Never connect PHI-bearing systems:** Claude Tag holds no credential of its own for an external system until an Owner (or, on Enterprise, a Claude Tag admin or a channel manager) adds a connection, so leave the EHR and clinical tools unconnected. Read each approved channel's `Claude’s access` table to confirm the resolved set. Members' own claude.ai connectors are a separate path: once a member allows it, their connectors can serve their own requests in a channel, and each one, Slack included, reaches whatever that member's own account can. No organization setting turns personal connectors in channels off entirely, but a connector you block for your organization under Organization settings › Connectors stays blocked in channels too; count every connector you haven't blocked among the tools that must stay PHI-free. On an Enterprise plan, an Owner can require the requester to review every result before it posts (`Require human review of every message`, in the Personal connectors settings on the Claude Tag admin page); that limits what reaches the channel, not what Claude Tag reads. See [per-channel access(opens in new tab)](https://claude.com/docs/claude-tag/admins/attach-to-scope) and [personal connectors in channels(opens in new tab)](https://claude.com/docs/claude-tag/concepts/personal-connectors).
- **Review what accumulates:** an Owner can open, edit, or delete each workspace's and channel's memory files. The Activity page lists scheduled work, and actions in connected tools land in those tools' own logs under Claude Tag's service accounts (work done with a member's personal connectors is recorded under that member's name instead; section 7). Published artifacts are pages hosted on claude.ai, so anything that reaches one is held by Anthropic until the channel's scope is removed or your organization's retention rules for shared artifacts delete it. See [audit and review(opens in new tab)](https://claude.com/docs/claude-tag/admins/audit).

## 5. What your members will do, and what you control[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

Claude Tag is an ambient, multiplayer presence: one Claude per channel, shared by everyone in it. Wherever Claude Tag is on, a mention guarantees a reply; it isn't required for one.

What it can see follows the same shape: it reads the channels it has been added to, it can keyword-search public channels across the workspace (the same search any member has, though it can't search from a channel with guests or from a Slack Connect channel; section 4), and it can't read private channels it isn't in. The exception is a member's own request: once they allow it, their own connectors, Slack included, reach whatever their account can (section 4).

### When it replies on its own[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">Where the message is</th><th class="border-b border-strong p-sm text-left font-medium">Does Claude Tag reply without a mention?</th></tr></thead><tbody><tr><td class="border-b p-sm">A one-to-one direct message</td><td class="border-b p-sm">Yes, where DMs are enabled.</td></tr><tr><td class="border-b p-sm">A thread it's already in</td><td class="border-b p-sm">Yes, until someone quiets the thread.</td></tr><tr><td class="border-b p-sm">A channel, top-level</td><td class="border-b p-sm">Sometimes, when it judges it can answer the question or pick up the task.</td></tr><tr><td class="border-b p-sm">A group DM that includes Claude, top-level</td><td class="border-b p-sm">Sometimes, as in a channel.</td></tr></tbody></table>

With Claude Tag enabled for your organization (section 4), four settings decide whether one-to-one DMs work, and all four must allow it:

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">One-to-one DMs work only if</th><th class="border-b border-strong p-sm text-left font-medium">Where that lives</th></tr></thead><tbody><tr><td class="border-b p-sm"><code class="cds-inline-code">Allow direct messages</code> is on</td><td class="border-b p-sm">The Claude Tag page (section 4)</td></tr><tr><td class="border-b p-sm">The person has connected a Claude account, or, in a workspace where Claude Tag is on, is a full workspace member (not a Slack guest) still within the limited time your organization pays for</td><td class="border-b p-sm">The identity model (section 4); the limited time is in section 6</td></tr><tr><td class="border-b p-sm"><code class="cds-inline-code">Who can tag Claude</code> includes them</td><td class="border-b p-sm">The Claude Tag page (section 4); the setting applies to DMs too</td></tr><tr><td class="border-b p-sm">Their home workspace is paired (Enterprise Grid only)</td><td class="border-b p-sm">Pairing, step 1 (section 3)</td></tr></tbody></table>

Group DMs follow the same `Allow direct messages` toggle and `Who can tag Claude` setting, and they stop wherever Claude Tag is switched off for the workspace; no setting covers group DMs alone. Claude Tag doesn't answer a group DM that includes someone from another company through Slack Connect, one in a workspace still set to Legacy, or, on Enterprise Grid, one whose members share no workspace. Outside Enterprise Grid, a group DM with a Slack guest in it follows the guest setting, so under the default, `Restrict`, Claude Tag posts its guest notice instead. See [group DMs(opens in new tab)](https://claude.com/docs/claude-tag/admins/restrict-access).

### Quieting a channel[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

The volume knob lives where the noise is heard. Anyone in the channel can turn it by telling Claude Tag there; a channel member in your Claude organization can also change `How Claude participates` on the channel's `Configure` page, and an Owner or a Claude Tag admin can change it on the channel's page in Organization settings. Either way it applies to everyone's threads there. With `Channel member edits` set to `Block`, Claude Tag declines to change it when anyone asks in Slack, and channel members can't change it on the `Configure` page; a channel manager you've assigned can still change it there.

Quiet one noisy thread by saying so in that thread, and remove Claude Tag entirely with `/remove @Claude`. The exact prompts to paste are in [Control when Claude Tag responds(opens in new tab)](https://claude.com/docs/claude-tag/users/when-claude-responds).

Claude Tag also understands a short list of commands, sent as `@Claude` followed by the exact command word: `!mute` and `!unmute` quiet a thread or undo it (muting is per thread by design), `!restart` resets a stuck or wrong-context session, `!configure` returns the link to this channel's `Configure` page, and `!status` asks whether Claude Tag is still working, with an answer only you can see. The full list (including `!fork`, `!help`, `!feedback`, and `!scheduled`), with each command's exact syntax, is in [Commands Claude Tag understands(opens in new tab)](https://claude.com/docs/claude-tag/users/commands).

Two behaviors surprise people before they read the docs: reacting 👎 to one of Claude Tag's replies mutes that thread (a mention that carries a request brings it back), and when a lot of messages pile up in a channel since Claude Tag last posted there, it stops reading that channel and unprompted replies stop with it; it doesn't announce this, and a mention starts it reading again.

### The hard boundaries[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

`How Claude participates` and the muting commands are guidance Claude Tag follows, and there is no organization-wide mention-only setting. If your security team wants an enforced boundary, use one of these:

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">Enforced control</th><th class="border-b border-strong p-sm text-left font-medium">What it stops</th></tr></thead><tbody><tr><td class="border-b p-sm">The spend limit</td><td class="border-b p-sm">New work in a channel once either limit is reached (section 6)</td></tr><tr><td class="border-b p-sm">The <code class="cds-inline-code">Who can tag Claude</code> setting</td><td class="border-b p-sm">Who can use Claude Tag at all (section 4)</td></tr><tr><td class="border-b p-sm">A connector your organization blocks under Organization settings › Connectors</td><td class="border-b p-sm">That connector, when a member's own connectors serve their request in a channel (section 4, For companies that handle PHI)</td></tr><tr><td class="border-b p-sm"><code class="cds-inline-code">Enable Claude Tag</code>, at the top of the Claude Tag admin page (<code class="cds-inline-code">Enable Claude Tag for your organization</code> on the earlier admin page), turned off</td><td class="border-b p-sm">Everything, direct messages included</td></tr><tr><td class="border-b p-sm">A scope's enable switch (<code class="cds-inline-code">Enable Claude Tag in this workspace</code> or <code class="cds-inline-code">Enable Claude Tag in this channel</code>), turned off</td><td class="border-b p-sm">That workspace or channel; a scope beneath it with its own On setting stays on until set back to <code class="cds-inline-code">Inherit</code> (section 4)</td></tr></tbody></table>

### Channel members shape their own channel[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

Every Claude reply in Slack ends with a footer, and outside Grid-shared channels its `Configure` link opens a page for that channel. Anyone in the channel who is also in your Claude organization can adjust how Claude Tag behaves there.

The page's two levers are the `How Claude participates` choice and `Channel instructions`: standing guidance read in every session there, which outranks channel memory. Instructions cover tone, scope, what to route to a human, and what never to touch. A pilot channel's might read:

> Keep answers short and cite the dashboard you used. Only take on reporting questions for this team. Route anything about customer contracts to a human. Never touch production configs.

The rest of the page shows the channel's connections and allowed domains read-only, lets members add plugins, and lists the channel's routines; the tab-by-tab tour is in [Configure Claude for a channel(opens in new tab)](https://claude.com/docs/claude-tag/users/good-habits).

If you set `Channel member edits` to `Block`, the whole page goes read-only for members, the `How Claude participates` choice included; a channel manager you've assigned can still edit the instructions and the default model, and change `How Claude participates`.

### Memory: who can see it, and how you review it[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

Claude Tag records memories as it works ([What Claude Tag remembers(opens in new tab)](https://claude.com/docs/claude-tag/users/memory) has the mechanics), and where a memory lands depends on the channel it was made in.

Memory files and transcripts are separate records: deleting a memory file doesn't delete transcripts, and changing a channel between public and private doesn't move what's already saved. Deleting stored data happens at the workspace or channel level (section 4).

Who can see a memory follows two rules:

1. **Public channels can add to the shared workspace memory:** a note Claude Tag saves there from one public channel is available when someone asks in another, by design. If that's not what a team wants, that work belongs in a private channel.
2. **A private channel reads the shared workspace memory but writes only to its own store:** nothing Claude Tag learns in a private channel leaks into the shared pool.

Direct messages and other workspaces stay separate in both cases.

From the `⋯` menu on a workspace's or channel's page, an Owner can open `View memory files` to read, edit, or delete the store, and anyone in the channel can curate memory just by asking Claude Tag what it remembers (see [checking and correcting memory(opens in new tab)](https://claude.com/docs/claude-tag/users/memory)).

## 6. Cost aligns with the work Claude Tag does[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

Channel work and group DM work bill to your organization's usage balance, and a spend limit caps how much of that balance Claude Tag can draw each month. One-to-one direct messages from someone who has connected a Claude account are the exception: they bill to that user's own seat, like the rest of their claude.ai usage.

Someone in the workspace who hasn't connected a Claude account, other than a Slack guest, can DM Claude Tag one-to-one on your organization's balance for a limited time. That ends at whichever comes first: 7 days from their first such DM (or from starting the daily briefs Claude Tag offers them), $50 of usage (or your default limit for channels, if that's lower), or 50 sessions. After that, Claude Tag asks them to connect an account. The usage counts toward the organization-wide limit but doesn't show in the per-channel breakdown. Turning off `Allow direct messages`, limiting `Who can tag Claude` to your organization, or switching Claude Tag off for the workspace stops these DMs; see [direct messages from members without a Claude account(opens in new tab)](https://claude.com/docs/claude-tag/admins/restrict-access).

### Where the limits live[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

The money lives on the Usage page, not on the Claude Tag settings page, and that is easy to miss. It holds:

- The organization-wide limit for the month
- The default limit for channels without their own
- One row per channel with its spend against its own limit or the default; a channel whose limit you've set to none shows `No spend limit` and no usage bar, because only the organization-wide limit applies there

Channel spend counts toward two limits at once, the organization-wide limit and each channel's own, and Claude Tag declines new work in a channel when either is reached. Group DM work counts the same way, with your default limit for channels applying to each group DM.

Limits are enforced at list price and reset each month; for the fine print (negotiated discounts apply on your invoice, and promotional-credit usage shows here as $0.00, so read the List price column on the Analytics page instead), see [Set a spend limit(opens in new tab)](https://claude.com/docs/claude-tag/admins/set-spend-limit).

Illustration: the Usage page for Claude Tag, showing the organization-wide spend limit, the default limit for channels, and each channel's spend this month with its spend limit where one is set.

claude.ai/admin-settings/usage/claude-tag

←Back to app

▦Meridian▾

Organization settings

Notifications

Organization and access

Billing

Usage

Data and privacy

Capabilities

Git providers

People

Members

Groups

Roles

Products

Claude Code

Claude Tag

Plugins

Plugins & skills

Connectors

Directory

Personal settings

Usage › Claude Tag

Claude Tag

← Back to UsageSee spend trends in Analytics →

Slack spend counts toward two limits at once: the org-wide Slack limit below, and each channel’s own spend limit. Claude stops responding in a channel when either limit is reached.

Org-wide limit ⓘ

$979.60of

$2000

SaveRemove limit

Resets at the start of each month. · Changes take effect immediately.

Channels

WorkspaceAll workspaces▾

⌕Filter channels

+Default spend limit

$500/mo

Save

ChannelWorkspace▼Spend this monthSpend limitUsage

#eng-platformC08KZ2PLATFMeridian Engineering$418.20$450.0093%Near limit✎

#data-analyticsC07DA1LYTCSMeridian Engineering$262.85Default53%

#C0B7QXR8LNPPrivate or unlisted channelMeridian Engineering$188.10$300.0063%

#support-triageC05SUPP0RTXMeridian Engineering$96.40Default19%

#generalC02GENERAL0Meridian Engineering$14.05No spend limit–

Showing 1–5 of 5

This page shows list-price spend against your limits; the Analytics dashboard shows discounted billed spend.

*The console shown is an illustration of a fictional company; all names and numbers are invented.*



**Varies by org:** if your organization bills through a reseller, funding and limits are handled through the reseller and the Usage page isn't available.

### What happens at a limit, and how spend is attributed[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

1. **Claude Tag declines work that would cross a limit:** it tells the requester in the thread. They can ask an admin for more, and the admin's notification says whether the balance or the limit caused the block. A separate throughput limit can also pause work; the reply names a short wait, and raising the spend limit doesn't clear it. See [rate limits versus the spend limit(opens in new tab)](https://claude.com/docs/claude-tag/admins/set-spend-limit).
2. **Spend is shown per channel, not per user:** on an Enterprise plan you can also pull per-user rows from the Analytics API's cost report grouped by `claude_tag_user_id`; see [attributing costs to users(opens in new tab)](https://claude.com/docs/claude-tag/admins/attribute-costs) in the docs for how work maps to people. **Structure channels so each maps to a team**, and the per-channel breakdown reads as your per-team report, with per-channel limits acting as team budgets.

### Lowering spend in a high-volume channel[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

A channel where Claude Tag follows every message uses more of the budget than a mention-only channel, because it starts more working sessions on its own (reading the channel itself isn't billed). Where volume is high and value is low, setting `How Claude participates` to `Only when @-mentioned` is your first lever, before the limit.

## 7. Review what Claude Tag has done[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

The Activity page (under Claude Tag in Organization settings) is the organization-wide view of:

- Scheduled work
- Memory files
- An hourly export of the network calls Claude Tag made through Agent Proxy

The page opens for Owners, not the built-in Admin role. The docs' [Review what Claude Tag has done(opens in new tab)](https://claude.com/docs/claude-tag/admins/audit) page details each tab.

### Where each task is recorded[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

The Activity page does not log every task and who asked for it. That record lives in four places:

1. **The Slack thread:** Claude Tag works in the open. The plan, progress, and the result are in the thread, visible to anyone in the channel. For a task that used a member's personal connectors, the thread has the result Claude posted, and the detailed work lives in a session only that member can open.
2. **The work itself:** posts come from the Claude app; commits and pull requests show the Claude GitHub App and link back to the Slack thread. Who can open a published artifact follows access to the source channel, with no share setting to change; see [artifact visibility(opens in new tab)](https://claude.com/docs/claude-tag/concepts/security-and-data) in the security and data handling docs.
3. **Each system's own log:** because you provisioned the service accounts, what Claude Tag does through a connection shows up in that tool's own audit log the same way any user's actions do, under the account your security team already watches. Work done with a member's personal connectors is recorded under that member's name instead.
4. **Your Claude organization's audit log** (admin changes, not tasks): read through the Compliance API, it records workspace disconnects, scope removals, and what channel managers change.

## 8. Rollout: widen in rings, each one earns the next[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

Nothing here is a big-bang install. The organization ceiling is set once; everything after is a channel at a time, at the pace teams pull it. Ring one is a single pilot channel your own admin team lives in; you'll notice every quirk because you're in the room. Ring two is one team with real work in their channel and their own instructions. Ring three is everyone who asks, and by then budgets and habits are boring, which is the goal.

**Day one:** complete this checklist in order.

1. **Pair the workspace:** pairing covers the whole workspace, so once you've launched (item 3), [limit Claude Tag to the pilot channel(opens in new tab)](https://claude.com/docs/claude-tag/admins/restrict-access). Where those steps say "Respond in all channels," use the Slack page's `Enable Claude Tag in Slack` switch. If the text under that switch says "Off: Claude stops responding in channels," you can't limit Claude Tag this way, so use [blocked channel patterns(opens in new tab)](https://claude.com/docs/claude-tag/admins/restrict-access) to keep it out of specific channels.
2. **Connect GitHub and the other tools:** create Claude Tag's own account in each tool it will use.
3. **Fund usage and set limits:** buy usage credits during setup (organizations that don't see that step set the monthly limit at launch instead), launch, then set a limit on the pilot channel from the Usage page, plus the organization spend limit if you didn't set it at launch.
4. **Decide who may use Claude Tag at all:** the `Who can tag Claude` row on the Claude Tag page.
5. **Bind the pilot channel's access:** keep elevated credentials on private-channel scopes.
6. **Write the pilot channel's instructions on day one:** tone, scope, what routes to a human, what never to touch; and set `How Claude participates` to `Only when @-mentioned` if it should stay quiet unless tagged.
7. **Run one test task:** ask Claude Tag to file a ticket or create a draft document in a connected tool, and confirm the action appears in that tool's own audit log under Claude Tag's account.

**Watch the first week:** check the Usage page for spend by channel, the Activity page for what's scheduled, or just ask Claude Tag in the channel what it's been working on. Then stop watching. Widen to ring two only after all of the above is dull.

The Claude Tag docs' [after setup(opens in new tab)](https://claude.com/docs/claude-tag/admins/setup-overview) guidance covers the same pattern in more depth, and [verifying your setup(opens in new tab)](https://claude.com/docs/claude-tag/admins/setup-overview) has the first-task checks.

If you're adding Claude Tag to a Claude Enterprise rollout, the lesson [When a new product arrives(opens in new tab)](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/when-a-new-product-arrives) runs Claude Tag through three questions: who gets it, what it carries, and whether it moves risk.

## 9. FAQ[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

### Where do I see every channel Claude Tag is working in?[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

The `Channels` tab under `Claude’s access` (section 4) is the roster: every channel Claude Tag has been added to appears there automatically, whether it has spent anything or not. Spend by channel and per-channel limits live on the Usage page, and the Analytics page shows spend by channel read-only, including promotional-credit usage that the Usage page reports as $0.00 (section 6 also has the reseller note).

### Can I make it mention-only across the whole organization?[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

Not organization-wide; the setting is per channel. **Set `How Claude participates` to `Only when @-mentioned`** on the channel's `General` tab in Organization settings, on the channel's `Configure` page, or just by telling Claude Tag in the channel (with `Channel member edits` set to `Block`, neither of the last two works for channel members, though a channel manager can still use the `Configure` page), and it holds for everyone there; see [controlling when Claude Tag responds(opens in new tab)](https://claude.com/docs/claude-tag/users/when-claude-responds). If you need a hard organization-wide boundary instead, use the enforced controls listed under "The hard boundaries" in section 5.

### Whose permissions does Claude Tag use?[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

Its own service accounts in channels and group DMs. In one-to-one direct messages, the asker's own claude.ai account; someone who hasn't connected one gets Claude Tag's own accounts for a limited time (section 6). In a channel or group DM, the asker's own connectors can also serve their own request after they allow it, recorded under their name. Section 4 has the identity model.

### Can I block Claude Tag from a channel before someone invites it?[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

Yes: **a Blocked channel pattern** (the Advanced settings in section 4) keeps it out of matching channels even if someone invites it, and one channel's own `Enable Claude Tag in this channel` switch does the same for that channel. To confine it to chosen channels instead, see [limiting Claude Tag to specific channels(opens in new tab)](https://claude.com/docs/claude-tag/admins/restrict-access) in the docs (on a Team plan, blocked channel patterns are the fence).

### Can I read or delete what it remembers?[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

Yes. An Owner can open a workspace's or channel's memory files from the `⋯` menu on its page, and can edit or delete them. Anyone in a channel can also ask Claude Tag what it remembers and tell it to update or forget an entry.

### Can I cap spend per user, or bill back by user?[](https://academy.claude.com/tutorials/claude-tag-admin-guide)

Caps, no: limits are per organization and per channel, and channel and group DM work bill to the organization balance. (One-to-one DMs from people who haven't connected a Claude account have a built-in per-person limit; section 6.) Bill-back, yes on Enterprise, through the Analytics API's cost report (section 6; the how is in [attributing costs to users(opens in new tab)](https://claude.com/docs/claude-tag/admins/attribute-costs)).

Not answered here? The full list of [controls that aren't available(opens in new tab)](https://claude.com/docs/claude-tag/admins/restrict-access) (third-party deployment, renaming the app, per-user caps, session-length enforcement, and more) is in the docs, alongside the [glossary(opens in new tab)](https://claude.com/docs/claude-tag/concepts/glossary).

For the authoritative reference on every step, see the [Claude Tag documentation(opens in new tab)](https://claude.com/docs/claude-tag/overview). For account and billing questions, the [Claude Help Center(opens in new tab)](https://support.claude.com/) is the support channel.

Was this helpful?

## Up next

- [Introduction to Claude Tag

  ·Course·11 lessons·1 quiz·2.5 hr

  ·Course](https://academy.claude.com/courses/introduction-to-claude-tag)[Start Introduction to Claude Tag](https://academy.claude.com/courses/introduction-to-claude-tag)
