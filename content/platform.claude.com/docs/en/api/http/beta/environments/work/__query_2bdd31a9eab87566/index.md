# Work

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/environments/work).

##### Endpoints

##### [Get Work Item](https://platform.claude.com/docs/en/api/http/beta/environments/work/retrieve?version=2023-06-01)

GET/v1/environments/{environment\_id}/work/{work\_id}

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Poll for Work](https://platform.claude.com/docs/en/api/http/beta/environments/work/poll?version=2023-06-01)

GET/v1/environments/{environment\_id}/work/poll

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Acknowledge Work](https://platform.claude.com/docs/en/api/http/beta/environments/work/ack?version=2023-06-01)

POST/v1/environments/{environment\_id}/work/{work\_id}/ack

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Record Heartbeat](https://platform.claude.com/docs/en/api/http/beta/environments/work/heartbeat?version=2023-06-01)

POST/v1/environments/{environment\_id}/work/{work\_id}/heartbeat

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Stop Work](https://platform.claude.com/docs/en/api/http/beta/environments/work/stop?version=2023-06-01)

POST/v1/environments/{environment\_id}/work/{work\_id}/stop

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [List Work Items](https://platform.claude.com/docs/en/api/http/beta/environments/work/list?version=2023-06-01)

GET/v1/environments/{environment\_id}/work

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Update Work Item](https://platform.claude.com/docs/en/api/http/beta/environments/work/update?version=2023-06-01)

POST/v1/environments/{environment\_id}/work/{work\_id}

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Get Queue Statistics](https://platform.claude.com/docs/en/api/http/beta/environments/work/stats?version=2023-06-01)

GET/v1/environments/{environment\_id}/work/stats

Get statistics about the work queue for an environment.

##### Models



BetaSelfHostedWork object{ type: "work", id, acknowledged\_at, 10 more }

Work resource representing a unit of work in a self-hosted environment.

Work items are queued when sessions are created or when long-dormant sessions
receive new messages. The environment worker polls for work to execute in a
self-hosted sandbox.



type: "work"

The type of object (always 'work')

defaultwork

id: string

Work identifier (e.g., 'work\_...')

acknowledged\_at: string or null

RFC 3339 timestamp when the work item was acknowledged and assigned to a self-hosted sandbox

created\_at: string

RFC 3339 timestamp when work was created



data: [BetaSessionWorkData](https://platform.claude.com/docs/en/api/http/beta/environments/work?version=2023-06-01) { type: "session", id }

The actual work to be performed

type: "session"

Type of work data

id: string

Session identifier (e.g., 'session\_...')

environment\_id: string

Environment identifier this work belongs to (e.g., `env_...`)

latest\_heartbeat\_at: string or null

RFC 3339 timestamp of the most recent heartbeat

metadata: map[string]

User-provided metadata key-value pairs associated with this work item

secret: string or null

Credential payload used by the environment worker to execute this work item. May be populated when polling for work; null on all other retrieval paths.

started\_at: string or null

RFC 3339 timestamp when work execution started



state: "queued" or "starting" or "active" or 2 more

Current state of the work item

One of the following:

"queued"

"starting"

"active"

"stopping"

"stopped"

stop\_requested\_at: string or null

RFC 3339 timestamp when stop was requested

stopped\_at: string or null

RFC 3339 timestamp when work execution stopped



BetaSelfHostedWorkHeartbeatResponse object{ type: "work\_heartbeat", last\_heartbeat, lease\_extended, 2 more }

Response after recording a heartbeat for a work item.



type: "work\_heartbeat"

The type of response

defaultwork\_heartbeat

last\_heartbeat: string

RFC 3339 timestamp of the actual heartbeat from DB

lease\_extended: boolean

Whether the heartbeat succeeded in extending the lease



state: "queued" or "starting" or "active" or 2 more

Current state of the work item (active/stopping/stopped)

One of the following:

"queued"

"starting"

"active"

"stopping"

"stopped"

ttl\_seconds: number

Effective TTL applied to the lease



BetaSelfHostedWorkListResponse object{ data, next\_page }

Response when listing work items with cursor-based pagination.



data: array of [BetaSelfHostedWork](https://platform.claude.com/docs/en/api/http/beta/environments/work?version=2023-06-01) { type: "work", id, acknowledged\_at, 10 more }

List of work items



type: "work"

The type of object (always 'work')

defaultwork

id: string

Work identifier (e.g., 'work\_...')

acknowledged\_at: string or null

RFC 3339 timestamp when the work item was acknowledged and assigned to a self-hosted sandbox

created\_at: string

RFC 3339 timestamp when work was created



data: [BetaSessionWorkData](https://platform.claude.com/docs/en/api/http/beta/environments/work?version=2023-06-01) { type: "session", id }

The actual work to be performed

type: "session"

Type of work data

id: string

Session identifier (e.g., 'session\_...')

environment\_id: string

Environment identifier this work belongs to (e.g., `env_...`)

latest\_heartbeat\_at: string or null

RFC 3339 timestamp of the most recent heartbeat

metadata: map[string]

User-provided metadata key-value pairs associated with this work item

secret: string or null

Credential payload used by the environment worker to execute this work item. May be populated when polling for work; null on all other retrieval paths.

started\_at: string or null

RFC 3339 timestamp when work execution started



state: "queued" or "starting" or "active" or 2 more

Current state of the work item

One of the following:

"queued"

"starting"

"active"

"stopping"

"stopped"

stop\_requested\_at: string or null

RFC 3339 timestamp when stop was requested

stopped\_at: string or null

RFC 3339 timestamp when work execution stopped

next\_page: string or null

Opaque cursor for fetching the next page of results



BetaSelfHostedWorkQueueStats object{ type: "work\_queue\_stats", depth, oldest\_queued\_at, 2 more }

Statistics about the work queue for an environment.

Uses Redis Stream consumer group metrics for O(1) queries.



type: "work\_queue\_stats"

The type of object

defaultwork\_queue\_stats

depth: number

Number of work items waiting to be picked up (lag from consumer group)

oldest\_queued\_at: string or null

RFC 3339 timestamp of oldest item in the work stream (includes both queued and pending items), null if stream empty



pending: number

Number of work items being processed (polled but not acknowledged)

default0

workers\_polling: number or null

Number of workers that have polled for work in the last 30 seconds. Requires worker\_id to be sent with poll requests.



BetaSelfHostedWorkStopRequest object{ force }

Request to stop a work item.



force: optional boolean

If true, immediately stop work without graceful shutdown

defaultfalse



BetaSelfHostedWorkUpdateRequest object{ metadata }

Request to update work item metadata.

metadata: map[string]

Metadata patch. Set a key to a string to upsert it, or to null to delete it. Omit the field to preserve existing metadata.



BetaSessionWorkData object{ type: "session", id }

Work data for session work items.

This resource type is used when work represents a session that needs to be executed
in a self-hosted environment.

type: "session"

Type of work data

id: string

Session identifier (e.g., 'session\_...')

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fenvironments%2Fwork+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
