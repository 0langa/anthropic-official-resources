# Deployments

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/deployments).

##### Endpoints

##### [Create Deployment](https://platform.claude.com/docs/en/api/go/beta/deployments/create?version=2023-06-01)

client.Beta.Deployments.New(ctx, params) (\*[BetaManagedAgentsDeployment](https://platform.claude.com/docs/en/api/go/beta/deployments?version=2023-06-01), error)

POST/v1/deployments

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Deployments](https://platform.claude.com/docs/en/api/go/beta/deployments/list?version=2023-06-01)

client.Beta.Deployments.List(ctx, params) (\*PageCursor[[BetaManagedAgentsDeployment](https://platform.claude.com/docs/en/api/go/beta/deployments?version=2023-06-01)], error)

GET/v1/deployments

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Get Deployment](https://platform.claude.com/docs/en/api/go/beta/deployments/retrieve?version=2023-06-01)

client.Beta.Deployments.Get(ctx, deploymentID, query) (\*[BetaManagedAgentsDeployment](https://platform.claude.com/docs/en/api/go/beta/deployments?version=2023-06-01), error)

GET/v1/deployments/{deployment\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update Deployment](https://platform.claude.com/docs/en/api/go/beta/deployments/update?version=2023-06-01)

client.Beta.Deployments.Update(ctx, deploymentID, params) (\*[BetaManagedAgentsDeployment](https://platform.claude.com/docs/en/api/go/beta/deployments?version=2023-06-01), error)

POST/v1/deployments/{deployment\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Archive Deployment](https://platform.claude.com/docs/en/api/go/beta/deployments/archive?version=2023-06-01)

client.Beta.Deployments.Archive(ctx, deploymentID, body) (\*[BetaManagedAgentsDeployment](https://platform.claude.com/docs/en/api/go/beta/deployments?version=2023-06-01), error)

POST/v1/deployments/{deployment\_id}/archive

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Run Deployment Now](https://platform.claude.com/docs/en/api/go/beta/deployments/run?version=2023-06-01)

client.Beta.Deployments.Run(ctx, deploymentID, body) (\*[BetaManagedAgentsDeploymentRun](https://platform.claude.com/docs/en/api/go/beta/deployment_runs?version=2023-06-01), error)

POST/v1/deployments/{deployment\_id}/run

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Pause Deployment](https://platform.claude.com/docs/en/api/go/beta/deployments/pause?version=2023-06-01)

client.Beta.Deployments.Pause(ctx, deploymentID, body) (\*[BetaManagedAgentsDeployment](https://platform.claude.com/docs/en/api/go/beta/deployments?version=2023-06-01), error)

POST/v1/deployments/{deployment\_id}/pause

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Unpause Deployment](https://platform.claude.com/docs/en/api/go/beta/deployments/unpause?version=2023-06-01)

client.Beta.Deployments.Unpause(ctx, deploymentID, body) (\*[BetaManagedAgentsDeployment](https://platform.claude.com/docs/en/api/go/beta/deployments?version=2023-06-01), error)

POST/v1/deployments/{deployment\_id}/unpause

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### Models



type BetaManagedAgentsAgentArchivedDeploymentPausedReasonError struct { Type: "agent\_archived\_error" }

The deployment's agent was archived.

Type BetaManagedAgentsAgentArchivedDeploymentPausedReasonErrorType



type BetaManagedAgentsCronSchedule struct { Type: "cron"; Expression; Timezone; /\* 2 more \*/ }

5-field POSIX cron schedule with computed runtime timestamps.

Type BetaManagedAgentsCronScheduleType



Expression string

5-field POSIX cron expression: minute hour day-of-month month day-of-week (e.g., "0 9 \* \* 1-5" for weekdays at 9am). Day-of-week is 0-7 where 0 and 7 both mean Sunday. Extended cron syntax - seconds or year fields, and the special characters L, W, #, and ? - is not supported, nor are predefined shortcuts (@daily).

minLength1

maxLength256



Timezone string

IANA timezone identifier (e.g., "America/Los\_Angeles", "UTC").

minLength1



LastRunAt Time Optional

Time the most recent scheduled run actually started. Null until one completes; preserved after the deployment is archived. Manual runs do not update this.

formatdate-time

UpcomingRunsAt []Time Optional

Up to 5 timestamps of upcoming cron occurrences. Non-empty for active and paused deployments (reflects what the schedule would do if unpaused); empty once the deployment is archived (`archived_at` set). Each fire is offset by a small per-schedule jitter, so a run will actually start at or shortly after its listed time.



type BetaManagedAgentsCronScheduleParamsResp struct { Type: "cron"; Expression; Timezone }

5-field POSIX cron schedule. Literal wall-clock matching in the configured timezone.

Type BetaManagedAgentsCronScheduleParamsType



Expression string

5-field POSIX cron expression: minute hour day-of-month month day-of-week (e.g., "0 9 \* \* 1-5" for weekdays at 9am). Day-of-week is 0-7 where 0 and 7 both mean Sunday. Extended cron syntax - seconds or year fields, and the special characters L, W, #, and ? - is not supported, nor are predefined shortcuts (@daily).

minLength1

maxLength256



Timezone string

Required. IANA timezone identifier (e.g., "America/Los\_Angeles", "UTC"). Validated against the IANA timezone database.

minLength1



type BetaManagedAgentsDeployment struct { Type: "deployment"; ID; Agent; /\* 14 more \*/ }

A deployment is a configured instance of an agent — it binds the agent to everything needed to run it autonomously: an environment, credentials, initial events, and an optional schedule.

Type BetaManagedAgentsDeploymentType

ID string

Unique identifier for this deployment.



Agent [BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Reference to the agent this deployment runs, resolved to a concrete version.

Type BetaManagedAgentsAgentReferenceType

ID string



Version int64

formatint32



ArchivedAt Time

Time the deployment was archived. Null if not archived.

formatdate-time



CreatedAt Time

Time the deployment was created.

formatdate-time

Description string

Description of what the deployment does.

EnvironmentID string

ID of the `environment` where sessions run.



InitialEvents [][BetaManagedAgentsDeploymentInitialEventUnion](https://platform.claude.com/docs/en/api/go/beta/deployments?version=2023-06-01)

Events sent to each session immediately after creation.

One of the following:



type BetaManagedAgentsDeploymentUserMessageEvent struct { Type: "user.message"; Content }

A user message sent to the session.



type BetaManagedAgentsDeploymentUserDefineOutcomeEvent struct { Type: "user.define\_outcome"; Description; Rubric; MaxIterations }

An outcome the agent should work toward. The agent begins work on receipt.

Type BetaManagedAgentsDeploymentUserDefineOutcomeEventType

Description string

What the agent should produce. This is the task specification.



Rubric BetaManagedAgentsDeploymentUserDefineOutcomeEventRubricUnion

How to grade the outcome. Text or file reference.

One of the following:



type BetaManagedAgentsFileRubric struct { Type: "file"; FileID }

Rubric referenced by a file uploaded via the Files API.

Type BetaManagedAgentsFileRubricType

FileID string

ID of the rubric file.



type BetaManagedAgentsTextRubric struct { Type: "text"; Content }

Rubric content provided inline as text.

Type BetaManagedAgentsTextRubricType

Content string

Rubric content. Plain text or markdown — the grader treats it as freeform text.



MaxIterations int64 Optional

Eval→revision cycles before giving up. Default 3, max 20.

formatint32



type BetaManagedAgentsDeploymentSystemMessageEvent struct { Type: "system.message"; Content }

Privileged context for the accompanying turn and all subsequent turns, appended to the session's system context as a `role: "system"` turn rather than replacing the top-level system prompt.

Type BetaManagedAgentsDeploymentSystemMessageEventType



Content [][BetaManagedAgentsSystemContentBlock](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01)

System content blocks to append. Text-only.

Type BetaManagedAgentsSystemContentBlockType



Text string

The text content.

minLength1

Metadata map[string]string

Arbitrary key-value metadata. Maximum 16 pairs.

Name string

Human-readable name.



PausedReason [BetaManagedAgentsDeploymentPausedReasonUnion](https://platform.claude.com/docs/en/api/go/beta/deployments?version=2023-06-01)

Why the deployment is `paused`. Non-null exactly when `status` is `paused`; null otherwise.

One of the following:



type BetaManagedAgentsManualDeploymentPausedReason struct { Type: "manual" }

The caller invoked the pause endpoint on the deployment.

Type BetaManagedAgentsManualDeploymentPausedReasonType



type BetaManagedAgentsErrorDeploymentPausedReason struct { Type: "error"; Error }

A scheduled fire recorded a failed run whose error auto-pauses the deployment.

Type BetaManagedAgentsErrorDeploymentPausedReasonType



Error [BetaManagedAgentsDeploymentPausedReasonErrorUnion](https://platform.claude.com/docs/en/api/go/beta/deployments?version=2023-06-01)

The failed run's error.

One of the following:



Resources [][BetaManagedAgentsSessionResourceConfigUnion](https://platform.claude.com/docs/en/api/go/beta/deployments?version=2023-06-01)

Resources attached to sessions created from this deployment. Echoes the input minus write-only credentials.

One of the following:



type BetaManagedAgentsGitHubRepositoryResourceConfig struct { Type: "github\_repository"; URL; Checkout; MountPath }

A GitHub repository mounted into each session's container. The authorization token is write-only and never returned.

Type BetaManagedAgentsGitHubRepositoryResourceConfigType

URL string

Github URL of the repository



Checkout BetaManagedAgentsGitHubRepositoryResourceConfigCheckoutUnion Optional

Branch or commit to check out. Defaults to the repository's default branch.

One of the following:



type BetaManagedAgentsBranchCheckout struct { Type: "branch"; Name }

Type BetaManagedAgentsBranchCheckoutType



Name string

Branch name to check out.

minLength1

maxLength255



type BetaManagedAgentsCommitCheckout struct { Type: "commit"; Sha }

Type BetaManagedAgentsCommitCheckoutType



Sha string

Full commit SHA to check out.

minLength7

maxLength64

MountPath string Optional

Mount path in the container. Defaults to `/workspace/<repo-name>`.



type BetaManagedAgentsFileResourceConfig struct { Type: "file"; FileID; MountPath }

A file mounted into each session's container.

Type BetaManagedAgentsFileResourceConfigType

FileID string

ID of a previously uploaded file.

MountPath string Optional

Mount path in the container. Defaults to `/mnt/session/uploads/<file_id>`.



type BetaManagedAgentsMemoryStoreResourceConfig struct { Type: "memory\_store"; MemoryStoreID; Access; Instructions }

A memory store attached to each session created from this deployment.

Type BetaManagedAgentsMemoryStoreResourceConfigType

MemoryStoreID string

The memory store ID (memstore\_...). Must belong to the caller's organization and workspace.



Access BetaManagedAgentsMemoryStoreResourceConfigAccess Optional

Access mode for the mounted store. Defaults to `read_write`. `read_only` mounts the store as a read-only filesystem.

One of the following:

const BetaManagedAgentsMemoryStoreResourceConfigAccessReadWrite BetaManagedAgentsMemoryStoreResourceConfigAccess = "read\_write"

const BetaManagedAgentsMemoryStoreResourceConfigAccessReadOnly BetaManagedAgentsMemoryStoreResourceConfigAccess = "read\_only"

Instructions string Optional

Per-attachment guidance for the agent on how to use this store. Rendered into the memory section of the system prompt. Max 4096 chars.



Schedule [BetaManagedAgentsSchedule](https://platform.claude.com/docs/en/api/go/beta/deployments?version=2023-06-01)

Recurring cron schedule. Presence enables scheduled execution; null means manual-only. Includes computed timestamps (next fire times, last run) on the cron variant.

Type BetaManagedAgentsScheduleType



Expression string

5-field POSIX cron expression: minute hour day-of-month month day-of-week (e.g., "0 9 \* \* 1-5" for weekdays at 9am). Day-of-week is 0-7 where 0 and 7 both mean Sunday. Extended cron syntax - seconds or year fields, and the special characters L, W, #, and ? - is not supported, nor are predefined shortcuts (@daily).

minLength1

maxLength256



Timezone string

IANA timezone identifier (e.g., "America/Los\_Angeles", "UTC").

minLength1



LastRunAt Time Optional

Time the most recent scheduled run actually started. Null until one completes; preserved after the deployment is archived. Manual runs do not update this.

formatdate-time

UpcomingRunsAt []Time Optional

Up to 5 timestamps of upcoming cron occurrences. Non-empty for active and paused deployments (reflects what the schedule would do if unpaused); empty once the deployment is archived (`archived_at` set). Each fire is offset by a small per-schedule jitter, so a run will actually start at or shortly after its listed time.



Status [BetaManagedAgentsDeploymentStatus](https://platform.claude.com/docs/en/api/go/beta/deployments?version=2023-06-01)

Computed status of the deployment: `active` or `paused`. Archived deployments report `active` with `archived_at` set.

One of the following:

const BetaManagedAgentsDeploymentStatusActive [BetaManagedAgentsDeploymentStatus](https://platform.claude.com/docs/en/api/go/beta/deployments?version=2023-06-01) = "active"

The deployment is active and can run sessions. Archived deployments also report this status; check `archived_at` to distinguish them.

const BetaManagedAgentsDeploymentStatusPaused [BetaManagedAgentsDeploymentStatus](https://platform.claude.com/docs/en/api/go/beta/deployments?version=2023-06-01) = "paused"

The deployment is paused. Autonomous triggers are suppressed; manual runs are still permitted.



UpdatedAt Time

Time the deployment was last updated.

formatdate-time

VaultIDs []string

Vault IDs supplying stored credentials for sessions created from this deployment.



Budget [BetaManagedAgentsBudgetLimit](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01) Optional

Spend ceiling stamped onto each session created from this deployment. Absent when no budget is set.

Type BetaManagedAgentsBudgetLimitType



MaxListCost [BetaMonetaryAmount](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01)

Maximum list cost the session may accrue. List price is used regardless of any negotiated discount, so the cap fires at or before the actual charge.

Amount string

Amount in minor units of the currency, as an integer decimal string with no leading zeros: "2500" is $25.00 and "50" is fifty cents. A string rather than a number so no float rounding is ever applied.

Currency [BetaCurrency](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01)

Uppercase ISO-4217 currency code. `USD` is the only currency currently supported; the accepted set is closed and grows only when a new currency is priced.



type BetaManagedAgentsDeploymentInitialEventUnion interface{…}

An event sent to a session immediately after it is created. Supports `user.message`, `user.define_outcome`, and `system.message`.

One of the following:



type BetaManagedAgentsDeploymentUserMessageEvent struct { Type: "user.message"; Content }

A user message sent to the session.



type BetaManagedAgentsDeploymentUserDefineOutcomeEvent struct { Type: "user.define\_outcome"; Description; Rubric; MaxIterations }

An outcome the agent should work toward. The agent begins work on receipt.

Type BetaManagedAgentsDeploymentUserDefineOutcomeEventType

Description string

What the agent should produce. This is the task specification.



Rubric BetaManagedAgentsDeploymentUserDefineOutcomeEventRubricUnion

How to grade the outcome. Text or file reference.

One of the following:



type BetaManagedAgentsFileRubric struct { Type: "file"; FileID }

Rubric referenced by a file uploaded via the Files API.

Type BetaManagedAgentsFileRubricType

FileID string

ID of the rubric file.



type BetaManagedAgentsTextRubric struct { Type: "text"; Content }

Rubric content provided inline as text.

Type BetaManagedAgentsTextRubricType

Content string

Rubric content. Plain text or markdown — the grader treats it as freeform text.



MaxIterations int64 Optional

Eval→revision cycles before giving up. Default 3, max 20.

formatint32



type BetaManagedAgentsDeploymentSystemMessageEvent struct { Type: "system.message"; Content }

Privileged context for the accompanying turn and all subsequent turns, appended to the session's system context as a `role: "system"` turn rather than replacing the top-level system prompt.

Type BetaManagedAgentsDeploymentSystemMessageEventType



Content [][BetaManagedAgentsSystemContentBlock](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01)

System content blocks to append. Text-only.

Type BetaManagedAgentsSystemContentBlockType



Text string

The text content.

minLength1



type BetaManagedAgentsDeploymentInitialEventParamsUnion interface{…}

An event sent to a session immediately after it is created. Supports `user.message`, `user.define_outcome`, and `system.message`.

One of the following:



type BetaManagedAgentsUserMessageEventParams struct { Type: "user.message"; Content }

Parameters for sending a user message to the session.

Type BetaManagedAgentsUserMessageEventParamsType



Content []BetaManagedAgentsUserMessageEventParamsContentUnion

Array of content blocks for the user message.

One of the following:



type BetaManagedAgentsTextBlock struct { Type: "text"; Text }

Regular text content.

Type BetaManagedAgentsTextBlockType



Text string

The text content.

minLength1



type BetaManagedAgentsImageBlock struct { Type: "image"; Source }

Image content specified directly as base64 data or as a reference via a URL.



type BetaManagedAgentsDocumentBlock struct { Type: "document"; Source; Context; Title }

Document content, either specified directly as base64 data, as text, or as a reference via a URL.



type BetaManagedAgentsRedactedBlock struct { Type: "redacted" }

Placeholder for content withheld by Anthropic model policy.

Type BetaManagedAgentsRedactedBlockType



type BetaManagedAgentsUserDefineOutcomeEventParams struct { Type: "user.define\_outcome"; Description; Rubric; MaxIterations }

Parameters for defining an outcome the agent should work toward. The agent begins work on receipt.

Type BetaManagedAgentsUserDefineOutcomeEventParamsType

Description string

What the agent should produce. This is the task specification.



Rubric BetaManagedAgentsUserDefineOutcomeEventParamsRubricUnion

How to grade the outcome. Text or file reference.

One of the following:



type BetaManagedAgentsFileRubricParams struct { Type: "file"; FileID }

Rubric referenced by a file uploaded via the Files API.

Type BetaManagedAgentsFileRubricParamsType

FileID string

ID of the rubric file.



type BetaManagedAgentsTextRubricParams struct { Type: "text"; Content }

Rubric content provided inline as text.

Type BetaManagedAgentsTextRubricParamsType



Content string

Rubric content. Plain text or markdown — the grader treats it as freeform text. Maximum 262144 characters.

maxLength262144



MaxIterations int64 Optional

Eval→revision cycles before giving up. Default 3, max 20.

formatint32



type BetaManagedAgentsSystemMessageEventParams struct { Type: "system.message"; Content }

Privileged context for the accompanying turn and all subsequent turns, appended to the session's system context as a `role: "system"` turn rather than replacing the top-level system prompt. At most one per request: it must be the final event and immediately follow the `user.message`, `user.tool_result`, or `user.custom_tool_result` it accompanies. Only supported on models that accept mid-conversation system messages.

Type BetaManagedAgentsSystemMessageEventParamsType



Content [][BetaManagedAgentsSystemContentBlockParam](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01)

System content blocks to append. Text-only.

Type BetaManagedAgentsSystemContentBlockType



Text string

The text content.

minLength1



type BetaManagedAgentsDeploymentPausedReasonUnion interface{…}

Why a deployment is paused. Non-null exactly when `status` is `paused`.

One of the following:



type BetaManagedAgentsManualDeploymentPausedReason struct { Type: "manual" }

The caller invoked the pause endpoint on the deployment.

Type BetaManagedAgentsManualDeploymentPausedReasonType



type BetaManagedAgentsErrorDeploymentPausedReason struct { Type: "error"; Error }

A scheduled fire recorded a failed run whose error auto-pauses the deployment.

Type BetaManagedAgentsErrorDeploymentPausedReasonType



Error [BetaManagedAgentsDeploymentPausedReasonErrorUnion](https://platform.claude.com/docs/en/api/go/beta/deployments?version=2023-06-01)

The failed run's error.

One of the following:



type BetaManagedAgentsEnvironmentArchivedDeploymentPausedReasonError struct { Type: "environment\_archived\_error" }

The deployment's environment was archived.

Type BetaManagedAgentsEnvironmentArchivedDeploymentPausedReasonErrorType



type BetaManagedAgentsAgentArchivedDeploymentPausedReasonError struct { Type: "agent\_archived\_error" }

The deployment's agent was archived.

Type BetaManagedAgentsAgentArchivedDeploymentPausedReasonErrorType



type BetaManagedAgentsEnvironmentNotFoundDeploymentPausedReasonError struct { Type: "environment\_not\_found\_error" }

The deployment's environment no longer exists.

Type BetaManagedAgentsEnvironmentNotFoundDeploymentPausedReasonErrorType



type BetaManagedAgentsVaultNotFoundDeploymentPausedReasonError struct { Type: "vault\_not\_found\_error" }

A vault referenced by the deployment no longer exists.

Type BetaManagedAgentsVaultNotFoundDeploymentPausedReasonErrorType



type BetaManagedAgentsFileNotFoundDeploymentPausedReasonError struct { Type: "file\_not\_found\_error" }

A file resource referenced by the deployment no longer exists.

Type BetaManagedAgentsFileNotFoundDeploymentPausedReasonErrorType



type BetaManagedAgentsSessionResourceNotFoundDeploymentPausedReasonError struct { Type: "session\_resource\_not\_found\_error" }

A referenced resource no longer exists and its kind was not reported.

Type BetaManagedAgentsSessionResourceNotFoundDeploymentPausedReasonErrorType



type BetaManagedAgentsWorkspaceArchivedDeploymentPausedReasonError struct { Type: "workspace\_archived\_error" }

The deployment's workspace was archived.

Type BetaManagedAgentsWorkspaceArchivedDeploymentPausedReasonErrorType



type BetaManagedAgentsOrganizationDisabledDeploymentPausedReasonError struct { Type: "organization\_disabled\_error" }

The deployment's organization is disabled.

Type BetaManagedAgentsOrganizationDisabledDeploymentPausedReasonErrorType



type BetaManagedAgentsMemoryStoreArchivedDeploymentPausedReasonError struct { Type: "memory\_store\_archived\_error" }

A memory store referenced by the deployment is archived.

Type BetaManagedAgentsMemoryStoreArchivedDeploymentPausedReasonErrorType



type BetaManagedAgentsSkillNotFoundDeploymentPausedReasonError struct { Type: "skill\_not\_found\_error" }

A skill referenced by the deployment's agent no longer exists.

Type BetaManagedAgentsSkillNotFoundDeploymentPausedReasonErrorType



type BetaManagedAgentsVaultArchivedDeploymentPausedReasonError struct { Type: "vault\_archived\_error" }

A vault referenced by the deployment is archived.

Type BetaManagedAgentsVaultArchivedDeploymentPausedReasonErrorType



type BetaManagedAgentsUnknownDeploymentPausedReasonError struct { Type: "unknown\_error" }

An unrecognized error auto-paused the deployment. A fallback variant; matches a run whose `error.type` is `unknown_error`.

Type BetaManagedAgentsUnknownDeploymentPausedReasonErrorType



type BetaManagedAgentsSelfHostedResourcesUnsupportedDeploymentPausedReasonError struct { Type: "self\_hosted\_resources\_unsupported\_error" }

The deployment configures resources, but its environment is self-hosted and cannot mount them.

Type BetaManagedAgentsSelfHostedResourcesUnsupportedDeploymentPausedReasonErrorType



type BetaManagedAgentsMCPEgressBlockedDeploymentPausedReasonError struct { Type: "mcp\_egress\_blocked\_error" }

An MCP server host used by the deployment's agent is blocked by the environment's network policy.

Type BetaManagedAgentsMCPEgressBlockedDeploymentPausedReasonErrorType



type BetaManagedAgentsDeploymentPausedReasonErrorUnion interface{…}

The error that triggered an auto-pause. Matches the failed run's `error.type`.

One of the following:



type BetaManagedAgentsEnvironmentArchivedDeploymentPausedReasonError struct { Type: "environment\_archived\_error" }

The deployment's environment was archived.

Type BetaManagedAgentsEnvironmentArchivedDeploymentPausedReasonErrorType



type BetaManagedAgentsAgentArchivedDeploymentPausedReasonError struct { Type: "agent\_archived\_error" }

The deployment's agent was archived.

Type BetaManagedAgentsAgentArchivedDeploymentPausedReasonErrorType



type BetaManagedAgentsEnvironmentNotFoundDeploymentPausedReasonError struct { Type: "environment\_not\_found\_error" }

The deployment's environment no longer exists.

Type BetaManagedAgentsEnvironmentNotFoundDeploymentPausedReasonErrorType



type BetaManagedAgentsVaultNotFoundDeploymentPausedReasonError struct { Type: "vault\_not\_found\_error" }

A vault referenced by the deployment no longer exists.

Type BetaManagedAgentsVaultNotFoundDeploymentPausedReasonErrorType



type BetaManagedAgentsFileNotFoundDeploymentPausedReasonError struct { Type: "file\_not\_found\_error" }

A file resource referenced by the deployment no longer exists.

Type BetaManagedAgentsFileNotFoundDeploymentPausedReasonErrorType



type BetaManagedAgentsSessionResourceNotFoundDeploymentPausedReasonError struct { Type: "session\_resource\_not\_found\_error" }

A referenced resource no longer exists and its kind was not reported.

Type BetaManagedAgentsSessionResourceNotFoundDeploymentPausedReasonErrorType



type BetaManagedAgentsWorkspaceArchivedDeploymentPausedReasonError struct { Type: "workspace\_archived\_error" }

The deployment's workspace was archived.

Type BetaManagedAgentsWorkspaceArchivedDeploymentPausedReasonErrorType



type BetaManagedAgentsOrganizationDisabledDeploymentPausedReasonError struct { Type: "organization\_disabled\_error" }

The deployment's organization is disabled.

Type BetaManagedAgentsOrganizationDisabledDeploymentPausedReasonErrorType



type BetaManagedAgentsMemoryStoreArchivedDeploymentPausedReasonError struct { Type: "memory\_store\_archived\_error" }

A memory store referenced by the deployment is archived.

Type BetaManagedAgentsMemoryStoreArchivedDeploymentPausedReasonErrorType



type BetaManagedAgentsSkillNotFoundDeploymentPausedReasonError struct { Type: "skill\_not\_found\_error" }

A skill referenced by the deployment's agent no longer exists.

Type BetaManagedAgentsSkillNotFoundDeploymentPausedReasonErrorType



type BetaManagedAgentsVaultArchivedDeploymentPausedReasonError struct { Type: "vault\_archived\_error" }

A vault referenced by the deployment is archived.

Type BetaManagedAgentsVaultArchivedDeploymentPausedReasonErrorType



type BetaManagedAgentsUnknownDeploymentPausedReasonError struct { Type: "unknown\_error" }

An unrecognized error auto-paused the deployment. A fallback variant; matches a run whose `error.type` is `unknown_error`.

Type BetaManagedAgentsUnknownDeploymentPausedReasonErrorType



type BetaManagedAgentsSelfHostedResourcesUnsupportedDeploymentPausedReasonError struct { Type: "self\_hosted\_resources\_unsupported\_error" }

The deployment configures resources, but its environment is self-hosted and cannot mount them.

Type BetaManagedAgentsSelfHostedResourcesUnsupportedDeploymentPausedReasonErrorType



type BetaManagedAgentsMCPEgressBlockedDeploymentPausedReasonError struct { Type: "mcp\_egress\_blocked\_error" }

An MCP server host used by the deployment's agent is blocked by the environment's network policy.

Type BetaManagedAgentsMCPEgressBlockedDeploymentPausedReasonErrorType



type BetaManagedAgentsDeploymentStatus string

Lifecycle status of a deployment.

One of the following:

const BetaManagedAgentsDeploymentStatusActive [BetaManagedAgentsDeploymentStatus](https://platform.claude.com/docs/en/api/go/beta/deployments?version=2023-06-01) = "active"

The deployment is active and can run sessions. Archived deployments also report this status; check `archived_at` to distinguish them.

const BetaManagedAgentsDeploymentStatusPaused [BetaManagedAgentsDeploymentStatus](https://platform.claude.com/docs/en/api/go/beta/deployments?version=2023-06-01) = "paused"

The deployment is paused. Autonomous triggers are suppressed; manual runs are still permitted.



type BetaManagedAgentsDeploymentSystemMessageEvent struct { Type: "system.message"; Content }

Privileged context for the accompanying turn and all subsequent turns, appended to the session's system context as a `role: "system"` turn rather than replacing the top-level system prompt.

Type BetaManagedAgentsDeploymentSystemMessageEventType



Content [][BetaManagedAgentsSystemContentBlock](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01)

System content blocks to append. Text-only.

Type BetaManagedAgentsSystemContentBlockType



Text string

The text content.

minLength1



type BetaManagedAgentsDeploymentUserDefineOutcomeEvent struct { Type: "user.define\_outcome"; Description; Rubric; MaxIterations }

An outcome the agent should work toward. The agent begins work on receipt.

Type BetaManagedAgentsDeploymentUserDefineOutcomeEventType

Description string

What the agent should produce. This is the task specification.



Rubric BetaManagedAgentsDeploymentUserDefineOutcomeEventRubricUnion

How to grade the outcome. Text or file reference.

One of the following:



type BetaManagedAgentsFileRubric struct { Type: "file"; FileID }

Rubric referenced by a file uploaded via the Files API.

Type BetaManagedAgentsFileRubricType

FileID string

ID of the rubric file.



type BetaManagedAgentsTextRubric struct { Type: "text"; Content }

Rubric content provided inline as text.

Type BetaManagedAgentsTextRubricType

Content string

Rubric content. Plain text or markdown — the grader treats it as freeform text.



MaxIterations int64 Optional

Eval→revision cycles before giving up. Default 3, max 20.

formatint32



type BetaManagedAgentsDeploymentUserMessageEvent struct { Type: "user.message"; Content }

A user message sent to the session.

Type BetaManagedAgentsDeploymentUserMessageEventType



Content []BetaManagedAgentsDeploymentUserMessageEventContentUnion

Array of content blocks for the user message.

One of the following:



type BetaManagedAgentsTextBlock struct { Type: "text"; Text }

Regular text content.

Type BetaManagedAgentsTextBlockType



Text string

The text content.

minLength1



type BetaManagedAgentsImageBlock struct { Type: "image"; Source }

Image content specified directly as base64 data or as a reference via a URL.



type BetaManagedAgentsDocumentBlock struct { Type: "document"; Source; Context; Title }

Document content, either specified directly as base64 data, as text, or as a reference via a URL.



type BetaManagedAgentsRedactedBlock struct { Type: "redacted" }

Placeholder for content withheld by Anthropic model policy.

Type BetaManagedAgentsRedactedBlockType



type BetaManagedAgentsEnvironmentArchivedDeploymentPausedReasonError struct { Type: "environment\_archived\_error" }

The deployment's environment was archived.

Type BetaManagedAgentsEnvironmentArchivedDeploymentPausedReasonErrorType



type BetaManagedAgentsEnvironmentNotFoundDeploymentPausedReasonError struct { Type: "environment\_not\_found\_error" }

The deployment's environment no longer exists.

Type BetaManagedAgentsEnvironmentNotFoundDeploymentPausedReasonErrorType



type BetaManagedAgentsErrorDeploymentPausedReason struct { Type: "error"; Error }

A scheduled fire recorded a failed run whose error auto-pauses the deployment.

Type BetaManagedAgentsErrorDeploymentPausedReasonType



Error [BetaManagedAgentsDeploymentPausedReasonErrorUnion](https://platform.claude.com/docs/en/api/go/beta/deployments?version=2023-06-01)

The failed run's error.

One of the following:



type BetaManagedAgentsEnvironmentArchivedDeploymentPausedReasonError struct { Type: "environment\_archived\_error" }

The deployment's environment was archived.

Type BetaManagedAgentsEnvironmentArchivedDeploymentPausedReasonErrorType



type BetaManagedAgentsAgentArchivedDeploymentPausedReasonError struct { Type: "agent\_archived\_error" }

The deployment's agent was archived.

Type BetaManagedAgentsAgentArchivedDeploymentPausedReasonErrorType



type BetaManagedAgentsEnvironmentNotFoundDeploymentPausedReasonError struct { Type: "environment\_not\_found\_error" }

The deployment's environment no longer exists.

Type BetaManagedAgentsEnvironmentNotFoundDeploymentPausedReasonErrorType



type BetaManagedAgentsVaultNotFoundDeploymentPausedReasonError struct { Type: "vault\_not\_found\_error" }

A vault referenced by the deployment no longer exists.

Type BetaManagedAgentsVaultNotFoundDeploymentPausedReasonErrorType



type BetaManagedAgentsFileNotFoundDeploymentPausedReasonError struct { Type: "file\_not\_found\_error" }

A file resource referenced by the deployment no longer exists.

Type BetaManagedAgentsFileNotFoundDeploymentPausedReasonErrorType



type BetaManagedAgentsSessionResourceNotFoundDeploymentPausedReasonError struct { Type: "session\_resource\_not\_found\_error" }

A referenced resource no longer exists and its kind was not reported.

Type BetaManagedAgentsSessionResourceNotFoundDeploymentPausedReasonErrorType



type BetaManagedAgentsWorkspaceArchivedDeploymentPausedReasonError struct { Type: "workspace\_archived\_error" }

The deployment's workspace was archived.

Type BetaManagedAgentsWorkspaceArchivedDeploymentPausedReasonErrorType



type BetaManagedAgentsOrganizationDisabledDeploymentPausedReasonError struct { Type: "organization\_disabled\_error" }

The deployment's organization is disabled.

Type BetaManagedAgentsOrganizationDisabledDeploymentPausedReasonErrorType



type BetaManagedAgentsMemoryStoreArchivedDeploymentPausedReasonError struct { Type: "memory\_store\_archived\_error" }

A memory store referenced by the deployment is archived.

Type BetaManagedAgentsMemoryStoreArchivedDeploymentPausedReasonErrorType



type BetaManagedAgentsSkillNotFoundDeploymentPausedReasonError struct { Type: "skill\_not\_found\_error" }

A skill referenced by the deployment's agent no longer exists.

Type BetaManagedAgentsSkillNotFoundDeploymentPausedReasonErrorType



type BetaManagedAgentsVaultArchivedDeploymentPausedReasonError struct { Type: "vault\_archived\_error" }

A vault referenced by the deployment is archived.

Type BetaManagedAgentsVaultArchivedDeploymentPausedReasonErrorType



type BetaManagedAgentsUnknownDeploymentPausedReasonError struct { Type: "unknown\_error" }

An unrecognized error auto-paused the deployment. A fallback variant; matches a run whose `error.type` is `unknown_error`.

Type BetaManagedAgentsUnknownDeploymentPausedReasonErrorType



type BetaManagedAgentsSelfHostedResourcesUnsupportedDeploymentPausedReasonError struct { Type: "self\_hosted\_resources\_unsupported\_error" }

The deployment configures resources, but its environment is self-hosted and cannot mount them.

Type BetaManagedAgentsSelfHostedResourcesUnsupportedDeploymentPausedReasonErrorType



type BetaManagedAgentsMCPEgressBlockedDeploymentPausedReasonError struct { Type: "mcp\_egress\_blocked\_error" }

An MCP server host used by the deployment's agent is blocked by the environment's network policy.

Type BetaManagedAgentsMCPEgressBlockedDeploymentPausedReasonErrorType



type BetaManagedAgentsFileNotFoundDeploymentPausedReasonError struct { Type: "file\_not\_found\_error" }

A file resource referenced by the deployment no longer exists.

Type BetaManagedAgentsFileNotFoundDeploymentPausedReasonErrorType



type BetaManagedAgentsFileResourceConfig struct { Type: "file"; FileID; MountPath }

A file mounted into each session's container.

Type BetaManagedAgentsFileResourceConfigType

FileID string

ID of a previously uploaded file.

MountPath string Optional

Mount path in the container. Defaults to `/mnt/session/uploads/<file_id>`.



type BetaManagedAgentsGitHubRepositoryResourceConfig struct { Type: "github\_repository"; URL; Checkout; MountPath }

A GitHub repository mounted into each session's container. The authorization token is write-only and never returned.

Type BetaManagedAgentsGitHubRepositoryResourceConfigType

URL string

Github URL of the repository



Checkout BetaManagedAgentsGitHubRepositoryResourceConfigCheckoutUnion Optional

Branch or commit to check out. Defaults to the repository's default branch.

One of the following:



type BetaManagedAgentsBranchCheckout struct { Type: "branch"; Name }

Type BetaManagedAgentsBranchCheckoutType



Name string

Branch name to check out.

minLength1

maxLength255



type BetaManagedAgentsCommitCheckout struct { Type: "commit"; Sha }

Type BetaManagedAgentsCommitCheckoutType



Sha string

Full commit SHA to check out.

minLength7

maxLength64

MountPath string Optional

Mount path in the container. Defaults to `/workspace/<repo-name>`.



type BetaManagedAgentsManualDeploymentPausedReason struct { Type: "manual" }

The caller invoked the pause endpoint on the deployment.

Type BetaManagedAgentsManualDeploymentPausedReasonType



type BetaManagedAgentsMCPEgressBlockedDeploymentPausedReasonError struct { Type: "mcp\_egress\_blocked\_error" }

An MCP server host used by the deployment's agent is blocked by the environment's network policy.

Type BetaManagedAgentsMCPEgressBlockedDeploymentPausedReasonErrorType



type BetaManagedAgentsMemoryStoreArchivedDeploymentPausedReasonError struct { Type: "memory\_store\_archived\_error" }

A memory store referenced by the deployment is archived.

Type BetaManagedAgentsMemoryStoreArchivedDeploymentPausedReasonErrorType



type BetaManagedAgentsMemoryStoreResourceConfig struct { Type: "memory\_store"; MemoryStoreID; Access; Instructions }

A memory store attached to each session created from this deployment.

Type BetaManagedAgentsMemoryStoreResourceConfigType

MemoryStoreID string

The memory store ID (memstore\_...). Must belong to the caller's organization and workspace.



Access BetaManagedAgentsMemoryStoreResourceConfigAccess Optional

Access mode for the mounted store. Defaults to `read_write`. `read_only` mounts the store as a read-only filesystem.

One of the following:

const BetaManagedAgentsMemoryStoreResourceConfigAccessReadWrite BetaManagedAgentsMemoryStoreResourceConfigAccess = "read\_write"

const BetaManagedAgentsMemoryStoreResourceConfigAccessReadOnly BetaManagedAgentsMemoryStoreResourceConfigAccess = "read\_only"

Instructions string Optional

Per-attachment guidance for the agent on how to use this store. Rendered into the memory section of the system prompt. Max 4096 chars.



type BetaManagedAgentsOrganizationDisabledDeploymentPausedReasonError struct { Type: "organization\_disabled\_error" }

The deployment's organization is disabled.

Type BetaManagedAgentsOrganizationDisabledDeploymentPausedReasonErrorType



type BetaManagedAgentsSchedule struct { Type: "cron"; Expression; Timezone; /\* 2 more \*/ }

A recurring schedule with computed runtime timestamps. Discriminated union — only cron is supported currently.

Type BetaManagedAgentsScheduleType



Expression string

5-field POSIX cron expression: minute hour day-of-month month day-of-week (e.g., "0 9 \* \* 1-5" for weekdays at 9am). Day-of-week is 0-7 where 0 and 7 both mean Sunday. Extended cron syntax - seconds or year fields, and the special characters L, W, #, and ? - is not supported, nor are predefined shortcuts (@daily).

minLength1

maxLength256



Timezone string

IANA timezone identifier (e.g., "America/Los\_Angeles", "UTC").

minLength1



LastRunAt Time Optional

Time the most recent scheduled run actually started. Null until one completes; preserved after the deployment is archived. Manual runs do not update this.

formatdate-time

UpcomingRunsAt []Time Optional

Up to 5 timestamps of upcoming cron occurrences. Non-empty for active and paused deployments (reflects what the schedule would do if unpaused); empty once the deployment is archived (`archived_at` set). Each fire is offset by a small per-schedule jitter, so a run will actually start at or shortly after its listed time.



type BetaManagedAgentsScheduleParams struct { Type: "cron"; Expression; Timezone }

A recurring schedule. Discriminated union — only cron is supported currently.

Type BetaManagedAgentsScheduleParamsType



Expression string

5-field POSIX cron expression: minute hour day-of-month month day-of-week (e.g., "0 9 \* \* 1-5" for weekdays at 9am). Day-of-week is 0-7 where 0 and 7 both mean Sunday. Extended cron syntax - seconds or year fields, and the special characters L, W, #, and ? - is not supported, nor are predefined shortcuts (@daily).

minLength1

maxLength256



Timezone string

Required. IANA timezone identifier (e.g., "America/Los\_Angeles", "UTC"). Validated against the IANA timezone database.

minLength1



type BetaManagedAgentsSelfHostedResourcesUnsupportedDeploymentPausedReasonError struct { Type: "self\_hosted\_resources\_unsupported\_error" }

The deployment configures resources, but its environment is self-hosted and cannot mount them.

Type BetaManagedAgentsSelfHostedResourcesUnsupportedDeploymentPausedReasonErrorType



type BetaManagedAgentsSessionResourceConfigUnion interface{…}

A configured session resource. Echoes the input minus write-only credentials.

One of the following:



type BetaManagedAgentsGitHubRepositoryResourceConfig struct { Type: "github\_repository"; URL; Checkout; MountPath }

A GitHub repository mounted into each session's container. The authorization token is write-only and never returned.

Type BetaManagedAgentsGitHubRepositoryResourceConfigType

URL string

Github URL of the repository



Checkout BetaManagedAgentsGitHubRepositoryResourceConfigCheckoutUnion Optional

Branch or commit to check out. Defaults to the repository's default branch.

One of the following:



type BetaManagedAgentsBranchCheckout struct { Type: "branch"; Name }

Type BetaManagedAgentsBranchCheckoutType



Name string

Branch name to check out.

minLength1

maxLength255



type BetaManagedAgentsCommitCheckout struct { Type: "commit"; Sha }

Type BetaManagedAgentsCommitCheckoutType



Sha string

Full commit SHA to check out.

minLength7

maxLength64

MountPath string Optional

Mount path in the container. Defaults to `/workspace/<repo-name>`.



type BetaManagedAgentsFileResourceConfig struct { Type: "file"; FileID; MountPath }

A file mounted into each session's container.

Type BetaManagedAgentsFileResourceConfigType

FileID string

ID of a previously uploaded file.

MountPath string Optional

Mount path in the container. Defaults to `/mnt/session/uploads/<file_id>`.



type BetaManagedAgentsMemoryStoreResourceConfig struct { Type: "memory\_store"; MemoryStoreID; Access; Instructions }

A memory store attached to each session created from this deployment.

Type BetaManagedAgentsMemoryStoreResourceConfigType

MemoryStoreID string

The memory store ID (memstore\_...). Must belong to the caller's organization and workspace.



Access BetaManagedAgentsMemoryStoreResourceConfigAccess Optional

Access mode for the mounted store. Defaults to `read_write`. `read_only` mounts the store as a read-only filesystem.

One of the following:

const BetaManagedAgentsMemoryStoreResourceConfigAccessReadWrite BetaManagedAgentsMemoryStoreResourceConfigAccess = "read\_write"

const BetaManagedAgentsMemoryStoreResourceConfigAccessReadOnly BetaManagedAgentsMemoryStoreResourceConfigAccess = "read\_only"

Instructions string Optional

Per-attachment guidance for the agent on how to use this store. Rendered into the memory section of the system prompt. Max 4096 chars.



type BetaManagedAgentsSessionResourceNotFoundDeploymentPausedReasonError struct { Type: "session\_resource\_not\_found\_error" }

A referenced resource no longer exists and its kind was not reported.

Type BetaManagedAgentsSessionResourceNotFoundDeploymentPausedReasonErrorType



type BetaManagedAgentsSkillNotFoundDeploymentPausedReasonError struct { Type: "skill\_not\_found\_error" }

A skill referenced by the deployment's agent no longer exists.

Type BetaManagedAgentsSkillNotFoundDeploymentPausedReasonErrorType



type BetaManagedAgentsUnknownDeploymentPausedReasonError struct { Type: "unknown\_error" }

An unrecognized error auto-paused the deployment. A fallback variant; matches a run whose `error.type` is `unknown_error`.

Type BetaManagedAgentsUnknownDeploymentPausedReasonErrorType



type BetaManagedAgentsVaultArchivedDeploymentPausedReasonError struct { Type: "vault\_archived\_error" }

A vault referenced by the deployment is archived.

Type BetaManagedAgentsVaultArchivedDeploymentPausedReasonErrorType



type BetaManagedAgentsVaultNotFoundDeploymentPausedReasonError struct { Type: "vault\_not\_found\_error" }

A vault referenced by the deployment no longer exists.

Type BetaManagedAgentsVaultNotFoundDeploymentPausedReasonErrorType



type BetaManagedAgentsWorkspaceArchivedDeploymentPausedReasonError struct { Type: "workspace\_archived\_error" }

The deployment's workspace was archived.

Type BetaManagedAgentsWorkspaceArchivedDeploymentPausedReasonErrorType

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Fdeployments+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
