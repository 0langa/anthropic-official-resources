

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Get effective organization settings

Retrieve the effective settings for an organization.

GET/v1/compliance/organizations/{organization\_id}/settings

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/organizations/settings/retrieve).

Retrieve the effective settings for an organization.

Returns the settings currently in force for the given organization — the
enforced state after all policies are applied, which may differ from what
is configured in the admin console. Limits from a member's role are not
reflected. Settings an organization's
administrators cannot change (for example, ones controlled by Anthropic
policy or not available to the organization) are omitted from the list.
Settings that report a compliance arrangement with Anthropic are the
exception. The HIPAA compliance and Access Transparency settings are always
included. The API zero data retention setting is reported for Claude Console
organizations. The Claude Code zero data retention, customer-managed
encryption keys (CMEK) and US-only inference settings are reported for
Claude Enterprise organizations, as is the HIPAA configuration for Claude
Code and Cowork. Each reports whether the arrangement is in place at the
organization level; a retention setting on an individual workspace is not
reflected.

The organization must belong to the API key's organization hierarchy;
unknown organizations and organizations outside the hierarchy return 404.
The verified\_domains, identity\_providers, organization\_creation\_blocked,
connector\_domain\_guard\_enabled and centralized\_management\_enabled settings
describe the whole parent organization and are returned only to API keys
that are not restricted to a single organization. The
organization\_creation\_blocked and connector\_domain\_guard\_enabled settings are
true only while the parent organization has a verified domain. The
compliance\_api\_logging\_enabled setting reports whether compliance logging is
on for this organization, and is omitted on plans without the Compliance API.

##### Path parameters

organization\_id: string

The organization's UUID

##### Headers



"anthropic-version": string

The version of the Claude API to use. Send an available version on every request. A request that sends any other value, including an empty one, returns a 400 error. This endpoint treats a request that omits this header as version `2023-06-01`; some other Compliance API endpoints return a 400 error instead.

See [API versions](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01) for the available versions.

"x-api-key": optional string

##### Returns



type: optional "effective\_organization\_settings"

defaulteffective\_organization\_settings



api\_keys: array of object{ type: "compliance\_api\_key", id, created\_at, 5 more }

Compliance API keys configured for the organization hierarchy, ordered by creation time ascending. Key secret values are never included.



type: optional "compliance\_api\_key"

defaultcompliance\_api\_key

id: string

Unique identifier for the API key.



created\_at: string

When the key was created.

formatdate-time

created\_by\_id: string or null

Identifier of the user who created the key, or null when the key was created by automation or its creator's account no longer exists.

is\_active: boolean

Whether the key is currently active. A deactivated key is listed for audit visibility but cannot authenticate requests.

name: string

The name given to the API key when it was created.

scopes: array of string

The permission scopes granted to the key.



expires\_at: optional string or null

When the key will stop authenticating, or null when the key does not expire.

formatdate-time

organization\_id: string



settings: array of Boolean or Integer or String or 9 more

One of the following:



Boolean object{ type: "boolean", name, value }

A setting whose enforced value is a single true/false flag.

The words in quotes after "Admin setting" are the setting's label in organization
settings. Labels can change, and can differ between organizations.



type: optional "boolean"

defaultboolean



name: "access\_transparency\_enabled" or "ai\_powered\_artifacts\_enabled" or "analytics\_api\_enabled" or 119 more

One of the following:

"access\_transparency\_enabled"

Whether Access Transparency is on for the whole organization. When false, it can still be on for individual workspaces.

"ai\_powered\_artifacts\_enabled"

Whether artifacts can use Claude. Admin setting: "AI-powered artifacts".

"analytics\_api\_enabled"

Whether the Analytics API is on. Admin setting: "Analytics API".

"api\_workbench\_feedback\_collection\_enabled"

Whether members of a Claude Console organization can rate responses in the Workbench and share that feedback with Anthropic.

"api\_zero\_data\_retention\_enabled"

Whether Anthropic has turned on zero data retention for the Claude Console organization. This value might not apply to workspaces that have their own retention setting.

"artifact\_app\_full\_access\_enabled"

Whether artifacts installed as apps can ask members for full access to their computer.

"artifact\_app\_permissions\_enabled"

Whether artifacts installed as apps can ask members for permission to use desktop features, such as notifications and keyboard shortcuts.

"artifact\_connectors\_enabled"

