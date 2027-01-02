# Deployments

API versionAPI version: 2023-06-01

LanguageLanguage: CLI



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/cli/beta/deployments).

##### Endpoints

##### [Create Deployment](https://platform.claude.com/docs/en/api/cli/beta/deployments/create?version=2023-06-01)

$ ant beta:deployments create

POST/v1/deployments

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Deployments](https://platform.claude.com/docs/en/api/cli/beta/deployments/list?version=2023-06-01)

$ ant beta:deployments list

GET/v1/deployments

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Get Deployment](https://platform.claude.com/docs/en/api/cli/beta/deployments/retrieve?version=2023-06-01)

$ ant beta:deployments retrieve

GET/v1/deployments/{deployment\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update Deployment](https://platform.claude.com/docs/en/api/cli/beta/deployments/update?version=2023-06-01)

$ ant beta:deployments update

POST/v1/deployments/{deployment\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Archive Deployment](https://platform.claude.com/docs/en/api/cli/beta/deployments/archive?version=2023-06-01)

$ ant beta:deployments archive

POST/v1/deployments/{deployment\_id}/archive

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Run Deployment Now](https://platform.claude.com/docs/en/api/cli/beta/deployments/run?version=2023-06-01)

$ ant beta:deployments run

POST/v1/deployments/{deployment\_id}/run

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Pause Deployment](https://platform.claude.com/docs/en/api/cli/beta/deployments/pause?version=2023-06-01)

$ ant beta:deployments pause

POST/v1/deployments/{deployment\_id}/pause

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Unpause Deployment](https://platform.claude.com/docs/en/api/cli/beta/deployments/unpause?version=2023-06-01)

$ ant beta:deployments unpause

POST/v1/deployments/{deployment\_id}/unpause

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### Models



beta\_managed\_agents\_agent\_archived\_deployment\_paused\_reason\_error: object{ type: "agent\_archived\_error" }

The deployment's agent was archived.

type: "agent\_archived\_error"



beta\_managed\_agents\_cron\_schedule: object{ type: "cron", expression, timezone, 2 more }

5-field POSIX cron schedule with computed runtime timestamps.

type: "cron"



expression: string

5-field POSIX cron expression: minute hour day-of-month month day-of-week (e.g., "0 9 \* \* 1-5" for weekdays at 9am). Day-of-week is 0-7 where 0 and 7 both mean Sunday. Extended cron syntax - seconds or year fields, and the special characters L, W, #, and ? - is not supported, nor are predefined shortcuts (@daily).

minLength1

maxLength256



timezone: string

IANA timezone identifier (e.g., "America/Los\_Angeles", "UTC").

minLength1



last\_run\_at: optional string

Time the most recent scheduled run actually started. Null until one completes; preserved after the deployment is archived. Manual runs do not update this.

formatdate-time

upcoming\_runs\_at: optional array of string

Up to 5 timestamps of upcoming cron occurrences. Non-empty for active and paused deployments (reflects what the schedule would do if unpaused); empty once the deployment is archived (`archived_at` set). Each fire is offset by a small per-schedule jitter, so a run will actually start at or shortly after its listed time.



beta\_managed\_agents\_cron\_schedule\_params: object{ type: "cron", expression, timezone }

5-field POSIX cron schedule. Literal wall-clock matching in the configured timezone.

type: "cron"



expression: string

5-field POSIX cron expression: minute hour day-of-month month day-of-week (e.g., "0 9 \* \* 1-5" for weekdays at 9am). Day-of-week is 0-7 where 0 and 7 both mean Sunday. Extended cron syntax - seconds or year fields, and the special characters L, W, #, and ? - is not supported, nor are predefined shortcuts (@daily).

minLength1

maxLength256



timezone: string

Required. IANA timezone identifier (e.g., "America/Los\_Angeles", "UTC"). Validated against the IANA timezone database.

minLength1



beta\_managed\_agents\_deployment: object{ type: "deployment", id, agent, 14 more }

A deployment is a configured instance of an agent — it binds the agent to everything needed to run it autonomously: an environment, credentials, initial events, and an optional schedule.

type: "deployment"

id: string

Unique identifier for this deployment.



agent: object{ type: "agent", id, version }

Reference to the agent this deployment runs, resolved to a concrete version.

type: "agent"

id: string



version: number

formatint32



archived\_at: string

Time the deployment was archived. Null if not archived.

formatdate-time



created\_at: string

Time the deployment was created.

formatdate-time

description: string

Description of what the deployment does.

environment\_id: string

ID of the `environment` where sessions run.



initial\_events: array of [BetaManagedAgentsDeploymentInitialEvent](https://platform.claude.com/docs/en/api/cli/beta/deployments?version=2023-06-01)

Events sent to each session immediately after creation.

One of the following:



beta\_managed\_agents\_deployment\_user\_message\_event: object{ type: "user.message", content }

A user message sent to the session.



beta\_managed\_agents\_deployment\_user\_define\_outcome\_event: object{ type: "user.define\_outcome", description, rubric, max\_iterations }

An outcome the agent should work toward. The agent begins work on receipt.



beta\_managed\_agents\_deployment\_system\_message\_event: object{ type: "system.message", content }

Privileged context for the accompanying turn and all subsequent turns, appended to the session's system context as a `role: "system"` turn rather than replacing the top-level system prompt.

type: "system.message"



content: array of [BetaManagedAgentsSystemContentBlock](https://platform.claude.com/docs/en/api/cli/beta/sessions?version=2023-06-01) { type: "text", text }

System content blocks to append. Text-only.

type: "text"



text: string

The text content.

minLength1

metadata: map[string]

Arbitrary key-value metadata. Maximum 16 pairs.

name: string

Human-readable name.



paused\_reason: [BetaManagedAgentsManualDeploymentPausedReason](https://platform.claude.com/docs/en/api/cli/beta/deployments?version=2023-06-01) or [BetaManagedAgentsErrorDeploymentPausedReason](https://platform.claude.com/docs/en/api/cli/beta/deployments?version=2023-06-01)

Why the deployment is `paused`. Non-null exactly when `status` is `paused`; null otherwise.

One of the following:



resources: array of [BetaManagedAgentsSessionResourceConfig](https://platform.claude.com/docs/en/api/cli/beta/deployments?version=2023-06-01)

Resources attached to sessions created from this deployment. Echoes the input minus write-only credentials.

One of the following:



beta\_managed\_agents\_github\_repository\_resource\_config: object{ type: "github\_repository", url, checkout, mount\_path }

A GitHub repository mounted into each session's container. The authorization token is write-only and never returned.



beta\_managed\_agents\_file\_resource\_config: object{ type: "file", file\_id, mount\_path }

A file mounted into each session's container.

type: "file"

file\_id: string

ID of a previously uploaded file.

mount\_path: optional string

Mount path in the container. Defaults to `/mnt/session/uploads/<file_id>`.



beta\_managed\_agents\_memory\_store\_resource\_config: object{ type: "memory\_store", memory\_store\_id, access, instructions }

A memory store attached to each session created from this deployment.

type: "memory\_store"

memory\_store\_id: string

The memory store ID (memstore\_...). Must belong to the caller's organization and workspace.



access: optional "read\_write" or "read\_only"

Access mode for the mounted store. Defaults to `read_write`. `read_only` mounts the store as a read-only filesystem.

One of the following:

"read\_write"

"read\_only"

instructions: optional string

Per-attachment guidance for the agent on how to use this store. Rendered into the memory section of the system prompt. Max 4096 chars.



schedule: object{ type: "cron", expression, timezone, 2 more }

Recurring cron schedule. Presence enables scheduled execution; null means manual-only. Includes computed timestamps (next fire times, last run) on the cron variant.

type: "cron"



expression: string

5-field POSIX cron expression: minute hour day-of-month month day-of-week (e.g., "0 9 \* \* 1-5" for weekdays at 9am). Day-of-week is 0-7 where 0 and 7 both mean Sunday. Extended cron syntax - seconds or year fields, and the special characters L, W, #, and ? - is not supported, nor are predefined shortcuts (@daily).

minLength1

maxLength256



timezone: string

IANA timezone identifier (e.g., "America/Los\_Angeles", "UTC").

minLength1



last\_run\_at: optional string

Time the most recent scheduled run actually started. Null until one completes; preserved after the deployment is archived. Manual runs do not update this.

formatdate-time

upcoming\_runs\_at: optional array of string

Up to 5 timestamps of upcoming cron occurrences. Non-empty for active and paused deployments (reflects what the schedule would do if unpaused); empty once the deployment is archived (`archived_at` set). Each fire is offset by a small per-schedule jitter, so a run will actually start at or shortly after its listed time.



status: "active" or "paused"

Computed status of the deployment: `active` or `paused`. Archived deployments report `active` with `archived_at` set.

One of the following:

"active"

The deployment is active and can run sessions. Archived deployments also report this status; check `archived_at` to distinguish them.

"paused"

The deployment is paused. Autonomous triggers are suppressed; manual runs are still permitted.



updated\_at: string

Time the deployment was last updated.

formatdate-time

vault\_ids: array of string

Vault IDs supplying stored credentials for sessions created from this deployment.



budget: optional object{ type: "limit", max\_list\_cost }

Spend ceiling stamped onto each session created from this deployment. Absent when no budget is set.

type: "limit"



max\_list\_cost: object{ amount, currency }

Maximum list cost the session may accrue. List price is used regardless of any negotiated discount, so the cap fires at or before the actual charge.

amount: string

Amount in minor units of the currency, as an integer decimal string with no leading zeros: "2500" is $25.00 and "50" is fifty cents. A string rather than a number so no float rounding is ever applied.

currency: "USD"

Uppercase ISO-4217 currency code. `USD` is the only currency currently supported; the accepted set is closed and grows only when a new currency is priced.



beta\_managed\_agents\_deployment\_initial\_event: [BetaManagedAgentsDeploymentUserMessageEvent](https://platform.claude.com/docs/en/api/cli/beta/deployments?version=2023-06-01) or [BetaManagedAgentsDeploymentUserDefineOutcomeEvent](https://platform.claude.com/docs/en/api/cli/beta/deployments?version=2023-06-01) or [BetaManagedAgentsDeploymentSystemMessageEvent](https://platform.claude.com/docs/en/api/cli/beta/deployments?version=2023-06-01)

An event sent to a session immediately after it is created. Supports `user.message`, `user.define_outcome`, and `system.message`.



beta\_managed\_agents\_deployment\_user\_message\_event: object{ type: "user.message", content }

A user message sent to the session.



beta\_managed\_agents\_deployment\_user\_define\_outcome\_event: object{ type: "user.define\_outcome", description, rubric, max\_iterations }

An outcome the agent should work toward. The agent begins work on receipt.



beta\_managed\_agents\_deployment\_system\_message\_event: object{ type: "system.message", content }

Privileged context for the accompanying turn and all subsequent turns, appended to the session's system context as a `role: "system"` turn rather than replacing the top-level system prompt.

type: "system.message"



content: array of [BetaManagedAgentsSystemContentBlock](https://platform.claude.com/docs/en/api/cli/beta/sessions?version=2023-06-01) { type: "text", text }

System content blocks to append. Text-only.

type: "text"



text: string

The text content.

minLength1



beta\_managed\_agents\_deployment\_initial\_event\_params: [BetaManagedAgentsUserMessageEventParams](https://platform.claude.com/docs/en/api/cli/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsUserDefineOutcomeEventParams](https://platform.claude.com/docs/en/api/cli/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsSystemMessageEventParams](https://platform.claude.com/docs/en/api/cli/beta/sessions/events?version=2023-06-01)

An event sent to a session immediately after it is created. Supports `user.message`, `user.define_outcome`, and `system.message`.



beta\_managed\_agents\_user\_message\_event\_params: object{ type: "user.message", content }

Parameters for sending a user message to the session.



beta\_managed\_agents\_user\_define\_outcome\_event\_params: object{ type: "user.define\_outcome", description, rubric, max\_iterations }

Parameters for defining an outcome the agent should work toward. The agent begins work on receipt.



beta\_managed\_agents\_system\_message\_event\_params: object{ type: "system.message", content }

Privileged context for the accompanying turn and all subsequent turns, appended to the session's system context as a `role: "system"` turn rather than replacing the top-level system prompt. At most one per request: it must be the final event and immediately follow the `user.message`, `user.tool_result`, or `user.custom_tool_result` it accompanies. Only supported on models that accept mid-conversation system messages.

type: "system.message"



content: array of [BetaManagedAgentsSystemContentBlock](https://platform.claude.com/docs/en/api/cli/beta/sessions?version=2023-06-01) { type: "text", text }

System content blocks to append. Text-only.

type: "text"



text: string

The text content.

minLength1



beta\_managed\_agents\_deployment\_paused\_reason: [BetaManagedAgentsManualDeploymentPausedReason](https://platform.claude.com/docs/en/api/cli/beta/deployments?version=2023-06-01) or [BetaManagedAgentsErrorDeploymentPausedReason](https://platform.claude.com/docs/en/api/cli/beta/deployments?version=2023-06-01)

Why a deployment is paused. Non-null exactly when `status` is `paused`.



beta\_managed\_agents\_manual\_deployment\_paused\_reason: object{ type: "manual" }

The caller invoked the pause endpoint on the deployment.

type: "manual"



beta\_managed\_agents\_error\_deployment\_paused\_reason: object{ type: "error", error }

A scheduled fire recorded a failed run whose error auto-pauses the deployment.

type: "error"



error: [BetaManagedAgentsEnvironmentArchivedDeploymentPausedReasonError](https://platform.claude.com/docs/en/api/cli/beta/deployments?version=2023-06-01) or [BetaManagedAgentsAgentArchivedDeploymentPausedReasonError](https://platform.claude.com/docs/en/api/cli/beta/deployments?version=2023-06-01) or [BetaManagedAgentsEnvironmentNotFoundDeploymentPausedReasonError](https://platform.claude.com/docs/en/api/cli/beta/deployments?version=2023-06-01) or 11 more

The failed run's error.

One of the following:



beta\_managed\_agents\_deployment\_paused\_reason\_error: [BetaManagedAgentsEnvironmentArchivedDeploymentPausedReasonError](https://platform.claude.com/docs/en/api/cli/beta/deployments?version=2023-06-01) or [BetaManagedAgentsAgentArchivedDeploymentPausedReasonError](https://platform.claude.com/docs/en/api/cli/beta/deployments?version=2023-06-01) or [BetaManagedAgentsEnvironmentNotFoundDeploymentPausedReasonError](https://platform.claude.com/docs/en/api/cli/beta/deployments?version=2023-06-01) or 11 more

The error that triggered an auto-pause. Matches the failed run's `error.type`.



beta\_managed\_agents\_environment\_archived\_deployment\_paused\_reason\_error: object{ type: "environment\_archived\_error" }

The deployment's environment was archived.

type: "environment\_archived\_error"



beta\_managed\_agents\_agent\_archived\_deployment\_paused\_reason\_error: object{ type: "agent\_archived\_error" }

The deployment's agent was archived.

type: "agent\_archived\_error"



beta\_managed\_agents\_environment\_not\_found\_deployment\_paused\_reason\_error: object{ type: "environment\_not\_found\_error" }

The deployment's environment no longer exists.

type: "environment\_not\_found\_error"



beta\_managed\_agents\_vault\_not\_found\_deployment\_paused\_reason\_error: object{ type: "vault\_not\_found\_error" }

A vault referenced by the deployment no longer exists.

type: "vault\_not\_found\_error"



beta\_managed\_agents\_file\_not\_found\_deployment\_paused\_reason\_error: object{ type: "file\_not\_found\_error" }

A file resource referenced by the deployment no longer exists.

type: "file\_not\_found\_error"



beta\_managed\_agents\_session\_resource\_not\_found\_deployment\_paused\_reason\_error: object{ type: "session\_resource\_not\_found\_error" }

A referenced resource no longer exists and its kind was not reported.

type: "session\_resource\_not\_found\_error"



beta\_managed\_agents\_workspace\_archived\_deployment\_paused\_reason\_error: object{ type: "workspace\_archived\_error" }

The deployment's workspace was archived.

type: "workspace\_archived\_error"



beta\_managed\_agents\_organization\_disabled\_deployment\_paused\_reason\_error: object{ type: "organization\_disabled\_error" }

The deployment's organization is disabled.

type: "organization\_disabled\_error"



beta\_managed\_agents\_memory\_store\_archived\_deployment\_paused\_reason\_error: object{ type: "memory\_store\_archived\_error" }

A memory store referenced by the deployment is archived.

type: "memory\_store\_archived\_error"



beta\_managed\_agents\_skill\_not\_found\_deployment\_paused\_reason\_error: object{ type: "skill\_not\_found\_error" }

A skill referenced by the deployment's agent no longer exists.

type: "skill\_not\_found\_error"



beta\_managed\_agents\_vault\_archived\_deployment\_paused\_reason\_error: object{ type: "vault\_archived\_error" }

A vault referenced by the deployment is archived.

type: "vault\_archived\_error"



beta\_managed\_agents\_unknown\_deployment\_paused\_reason\_error: object{ type: "unknown\_error" }

An unrecognized error auto-paused the deployment. A fallback variant; matches a run whose `error.type` is `unknown_error`.

type: "unknown\_error"



beta\_managed\_agents\_self\_hosted\_resources\_unsupported\_deployment\_paused\_reason\_error: object{ type: "self\_hosted\_resources\_unsupported\_error" }

The deployment configures resources, but its environment is self-hosted and cannot mount them.

type: "self\_hosted\_resources\_unsupported\_error"



beta\_managed\_agents\_mcp\_egress\_blocked\_deployment\_paused\_reason\_error: object{ type: "mcp\_egress\_blocked\_error" }

An MCP server host used by the deployment's agent is blocked by the environment's network policy.

type: "mcp\_egress\_blocked\_error"



beta\_managed\_agents\_deployment\_status: "active" or "paused"

Lifecycle status of a deployment.

"active"

The deployment is active and can run sessions. Archived deployments also report this status; check `archived_at` to distinguish them.

"paused"

The deployment is paused. Autonomous triggers are suppressed; manual runs are still permitted.



beta\_managed\_agents\_deployment\_system\_message\_event: object{ type: "system.message", content }

Privileged context for the accompanying turn and all subsequent turns, appended to the session's system context as a `role: "system"` turn rather than replacing the top-level system prompt.

type: "system.message"



content: array of [BetaManagedAgentsSystemContentBlock](https://platform.claude.com/docs/en/api/cli/beta/sessions?version=2023-06-01) { type: "text", text }

System content blocks to append. Text-only.

type: "text"



text: string

The text content.

minLength1



beta\_managed\_agents\_deployment\_user\_define\_outcome\_event: object{ type: "user.define\_outcome", description, rubric, max\_iterations }

An outcome the agent should work toward. The agent begins work on receipt.

type: "user.define\_outcome"

description: string

What the agent should produce. This is the task specification.



rubric: [BetaManagedAgentsFileRubric](https://platform.claude.com/docs/en/api/cli/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsTextRubric](https://platform.claude.com/docs/en/api/cli/beta/sessions/events?version=2023-06-01)

How to grade the outcome. Text or file reference.

One of the following:



beta\_managed\_agents\_file\_rubric: object{ type: "file", file\_id }

Rubric referenced by a file uploaded via the Files API.

type: "file"

file\_id: string

ID of the rubric file.



beta\_managed\_agents\_text\_rubric: object{ type: "text", content }

Rubric content provided inline as text.

type: "text"

content: string

Rubric content. Plain text or markdown — the grader treats it as freeform text.



max\_iterations: optional number

Eval→revision cycles before giving up. Default 3, max 20.

formatint32



beta\_managed\_agents\_deployment\_user\_message\_event: object{ type: "user.message", content }

A user message sent to the session.

type: "user.message"



content: array of [BetaManagedAgentsTextBlock](https://platform.claude.com/docs/en/api/cli/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsImageBlock](https://platform.claude.com/docs/en/api/cli/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsDocumentBlock](https://platform.claude.com/docs/en/api/cli/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsRedactedBlock](https://platform.claude.com/docs/en/api/cli/beta/sessions/events?version=2023-06-01)

Array of content blocks for the user message.

One of the following:



beta\_managed\_agents\_text\_block: object{ type: "text", text }

Regular text content.

type: "text"



text: string

The text content.

minLength1



beta\_managed\_agents\_image\_block: object{ type: "image", source }

Image content specified directly as base64 data or as a reference via a URL.



beta\_managed\_agents\_document\_block: object{ type: "document", source, context, title }

Document content, either specified directly as base64 data, as text, or as a reference via a URL.



beta\_managed\_agents\_redacted\_block: object{ type: "redacted" }

Placeholder for content withheld by Anthropic model policy.

type: "redacted"



beta\_managed\_agents\_environment\_archived\_deployment\_paused\_reason\_error: object{ type: "environment\_archived\_error" }

The deployment's environment was archived.

type: "environment\_archived\_error"



beta\_managed\_agents\_environment\_not\_found\_deployment\_paused\_reason\_error: object{ type: "environment\_not\_found\_error" }

The deployment's environment no longer exists.

type: "environment\_not\_found\_error"



beta\_managed\_agents\_error\_deployment\_paused\_reason: object{ type: "error", error }

A scheduled fire recorded a failed run whose error auto-pauses the deployment.

type: "error"



error: [BetaManagedAgentsEnvironmentArchivedDeploymentPausedReasonError](https://platform.claude.com/docs/en/api/cli/beta/deployments?version=2023-06-01) or [BetaManagedAgentsAgentArchivedDeploymentPausedReasonError](https://platform.claude.com/docs/en/api/cli/beta/deployments?version=2023-06-01) or [BetaManagedAgentsEnvironmentNotFoundDeploymentPausedReasonError](https://platform.claude.com/docs/en/api/cli/beta/deployments?version=2023-06-01) or 11 more

The failed run's error.

One of the following:



beta\_managed\_agents\_environment\_archived\_deployment\_paused\_reason\_error: object{ type: "environment\_archived\_error" }

The deployment's environment was archived.

type: "environment\_archived\_error"



beta\_managed\_agents\_agent\_archived\_deployment\_paused\_reason\_error: object{ type: "agent\_archived\_error" }

The deployment's agent was archived.

type: "agent\_archived\_error"



beta\_managed\_agents\_environment\_not\_found\_deployment\_paused\_reason\_error: object{ type: "environment\_not\_found\_error" }

The deployment's environment no longer exists.

type: "environment\_not\_found\_error"



beta\_managed\_agents\_vault\_not\_found\_deployment\_paused\_reason\_error: object{ type: "vault\_not\_found\_error" }

A vault referenced by the deployment no longer exists.

type: "vault\_not\_found\_error"



beta\_managed\_agents\_file\_not\_found\_deployment\_paused\_reason\_error: object{ type: "file\_not\_found\_error" }

A file resource referenced by the deployment no longer exists.

type: "file\_not\_found\_error"



beta\_managed\_agents\_session\_resource\_not\_found\_deployment\_paused\_reason\_error: object{ type: "session\_resource\_not\_found\_error" }

A referenced resource no longer exists and its kind was not reported.

type: "session\_resource\_not\_found\_error"



beta\_managed\_agents\_workspace\_archived\_deployment\_paused\_reason\_error: object{ type: "workspace\_archived\_error" }

The deployment's workspace was archived.

type: "workspace\_archived\_error"



beta\_managed\_agents\_organization\_disabled\_deployment\_paused\_reason\_error: object{ type: "organization\_disabled\_error" }

The deployment's organization is disabled.

type: "organization\_disabled\_error"



beta\_managed\_agents\_memory\_store\_archived\_deployment\_paused\_reason\_error: object{ type: "memory\_store\_archived\_error" }

A memory store referenced by the deployment is archived.

type: "memory\_store\_archived\_error"



beta\_managed\_agents\_skill\_not\_found\_deployment\_paused\_reason\_error: object{ type: "skill\_not\_found\_error" }

A skill referenced by the deployment's agent no longer exists.

type: "skill\_not\_found\_error"



beta\_managed\_agents\_vault\_archived\_deployment\_paused\_reason\_error: object{ type: "vault\_archived\_error" }

A vault referenced by the deployment is archived.

type: "vault\_archived\_error"



beta\_managed\_agents\_unknown\_deployment\_paused\_reason\_error: object{ type: "unknown\_error" }

An unrecognized error auto-paused the deployment. A fallback variant; matches a run whose `error.type` is `unknown_error`.

type: "unknown\_error"



beta\_managed\_agents\_self\_hosted\_resources\_unsupported\_deployment\_paused\_reason\_error: object{ type: "self\_hosted\_resources\_unsupported\_error" }

The deployment configures resources, but its environment is self-hosted and cannot mount them.

type: "self\_hosted\_resources\_unsupported\_error"



beta\_managed\_agents\_mcp\_egress\_blocked\_deployment\_paused\_reason\_error: object{ type: "mcp\_egress\_blocked\_error" }

An MCP server host used by the deployment's agent is blocked by the environment's network policy.

type: "mcp\_egress\_blocked\_error"



beta\_managed\_agents\_file\_not\_found\_deployment\_paused\_reason\_error: object{ type: "file\_not\_found\_error" }

A file resource referenced by the deployment no longer exists.

type: "file\_not\_found\_error"



beta\_managed\_agents\_file\_resource\_config: object{ type: "file", file\_id, mount\_path }

A file mounted into each session's container.

type: "file"

file\_id: string

ID of a previously uploaded file.

mount\_path: optional string

Mount path in the container. Defaults to `/mnt/session/uploads/<file_id>`.



beta\_managed\_agents\_github\_repository\_resource\_config: object{ type: "github\_repository", url, checkout, mount\_path }

A GitHub repository mounted into each session's container. The authorization token is write-only and never returned.

type: "github\_repository"

url: string

Github URL of the repository



checkout: optional [BetaManagedAgentsBranchCheckout](https://platform.claude.com/docs/en/api/cli/beta/sessions?version=2023-06-01) or [BetaManagedAgentsCommitCheckout](https://platform.claude.com/docs/en/api/cli/beta/sessions?version=2023-06-01)

Branch or commit to check out. Defaults to the repository's default branch.

One of the following:



beta\_managed\_agents\_branch\_checkout: object{ type: "branch", name }

type: "branch"



name: string

Branch name to check out.

minLength1

maxLength255



beta\_managed\_agents\_commit\_checkout: object{ type: "commit", sha }

type: "commit"



sha: string

Full commit SHA to check out.

minLength7

maxLength64

mount\_path: optional string

Mount path in the container. Defaults to `/workspace/<repo-name>`.



beta\_managed\_agents\_manual\_deployment\_paused\_reason: object{ type: "manual" }

The caller invoked the pause endpoint on the deployment.

type: "manual"



beta\_managed\_agents\_mcp\_egress\_blocked\_deployment\_paused\_reason\_error: object{ type: "mcp\_egress\_blocked\_error" }

An MCP server host used by the deployment's agent is blocked by the environment's network policy.

type: "mcp\_egress\_blocked\_error"



beta\_managed\_agents\_memory\_store\_archived\_deployment\_paused\_reason\_error: object{ type: "memory\_store\_archived\_error" }

A memory store referenced by the deployment is archived.

type: "memory\_store\_archived\_error"



beta\_managed\_agents\_memory\_store\_resource\_config: object{ type: "memory\_store", memory\_store\_id, access, instructions }

A memory store attached to each session created from this deployment.

type: "memory\_store"

memory\_store\_id: string

The memory store ID (memstore\_...). Must belong to the caller's organization and workspace.



access: optional "read\_write" or "read\_only"

Access mode for the mounted store. Defaults to `read_write`. `read_only` mounts the store as a read-only filesystem.

One of the following:

"read\_write"

"read\_only"

instructions: optional string

Per-attachment guidance for the agent on how to use this store. Rendered into the memory section of the system prompt. Max 4096 chars.



beta\_managed\_agents\_organization\_disabled\_deployment\_paused\_reason\_error: object{ type: "organization\_disabled\_error" }

The deployment's organization is disabled.

type: "organization\_disabled\_error"



beta\_managed\_agents\_schedule: object{ type: "cron", expression, timezone, 2 more }

A recurring schedule with computed runtime timestamps. Discriminated union — only cron is supported currently.

type: "cron"



expression: string

5-field POSIX cron expression: minute hour day-of-month month day-of-week (e.g., "0 9 \* \* 1-5" for weekdays at 9am). Day-of-week is 0-7 where 0 and 7 both mean Sunday. Extended cron syntax - seconds or year fields, and the special characters L, W, #, and ? - is not supported, nor are predefined shortcuts (@daily).

minLength1

maxLength256



timezone: string

IANA timezone identifier (e.g., "America/Los\_Angeles", "UTC").

minLength1



last\_run\_at: optional string

Time the most recent scheduled run actually started. Null until one completes; preserved after the deployment is archived. Manual runs do not update this.

formatdate-time

upcoming\_runs\_at: optional array of string

Up to 5 timestamps of upcoming cron occurrences. Non-empty for active and paused deployments (reflects what the schedule would do if unpaused); empty once the deployment is archived (`archived_at` set). Each fire is offset by a small per-schedule jitter, so a run will actually start at or shortly after its listed time.



beta\_managed\_agents\_schedule\_params: object{ type: "cron", expression, timezone }

A recurring schedule. Discriminated union — only cron is supported currently.

type: "cron"



expression: string

5-field POSIX cron expression: minute hour day-of-month month day-of-week (e.g., "0 9 \* \* 1-5" for weekdays at 9am). Day-of-week is 0-7 where 0 and 7 both mean Sunday. Extended cron syntax - seconds or year fields, and the special characters L, W, #, and ? - is not supported, nor are predefined shortcuts (@daily).

minLength1

maxLength256



timezone: string

Required. IANA timezone identifier (e.g., "America/Los\_Angeles", "UTC"). Validated against the IANA timezone database.

minLength1



beta\_managed\_agents\_self\_hosted\_resources\_unsupported\_deployment\_paused\_reason\_error: object{ type: "self\_hosted\_resources\_unsupported\_error" }

The deployment configures resources, but its environment is self-hosted and cannot mount them.

type: "self\_hosted\_resources\_unsupported\_error"



beta\_managed\_agents\_session\_resource\_config: [BetaManagedAgentsGitHubRepositoryResourceConfig](https://platform.claude.com/docs/en/api/cli/beta/deployments?version=2023-06-01) or [BetaManagedAgentsFileResourceConfig](https://platform.claude.com/docs/en/api/cli/beta/deployments?version=2023-06-01) or [BetaManagedAgentsMemoryStoreResourceConfig](https://platform.claude.com/docs/en/api/cli/beta/deployments?version=2023-06-01)

A configured session resource. Echoes the input minus write-only credentials.



beta\_managed\_agents\_github\_repository\_resource\_config: object{ type: "github\_repository", url, checkout, mount\_path }

A GitHub repository mounted into each session's container. The authorization token is write-only and never returned.



beta\_managed\_agents\_file\_resource\_config: object{ type: "file", file\_id, mount\_path }

A file mounted into each session's container.

type: "file"

file\_id: string

ID of a previously uploaded file.

mount\_path: optional string

Mount path in the container. Defaults to `/mnt/session/uploads/<file_id>`.



beta\_managed\_agents\_memory\_store\_resource\_config: object{ type: "memory\_store", memory\_store\_id, access, instructions }

A memory store attached to each session created from this deployment.

type: "memory\_store"

memory\_store\_id: string

The memory store ID (memstore\_...). Must belong to the caller's organization and workspace.



access: optional "read\_write" or "read\_only"

Access mode for the mounted store. Defaults to `read_write`. `read_only` mounts the store as a read-only filesystem.

One of the following:

"read\_write"

"read\_only"

instructions: optional string

Per-attachment guidance for the agent on how to use this store. Rendered into the memory section of the system prompt. Max 4096 chars.



beta\_managed\_agents\_session\_resource\_not\_found\_deployment\_paused\_reason\_error: object{ type: "session\_resource\_not\_found\_error" }

A referenced resource no longer exists and its kind was not reported.

type: "session\_resource\_not\_found\_error"



beta\_managed\_agents\_skill\_not\_found\_deployment\_paused\_reason\_error: object{ type: "skill\_not\_found\_error" }

A skill referenced by the deployment's agent no longer exists.

type: "skill\_not\_found\_error"



beta\_managed\_agents\_unknown\_deployment\_paused\_reason\_error: object{ type: "unknown\_error" }

An unrecognized error auto-paused the deployment. A fallback variant; matches a run whose `error.type` is `unknown_error`.

type: "unknown\_error"



beta\_managed\_agents\_vault\_archived\_deployment\_paused\_reason\_error: object{ type: "vault\_archived\_error" }

A vault referenced by the deployment is archived.

type: "vault\_archived\_error"



beta\_managed\_agents\_vault\_not\_found\_deployment\_paused\_reason\_error: object{ type: "vault\_not\_found\_error" }

A vault referenced by the deployment no longer exists.

type: "vault\_not\_found\_error"



beta\_managed\_agents\_workspace\_archived\_deployment\_paused\_reason\_error: object{ type: "workspace\_archived\_error" }

The deployment's workspace was archived.

type: "workspace\_archived\_error"

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fcli%2Fbeta%2Fdeployments+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
