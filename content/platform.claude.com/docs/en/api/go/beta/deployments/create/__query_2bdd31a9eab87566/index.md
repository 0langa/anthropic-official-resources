# Create Deployment

client.Beta.Deployments.New(ctx, params) (\*[BetaManagedAgentsDeployment](https://platform.claude.com/docs/en/api/go/beta/deployments?version=2023-06-01), error)

POST/v1/deployments

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/deployments/create).

##### Parameters



params BetaDeploymentNewParams



Agent [BetaDeploymentNewParamsAgentUnion](https://platform.claude.com/docs/en/api/go/beta/deployments/create?version=2023-06-01)

Agent to deploy. Accepts the `agent` ID string, which pins the latest version, or an `agent` object with both id and version specified. The agent must exist and not be archived.

string



type BetaManagedAgentsAgentParams struct { Type: "agent"; ID; Version }

Specification for an Agent. Provide a specific `version` or use the short-form `agent="agent_id"` for the most recent version

Type BetaManagedAgentsAgentParamsType



ID string

The `agent` ID.

minLength1

maxLength128



Version int64 Optional

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.

formatint32



EnvironmentID string

ID of the `environment` defining the container configuration for sessions created from this deployment.

minLength1

maxLength128



InitialEvents [][BetaManagedAgentsDeploymentInitialEventParamsUnion](https://platform.claude.com/docs/en/api/go/beta/deployments?version=2023-06-01)

Events to send to each session immediately after creation. At least 1, maximum 50.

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

Name string

Human-readable name for the deployment.

minLength1

maxLength256

Budget [BetaManagedAgentsBudgetLimitParam](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01) Optional

Enforced spend ceiling stamped onto each session created from this deployment, copied at session-creation time. Omit to leave sessions uncapped. The deployment agent's model must have a public list price, or the request is rejected; a multiagent roster is re-validated in full when each fire copies the cap, which fails closed the same way.



Description param.Opt[string] Optional

Description of what the deployment does.

maxLength2048

Metadata map[string]string Optional

Arbitrary key-value metadata. Maximum 16 pairs, keys up to 64 chars, values up to 512 chars.



Resources []BetaDeploymentNewParamsResourceUnion Optional

Resources (e.g. repositories, files) to mount into each session's container. Maximum 500.



type BetaManagedAgentsGitHubRepositoryResourceParams struct { Type: "github\_repository"; URL; AuthorizationToken; /\* 2 more \*/ }

Mount a GitHub repository into the session's container.

Type BetaManagedAgentsGitHubRepositoryResourceParamsType



URL string

Github URL of the repository

minLength1

maxLength2048



AuthorizationToken string Optional

GitHub authorization token used to clone the repository. Required for private repositories; optional for public ones.

minLength1

maxLength4096



Checkout BetaManagedAgentsGitHubRepositoryResourceParamsCheckoutUnion Optional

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



MountPath string Optional

Mount path in the container. Defaults to `/workspace/<repo-name>`.

minLength1

maxLength4096



type BetaManagedAgentsFileResourceParams struct { Type: "file"; FileID; MountPath }

Mount a file uploaded via the Files API into the session.

Type BetaManagedAgentsFileResourceParamsType



FileID string

ID of a previously uploaded file.

minLength1

maxLength128



MountPath string Optional

Mount path in the container. Defaults to `/mnt/session/uploads/<file_id>`.

minLength1

maxLength4096



type BetaManagedAgentsMemoryStoreResourceParam struct { Type: "memory\_store"; MemoryStoreID; Access; Instructions }

Parameters for attaching a memory store to an agent session.

Type BetaManagedAgentsMemoryStoreResourceParamType

MemoryStoreID string

The memory store ID (memstore\_...). Must belong to the caller's organization and workspace.



Access BetaManagedAgentsMemoryStoreResourceParamAccess Optional

Access mode for the mounted store. Defaults to read\_write. read\_only mounts the store as a read-only filesystem.

One of the following:

const BetaManagedAgentsMemoryStoreResourceParamAccessReadWrite BetaManagedAgentsMemoryStoreResourceParamAccess = "read\_write"

const BetaManagedAgentsMemoryStoreResourceParamAccessReadOnly BetaManagedAgentsMemoryStoreResourceParamAccess = "read\_only"



Instructions string Optional

Per-attachment guidance for the agent on how to use this store. Rendered into the memory section of the system prompt. Max 4096 chars.

maxLength4096

Schedule [BetaManagedAgentsScheduleParams](https://platform.claude.com/docs/en/api/go/beta/deployments?version=2023-06-01) Optional

Optional recurring cron schedule. When present, the deployment fires automatically. Both expression and timezone are required when schedule is set.

VaultIDs []string Optional

Vault IDs for stored credentials the agent can use during sessions created from this deployment. Maximum 50.



Betas [][AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) OptionalHeader parameter

This endpoint is in beta: requests must send `managed-agents-2026-04-01` in this header.

const AnthropicBetaMessageBatches2024\_09\_24 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "message-batches-2024-09-24"

const AnthropicBetaPromptCaching2024\_07\_31 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "prompt-caching-2024-07-31"

const AnthropicBetaComputerUse2024\_10\_22 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "computer-use-2024-10-22"

const AnthropicBetaComputerUse2025\_01\_24 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "computer-use-2025-01-24"

const AnthropicBetaPDFs2024\_09\_25 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "pdfs-2024-09-25"

const AnthropicBetaTokenCounting2024\_11\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "token-counting-2024-11-01"

const AnthropicBetaTokenEfficientTools2025\_02\_19 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "token-efficient-tools-2025-02-19"

const AnthropicBetaOutput128k2025\_02\_19 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "output-128k-2025-02-19"

const AnthropicBetaFilesAPI2025\_04\_14 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "files-api-2025-04-14"

const AnthropicBetaMCPClient2025\_04\_04 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "mcp-client-2025-04-04"

const AnthropicBetaMCPClient2025\_11\_20 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "mcp-client-2025-11-20"

const AnthropicBetaDevFullThinking2025\_05\_14 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "dev-full-thinking-2025-05-14"

const AnthropicBetaInterleavedThinking2025\_05\_14 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "interleaved-thinking-2025-05-14"

const AnthropicBetaCodeExecution2025\_05\_22 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "code-execution-2025-05-22"

const AnthropicBetaExtendedCacheTTL2025\_04\_11 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "extended-cache-ttl-2025-04-11"

const AnthropicBetaContext1m2025\_08\_07 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "context-1m-2025-08-07"

const AnthropicBetaContextManagement2025\_06\_27 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "context-management-2025-06-27"

const AnthropicBetaModelContextWindowExceeded2025\_08\_26 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "model-context-window-exceeded-2025-08-26"

const AnthropicBetaSkills2025\_10\_02 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "skills-2025-10-02"

const AnthropicBetaFastMode2026\_02\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "fast-mode-2026-02-01"

const AnthropicBetaOutput300k2026\_03\_24 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "output-300k-2026-03-24"

const AnthropicBetaUserProfiles2026\_03\_24 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "user-profiles-2026-03-24"

const AnthropicBetaUserProfiles2026\_08\_18 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "user-profiles-2026-08-18"

const AnthropicBetaUserProfiles2026\_09\_04 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "user-profiles-2026-09-04"

const AnthropicBetaAdvisorTool2026\_03\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "advisor-tool-2026-03-01"

const AnthropicBetaManagedAgents2026\_04\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "managed-agents-2026-04-01"

const AnthropicBetaCacheDiagnosis2026\_04\_07 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "cache-diagnosis-2026-04-07"

const AnthropicBetaDreaming2026\_04\_21 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "dreaming-2026-04-21"

const AnthropicBetaThinkingTokenCount2026\_05\_13 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "thinking-token-count-2026-05-13"

const AnthropicBetaServerSideFallback2026\_06\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "server-side-fallback-2026-06-01"

const AnthropicBetaServerSideFallback2026\_07\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "server-side-fallback-2026-07-01"

const AnthropicBetaFallbackCredit2026\_06\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "fallback-credit-2026-06-01"

const AnthropicBetaFallbackCredit2026\_07\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "fallback-credit-2026-07-01"

const AnthropicBetaAgentMemory2026\_07\_22 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "agent-memory-2026-07-22"

const AnthropicBetaMidConversationToolChanges2026\_07\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "mid-conversation-tool-changes-2026-07-01"

const AnthropicBetaCompact2026\_01\_12 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "compact-2026-01-12"

const AnthropicBetaComputerUse2025\_11\_24 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "computer-use-2025-11-24"

const AnthropicBetaMCPTunnels2026\_06\_22 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "mcp-tunnels-2026-06-22"

const AnthropicBetaStructuredOutputs2025\_11\_13 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "structured-outputs-2025-11-13"

const AnthropicBetaTaskBudgets2026\_03\_13 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "task-budgets-2026-03-13"

const AnthropicBetaThinkingDisplayUpdates2026\_08\_18 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "thinking-display-updates-2026-08-18"

const AnthropicBetaCEUserManagement2026\_07\_13 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "ce-user-management-2026-07-13"

const AnthropicBetaMidConversationOutputConfig2026\_07\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "mid-conversation-output-config-2026-07-01"

const AnthropicBetaThinkingBindingControls2026\_08\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "thinking-binding-controls-2026-08-01"

const AnthropicBetaMidConversationSystemClearAt2026\_08\_21 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "mid-conversation-system-clear-at-2026-08-21"

const AnthropicBetaCompact2026\_09\_04 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "compact-2026-09-04"

const AnthropicBetaInlineTools2026\_09\_15 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "inline-tools-2026-09-15"

const AnthropicBetaMCPClient2026\_09\_15 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "mcp-client-2026-09-15"

const AnthropicBetaCEPlugins2026\_09\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "ce-plugins-2026-09-01"

const AnthropicBetaSpendLimitReads2026\_09\_26 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "spend-limit-reads-2026-09-26"

const AnthropicBetaTelemetryDestinations2026\_08\_11 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "telemetry-destinations-2026-08-11"

const AnthropicBetaWebhooks2026\_10\_07 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "webhooks-2026-10-07"



WorkspaceID param.Opt[string] OptionalHeader parameter

Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

##### Returns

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

Create Deployment

Go

```
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go"
	"github.com/anthropics/anthropic-sdk-go/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	betaManagedAgentsDeployment, err := client.Beta.Deployments.New(context.TODO(), anthropic.BetaDeploymentNewParams{
		Agent: anthropic.BetaDeploymentNewParamsAgentUnion{
			OfString: anthropic.String("string"),
		},
		EnvironmentID: "x",
		InitialEvents: []anthropic.BetaManagedAgentsDeploymentInitialEventParamsUnion{{
			OfUserMessage: &anthropic.BetaManagedAgentsUserMessageEventParams{
				Content: []anthropic.BetaManagedAgentsUserMessageEventParamsContentUnion{{
					OfText: &anthropic.BetaManagedAgentsTextBlockParam{
						Text: "Where is my order #1234?",
						Type: anthropic.BetaManagedAgentsTextBlockTypeText,
					},
				}},
				Type: anthropic.BetaManagedAgentsUserMessageEventParamsTypeUserMessage,
			},
		}},
		Name: "x",
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", betaManagedAgentsDeployment.ID)
}
```

Response 200



```
{
  "id": "depl_011CZkZcDH3vPqd7xnEfwTai",
  "agent": {
    "id": "agent_011CZkYpogX7uDKUyvBTophP",
    "type": "agent",
    "version": 1
  },
  "archived_at": null,
  "created_at": "2026-03-15T10:00:00Z",
  "description": "Compiles yesterday's orders into a report every weekday morning.",
  "environment_id": "env_011CZkZ9X2dpNyB7HsEFoRfW",
  "initial_events": [
    {
      "content": [
        {
          "text": "Compile yesterday's orders into report.md.",
          "type": "text"
        }
      ],
      "type": "user.message"
    }
  ],
  "metadata": {},
  "name": "Daily order report",
  "paused_reason": null,
  "resources": [],
  "schedule": {
    "expression": "0 9 * * 1-5",
    "timezone": "America/Los_Angeles",
    "type": "cron",
    "last_run_at": "2026-03-16T16:00:09Z",
    "upcoming_runs_at": [
      "2026-03-17T16:00:00Z",
      "2026-03-18T16:00:00Z"
    ]
  },
  "status": "active",
  "type": "deployment",
  "updated_at": "2026-03-15T10:00:00Z",
  "vault_ids": [
    "vlt_011CZkZDLs7fYzm1hXNPeRjv"
  ],
  "budget": {
    "max_list_cost": {
      "amount": "2500",
      "currency": "USD"
    },
    "type": "limit"
  }
}
```

##### Response examples

Response 200



```
{
  "id": "depl_011CZkZcDH3vPqd7xnEfwTai",
  "agent": {
    "id": "agent_011CZkYpogX7uDKUyvBTophP",
    "type": "agent",
    "version": 1
  },
  "archived_at": null,
  "created_at": "2026-03-15T10:00:00Z",
  "description": "Compiles yesterday's orders into a report every weekday morning.",
  "environment_id": "env_011CZkZ9X2dpNyB7HsEFoRfW",
  "initial_events": [
    {
      "content": [
        {
          "text": "Compile yesterday's orders into report.md.",
          "type": "text"
        }
      ],
      "type": "user.message"
    }
  ],
  "metadata": {},
  "name": "Daily order report",
  "paused_reason": null,
  "resources": [],
  "schedule": {
    "expression": "0 9 * * 1-5",
    "timezone": "America/Los_Angeles",
    "type": "cron",
    "last_run_at": "2026-03-16T16:00:09Z",
    "upcoming_runs_at": [
      "2026-03-17T16:00:00Z",
      "2026-03-18T16:00:00Z"
    ]
  },
  "status": "active",
  "type": "deployment",
  "updated_at": "2026-03-15T10:00:00Z",
  "vault_ids": [
    "vlt_011CZkZDLs7fYzm1hXNPeRjv"
  ],
  "budget": {
    "max_list_cost": {
      "amount": "2500",
      "currency": "USD"
    },
    "type": "limit"
  }
}
```

Create Deployment/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Fdeployments%2Fcreate+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