Whether artifacts can use connectors. Admin setting: "Enable artifact connectors".

"artifact\_external\_sharing\_enabled"

Whether members can share artifacts by public link. When false, an admin can still allow a public link for a single artifact. Admin setting: "External sharing".

"artifact\_install\_as\_app\_enabled"

Whether members can install artifacts as apps in Claude Desktop.

"artifact\_organization\_wide\_sharing\_enabled"

Whether members can share artifacts with the whole organization. Admin setting: "Organization-wide sharing".

"artifact\_outside\_organization\_invites\_enabled"

Whether members can invite people outside the organization to an artifact by email. A separate setting controls invitations within the parent organization. Admin setting: "Email invitations outside your organization".

"artifact\_presence\_enabled"

Whether people can see who is viewing an artifact. Admin setting: "Viewer activity".

"artifact\_publishing\_enabled"

Whether members can create, edit, and share artifacts. When false, some existing artifacts and links still work. Admin setting: "Artifacts".

"artifact\_type\_dashboards\_enabled"

Whether members can create artifacts of Anthropic's built-in Data type, such as dashboards. Admin setting: "Data", under "Artifact types".

"artifact\_type\_design\_enabled"

Whether members can create artifacts of Anthropic's built-in Design type. For standalone Claude Design, see `claude_design_enabled`. Admin setting: "Design", under "Artifact types".

"artifact\_type\_docs\_enabled"

Whether members can create artifacts of Anthropic's built-in Docs type. Admin setting: "Docs", under "Artifact types".

"artifact\_type\_slides\_enabled"

Whether members can create artifacts of Anthropic's built-in Slides type. Admin setting: "Slides", under "Artifact types".

"ask\_your\_org\_enabled"

Whether members can search across the organization's connected sources. Admin setting: "Ask your org", or the organization's own name for it.

"browser\_captcha\_attempts\_enabled"

Whether members can have Claude try to solve CAPTCHAs and other human verification challenges when it works in a browser.

"browser\_sign\_in\_code\_lookup\_enabled"

Whether members can have Claude find one-time sign-in codes and ask for approval to use them when it works in a browser.

"built\_in\_browser\_data\_import\_enabled"

Whether members can import cookies and site data from other browsers into the built-in browser. Admin setting: "Import cookies from other browsers".

"built\_in\_browser\_enabled"

Whether Claude can use the built-in browser of the Claude desktop app to open websites. Admin setting: "Built-in browser".

"centralized\_management\_enabled"

Whether the parent organization is enrolled in Centralized Management.

"chat\_cowork\_unified\_enabled"

Whether unified Chat and Cowork is on. Admin setting: "Chat and Cowork unified".

"chat\_enabled"

Whether members can use chat. This setting also controls whether they can use projects outside Cowork. Admin setting: "Chat".

"claude\_academy\_inference\_enabled"

Whether members can use Claude in Claude Academy. Admin setting: "Claude in Academy".

"claude\_ai\_ccr\_support\_sharing\_enabled"

Whether the Anthropic support access setting for Claude Code sessions is on.

"claude\_ai\_chat\_external\_sharing\_enabled"

Whether members can share chats with people outside the organization.

"claude\_ai\_chat\_org\_sharing\_enabled"

Whether members can share a chat with everyone in the organization, unless another restriction prevents it. Admin setting: "Share chats with everyone in your organization".

"claude\_ai\_chat\_sharing\_enabled"

Whether members can share chats. Admin setting: "Share chats".

"claude\_ai\_feedback\_collection\_enabled"

Whether members can rate Claude's responses and share that feedback with Anthropic. Admin setting: "Rate chats".

"claude\_ai\_integration\_sharing\_enabled"

Whether members can share chats that use connectors. Admin setting: "Share chats that use connectors".

"claude\_ai\_skill\_plugins\_scanning\_enabled"

Whether skills and plugins are scanned for security concerns when they are uploaded. A member's own uploads are not scanned if their custom role does not include scanning.

"claude\_code\_desktop\_bypass\_permissions\_enabled"

A former admin setting for Claude Code's bypass permissions mode. False does not mean that the mode is blocked. To block it, set `permissions.disableBypassPermissionsMode` to `disable` in Claude Code's managed settings.

"claude\_code\_desktop\_enabled"

Whether members can use Claude Code in the Claude desktop app. Admin setting: "Desktop", for Claude Code.

"claude\_code\_fast\_mode\_enabled"

