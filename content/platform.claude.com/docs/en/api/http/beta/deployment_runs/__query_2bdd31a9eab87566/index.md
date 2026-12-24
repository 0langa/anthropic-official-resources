# Deployment Runs

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/deployment_runs).

##### Endpoints

##### [List Deployment Runs](https://platform.claude.com/docs/en/api/http/beta/deployment_runs/list?version=2023-06-01)

GET/v1/deployment\_runs

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Get Deployment Run](https://platform.claude.com/docs/en/api/http/beta/deployment_runs/retrieve?version=2023-06-01)

GET/v1/deployment\_runs/{deployment\_run\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### Models



BetaManagedAgentsAgentArchivedRunError object{ type: "agent\_archived\_error", message }

The deployment's agent was archived.

type: "agent\_archived\_error"

message: string

Human-readable error description.



BetaManagedAgentsDeploymentRun object{ type: "deployment\_run", id, agent, 5 more }

A persistent, append-only record of a single deployment execution. Records session creation success or failure — no session lifecycle tracking.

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



BetaManagedAgentsEnvironmentArchivedRunError object{ type: "environment\_archived\_error", message }

The deployment's environment was archived.

type: "environment\_archived\_error"

message: string

Human-readable error description.



BetaManagedAgentsEnvironmentNotFoundRunError object{ type: "environment\_not\_found\_error", message }

The deployment's environment no longer exists.

type: "environment\_not\_found\_error"

message: string

Human-readable error description.



BetaManagedAgentsFileNotFoundRunError object{ type: "file\_not\_found\_error", message }

A file resource referenced by the deployment no longer exists.

type: "file\_not\_found\_error"

message: string

Human-readable error description.



BetaManagedAgentsManualTriggerContext object{ type: "manual" }

The run was started manually by creating a session directly against the deployment.

type: "manual"



BetaManagedAgentsMCPEgressBlockedRunError object{ type: "mcp\_egress\_blocked\_error", message }

An MCP server host used by the deployment's agent is blocked by the environment's network policy.

type: "mcp\_egress\_blocked\_error"

message: string

Human-readable error description.



BetaManagedAgentsMemoryStoreArchivedRunError object{ type: "memory\_store\_archived\_error", message }

A memory store referenced by the deployment is archived.

type: "memory\_store\_archived\_error"

message: string

Human-readable error description.



BetaManagedAgentsOrganizationDisabledRunError object{ type: "organization\_disabled\_error", message }

The deployment's organization is disabled.

type: "organization\_disabled\_error"

message: string

Human-readable error description.



BetaManagedAgentsScheduleTriggerContext object{ type: "schedule", scheduled\_at }

The run was fired by the deployment's cron schedule.

type: "schedule"



scheduled\_at: string

The UTC instant at which the cron expression matched in the configured timezone, before jitter is applied. At most one run is recorded per (`deployment_id`, `scheduled_at`) pair.

formatdate-time



BetaManagedAgentsSelfHostedResourcesUnsupportedRunError object{ type: "self\_hosted\_resources\_unsupported\_error", message }

The deployment configures resources, but its environment is self-hosted and cannot mount them.

type: "self\_hosted\_resources\_unsupported\_error"

message: string

Human-readable error description.



BetaManagedAgentsSessionCreationRejectedRunError object{ type: "session\_creation\_rejected\_error", message }

The session create request was rejected with a non-retryable validation error.

type: "session\_creation\_rejected\_error"

message: string

Human-readable error description.



BetaManagedAgentsSessionRateLimitedRunError object{ type: "session\_rate\_limited\_error", message }

Session creation was rejected due to rate limiting. The schedule keeps firing; subsequent runs may succeed.

type: "session\_rate\_limited\_error"

message: string

Human-readable error description.



BetaManagedAgentsSessionResourceNotFoundRunError object{ type: "session\_resource\_not\_found\_error", message }

A referenced resource no longer exists and its kind was not reported.

type: "session\_resource\_not\_found\_error"

message: string

Human-readable error description.



BetaManagedAgentsSkillNotFoundRunError object{ type: "skill\_not\_found\_error", message }

A skill referenced by the deployment's agent no longer exists.

type: "skill\_not\_found\_error"

message: string

Human-readable error description.



BetaManagedAgentsTriggerContext = [BetaManagedAgentsScheduleTriggerContext](https://platform.claude.com/docs/en/api/http/beta/deployment_runs?version=2023-06-01) or [BetaManagedAgentsManualTriggerContext](https://platform.claude.com/docs/en/api/http/beta/deployment_runs?version=2023-06-01)

Describes what triggered a deployment run, with trigger-specific metadata.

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



BetaManagedAgentsTriggerType = "schedule" or "manual"

What triggered a deployment run.

One of the following:

"schedule"

The run was fired by the deployment's cron schedule.

"manual"

The run was started manually by creating a session directly against the deployment.



BetaManagedAgentsUnknownRunError object{ type: "unknown\_error", message }

An unknown or unexpected error caused the run to fail. A fallback variant; clients that do not recognize a new error type can match on message alone.

type: "unknown\_error"

message: string

Human-readable error description.



BetaManagedAgentsVaultArchivedRunError object{ type: "vault\_archived\_error", message }

A vault referenced by the deployment is archived.

type: "vault\_archived\_error"

message: string

Human-readable error description.



BetaManagedAgentsVaultNotFoundRunError object{ type: "vault\_not\_found\_error", message }

A vault referenced by the deployment no longer exists.

type: "vault\_not\_found\_error"

message: string

Human-readable error description.



BetaManagedAgentsWorkspaceArchivedRunError object{ type: "workspace\_archived\_error", message }

The deployment's workspace was archived.

type: "workspace\_archived\_error"

message: string

Human-readable error description.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fdeployment_runs+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
