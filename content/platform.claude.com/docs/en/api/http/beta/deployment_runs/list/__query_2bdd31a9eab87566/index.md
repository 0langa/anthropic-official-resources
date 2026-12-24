# List Deployment Runs

GET/v1/deployment\_runs

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/deployment_runs/list).

##### Query parameters



"created\_at[gt]": optional string

Return runs created strictly after this time (exclusive).

formatdate-time



"created\_at[gte]": optional string

Return runs created at or after this time (inclusive).

formatdate-time



"created\_at[lt]": optional string

Return runs created strictly before this time (exclusive).

formatdate-time



"created\_at[lte]": optional string

Return runs created at or before this time (inclusive).

formatdate-time

deployment\_id: optional string

Filter to a specific deployment. Omit to list across all deployments in the workspace. Filtering by a non-existent `deployment_id` returns 200 with empty data.

has\_error: optional boolean

Filter: true for runs with non-null `error`, false for runs with non-null `session_id`. Omit for all.



limit: optional number

Maximum results per page. Default 20, maximum 1000.

formatint32

page: optional string

Opaque pagination cursor. Pass `next_page` from the previous response. Invalid or expired cursors return 400.



trigger\_type: optional [BetaManagedAgentsTriggerType](https://platform.claude.com/docs/en/api/http/beta/deployment_runs?version=2023-06-01)

Filter runs by what triggered them. Omit to return all runs.

One of the following:

"schedule"

The run was fired by the deployment's cron schedule.

"manual"

The run was started manually by creating a session directly against the deployment.

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).



"anthropic-beta": optional array of [AnthropicBeta](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01)

This endpoint is in beta: requests must send `managed-agents-2026-04-01` in this header.

One of the following:

string

"message-batches-2024-09-24"

"prompt-caching-2024-07-31"

"computer-use-2024-10-22"

"computer-use-2025-01-24"

"pdfs-2024-09-25"

"token-counting-2024-11-01"

"token-efficient-tools-2025-02-19"

"output-128k-2025-02-19"

"files-api-2025-04-14"

"mcp-client-2025-04-04"

"mcp-client-2025-11-20"

"dev-full-thinking-2025-05-14"

"interleaved-thinking-2025-05-14"

"code-execution-2025-05-22"

"extended-cache-ttl-2025-04-11"

"context-1m-2025-08-07"

"context-management-2025-06-27"

"model-context-window-exceeded-2025-08-26"

"skills-2025-10-02"

"fast-mode-2026-02-01"

"output-300k-2026-03-24"

"user-profiles-2026-03-24"

"user-profiles-2026-08-18"

"user-profiles-2026-09-04"

"advisor-tool-2026-03-01"

"managed-agents-2026-04-01"

"cache-diagnosis-2026-04-07"

"dreaming-2026-04-21"

"thinking-token-count-2026-05-13"

"server-side-fallback-2026-06-01"

"server-side-fallback-2026-07-01"

"fallback-credit-2026-06-01"

"fallback-credit-2026-07-01"

"agent-memory-2026-07-22"

"mid-conversation-tool-changes-2026-07-01"

"compact-2026-01-12"

"computer-use-2025-11-24"

"mcp-tunnels-2026-06-22"

"structured-outputs-2025-11-13"

"task-budgets-2026-03-13"

"thinking-display-updates-2026-08-18"

"ce-user-management-2026-07-13"

"mid-conversation-output-config-2026-07-01"

"thinking-binding-controls-2026-08-01"

"mid-conversation-system-clear-at-2026-08-21"

"compact-2026-09-04"

"inline-tools-2026-09-15"

"mcp-client-2026-09-15"

"ce-plugins-2026-09-01"

"spend-limit-reads-2026-09-26"

"telemetry-destinations-2026-08-11"

"webhooks-2026-10-07"



"anthropic-workspace-id": optional string

Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

##### Returns