Whether members can use fast mode in Claude Code. Admin setting: "Fast mode".

"claude\_code\_managed\_settings\_group\_based"

Whether groups of members have their own Claude Code managed settings, in place of one configuration for the organization.

"claude\_code\_metrics\_logging\_enabled"

Whether Claude Code sends usage metrics for the organization's analytics. Admin setting: "Claude Code analytics".

"claude\_code\_remote\_control\_enabled"

Whether members can use claude.ai or the Claude mobile app to continue Claude Code sessions that run on their computer. Admin setting: "Remote Control".

"claude\_code\_review\_enabled"

Whether Claude can review the organization's pull requests through Code Review. When false, members can still start reviews from Claude Code. Admin setting: "Allow code review".

"claude\_code\_review\_tips\_enabled"

Whether Claude adds tips about Code Review to pull requests. Admin setting: "Show tips on pull requests".

"claude\_code\_routines\_enabled"

Whether members can create scheduled and webhook-triggered tasks that run Claude Code in the cloud. Turning this setting off also turns off Cowork's scheduled tasks in the cloud. Claude Tag's scheduled tasks can still run. Admin setting: "Scheduled tasks".

"claude\_code\_security\_enabled"

Whether Claude Security is on. Admin setting: "Turn on for your organization", for Claude Security.

"claude\_code\_trusted\_devices\_required"

Whether members must verify each new device before it can connect remotely to Claude on their computer. Admin setting: "Require trusted devices".

"claude\_code\_web\_enabled"

Whether members can use Claude Code in cloud sessions. Admin setting: "Cloud sessions".

"claude\_code\_workflows\_enabled"

Whether members can run dynamic workflows in Claude Code. Admin setting: "Dynamic workflows".

"claude\_design\_enabled"

Whether members can access the projects that they have in standalone Claude Design. For designs that are artifacts, see `artifact_type_design_enabled`. Admin setting: "Enable for your organization", for Claude Design.

"claude\_enterprise\_claude\_code\_zero\_data\_retention\_enabled"

Whether zero data retention applies to Claude Code.

"claude\_for\_apple\_watch\_enabled"

Whether members can use Claude for Apple Watch. Admin setting: "Claude for Apple Watch".

"claude\_in\_chrome\_enabled"

Whether members can use Claude in Chrome. Admin setting: "Claude in Chrome".

"claude\_in\_slack\_direct\_messages\_enabled"

Whether members can send direct messages to Claude Tag. Admin setting: "Allow direct messages", for Claude Tag.

"claude\_in\_slack\_enabled"

Whether members can use Claude Tag. Admin setting: "Claude Tag".

"claude\_in\_slack\_verified\_domain\_required"

Whether a member's Slack email address must be on a verified domain before they can connect Slack to their Claude account in this organization. Admin setting: "Restrict to your verified domains", for Claude Tag.

"claude\_science\_auto\_mode\_enabled"

Whether members can use auto mode in the standalone Claude Science desktop app. In auto mode, Claude approves its own actions.

"claude\_science\_custom\_connectors\_enabled"

Whether members can add custom connectors in the standalone Claude Science desktop app.

"claude\_science\_custom\_skills\_enabled"

Whether members can add custom skills in the standalone Claude Science desktop app.

"claude\_science\_enabled"

Whether the standalone Claude Science desktop app is on. Even when false, members might be able to use Claude Science in Claude.

"claude\_science\_local\_work\_import\_enabled"

Whether members can import Claude Science work into their account in the organization. This setting applies to work saved on their computer under another sign-in.

"claude\_science\_managed\_network\_allowlist\_enabled"

Whether the organization manages the network allowlist for the standalone Claude Science desktop app. If false, each member manages their own allowlist.

"claude\_science\_memory\_enabled"

Whether memory is on in the standalone Claude Science desktop app.

"claude\_science\_modal\_enabled"

Whether members can connect Modal cloud compute in the standalone Claude Science desktop app.

"claude\_science\_scientific\_model\_endpoints\_enabled"

Whether members can use scientific model endpoints in the standalone Claude Science desktop app.

"claude\_science\_ssh\_hosts\_enabled"

Whether members can use SSH hosts with Claude Science.

"cmek\_enabled"

Whether the organization uses a customer-managed encryption key (CMEK). Admin setting: "Encryption keys".

"code\_execution\_enabled"

