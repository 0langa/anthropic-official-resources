# List Deployment Runs

client.Beta.DeploymentRuns.List(ctx, params) (\*PageCursor[[BetaManagedAgentsDeploymentRun](https://platform.claude.com/docs/en/api/go/beta/deployment_runs?version=2023-06-01)], error)

GET/v1/deployment\_runs

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/deployment_runs/list).

##### Parameters



params BetaDeploymentRunListParams



CreatedAtGt param.Opt[[Time](https://platform.claude.com/docs/en/api/go/beta/deployment_runs/list?version=2023-06-01)] OptionalQuery parameter

Return runs created strictly after this time (exclusive).

formatdate-time



CreatedAtGte param.Opt[[Time](https://platform.claude.com/docs/en/api/go/beta/deployment_runs/list?version=2023-06-01)] OptionalQuery parameter

Return runs created at or after this time (inclusive).

formatdate-time



CreatedAtLt param.Opt[[Time](https://platform.claude.com/docs/en/api/go/beta/deployment_runs/list?version=2023-06-01)] OptionalQuery parameter

Return runs created strictly before this time (exclusive).

formatdate-time



CreatedAtLte param.Opt[[Time](https://platform.claude.com/docs/en/api/go/beta/deployment_runs/list?version=2023-06-01)] OptionalQuery parameter

Return runs created at or before this time (inclusive).

formatdate-time

DeploymentID param.Opt[string] OptionalQuery parameter

Filter to a specific deployment. Omit to list across all deployments in the workspace. Filtering by a non-existent `deployment_id` returns 200 with empty data.

HasError param.Opt[bool] OptionalQuery parameter

Filter: true for runs with non-null `error`, false for runs with non-null `session_id`. Omit for all.



Limit param.Opt[int64] OptionalQuery parameter

Maximum results per page. Default 20, maximum 1000.

formatint32

Page param.Opt[string] OptionalQuery parameter

Opaque pagination cursor. Pass `next_page` from the previous response. Invalid or expired cursors return 400.

TriggerType [BetaManagedAgentsTriggerType](https://platform.claude.com/docs/en/api/go/beta/deployment_runs?version=2023-06-01) OptionalQuery parameter

Filter runs by what triggered them. Omit to return all runs.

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

type BetaManagedAgentsDeploymentRun struct { Type: "deployment\_run"; ID; Agent; /\* 5 more \*/ }

A persistent, append-only record of a single deployment execution. Records session creation success or failure — no session lifecycle tracking.

Type BetaManagedAgentsDeploymentRunType

ID string

Unique identifier for this run (`drun_...`).



Agent [BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Snapshot of the agent at fire time. Always fully resolved — deployments pin agent + version.

Type BetaManagedAgentsAgentReferenceType

ID string



Version int64

formatint32



CreatedAt Time

Time this run record was persisted.

formatdate-time

DeploymentID string

ID of the deployment that produced this run.



Error BetaManagedAgentsDeploymentRunErrorUnion

Populated on creation failure. Null on success. Exactly one of `session_id` or `error` is non-null.

One of the following:



type BetaManagedAgentsEnvironmentArchivedRunError struct { Type: "environment\_archived\_error"; Message }

The deployment's environment was archived.

Type BetaManagedAgentsEnvironmentArchivedRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsAgentArchivedRunError struct { Type: "agent\_archived\_error"; Message }

The deployment's agent was archived.

Type BetaManagedAgentsAgentArchivedRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsEnvironmentNotFoundRunError struct { Type: "environment\_not\_found\_error"; Message }

The deployment's environment no longer exists.

Type BetaManagedAgentsEnvironmentNotFoundRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsVaultNotFoundRunError struct { Type: "vault\_not\_found\_error"; Message }

A vault referenced by the deployment no longer exists.

Type BetaManagedAgentsVaultNotFoundRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsVaultArchivedRunError struct { Type: "vault\_archived\_error"; Message }

A vault referenced by the deployment is archived.

Type BetaManagedAgentsVaultArchivedRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsFileNotFoundRunError struct { Type: "file\_not\_found\_error"; Message }

A file resource referenced by the deployment no longer exists.

Type BetaManagedAgentsFileNotFoundRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsMemoryStoreArchivedRunError struct { Type: "memory\_store\_archived\_error"; Message }

A memory store referenced by the deployment is archived.

Type BetaManagedAgentsMemoryStoreArchivedRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsSkillNotFoundRunError struct { Type: "skill\_not\_found\_error"; Message }

A skill referenced by the deployment's agent no longer exists.

Type BetaManagedAgentsSkillNotFoundRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsSessionResourceNotFoundRunError struct { Type: "session\_resource\_not\_found\_error"; Message }

A referenced resource no longer exists and its kind was not reported.

Type BetaManagedAgentsSessionResourceNotFoundRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsWorkspaceArchivedRunError struct { Type: "workspace\_archived\_error"; Message }

The deployment's workspace was archived.

Type BetaManagedAgentsWorkspaceArchivedRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsOrganizationDisabledRunError struct { Type: "organization\_disabled\_error"; Message }

The deployment's organization is disabled.

Type BetaManagedAgentsOrganizationDisabledRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsSessionRateLimitedRunError struct { Type: "session\_rate\_limited\_error"; Message }

Session creation was rejected due to rate limiting. The schedule keeps firing; subsequent runs may succeed.

Type BetaManagedAgentsSessionRateLimitedRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsSessionCreationRejectedRunError struct { Type: "session\_creation\_rejected\_error"; Message }

The session create request was rejected with a non-retryable validation error.

Type BetaManagedAgentsSessionCreationRejectedRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsUnknownRunError struct { Type: "unknown\_error"; Message }

An unknown or unexpected error caused the run to fail. A fallback variant; clients that do not recognize a new error type can match on message alone.

Type BetaManagedAgentsUnknownRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsSelfHostedResourcesUnsupportedRunError struct { Type: "self\_hosted\_resources\_unsupported\_error"; Message }

The deployment configures resources, but its environment is self-hosted and cannot mount them.

Type BetaManagedAgentsSelfHostedResourcesUnsupportedRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsMCPEgressBlockedRunError struct { Type: "mcp\_egress\_blocked\_error"; Message }

An MCP server host used by the deployment's agent is blocked by the environment's network policy.

Type BetaManagedAgentsMCPEgressBlockedRunErrorType

Message string

Human-readable error description.

SessionID string

Populated on success. Null on creation failure. Exactly one of `session_id` or `error` is non-null.



TriggerContext [BetaManagedAgentsTriggerContextUnion](https://platform.claude.com/docs/en/api/go/beta/deployment_runs?version=2023-06-01)

What triggered this run and trigger-specific metadata.

One of the following:



type BetaManagedAgentsScheduleTriggerContext struct { Type: "schedule"; ScheduledAt }

The run was fired by the deployment's cron schedule.

Type BetaManagedAgentsScheduleTriggerContextType



ScheduledAt Time

The UTC instant at which the cron expression matched in the configured timezone, before jitter is applied. At most one run is recorded per (`deployment_id`, `scheduled_at`) pair.

formatdate-time



type BetaManagedAgentsManualTriggerContext struct { Type: "manual" }

The run was started manually by creating a session directly against the deployment.

Type BetaManagedAgentsManualTriggerContextType

List Deployment Runs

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
	page, err := client.Beta.DeploymentRuns.List(context.TODO(), anthropic.BetaDeploymentRunListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

Response 200



```
{
  "data": [
    {
      "id": "id",
      "agent": {
        "id": "agent_011CZkYqphY8vELVzwCUpqiQ",
        "type": "agent",
        "version": 1
      },
      "created_at": "2019-12-27T18:11:19.117Z",
      "deployment_id": "deployment_id",
      "error": {
        "message": "message",
        "type": "environment_archived_error"
      },
      "session_id": "session_id",
      "trigger_context": {
        "scheduled_at": "2019-12-27T18:11:19.117Z",
        "type": "schedule"
      },
      "type": "deployment_run"
    }
  ],
  "next_page": "next_page"
}
```

##### Response examples

Response 200



```
{
  "data": [
    {
      "id": "id",
      "agent": {
        "id": "agent_011CZkYqphY8vELVzwCUpqiQ",
        "type": "agent",
        "version": 1
      },
      "created_at": "2019-12-27T18:11:19.117Z",
      "deployment_id": "deployment_id",
      "error": {
        "message": "message",
        "type": "environment_archived_error"
      },
      "session_id": "session_id",
      "trigger_context": {
        "scheduled_at": "2019-12-27T18:11:19.117Z",
        "type": "schedule"
      },
      "type": "deployment_run"
    }
  ],
  "next_page": "next_page"
}
```

List Deployment Runs/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Fdeployment_runs%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
