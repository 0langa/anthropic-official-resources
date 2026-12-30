# Deployment Runs

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/deployment_runs).

##### Endpoints

##### [List Deployment Runs](https://platform.claude.com/docs/en/api/go/beta/deployment_runs/list?version=2023-06-01)

client.Beta.DeploymentRuns.List(ctx, params) (\*PageCursor[[BetaManagedAgentsDeploymentRun](https://platform.claude.com/docs/en/api/go/beta/deployment_runs?version=2023-06-01)], error)

GET/v1/deployment\_runs

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Get Deployment Run](https://platform.claude.com/docs/en/api/go/beta/deployment_runs/retrieve?version=2023-06-01)

client.Beta.DeploymentRuns.Get(ctx, deploymentRunID, query) (\*[BetaManagedAgentsDeploymentRun](https://platform.claude.com/docs/en/api/go/beta/deployment_runs?version=2023-06-01), error)

GET/v1/deployment\_runs/{deployment\_run\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### Models



type BetaManagedAgentsAgentArchivedRunError struct { Type: "agent\_archived\_error"; Message }

The deployment's agent was archived.

Type BetaManagedAgentsAgentArchivedRunErrorType

Message string

Human-readable error description.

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



type BetaManagedAgentsEnvironmentArchivedRunError struct { Type: "environment\_archived\_error"; Message }

The deployment's environment was archived.

Type BetaManagedAgentsEnvironmentArchivedRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsEnvironmentNotFoundRunError struct { Type: "environment\_not\_found\_error"; Message }

The deployment's environment no longer exists.

Type BetaManagedAgentsEnvironmentNotFoundRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsFileNotFoundRunError struct { Type: "file\_not\_found\_error"; Message }

A file resource referenced by the deployment no longer exists.

Type BetaManagedAgentsFileNotFoundRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsManualTriggerContext struct { Type: "manual" }

The run was started manually by creating a session directly against the deployment.

Type BetaManagedAgentsManualTriggerContextType



type BetaManagedAgentsMCPEgressBlockedRunError struct { Type: "mcp\_egress\_blocked\_error"; Message }

An MCP server host used by the deployment's agent is blocked by the environment's network policy.

Type BetaManagedAgentsMCPEgressBlockedRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsMemoryStoreArchivedRunError struct { Type: "memory\_store\_archived\_error"; Message }

A memory store referenced by the deployment is archived.

Type BetaManagedAgentsMemoryStoreArchivedRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsOrganizationDisabledRunError struct { Type: "organization\_disabled\_error"; Message }

The deployment's organization is disabled.

Type BetaManagedAgentsOrganizationDisabledRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsScheduleTriggerContext struct { Type: "schedule"; ScheduledAt }

The run was fired by the deployment's cron schedule.

Type BetaManagedAgentsScheduleTriggerContextType



ScheduledAt Time

The UTC instant at which the cron expression matched in the configured timezone, before jitter is applied. At most one run is recorded per (`deployment_id`, `scheduled_at`) pair.

formatdate-time



type BetaManagedAgentsSelfHostedResourcesUnsupportedRunError struct { Type: "self\_hosted\_resources\_unsupported\_error"; Message }

The deployment configures resources, but its environment is self-hosted and cannot mount them.

Type BetaManagedAgentsSelfHostedResourcesUnsupportedRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsSessionCreationRejectedRunError struct { Type: "session\_creation\_rejected\_error"; Message }

The session create request was rejected with a non-retryable validation error.

Type BetaManagedAgentsSessionCreationRejectedRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsSessionRateLimitedRunError struct { Type: "session\_rate\_limited\_error"; Message }

Session creation was rejected due to rate limiting. The schedule keeps firing; subsequent runs may succeed.

Type BetaManagedAgentsSessionRateLimitedRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsSessionResourceNotFoundRunError struct { Type: "session\_resource\_not\_found\_error"; Message }

A referenced resource no longer exists and its kind was not reported.

Type BetaManagedAgentsSessionResourceNotFoundRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsSkillNotFoundRunError struct { Type: "skill\_not\_found\_error"; Message }

A skill referenced by the deployment's agent no longer exists.

Type BetaManagedAgentsSkillNotFoundRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsTriggerContextUnion interface{…}

Describes what triggered a deployment run, with trigger-specific metadata.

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



type BetaManagedAgentsTriggerType string

What triggered a deployment run.

One of the following:

const BetaManagedAgentsTriggerTypeSchedule [BetaManagedAgentsTriggerType](https://platform.claude.com/docs/en/api/go/beta/deployment_runs?version=2023-06-01) = "schedule"

The run was fired by the deployment's cron schedule.

const BetaManagedAgentsTriggerTypeManual [BetaManagedAgentsTriggerType](https://platform.claude.com/docs/en/api/go/beta/deployment_runs?version=2023-06-01) = "manual"

The run was started manually by creating a session directly against the deployment.



type BetaManagedAgentsUnknownRunError struct { Type: "unknown\_error"; Message }

An unknown or unexpected error caused the run to fail. A fallback variant; clients that do not recognize a new error type can match on message alone.

Type BetaManagedAgentsUnknownRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsVaultArchivedRunError struct { Type: "vault\_archived\_error"; Message }

A vault referenced by the deployment is archived.

Type BetaManagedAgentsVaultArchivedRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsVaultNotFoundRunError struct { Type: "vault\_not\_found\_error"; Message }

A vault referenced by the deployment no longer exists.

Type BetaManagedAgentsVaultNotFoundRunErrorType

Message string

Human-readable error description.



type BetaManagedAgentsWorkspaceArchivedRunError struct { Type: "workspace\_archived\_error"; Message }

The deployment's workspace was archived.

Type BetaManagedAgentsWorkspaceArchivedRunErrorType

Message string

Human-readable error description.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Fdeployment_runs+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