Whether Claude can run code in the cloud and create files in chats. Cowork and Claude Code have their own settings. Admin setting: "Cloud code execution and file creation".

"code\_execution\_network\_egress\_enabled"

Whether code that Claude runs in chats has network access. The value is false when code execution is off for chats, even if Cowork has network access. Admin setting: "Allow network egress".

"compliance\_api\_logging\_enabled"

Whether the organization's activities are recorded for the Compliance API. Admin setting: "Compliance API".

"computer\_access\_enabled"

Whether members can let Claude access their computer's files, apps, and browser from scheduled tasks, Claude on the web, or the Claude mobile apps. For Claude Code Remote Control, see `claude_code_remote_control_enabled`. Admin setting: "Computer access".

"connector\_domain\_guard\_enabled"

Whether only the enterprise's Claude accounts can connect a service by signing in to it with an email address on a verified domain. This restriction applies to supported connectors. Admin setting: "Restrict verified-domain connectors to your enterprise".

"connector\_file\_downloads\_enabled"

Whether members can get files from connectors.

"connector\_file\_uploads\_enabled"

Whether members can send files to connectors.

"connector\_requests\_enabled"

Whether members can ask for connectors that the organization does not have. Admin setting: "Let members request connectors".

"connector\_tools\_default\_always\_allow"

Whether members can choose "Always allow" for a connector tool. Even when false, connector tools can run without approval in some places, such as scheduled tasks. Some organizations do not have an admin switch for this setting. For Cowork and cloud sessions, see also `cowork_mcp_always_allow_enabled`.

"content\_redaction\_enabled"

Whether content redaction applies to the organization. This does not mean that Claude removes sensitive data from conversations. Admins cannot change this setting directly. It depends on arrangements with Anthropic, such as the HIPAA configuration or organization-wide zero data retention.

"cowork\_act\_without\_asking\_mode\_enabled"

Whether members can let Claude act without asking for approval in Cowork. In unified Chat and Cowork, this setting applies to scheduled tasks and the built-in browser. Admin setting: "Allow 'Skip all approvals' mode".

"cowork\_auto\_mode\_enabled"

Whether members can let Claude approve its own actions after a safety check. This setting applies to Cowork and to unified Chat and Cowork. Admin setting: "Allow Auto mode".

"cowork\_enabled"

Whether members can use Cowork as a separate product. For unified Chat and Cowork, see `chat_cowork_unified_enabled`. Admin setting: "Enable for your organization", for Cowork.

"cowork\_live\_artifacts\_enabled"

Whether members can use and share Live Artifacts, which are pages that Cowork saves on a member's computer. Admin setting: "Live Artifacts in Cowork".

"cowork\_mcp\_always\_allow\_enabled"

Whether members can choose "Always allow" for connector tools that can make changes. This setting applies to Cowork, cloud sessions, and unified Chat and Cowork. Even when false, scheduled tasks can run these tools without approval. Admin setting: "Allow 'Always allow' for connector tools".

"cowork\_otlp\_export\_configured"

Whether an OpenTelemetry endpoint is set for Cowork monitoring.

"desktop\_extension\_allowlist\_enabled"

Whether members can install only the desktop extensions on the organization's allowlist. Admin setting: "Desktop extension allowlist".

"directory\_sync\_enabled"

Whether directory sync (SCIM) is on.

"discoverability\_enabled"

Whether people can find the organization by their email domain and either join or ask to join. `discoverable_domains` lists the eligible domains. Admin setting: "Discoverable", in the list of domains.

"efficient\_mode\_enabled"

Whether efficient mode is on for unified Chat and Cowork.

"frontier\_data\_use\_enabled"

Whether the frontier services data use setting is on.

"group\_skill\_sharing\_enabled"

Whether members can share skills and plugins with groups.

"hipaa\_claude\_code\_cowork\_restrictions\_enabled"

Whether the HIPAA configuration also applies to Claude Code and Cowork in local mode.

"hipaa\_compliance\_enabled"

Whether the organization has the HIPAA configuration. Admin setting: "HIPAA configuration".

"inference\_hooks\_enabled"

Whether Inference hooks are allowed for the organization. To see whether prompts are inspected, check `inference_hooks_configuration`. Admin setting: "Allow for your organization", under "Inference hooks".

"inline\_visualizations\_enabled"

Whether Claude can show interactive charts and diagrams in a conversation. Admin setting: "Inline visualizations".

"invite\_link\_enabled"

