# Retrieve a Memory Version

$ ant beta:memory-stores:memory-versions retrieve

GET/v1/memory\_stores/{memory\_store\_id}/memory\_versions/{memory\_version\_id}

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

API versionAPI version: 2023-06-01

LanguageLanguage: CLI



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/memory_versions/retrieve).

##### Parameters

--memory-store-id: string⁠Path parameter

The ID of the memory store that holds the version (`memstore_...`).

--memory-version-id: string⁠Path parameter

The ID of the memory version to retrieve (`memver_...`).



--view: optional [BetaManagedAgentsMemoryView](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/memories?version=2023-06-01)⁠Query parameter

Whether a `memory` or `memory_version` in the response includes its `content`. Defaults to `full` on retrieve operations and to `basic` on list, create, and update operations.

With `full`, list operations return at most 20 items per page.

One of the following:

"basic"

Return the object with `content` set to `null`. The `content_size_bytes` and `content_sha256` fields remain populated, so sync clients can diff without fetching content.

"full"

Return the object with `content` populated. On list endpoints, `view=full` caps `limit` at 20.



--beta: optional array of [AnthropicBeta](https://platform.claude.com/docs/en/api/cli/beta?version=2023-06-01)⁠Header parameter

This endpoint is in beta: requests must send `agent-memory-2026-07-22` or `managed-agents-2026-04-01` in this header.

One of the following:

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

--workspace-id: optional string⁠Header parameter

Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

##### Returns



beta\_managed\_agents\_memory\_version: object{ type: "memory\_version", id, created\_at, 10 more }

One entry in a memory's history, recording a single change and who made it.

Every change to a memory adds one version. Only redaction can change a version after that. Versions belong to the memory store and stay after the memory is deleted. Each version is retained for at least the version retention period after it was written, unless the store itself is deleted.

Retrieving a redacted version succeeds, with `content`, `path`, `content_size_bytes`, and `content_sha256` set to `null`. Check `redacted_at` to find out whether a version was redacted.

See the [memory guide](https://platform.claude.com/docs/en/managed-agents/memory) to learn more about memory versions.

type: "memory\_version"

id: string

Unique identifier for this version (a `memver_...` value).



created\_at: string

When this version was written, in RFC 3339 format.

formatdate-time



memory\_id: string

The ID of the memory that this version belongs to (`mem_...`).

The ID stays valid after the memory is deleted. Pass it as `memory_id` to [List Memory Versions](https://platform.claude.com/docs/en/api/beta/memory_stores/memory_versions/list?version=2023-06-01) to get the memory's retained versions, including its `deleted` version while the lineage is retained.

memory\_store\_id: string

ID of the memory store this version belongs to (a `memstore_...` value).



operation: "created" or "modified" or "deleted"

The kind of mutation this version records: `created`, `modified`, or `deleted`.

One of the following:

"created"

The memory was created. The first version in any memory's lineage.

"modified"

The memory's `content`, `path`, or both were changed via update. Writes the agent makes through the filesystem mount also appear as `modified`.

"deleted"

The memory was deleted. The `content`, `content_size_bytes`, and `content_sha256` fields are `null` on this version. The preceding version, while it is retained, records the deleted content's size and hash.

content: optional string

The memory's UTF-8 text content as of this version. `null` when `view=basic`, when `operation` is `deleted`, or when `redacted_at` is set.

content\_sha256: optional string

Lowercase hex SHA-256 digest of `content` as of this version (64 characters). `null` when `redacted_at` is set or `operation` is `deleted`. Populated regardless of `view` otherwise.



content\_size\_bytes: optional number

Size of `content` in bytes as of this version. `null` when `redacted_at` is set or `operation` is `deleted`. Populated regardless of `view` otherwise.

formatint32



created\_by: optional [BetaManagedAgentsSessionActor](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/memory_versions?version=2023-06-01) or [BetaManagedAgentsAPIActor](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/memory_versions?version=2023-06-01) or [BetaManagedAgentsUserActor](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/memory_versions?version=2023-06-01) or [BetaManagedAgentsServiceAccountActor](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/memory_versions?version=2023-06-01)

Who made this change to the memory, or `null` if the author wasn't recorded.

Redacting the version doesn't change this field. A `session_actor` here is an agent that wrote through the store's mounted filesystem at `/mnt/memory/`. The version doesn't record the API key that created that session. So the author in `created_by` is who made the change, not who is ultimately responsible for it.

You can [retrieve the session](https://platform.claude.com/docs/en/api/beta/sessions/retrieve?version=2023-06-01) to learn more about where the change came from.

One of the following:

path: optional string

The memory's path at the time of this write. `null` if and only if `redacted_at` is set.



redacted\_at: optional string

When the version was redacted, in RFC 3339, or `null` if it hasn't been.

When set, `content`, `path`, `content_size_bytes`, and `content_sha256` are `null`.

See the [memory guide](https://platform.claude.com/docs/en/managed-agents/memory) to learn more about redaction.

formatdate-time



redacted\_by: optional [BetaManagedAgentsSessionActor](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/memory_versions?version=2023-06-01) or [BetaManagedAgentsAPIActor](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/memory_versions?version=2023-06-01) or [BetaManagedAgentsUserActor](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/memory_versions?version=2023-06-01) or [BetaManagedAgentsServiceAccountActor](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/memory_versions?version=2023-06-01)

Who redacted this version, or `null` if it has not been redacted. In practice always an `api_actor`, `user_actor`, or `service_account_actor` (agents do not have a redact capability).

One of the following:

Retrieve a Memory Version

CLI

```
ant beta:memory-stores:memory-versions retrieve \
  --api-key my-anthropic-api-key \
  --memory-store-id memory_store_id \
  --memory-version-id memory_version_id
```

Response 200



```
{
  "id": "id",
  "created_at": "2019-12-27T18:11:19.117Z",
  "memory_id": "memory_id",
  "memory_store_id": "memory_store_id",
  "operation": "created",
  "type": "memory_version",
  "content": "content",
  "content_sha256": "content_sha256",
  "content_size_bytes": 0,
  "created_by": {
    "session_id": "x",
    "type": "session_actor"
  },
  "path": "path",
  "redacted_at": "2019-12-27T18:11:19.117Z",
  "redacted_by": {
    "session_id": "x",
    "type": "session_actor"
  }
}
```

##### Response examples

Response 200



```
{
  "id": "id",
  "created_at": "2019-12-27T18:11:19.117Z",
  "memory_id": "memory_id",
  "memory_store_id": "memory_store_id",
  "operation": "created",
  "type": "memory_version",
  "content": "content",
  "content_sha256": "content_sha256",
  "content_size_bytes": 0,
  "created_by": {
    "session_id": "x",
    "type": "session_actor"
  },
  "path": "path",
  "redacted_at": "2019-12-27T18:11:19.117Z",
  "redacted_by": {
    "session_id": "x",
    "type": "session_actor"
  }
}
```

Retrieve a Memory Version/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fcli%2Fbeta%2Fmemory_stores%2Fmemory_versions%2Fretrieve+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
