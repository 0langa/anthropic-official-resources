# Deployments

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/deployments).

##### Endpoints

##### [Create Deployment](https://platform.claude.com/docs/en/api/http/beta/deployments/create?version=2023-06-01)

POST/v1/deployments

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Deployments](https://platform.claude.com/docs/en/api/http/beta/deployments/list?version=2023-06-01)

GET/v1/deployments

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Get Deployment](https://platform.claude.com/docs/en/api/http/beta/deployments/retrieve?version=2023-06-01)

GET/v1/deployments/{deployment\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update Deployment](https://platform.claude.com/docs/en/api/http/beta/deployments/update?version=2023-06-01)

POST/v1/deployments/{deployment\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Archive Deployment](https://platform.claude.com/docs/en/api/http/beta/deployments/archive?version=2023-06-01)

POST/v1/deployments/{deployment\_id}/archive

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Run Deployment Now](https://platform.claude.com/docs/en/api/http/beta/deployments/run?version=2023-06-01)

POST/v1/deployments/{deployment\_id}/run

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Pause Deployment](https://platform.claude.com/docs/en/api/http/beta/deployments/pause?version=2023-06-01)

POST/v1/deployments/{deployment\_id}/pause

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Unpause Deployment](https://platform.claude.com/docs/en/api/http/beta/deployments/unpause?version=2023-06-01)

POST/v1/deployments/{deployment\_id}/unpause

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### Models



BetaManagedAgentsAgentArchivedDeploymentPausedReasonError object{ type: "agent\_archived\_error" }

The deployment's agent was archived.

type: "agent\_archived\_error"



BetaManagedAgentsCronSchedule object{ type: "cron", expression, timezone, 2 more }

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

last\_run\_at: optional string or null

Time the most recent scheduled run actually started. Null until one completes; preserved after the deployment is archived. Manual runs do not update this.

formatdate-time

upcoming\_runs\_at: optional array of string

Up to 5 timestamps of upcoming cron occurrences. Non-empty for active and paused deployments (reflects what the schedule would do if unpaused); empty once the deployment is archived (`archived_at` set). Each fire is offset by a small per-schedule jitter, so a run will actually start at or shortly after its listed time.



BetaManagedAgentsCronScheduleParams object{ type: "cron", expression, timezone }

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

BetaManagedAgentsDeployment object{ type: "deployment", id, agent, 14 more }

A deployment is a configured instance of an agent — it binds the agent to everything needed to run it autonomously: an environment, credentials, initial events, and an optional schedule.

type: "deployment"

id: string

Unique identifier for this deployment.



agent: [BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) { type: "agent", id, version }

Reference to the agent this deployment runs, resolved to a concrete version.

type: "agent"

id: string



version: number

formatint32



archived\_at: string or null

Time the deployment was archived. Null if not archived.

formatdate-time



created\_at: string

Time the deployment was created.

formatdate-time

description: string or null

Description of what the deployment does.

environment\_id: string

ID of the `environment` where sessions run.



initial\_events: array of [BetaManagedAgentsDeploymentInitialEvent](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01)

Events sent to each session immediately after creation.

One of the following:



BetaManagedAgentsDeploymentUserMessageEvent object{ type: "user.message", content }

A user message sent to the session.



BetaManagedAgentsDeploymentUserDefineOutcomeEvent object{ type: "user.define\_outcome", description, rubric, max\_iterations }

An outcome the agent should work toward. The agent begins work on receipt.



BetaManagedAgentsDeploymentSystemMessageEvent object{ type: "system.message", content }

Privileged context for the accompanying turn and all subsequent turns, appended to the session's system context as a `role: "system"` turn rather than replacing the top-level system prompt.

type: "system.message"



content: array of [BetaManagedAgentsSystemContentBlock](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { type: "text", text }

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

paused\_reason: [BetaManagedAgentsDeploymentPausedReason](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01) or null

Why the deployment is `paused`. Non-null exactly when `status` is `paused`; null otherwise.

One of the following:



BetaManagedAgentsManualDeploymentPausedReason object{ type: "manual" }

The caller invoked the pause endpoint on the deployment.

type: "manual"



BetaManagedAgentsErrorDeploymentPausedReason object{ type: "error", error }

A scheduled fire recorded a failed run whose error auto-pauses the deployment.

type: "error"



error: [BetaManagedAgentsDeploymentPausedReasonError](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01)

The failed run's error.

One of the following:



resources: array of [BetaManagedAgentsSessionResourceConfig](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01)

Resources attached to sessions created from this deployment. Echoes the input minus write-only credentials.

One of the following:



BetaManagedAgentsGitHubRepositoryResourceConfig object{ type: "github\_repository", url, checkout, mount\_path }

A GitHub repository mounted into each session's container. The authorization token is write-only and never returned.



BetaManagedAgentsFileResourceConfig object{ type: "file", file\_id, mount\_path }

A file mounted into each session's container.

type: "file"

file\_id: string

ID of a previously uploaded file.

mount\_path: optional string or null

Mount path in the container. Defaults to `/mnt/session/uploads/<file_id>`.



BetaManagedAgentsMemoryStoreResourceConfig object{ type: "memory\_store", memory\_store\_id, access, instructions }

A memory store attached to each session created from this deployment.

type: "memory\_store"

memory\_store\_id: string

The memory store ID (memstore\_...). Must belong to the caller's organization and workspace.



access: optional "read\_write" or "read\_only" or null

Access mode for the mounted store. Defaults to `read_write`. `read_only` mounts the store as a read-only filesystem.

One of the following:

"read\_write"

"read\_only"

instructions: optional string or null

Per-attachment guidance for the agent on how to use this store. Rendered into the memory section of the system prompt. Max 4096 chars.



schedule: [BetaManagedAgentsSchedule](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01) { type: "cron", expression, timezone, 2 more } or null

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

last\_run\_at: optional string or null

Time the most recent scheduled run actually started. Null until one completes; preserved after the deployment is archived. Manual runs do not update this.

formatdate-time

upcoming\_runs\_at: optional array of string

Up to 5 timestamps of upcoming cron occurrences. Non-empty for active and paused deployments (reflects what the schedule would do if unpaused); empty once the deployment is archived (`archived_at` set). Each fire is offset by a small per-schedule jitter, so a run will actually start at or shortly after its listed time.



status: [BetaManagedAgentsDeploymentStatus](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01)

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

budget: optional [BetaManagedAgentsBudgetLimit](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { type: "limit", max\_list\_cost } or null

Spend ceiling stamped onto each session created from this deployment. Absent when no budget is set.

type: "limit"



max\_list\_cost: [BetaMonetaryAmount](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01) { amount, currency }

Maximum list cost the session may accrue. List price is used regardless of any negotiated discount, so the cap fires at or before the actual charge.

amount: string

Amount in minor units of the currency, as an integer decimal string with no leading zeros: "2500" is $25.00 and "50" is fifty cents. A string rather than a number so no float rounding is ever applied.

currency: [BetaCurrency](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01)

Uppercase ISO-4217 currency code. `USD` is the only currency currently supported; the accepted set is closed and grows only when a new currency is priced.



BetaManagedAgentsDeploymentInitialEvent = [BetaManagedAgentsDeploymentUserMessageEvent](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01) or [BetaManagedAgentsDeploymentUserDefineOutcomeEvent](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01) or [BetaManagedAgentsDeploymentSystemMessageEvent](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01)

An event sent to a session immediately after it is created. Supports `user.message`, `user.define_outcome`, and `system.message`.

One of the following:



BetaManagedAgentsDeploymentUserMessageEvent object{ type: "user.message", content }

A user message sent to the session.



BetaManagedAgentsDeploymentUserDefineOutcomeEvent object{ type: "user.define\_outcome", description, rubric, max\_iterations }

An outcome the agent should work toward. The agent begins work on receipt.



BetaManagedAgentsDeploymentSystemMessageEvent object{ type: "system.message", content }

Privileged context for the accompanying turn and all subsequent turns, appended to the session's system context as a `role: "system"` turn rather than replacing the top-level system prompt.

type: "system.message"



content: array of [BetaManagedAgentsSystemContentBlock](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { type: "text", text }

System content blocks to append. Text-only.

type: "text"



text: string

The text content.

minLength1



BetaManagedAgentsDeploymentInitialEventParams = [BetaManagedAgentsUserMessageEventParams](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsUserDefineOutcomeEventParams](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsSystemMessageEventParams](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

An event sent to a session immediately after it is created. Supports `user.message`, `user.define_outcome`, and `system.message`.

One of the following:



BetaManagedAgentsUserMessageEventParams object{ type: "user.message", content }

Parameters for sending a user message to the session.



BetaManagedAgentsUserDefineOutcomeEventParams object{ type: "user.define\_outcome", description, rubric, max\_iterations }

Parameters for defining an outcome the agent should work toward. The agent begins work on receipt.



BetaManagedAgentsSystemMessageEventParams object{ type: "system.message", content }

Privileged context for the accompanying turn and all subsequent turns, appended to the session's system context as a `role: "system"` turn rather than replacing the top-level system prompt. At most one per request: it must be the final event and immediately follow the `user.message`, `user.tool_result`, or `user.custom_tool_result` it accompanies. Only supported on models that accept mid-conversation system messages.

type: "system.message"



content: array of [BetaManagedAgentsSystemContentBlock](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { type: "text", text }

System content blocks to append. Text-only.

type: "text"



text: string

The text content.

minLength1



BetaManagedAgentsDeploymentPausedReason = [BetaManagedAgentsManualDeploymentPausedReason](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01) or [BetaManagedAgentsErrorDeploymentPausedReason](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01)

Why a deployment is paused. Non-null exactly when `status` is `paused`.

One of the following:



BetaManagedAgentsManualDeploymentPausedReason object{ type: "manual" }

The caller invoked the pause endpoint on the deployment.

type: "manual"



BetaManagedAgentsErrorDeploymentPausedReason object{ type: "error", error }

A scheduled fire recorded a failed run whose error auto-pauses the deployment.

type: "error"



error: [BetaManagedAgentsDeploymentPausedReasonError](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01)

The failed run's error.

One of the following:



BetaManagedAgentsEnvironmentArchivedDeploymentPausedReasonError object{ type: "environment\_archived\_error" }

The deployment's environment was archived.

type: "environment\_archived\_error"



BetaManagedAgentsAgentArchivedDeploymentPausedReasonError object{ type: "agent\_archived\_error" }

The deployment's agent was archived.

type: "agent\_archived\_error"



BetaManagedAgentsEnvironmentNotFoundDeploymentPausedReasonError object{ type: "environment\_not\_found\_error" }

The deployment's environment no longer exists.

type: "environment\_not\_found\_error"



BetaManagedAgentsVaultNotFoundDeploymentPausedReasonError object{ type: "vault\_not\_found\_error" }

A vault referenced by the deployment no longer exists.

type: "vault\_not\_found\_error"



BetaManagedAgentsFileNotFoundDeploymentPausedReasonError object{ type: "file\_not\_found\_error" }

A file resource referenced by the deployment no longer exists.

type: "file\_not\_found\_error"



BetaManagedAgentsSessionResourceNotFoundDeploymentPausedReasonError object{ type: "session\_resource\_not\_found\_error" }

A referenced resource no longer exists and its kind was not reported.

type: "session\_resource\_not\_found\_error"



BetaManagedAgentsWorkspaceArchivedDeploymentPausedReasonError object{ type: "workspace\_archived\_error" }

The deployment's workspace was archived.

type: "workspace\_archived\_error"



BetaManagedAgentsOrganizationDisabledDeploymentPausedReasonError object{ type: "organization\_disabled\_error" }

The deployment's organization is disabled.

type: "organization\_disabled\_error"



BetaManagedAgentsMemoryStoreArchivedDeploymentPausedReasonError object{ type: "memory\_store\_archived\_error" }

A memory store referenced by the deployment is archived.

type: "memory\_store\_archived\_error"



BetaManagedAgentsSkillNotFoundDeploymentPausedReasonError object{ type: "skill\_not\_found\_error" }

A skill referenced by the deployment's agent no longer exists.

type: "skill\_not\_found\_error"



BetaManagedAgentsVaultArchivedDeploymentPausedReasonError object{ type: "vault\_archived\_error" }

A vault referenced by the deployment is archived.

type: "vault\_archived\_error"



BetaManagedAgentsUnknownDeploymentPausedReasonError object{ type: "unknown\_error" }

An unrecognized error auto-paused the deployment. A fallback variant; matches a run whose `error.type` is `unknown_error`.

type: "unknown\_error"



BetaManagedAgentsSelfHostedResourcesUnsupportedDeploymentPausedReasonError object{ type: "self\_hosted\_resources\_unsupported\_error" }

The deployment configures resources, but its environment is self-hosted and cannot mount them.

type: "self\_hosted\_resources\_unsupported\_error"



BetaManagedAgentsMCPEgressBlockedDeploymentPausedReasonError object{ type: "mcp\_egress\_blocked\_error" }

An MCP server host used by the deployment's agent is blocked by the environment's network policy.

type: "mcp\_egress\_blocked\_error"



BetaManagedAgentsDeploymentPausedReasonError = [BetaManagedAgentsEnvironmentArchivedDeploymentPausedReasonError](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01) or [BetaManagedAgentsAgentArchivedDeploymentPausedReasonError](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01) or [BetaManagedAgentsEnvironmentNotFoundDeploymentPausedReasonError](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01) or 11 more

The error that triggered an auto-pause. Matches the failed run's `error.type`.

One of the following:



BetaManagedAgentsEnvironmentArchivedDeploymentPausedReasonError object{ type: "environment\_archived\_error" }

The deployment's environment was archived.

type: "environment\_archived\_error"



BetaManagedAgentsAgentArchivedDeploymentPausedReasonError object{ type: "agent\_archived\_error" }

The deployment's agent was archived.

type: "agent\_archived\_error"



BetaManagedAgentsEnvironmentNotFoundDeploymentPausedReasonError object{ type: "environment\_not\_found\_error" }

The deployment's environment no longer exists.

type: "environment\_not\_found\_error"



BetaManagedAgentsVaultNotFoundDeploymentPausedReasonError object{ type: "vault\_not\_found\_error" }

A vault referenced by the deployment no longer exists.

type: "vault\_not\_found\_error"



BetaManagedAgentsFileNotFoundDeploymentPausedReasonError object{ type: "file\_not\_found\_error" }

A file resource referenced by the deployment no longer exists.

type: "file\_not\_found\_error"



BetaManagedAgentsSessionResourceNotFoundDeploymentPausedReasonError object{ type: "session\_resource\_not\_found\_error" }

A referenced resource no longer exists and its kind was not reported.

type: "session\_resource\_not\_found\_error"



BetaManagedAgentsWorkspaceArchivedDeploymentPausedReasonError object{ type: "workspace\_archived\_error" }

The deployment's workspace was archived.

type: "workspace\_archived\_error"



BetaManagedAgentsOrganizationDisabledDeploymentPausedReasonError object{ type: "organization\_disabled\_error" }

The deployment's organization is disabled.

type: "organization\_disabled\_error"



BetaManagedAgentsMemoryStoreArchivedDeploymentPausedReasonError object{ type: "memory\_store\_archived\_error" }

A memory store referenced by the deployment is archived.

type: "memory\_store\_archived\_error"



BetaManagedAgentsSkillNotFoundDeploymentPausedReasonError object{ type: "skill\_not\_found\_error" }

A skill referenced by the deployment's agent no longer exists.

type: "skill\_not\_found\_error"



BetaManagedAgentsVaultArchivedDeploymentPausedReasonError object{ type: "vault\_archived\_error" }

A vault referenced by the deployment is archived.

type: "vault\_archived\_error"



BetaManagedAgentsUnknownDeploymentPausedReasonError object{ type: "unknown\_error" }

An unrecognized error auto-paused the deployment. A fallback variant; matches a run whose `error.type` is `unknown_error`.

type: "unknown\_error"



BetaManagedAgentsSelfHostedResourcesUnsupportedDeploymentPausedReasonError object{ type: "self\_hosted\_resources\_unsupported\_error" }

The deployment configures resources, but its environment is self-hosted and cannot mount them.

type: "self\_hosted\_resources\_unsupported\_error"



BetaManagedAgentsMCPEgressBlockedDeploymentPausedReasonError object{ type: "mcp\_egress\_blocked\_error" }

An MCP server host used by the deployment's agent is blocked by the environment's network policy.

type: "mcp\_egress\_blocked\_error"



BetaManagedAgentsDeploymentStatus = "active" or "paused"

Lifecycle status of a deployment.

One of the following:

"active"

The deployment is active and can run sessions. Archived deployments also report this status; check `archived_at` to distinguish them.

"paused"

The deployment is paused. Autonomous triggers are suppressed; manual runs are still permitted.



BetaManagedAgentsDeploymentSystemMessageEvent object{ type: "system.message", content }

Privileged context for the accompanying turn and all subsequent turns, appended to the session's system context as a `role: "system"` turn rather than replacing the top-level system prompt.

type: "system.message"



content: array of [BetaManagedAgentsSystemContentBlock](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { type: "text", text }

System content blocks to append. Text-only.

type: "text"



text: string

The text content.

minLength1



BetaManagedAgentsDeploymentUserDefineOutcomeEvent object{ type: "user.define\_outcome", description, rubric, max\_iterations }

An outcome the agent should work toward. The agent begins work on receipt.

type: "user.define\_outcome"

description: string

What the agent should produce. This is the task specification.



rubric: [BetaManagedAgentsFileRubric](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsTextRubric](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

How to grade the outcome. Text or file reference.

One of the following:



BetaManagedAgentsFileRubric object{ type: "file", file\_id }

Rubric referenced by a file uploaded via the Files API.

type: "file"

file\_id: string

ID of the rubric file.



BetaManagedAgentsTextRubric object{ type: "text", content }

Rubric content provided inline as text.

type: "text"

content: string

Rubric content. Plain text or markdown — the grader treats it as freeform text.



max\_iterations: optional number or null

Eval→revision cycles before giving up. Default 3, max 20.

formatint32



BetaManagedAgentsDeploymentUserMessageEvent object{ type: "user.message", content }

A user message sent to the session.

type: "user.message"



content: array of [BetaManagedAgentsTextBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsImageBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsDocumentBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsRedactedBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

Array of content blocks for the user message.

One of the following:



BetaManagedAgentsTextBlock object{ type: "text", text }

Regular text content.

type: "text"



text: string

The text content.

minLength1



BetaManagedAgentsImageBlock object{ type: "image", source }

Image content specified directly as base64 data or as a reference via a URL.



BetaManagedAgentsDocumentBlock object{ type: "document", source, context, title }

Document content, either specified directly as base64 data, as text, or as a reference via a URL.



BetaManagedAgentsRedactedBlock object{ type: "redacted" }

Placeholder for content withheld by Anthropic model policy.

type: "redacted"



BetaManagedAgentsEnvironmentArchivedDeploymentPausedReasonError object{ type: "environment\_archived\_error" }

The deployment's environment was archived.

type: "environment\_archived\_error"



BetaManagedAgentsEnvironmentNotFoundDeploymentPausedReasonError object{ type: "environment\_not\_found\_error" }

The deployment's environment no longer exists.

type: "environment\_not\_found\_error"



BetaManagedAgentsErrorDeploymentPausedReason object{ type: "error", error }

A scheduled fire recorded a failed run whose error auto-pauses the deployment.

type: "error"



error: [BetaManagedAgentsDeploymentPausedReasonError](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01)

The failed run's error.

One of the following:



BetaManagedAgentsEnvironmentArchivedDeploymentPausedReasonError object{ type: "environment\_archived\_error" }

The deployment's environment was archived.

type: "environment\_archived\_error"



BetaManagedAgentsAgentArchivedDeploymentPausedReasonError object{ type: "agent\_archived\_error" }

The deployment's agent was archived.

type: "agent\_archived\_error"



BetaManagedAgentsEnvironmentNotFoundDeploymentPausedReasonError object{ type: "environment\_not\_found\_error" }

The deployment's environment no longer exists.

type: "environment\_not\_found\_error"



BetaManagedAgentsVaultNotFoundDeploymentPausedReasonError object{ type: "vault\_not\_found\_error" }

A vault referenced by the deployment no longer exists.

type: "vault\_not\_found\_error"



BetaManagedAgentsFileNotFoundDeploymentPausedReasonError object{ type: "file\_not\_found\_error" }

A file resource referenced by the deployment no longer exists.

type: "file\_not\_found\_error"



BetaManagedAgentsSessionResourceNotFoundDeploymentPausedReasonError object{ type: "session\_resource\_not\_found\_error" }

A referenced resource no longer exists and its kind was not reported.

type: "session\_resource\_not\_found\_error"



BetaManagedAgentsWorkspaceArchivedDeploymentPausedReasonError object{ type: "workspace\_archived\_error" }

The deployment's workspace was archived.

type: "workspace\_archived\_error"



BetaManagedAgentsOrganizationDisabledDeploymentPausedReasonError object{ type: "organization\_disabled\_error" }

The deployment's organization is disabled.

type: "organization\_disabled\_error"



BetaManagedAgentsMemoryStoreArchivedDeploymentPausedReasonError object{ type: "memory\_store\_archived\_error" }

A memory store referenced by the deployment is archived.

type: "memory\_store\_archived\_error"



BetaManagedAgentsSkillNotFoundDeploymentPausedReasonError object{ type: "skill\_not\_found\_error" }

A skill referenced by the deployment's agent no longer exists.

type: "skill\_not\_found\_error"



BetaManagedAgentsVaultArchivedDeploymentPausedReasonError object{ type: "vault\_archived\_error" }

A vault referenced by the deployment is archived.

type: "vault\_archived\_error"



BetaManagedAgentsUnknownDeploymentPausedReasonError object{ type: "unknown\_error" }

An unrecognized error auto-paused the deployment. A fallback variant; matches a run whose `error.type` is `unknown_error`.

type: "unknown\_error"



BetaManagedAgentsSelfHostedResourcesUnsupportedDeploymentPausedReasonError object{ type: "self\_hosted\_resources\_unsupported\_error" }

The deployment configures resources, but its environment is self-hosted and cannot mount them.

type: "self\_hosted\_resources\_unsupported\_error"



BetaManagedAgentsMCPEgressBlockedDeploymentPausedReasonError object{ type: "mcp\_egress\_blocked\_error" }

An MCP server host used by the deployment's agent is blocked by the environment's network policy.

type: "mcp\_egress\_blocked\_error"



BetaManagedAgentsFileNotFoundDeploymentPausedReasonError object{ type: "file\_not\_found\_error" }

A file resource referenced by the deployment no longer exists.

type: "file\_not\_found\_error"



BetaManagedAgentsFileResourceConfig object{ type: "file", file\_id, mount\_path }

A file mounted into each session's container.

type: "file"

file\_id: string

ID of a previously uploaded file.

mount\_path: optional string or null

Mount path in the container. Defaults to `/mnt/session/uploads/<file_id>`.



BetaManagedAgentsGitHubRepositoryResourceConfig object{ type: "github\_repository", url, checkout, mount\_path }

A GitHub repository mounted into each session's container. The authorization token is write-only and never returned.

type: "github\_repository"

url: string

Github URL of the repository



checkout: optional [BetaManagedAgentsBranchCheckout](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) or [BetaManagedAgentsCommitCheckout](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) or null

Branch or commit to check out. Defaults to the repository's default branch.

One of the following:



BetaManagedAgentsBranchCheckout object{ type: "branch", name }

type: "branch"



name: string

Branch name to check out.

minLength1

maxLength255



BetaManagedAgentsCommitCheckout object{ type: "commit", sha }

type: "commit"



sha: string

Full commit SHA to check out.

minLength7

maxLength64

mount\_path: optional string or null

Mount path in the container. Defaults to `/workspace/<repo-name>`.



BetaManagedAgentsManualDeploymentPausedReason object{ type: "manual" }

The caller invoked the pause endpoint on the deployment.

type: "manual"



BetaManagedAgentsMCPEgressBlockedDeploymentPausedReasonError object{ type: "mcp\_egress\_blocked\_error" }

An MCP server host used by the deployment's agent is blocked by the environment's network policy.

type: "mcp\_egress\_blocked\_error"



BetaManagedAgentsMemoryStoreArchivedDeploymentPausedReasonError object{ type: "memory\_store\_archived\_error" }

A memory store referenced by the deployment is archived.

type: "memory\_store\_archived\_error"



BetaManagedAgentsMemoryStoreResourceConfig object{ type: "memory\_store", memory\_store\_id, access, instructions }

A memory store attached to each session created from this deployment.

type: "memory\_store"

memory\_store\_id: string

The memory store ID (memstore\_...). Must belong to the caller's organization and workspace.



access: optional "read\_write" or "read\_only" or null

Access mode for the mounted store. Defaults to `read_write`. `read_only` mounts the store as a read-only filesystem.

One of the following:

"read\_write"

"read\_only"

instructions: optional string or null

Per-attachment guidance for the agent on how to use this store. Rendered into the memory section of the system prompt. Max 4096 chars.



BetaManagedAgentsOrganizationDisabledDeploymentPausedReasonError object{ type: "organization\_disabled\_error" }

The deployment's organization is disabled.

type: "organization\_disabled\_error"



BetaManagedAgentsSchedule object{ type: "cron", expression, timezone, 2 more }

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

last\_run\_at: optional string or null

Time the most recent scheduled run actually started. Null until one completes; preserved after the deployment is archived. Manual runs do not update this.

formatdate-time

upcoming\_runs\_at: optional array of string

Up to 5 timestamps of upcoming cron occurrences. Non-empty for active and paused deployments (reflects what the schedule would do if unpaused); empty once the deployment is archived (`archived_at` set). Each fire is offset by a small per-schedule jitter, so a run will actually start at or shortly after its listed time.



BetaManagedAgentsScheduleParams object{ type: "cron", expression, timezone }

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

BetaManagedAgentsSelfHostedResourcesUnsupportedDeploymentPausedReasonError object{ type: "self\_hosted\_resources\_unsupported\_error" }

The deployment configures resources, but its environment is self-hosted and cannot mount them.

type: "self\_hosted\_resources\_unsupported\_error"



BetaManagedAgentsSessionResourceConfig = [BetaManagedAgentsGitHubRepositoryResourceConfig](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01) or [BetaManagedAgentsFileResourceConfig](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01) or [BetaManagedAgentsMemoryStoreResourceConfig](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01)

A configured session resource. Echoes the input minus write-only credentials.

One of the following:



BetaManagedAgentsGitHubRepositoryResourceConfig object{ type: "github\_repository", url, checkout, mount\_path }

A GitHub repository mounted into each session's container. The authorization token is write-only and never returned.



BetaManagedAgentsFileResourceConfig object{ type: "file", file\_id, mount\_path }

A file mounted into each session's container.

type: "file"

file\_id: string

ID of a previously uploaded file.

mount\_path: optional string or null

Mount path in the container. Defaults to `/mnt/session/uploads/<file_id>`.



BetaManagedAgentsMemoryStoreResourceConfig object{ type: "memory\_store", memory\_store\_id, access, instructions }

A memory store attached to each session created from this deployment.

type: "memory\_store"

memory\_store\_id: string

The memory store ID (memstore\_...). Must belong to the caller's organization and workspace.



access: optional "read\_write" or "read\_only" or null

Access mode for the mounted store. Defaults to `read_write`. `read_only` mounts the store as a read-only filesystem.

One of the following:

"read\_write"

"read\_only"

instructions: optional string or null

Per-attachment guidance for the agent on how to use this store. Rendered into the memory section of the system prompt. Max 4096 chars.



BetaManagedAgentsSessionResourceNotFoundDeploymentPausedReasonError object{ type: "session\_resource\_not\_found\_error" }

A referenced resource no longer exists and its kind was not reported.

type: "session\_resource\_not\_found\_error"



BetaManagedAgentsSkillNotFoundDeploymentPausedReasonError object{ type: "skill\_not\_found\_error" }

A skill referenced by the deployment's agent no longer exists.

type: "skill\_not\_found\_error"



BetaManagedAgentsUnknownDeploymentPausedReasonError object{ type: "unknown\_error" }

An unrecognized error auto-paused the deployment. A fallback variant; matches a run whose `error.type` is `unknown_error`.

type: "unknown\_error"



BetaManagedAgentsVaultArchivedDeploymentPausedReasonError object{ type: "vault\_archived\_error" }

A vault referenced by the deployment is archived.

type: "vault\_archived\_error"



BetaManagedAgentsVaultNotFoundDeploymentPausedReasonError object{ type: "vault\_not\_found\_error" }

A vault referenced by the deployment no longer exists.

type: "vault\_not\_found\_error"



BetaManagedAgentsWorkspaceArchivedDeploymentPausedReasonError object{ type: "workspace\_archived\_error" }

The deployment's workspace was archived.

type: "workspace\_archived\_error"

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fdeployments+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