Whether people can join with an invite link. Admin setting: "Invite link".

"ip\_allowlist\_enabled"

Whether access is limited to the addresses in `ip_allowlist_ip_ranges`. Admin setting: "IP allowlist".

"join\_request\_auto\_approval\_enabled"

Whether people can join without an admin's approval when a member invites them or when they find the organization. Admin setting: "New member approval".

"location\_metadata\_enabled"

Whether Claude can use members' approximate location (city or region). Admin setting: "Location metadata".

"managed\_mobile\_apps\_enabled"

Whether the organization allows Claude for Intune. True does not mean that the app is set up. Admin setting: "Mobile app restriction".

"member\_invites\_enabled"

Whether members can invite people by email. Admin setting: "Member invites".

"member\_usage\_dashboard\_visible"

Whether members can see their own spend by product, model, and skill. Admin setting: "Member analytics".

"memory\_enabled"

Whether Claude remembers context from each member's own past chats. This setting does not apply to searching past chats. Admin setting: "Enable memory for your team".

"office\_agents\_otlp\_export\_configured"

Whether an OpenTelemetry endpoint is set for Office agents monitoring.

"org\_wide\_skill\_sharing\_enabled"

Whether members can share skills with the whole organization. If the response has `claude_ai_skill_publish_policy`, use that setting instead.

"organization\_creation\_blocked"

Whether people with an email address on a verified domain are blocked from creating organizations, including personal accounts. Admin setting: "Restrict organization creation".

"organization\_instructions\_configured"

Whether the organization has saved instructions for Claude that apply to every member. The response does not include the instructions. Admin setting: "Organization instructions".

"project\_sharing\_enabled"

Whether members can share projects. Admin setting: "Share projects".

"public\_mobile\_apps\_enabled"

Whether the organization allows Claude's mobile apps, such as Claude for iOS and Claude for Android. This value does not apply to Claude for Intune. Admin setting: "Mobile app restriction".

"public\_projects\_enabled"

Whether members can share projects with everyone in the organization. Admin setting: "Public projects".

"scim\_welcome\_email\_enabled"

Whether members get a welcome email when directory sync adds them. Admin setting: "Send a welcome email to new members".

"skill\_sharing\_enabled"

Whether members can share skills and plugins with specific people.

"skills\_enabled"

Whether members can use skills in Claude, and whether Claude Code can sync skills and plugins from Claude. When false, Claude Code can still use skills and plugins on a member's computer, and plugins can still work in some organizations.

"skills\_over\_mcp\_enabled"

Whether members can use the skills that connectors serve.

"smart\_reports\_enabled"

Whether Smart Reports are on. These reports show how the organization uses Claude.

"sso\_claude\_ai\_enforced"

Whether single sign-on is required for Claude on every verified domain. Admin setting: "Require SSO for Claude".

"sso\_console\_enforced"

Whether single sign-on is required for the Claude Console on every verified domain. Admin setting: "Require SSO for Console".

"sso\_enabled"

Whether single sign-on (SSO) is on. Admin setting: "Single sign-on (SSO)".

"sso\_seat\_tier\_assignment\_enabled"

Whether members get their seat tier from their identity provider groups. Admin setting: "Assign seat tiers to IdP groups".

"support\_contact\_always\_include\_admins\_owners"

Whether admins and owners are automatically included among the members who can contact Anthropic's support team. Admin setting: "Always include admins and owners".

"support\_contacts\_enabled"

Whether designated members can contact Anthropic's support team when the AI support agent cannot help. Admin setting: "Message the Anthropic team".

"third\_party\_interactive\_content\_enabled"

Whether Claude can show maps, images, and other visual content from third-party services. Admin setting: "Interactive content".

"us\_only\_inference\_enabled"

Whether inference runs only in the United States. Admin setting: "US-only inference".

"user\_skill\_creation\_enabled"

Whether members can upload or create their own skills and plugins in Claude. This setting does not apply to Claude Code skills and plugins stored on a member's computer. Admin setting: "User-created skills".

"web\_search\_enabled"

Whether Claude can search the web in chat and Cowork. This setting does not apply to Claude Code. Admin setting: "Web search".

"work\_across\_apps\_enabled"

Whether Claude can share context between apps such as Excel and PowerPoint. Admin setting: "Let Claude work across apps".

value: boolean



Integer object{ type: "integer", name, value }

A setting whose enforced value is a whole number; null means no limit
or value is in force.



