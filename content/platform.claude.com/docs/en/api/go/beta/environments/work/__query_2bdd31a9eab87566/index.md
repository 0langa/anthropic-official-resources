# Work

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/environments/work).

##### Endpoints

##### [Get Work Item](https://platform.claude.com/docs/en/api/go/beta/environments/work/retrieve?version=2023-06-01)

client.Beta.Environments.Work.Get(ctx, workID, params) (\*[BetaSelfHostedWork](https://platform.claude.com/docs/en/api/go/beta/environments/work?version=2023-06-01), error)

GET/v1/environments/{environment\_id}/work/{work\_id}

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Poll for Work](https://platform.claude.com/docs/en/api/go/beta/environments/work/poll?version=2023-06-01)

client.Beta.Environments.Work.Poll(ctx, environmentID, params) (\*[BetaSelfHostedWork](https://platform.claude.com/docs/en/api/go/beta/environments/work?version=2023-06-01), error)

GET/v1/environments/{environment\_id}/work/poll

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Acknowledge Work](https://platform.claude.com/docs/en/api/go/beta/environments/work/ack?version=2023-06-01)

client.Beta.Environments.Work.Ack(ctx, workID, params) (\*[BetaSelfHostedWork](https://platform.claude.com/docs/en/api/go/beta/environments/work?version=2023-06-01), error)

POST/v1/environments/{environment\_id}/work/{work\_id}/ack

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Record Heartbeat](https://platform.claude.com/docs/en/api/go/beta/environments/work/heartbeat?version=2023-06-01)

client.Beta.Environments.Work.Heartbeat(ctx, workID, params) (\*[BetaSelfHostedWorkHeartbeatResponse](https://platform.claude.com/docs/en/api/go/beta/environments/work?version=2023-06-01), error)

POST/v1/environments/{environment\_id}/work/{work\_id}/heartbeat

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Stop Work](https://platform.claude.com/docs/en/api/go/beta/environments/work/stop?version=2023-06-01)

client.Beta.Environments.Work.Stop(ctx, workID, params) (\*[BetaSelfHostedWork](https://platform.claude.com/docs/en/api/go/beta/environments/work?version=2023-06-01), error)

POST/v1/environments/{environment\_id}/work/{work\_id}/stop

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [List Work Items](https://platform.claude.com/docs/en/api/go/beta/environments/work/list?version=2023-06-01)

client.Beta.Environments.Work.List(ctx, environmentID, params) (\*PageCursor[[BetaSelfHostedWork](https://platform.claude.com/docs/en/api/go/beta/environments/work?version=2023-06-01)], error)

GET/v1/environments/{environment\_id}/work

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Update Work Item](https://platform.claude.com/docs/en/api/go/beta/environments/work/update?version=2023-06-01)

client.Beta.Environments.Work.Update(ctx, workID, params) (\*[BetaSelfHostedWork](https://platform.claude.com/docs/en/api/go/beta/environments/work?version=2023-06-01), error)

POST/v1/environments/{environment\_id}/work/{work\_id}

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Get Queue Statistics](https://platform.claude.com/docs/en/api/go/beta/environments/work/stats?version=2023-06-01)

client.Beta.Environments.Work.Stats(ctx, environmentID, query) (\*[BetaSelfHostedWorkQueueStats](https://platform.claude.com/docs/en/api/go/beta/environments/work?version=2023-06-01), error)

GET/v1/environments/{environment\_id}/work/stats

Get statistics about the work queue for an environment.

##### Models



type BetaSelfHostedWork struct { Type: "work"; ID; AcknowledgedAt; /\* 10 more \*/ }

Work resource representing a unit of work in a self-hosted environment.

Work items are queued when sessions are created or when long-dormant sessions
receive new messages. The environment worker polls for work to execute in a
self-hosted sandbox.



Type Work

The type of object (always 'work')

defaultwork

ID string

Work identifier (e.g., 'work\_...')

AcknowledgedAt string

RFC 3339 timestamp when the work item was acknowledged and assigned to a self-hosted sandbox

CreatedAt string

RFC 3339 timestamp when work was created



Data [BetaSessionWorkData](https://platform.claude.com/docs/en/api/go/beta/environments/work?version=2023-06-01)

The actual work to be performed

Type Session

Type of work data

ID string

Session identifier (e.g., 'session\_...')

EnvironmentID string

Environment identifier this work belongs to (e.g., `env_...`)

LatestHeartbeatAt string

RFC 3339 timestamp of the most recent heartbeat

Metadata map[string]string

User-provided metadata key-value pairs associated with this work item

Secret string

Credential payload used by the environment worker to execute this work item. May be populated when polling for work; null on all other retrieval paths.

StartedAt string

RFC 3339 timestamp when work execution started



State BetaSelfHostedWorkState

Current state of the work item

One of the following:

const BetaSelfHostedWorkStateQueued BetaSelfHostedWorkState = "queued"

const BetaSelfHostedWorkStateStarting BetaSelfHostedWorkState = "starting"

const BetaSelfHostedWorkStateActive BetaSelfHostedWorkState = "active"

const BetaSelfHostedWorkStateStopping BetaSelfHostedWorkState = "stopping"

const BetaSelfHostedWorkStateStopped BetaSelfHostedWorkState = "stopped"

StopRequestedAt string

RFC 3339 timestamp when stop was requested

StoppedAt string

RFC 3339 timestamp when work execution stopped



type BetaSelfHostedWorkHeartbeatResponse struct { Type: "work\_heartbeat"; LastHeartbeat; LeaseExtended; /\* 2 more \*/ }

Response after recording a heartbeat for a work item.



Type WorkHeartbeat

The type of response

defaultwork\_heartbeat

LastHeartbeat string

RFC 3339 timestamp of the actual heartbeat from DB

LeaseExtended bool

Whether the heartbeat succeeded in extending the lease



State BetaSelfHostedWorkHeartbeatResponseState

Current state of the work item (active/stopping/stopped)

One of the following:

const BetaSelfHostedWorkHeartbeatResponseStateQueued BetaSelfHostedWorkHeartbeatResponseState = "queued"

const BetaSelfHostedWorkHeartbeatResponseStateStarting BetaSelfHostedWorkHeartbeatResponseState = "starting"

const BetaSelfHostedWorkHeartbeatResponseStateActive BetaSelfHostedWorkHeartbeatResponseState = "active"

const BetaSelfHostedWorkHeartbeatResponseStateStopping BetaSelfHostedWorkHeartbeatResponseState = "stopping"

const BetaSelfHostedWorkHeartbeatResponseStateStopped BetaSelfHostedWorkHeartbeatResponseState = "stopped"

TTLSeconds int64

Effective TTL applied to the lease



type BetaSelfHostedWorkListResponse struct { Data; NextPage }

Response when listing work items with cursor-based pagination.



Data [][BetaSelfHostedWork](https://platform.claude.com/docs/en/api/go/beta/environments/work?version=2023-06-01)

List of work items



Type Work

The type of object (always 'work')

defaultwork

ID string

Work identifier (e.g., 'work\_...')

AcknowledgedAt string

RFC 3339 timestamp when the work item was acknowledged and assigned to a self-hosted sandbox

CreatedAt string

RFC 3339 timestamp when work was created



Data [BetaSessionWorkData](https://platform.claude.com/docs/en/api/go/beta/environments/work?version=2023-06-01)

The actual work to be performed

Type Session

Type of work data

ID string

Session identifier (e.g., 'session\_...')

EnvironmentID string

Environment identifier this work belongs to (e.g., `env_...`)

LatestHeartbeatAt string

RFC 3339 timestamp of the most recent heartbeat

Metadata map[string]string

User-provided metadata key-value pairs associated with this work item

Secret string

Credential payload used by the environment worker to execute this work item. May be populated when polling for work; null on all other retrieval paths.

StartedAt string

RFC 3339 timestamp when work execution started



State BetaSelfHostedWorkState

Current state of the work item

One of the following:

const BetaSelfHostedWorkStateQueued BetaSelfHostedWorkState = "queued"

const BetaSelfHostedWorkStateStarting BetaSelfHostedWorkState = "starting"

const BetaSelfHostedWorkStateActive BetaSelfHostedWorkState = "active"

const BetaSelfHostedWorkStateStopping BetaSelfHostedWorkState = "stopping"

const BetaSelfHostedWorkStateStopped BetaSelfHostedWorkState = "stopped"

StopRequestedAt string

RFC 3339 timestamp when stop was requested

StoppedAt string

RFC 3339 timestamp when work execution stopped

NextPage string

Opaque cursor for fetching the next page of results



type BetaSelfHostedWorkQueueStats struct { Type: "work\_queue\_stats"; Depth; OldestQueuedAt; /\* 2 more \*/ }

Statistics about the work queue for an environment.

Uses Redis Stream consumer group metrics for O(1) queries.



Type WorkQueueStats

The type of object

defaultwork\_queue\_stats

Depth int64

Number of work items waiting to be picked up (lag from consumer group)

OldestQueuedAt string

RFC 3339 timestamp of oldest item in the work stream (includes both queued and pending items), null if stream empty



Pending int64

Number of work items being processed (polled but not acknowledged)

default0

WorkersPolling int64

Number of workers that have polled for work in the last 30 seconds. Requires worker\_id to be sent with poll requests.



type BetaSelfHostedWorkStopRequestParam struct { Force }

Request to stop a work item.



Force bool Optional

If true, immediately stop work without graceful shutdown

defaultfalse



type BetaSelfHostedWorkUpdateRequestParam struct { Metadata }

Request to update work item metadata.

Metadata map[string]string

Metadata patch. Set a key to a string to upsert it, or to null to delete it. Omit the field to preserve existing metadata.



type BetaSessionWorkData struct { Type: "session"; ID }

Work data for session work items.

This resource type is used when work represents a session that needs to be executed
in a self-hosted environment.

Type Session

Type of work data

ID string

Session identifier (e.g., 'session\_...')

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Fenvironments%2Fwork+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