data: array of [BetaManagedAgentsDeploymentRun](https://platform.claude.com/docs/en/api/http/beta/deployment_runs?version=2023-06-01) { type: "deployment\_run", id, agent, 5 more }

List of deployment runs.

type: "deployment\_run"

id: string

Unique identifier for this run (`drun_...`).



agent: [BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) { type: "agent", id, version }

Snapshot of the agent at fire time. Always fully resolved — deployments pin agent + version.

type: "agent"

id: string



version: number

formatint32



created\_at: string

Time this run record was persisted.

formatdate-time

deployment\_id: string

ID of the deployment that produced this run.



error: [BetaManagedAgentsEnvironmentArchivedRunError](https://platform.claude.com/docs/en/api/http/beta/deployment_runs?version=2023-06-01) or [BetaManagedAgentsAgentArchivedRunError](https://platform.claude.com/docs/en/api/http/beta/deployment_runs?version=2023-06-01) or [BetaManagedAgentsEnvironmentNotFoundRunError](https://platform.claude.com/docs/en/api/http/beta/deployment_runs?version=2023-06-01) or 13 more or null

Populated on creation failure. Null on success. Exactly one of `session_id` or `error` is non-null.

One of the following:



BetaManagedAgentsEnvironmentArchivedRunError object{ type: "environment\_archived\_error", message }

The deployment's environment was archived.

type: "environment\_archived\_error"

message: string

Human-readable error description.



BetaManagedAgentsAgentArchivedRunError object{ type: "agent\_archived\_error", message }

The deployment's agent was archived.

type: "agent\_archived\_error"

message: string

Human-readable error description.



BetaManagedAgentsEnvironmentNotFoundRunError object{ type: "environment\_not\_found\_error", message }

The deployment's environment no longer exists.

type: "environment\_not\_found\_error"

message: string

Human-readable error description.



BetaManagedAgentsVaultNotFoundRunError object{ type: "vault\_not\_found\_error", message }

A vault referenced by the deployment no longer exists.

type: "vault\_not\_found\_error"

message: string

Human-readable error description.



BetaManagedAgentsVaultArchivedRunError object{ type: "vault\_archived\_error", message }

A vault referenced by the deployment is archived.

type: "vault\_archived\_error"

message: string

Human-readable error description.



BetaManagedAgentsFileNotFoundRunError object{ type: "file\_not\_found\_error", message }

A file resource referenced by the deployment no longer exists.

type: "file\_not\_found\_error"

message: string

Human-readable error description.



BetaManagedAgentsMemoryStoreArchivedRunError object{ type: "memory\_store\_archived\_error", message }

A memory store referenced by the deployment is archived.

type: "memory\_store\_archived\_error"

message: string

Human-readable error description.



BetaManagedAgentsSkillNotFoundRunError object{ type: "skill\_not\_found\_error", message }

A skill referenced by the deployment's agent no longer exists.

type: "skill\_not\_found\_error"

message: string

Human-readable error description.



BetaManagedAgentsSessionResourceNotFoundRunError object{ type: "session\_resource\_not\_found\_error", message }

A referenced resource no longer exists and its kind was not reported.

type: "session\_resource\_not\_found\_error"

message: string

Human-readable error description.



BetaManagedAgentsWorkspaceArchivedRunError object{ type: "workspace\_archived\_error", message }

The deployment's workspace was archived.

type: "workspace\_archived\_error"

message: string

Human-readable error description.



BetaManagedAgentsOrganizationDisabledRunError object{ type: "organization\_disabled\_error", message }

The deployment's organization is disabled.

type: "organization\_disabled\_error"

message: string

Human-readable error description.



BetaManagedAgentsSessionRateLimitedRunError object{ type: "session\_rate\_limited\_error", message }

Session creation was rejected due to rate limiting. The schedule keeps firing; subsequent runs may succeed.

type: "session\_rate\_limited\_error"

message: string

Human-readable error description.



BetaManagedAgentsSessionCreationRejectedRunError object{ type: "session\_creation\_rejected\_error", message }

The session create request was rejected with a non-retryable validation error.

type: "session\_creation\_rejected\_error"

message: string

Human-readable error description.



BetaManagedAgentsUnknownRunError object{ type: "unknown\_error", message }

An unknown or unexpected error caused the run to fail. A fallback variant; clients that do not recognize a new error type can match on message alone.

type: "unknown\_error"

message: string

Human-readable error description.



BetaManagedAgentsSelfHostedResourcesUnsupportedRunError object{ type: "self\_hosted\_resources\_unsupported\_error", message }

The deployment configures resources, but its environment is self-hosted and cannot mount them.

type: "self\_hosted\_resources\_unsupported\_error"

message: string

Human-readable error description.



BetaManagedAgentsMCPEgressBlockedRunError object{ type: "mcp\_egress\_blocked\_error", message }

An MCP server host used by the deployment's agent is blocked by the environment's network policy.

type: "mcp\_egress\_blocked\_error"

message: string

Human-readable error description.

session\_id: string or null

Populated on success. Null on creation failure. Exactly one of `session_id` or `error` is non-null.



trigger\_context: [BetaManagedAgentsTriggerContext](https://platform.claude.com/docs/en/api/http/beta/deployment_runs?version=2023-06-01)

What triggered this run and trigger-specific metadata.

One of the following:



BetaManagedAgentsScheduleTriggerContext object{ type: "schedule", scheduled\_at }

The run was fired by the deployment's cron schedule.

type: "schedule"



scheduled\_at: string

The UTC instant at which the cron expression matched in the configured timezone, before jitter is applied. At most one run is recorded per (`deployment_id`, `scheduled_at`) pair.

formatdate-time



BetaManagedAgentsManualTriggerContext object{ type: "manual" }

The run was started manually by creating a session directly against the deployment.

type: "manual"

next\_page: optional string or null

Opaque cursor for the next page. Null when no more results.

List Deployment Runs

cURL

```
curl https://api.anthropic.com/v1/deployment_runs \
    -H 'anthropic-version: 2023-06-01' \
    -H 'anthropic-beta: managed-agents-2026-04-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY"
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

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fdeployment_runs%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