type: optional "integer"

defaultinteger



name: "account\_session\_duration\_seconds" or "claude\_code\_managed\_settings\_version"

One of the following:

"account\_session\_duration\_seconds"

The number of seconds after which members must sign in again. Admin setting: "Shortened session length".

"claude\_code\_managed\_settings\_version"

The version number of the organization's Claude Code managed settings. The response does not include the managed settings themselves. Admin setting: "Managed settings".

value: number or null



String object{ type: "string", name, value }

A setting whose enforced value is a single string; null means no value
is configured.



type: optional "string"

defaultstring



name: "claude\_code\_default\_worker\_environment\_id" or "claude\_code\_default\_worker\_pool\_id" or "claude\_code\_review\_level" or 3 more

One of the following:

"claude\_code\_default\_worker\_environment\_id"

The ID of the default environment for Claude Code cloud sessions. Admin setting: "Default environment".

"claude\_code\_default\_worker\_pool\_id"

The ID of the default pool of self-hosted runners for Claude Code cloud sessions. Admin setting: "Default environment".

"claude\_code\_review\_level"

The default level for Claude's code reviews (`low`, `medium`, or `high`). It applies to repositories that do not have their own review level.

"claude\_in\_chrome\_default\_site\_policy"

Whether sites are allowed or blocked by default when Claude uses a browser. With `allow`, Claude can use all sites except those in `claude_in_chrome_blocked_sites`. With `block`, Claude can use only the sites in `claude_in_chrome_allowed_sites`. Admin setting: "Default for all sites".

"claude\_in\_slack\_access\_mode"

Who can use Claude Tag: anyone in a connected workspace, such as Slack (`open`), members who linked their Claude account (`require_linked`), or members whose role allows it (`require_permission`).

"code\_execution\_domain\_allowlist\_template"

Which domains code execution can reach in chats and Cowork. `custom` allows the domains in `code_execution_domain_allowlist`. `package_managers` allows those domains and package managers. `full_egress` allows all domains. The value is null while network egress is off. Admin setting: "Domain allowlist".

value: string or null



StringList object{ type: "string\_list", name, value }

A setting whose enforced value is a list of strings.



type: optional "string\_list"

defaultstring\_list



name: "allowed\_invite\_domains" or "claude\_in\_chrome\_allowed\_sites" or "claude\_in\_chrome\_blocked\_sites" or 5 more

One of the following:

"allowed\_invite\_domains"

The email domains allowed for invitations. Some Claude Console organizations can also invite people from other domains. Admin setting in Claude Team and Enterprise: "Allowed email domains".

"claude\_in\_chrome\_allowed\_sites"

The sites that Claude's browsers can use while `claude_in_chrome_default_site_policy` is `block`. Admin setting: "Allowed sites".

"claude\_in\_chrome\_blocked\_sites"

The sites that Claude's browsers cannot use. `claude_in_chrome_default_site_policy` can block other sites too. Admin setting: "Blocked sites".

"code\_execution\_domain\_allowlist"

The domains that admins added to the allowlist for code execution in chats and Cowork. This list is empty while network egress is off. Admin setting: "Additional allowed domains".

"disabled\_admin\_request\_types"

The kinds of request that members cannot send to their admins, such as `enable_connector`.

"discoverable\_domains"

The email domains whose users can find the organization. These users can join or ask to join. Admin setting: "Discoverable", in the list of domains.

"ip\_allowlist\_ip\_ranges"

The IP addresses and ranges that can access the organization. Empty while the allowlist is off. Admin setting: "IP allowlist".

"support\_contact\_designated\_groups"

The IDs of the groups whose members can contact Anthropic's support team. Admin setting: "Message the Anthropic team".

value: array of string



ProvisioningMode object{ type: "provisioning\_mode", value, name }

How organization members are provisioned, resolved to the enforced mode.

A configured mode is reported only while the mechanism that enforces it is
active: just-in-time modes require single sign-on to be enabled, and SCIM
modes require directory sync to be enabled. Otherwise `login_only` is
reported, regardless of any stored configuration.



type: optional "provisioning\_mode"

defaultprovisioning\_mode



value: "jit\_advanced" or "jit\_permissive" or "login\_only" or 2 more

How organization members are provisioned under SSO.

One of the following:

"jit\_advanced"

"jit\_permissive"

"login\_only"

"scim\_advanced"

"scim\_permissive"



name: optional "sso\_provisioning\_mode"

defaultsso\_provisioning\_mode



SkillPublishPolicy object{ type: "skill\_publish\_policy", value, name }

What happens when a member publishes a skill or plugin to the organization:
`open` publishes it without review, `review` holds it for an administrator's
approval, and `off` refuses it. A member's role can limit this further. Admin
setting: "Publishing".



type: optional "skill\_publish\_policy"

defaultskill\_publish\_policy



value: "off" or "open" or "review"

One of the following:

"off"

"open"

"review"



name: optional "claude\_ai\_skill\_publish\_policy"

defaultclaude\_ai\_skill\_publish\_policy



DataRetention object{ type: "data\_retention", value, name }

The data retention periods in force, keyed by the type of data they
apply to.

A key of `all` covers every data type and is exclusive: when present it
is the only key. A missing key means no organization-level
administrator-configured retention period is in force for that data type;
Anthropic's service defaults may still apply.



type: optional "data\_retention"

defaultdata\_retention



value: map[Fixed or Indefinite]

One of the following:



Fixed object{ type: "fixed", duration, timescale }

A fixed retention window measured from each item's last activity.



type: optional "fixed"

defaultfixed

duration: number



timescale: "day" or "month"

One of the following:

"day"

"month"



Indefinite object{ type: "indefinite" }

An indefinite retention period: data is kept with no time limit.



type: optional "indefinite"

defaultindefinite



name: optional "data\_retention\_periods"

defaultdata\_retention\_periods



InferenceHooksConfiguration object{ type: "inference\_hooks\_configuration", value, name }

The organization's Inference hooks configuration. Present only while
`inference_hooks_enabled` is true and an endpoint has been saved. When it is
absent, no prompt is inspected.



type: optional "inference\_hooks\_configuration"

defaultinference\_hooks\_configuration



value: object{ circuit\_breaker\_tripped, deny\_message\_enabled, enabled, 7 more }

How Inference hooks inspect the organization's prompts. Roles excluded from
inspection are not reflected here. The endpoint address, request headers,
signing secret and blocked prompt message are never included.

circuit\_breaker\_tripped: boolean

Whether repeated endpoint failures have paused calls to the endpoint. While true, each prompt that would be inspected is handled as one that got no verdict.

deny\_message\_enabled: boolean

Whether the blocked prompt message is turned on. When on, the administrator's message, or a default when none is configured, is added to the error shown for a denied request.

enabled: boolean

Whether the organization's endpoint is asked for verdicts. Prompts are inspected only while `validate_prompts` is also true. False while the circuit breaker is tripped.



fail\_mode: "fail\_closed" or "fail\_open"

Whether a request that gets no verdict is allowed (`fail_open`) or blocked (`fail_closed`).

One of the following:

"fail\_closed"

"fail\_open"

prompt\_verdict\_timeout\_ms: number

The longest wait for a verdict on a prompt, in milliseconds.

rbac\_inclusion\_enabled: boolean

Whether only members of selected custom roles are inspected. While true, requests not tied to a member, such as those made with an API key, are not inspected.

rollout\_percentage: number

The percentage of requests that are inspected, from 0 to 100.

shadow\_mode: boolean

Whether verdicts are only recorded. While true, requests are never blocked, whatever `fail_mode` says.

validate\_prompts: boolean

Whether prompts are inspected while `enabled` is true.

validate\_tool\_calls: boolean

Whether the tool calls of an inspected request also wait for a verdict before they run. False while `validate_prompts` is false.



name: optional "inference\_hooks\_configuration"

defaultinference\_hooks\_configuration



VerifiedDomains object{ type: "verified\_domains", value, name }

The domains verified for the organization's parent organization. The
same for every organization under that parent, and returned only to API
keys that are not restricted to a single organization.



type: optional "verified\_domains"

defaultverified\_domains



value: array of object{ domain, idp\_connection\_ids, sso\_claude\_ai\_enforced, sso\_console\_enforced }

domain: string

The verified domain name.

idp\_connection\_ids: array of string

IDs of the IdP connections this domain routes single sign-on to, in the order they were added to the domain. Each matches an `id` in the identity\_providers setting, and can be used only while its single sign-on is enabled. Empty if the domain routes to none.

sso\_claude\_ai\_enforced: boolean

Whether single sign-on is required to sign in to Claude.ai with an email address on this domain.

sso\_console\_enforced: boolean

Whether single sign-on is required to sign in to the Claude Console with an email address on this domain.



name: optional "verified\_domains"

defaultverified\_domains



IdentityProviders object{ type: "identity\_providers", value, name }

The IdP connections of the organization's parent organization, oldest
first. The same for every organization under that parent, and returned
only to API keys that are not restricted to a single organization.



type: optional "identity\_providers"

defaultidentity\_providers



value: array of object{ id, directory\_sync\_enabled, shown\_at\_sign\_in, 2 more }

id: string

Unique identifier for the IdP connection.

directory\_sync\_enabled: boolean

Whether directory sync through this IdP connection is enabled.

shown\_at\_sign\_in: boolean

Whether the sign-in page lists this IdP connection while its single sign-on is enabled. When false, people can still sign in by starting from the identity provider.

sso\_enabled: boolean

Whether single sign-on through this IdP connection is enabled.

sso\_restricted\_to\_scim\_directory\_members: boolean

Whether sign-in with this IdP connection is limited to the people its SCIM directory lists as active, apart from primary owners and parent organization owners.



name: optional "identity\_providers"

defaultidentity\_providers



DefaultModel object{ type: "default\_model", value, name }

The organization-wide default model. A custom role's own default replaces it for
that role's members, and efficient mode replaces it in unified Chat and Cowork.
Omitted when there is no single organization-wide default or it is not a publicly
available model.



type: optional "default\_model"

defaultdefault\_model



value: object{ api\_name, effort\_level, effort\_level\_enforced, enforced }

The model and effort level that new conversations start with.

api\_name: string or null

The default model, or null when the organization uses the model Anthropic recommends.



effort\_level: "high" or "low" or "max" or 2 more or null

The effort level set for the default model, or null when the model's own default applies.

One of the following:

"high"

"low"

"max"

"medium"

"xhigh"

effort\_level\_enforced: boolean

Whether every new conversation on the default model starts at this effort level, even for members who chose another level before.

enforced: boolean

Whether every new conversation starts on the default model, even for members who chose another model before.



name: optional "default\_model"

defaultdefault\_model



ModelAccess object{ type: "model\_access", value, name }

The organization-wide access setting for each model that is publicly available
without separate approval. What a member can use also depends on their custom
roles, on offers the organization redeemed, and on efficient mode in unified Chat
and Cowork.



type: optional "model\_access"

defaultmodel\_access



value: array of object{ api\_name, enabled, max\_effort\_level }

api\_name: string

The model.

enabled: boolean

Whether the model is turned on for the organization.



max\_effort\_level: "high" or "low" or "max" or 2 more or null

The organization-wide limit on the effort level for the model, or null when none is set.

One of the following:

"high"

"low"

"max"

"medium"

"xhigh"



name: optional "model\_access"

defaultmodel\_access

Get effective organization settings

cURL

```
curl https://api.anthropic.com/v1/compliance/organizations/$ORGANIZATION_ID/settings \
    -H 'anthropic-version: 2026-10-21' \
    -H "Authorization: Bearer $ANTHROPIC_COMPLIANCE_API_KEY"
```

Response 200



```
{
  "api_keys": [
    {
      "id": "id",
      "created_at": "2019-12-27T18:11:19.117Z",
      "created_by_id": "created_by_id",
      "is_active": true,
      "name": "name",
      "scopes": [
        "string"
      ],
      "expires_at": "2019-12-27T18:11:19.117Z",
      "type": "compliance_api_key"
    }
  ],
  "organization_id": "organization_id",
  "settings": [
    {
      "name": "access_transparency_enabled",
      "value": true,
      "type": "boolean"
    }
  ],
  "type": "effective_organization_settings"
}
```

##### Response examples

Response 200



```
{
  "api_keys": [
    {
      "id": "id",
      "created_at": "2019-12-27T18:11:19.117Z",
      "created_by_id": "created_by_id",
      "is_active": true,
      "name": "name",
      "scopes": [
        "string"
      ],
      "expires_at": "2019-12-27T18:11:19.117Z",
      "type": "compliance_api_key"
    }
  ],
  "organization_id": "organization_id",
  "settings": [
    {
      "name": "access_transparency_enabled",
      "value": true,
      "type": "boolean"
    }
  ],
  "type": "effective_organization_settings"
}
```

Get effective organization settings/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Forganizations%2Fsettings%2Fretrieve+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
