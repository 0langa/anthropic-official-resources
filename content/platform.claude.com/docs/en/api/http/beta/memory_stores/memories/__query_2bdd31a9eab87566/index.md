# Memories

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/memory_stores/memories).

##### Endpoints

##### [Create a Memory](https://platform.claude.com/docs/en/api/http/beta/memory_stores/memories/create?version=2023-06-01)

POST/v1/memory\_stores/{memory\_store\_id}/memories

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Memories](https://platform.claude.com/docs/en/api/http/beta/memory_stores/memories/list?version=2023-06-01)

GET/v1/memory\_stores/{memory\_store\_id}/memories

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Retrieve a Memory](https://platform.claude.com/docs/en/api/http/beta/memory_stores/memories/retrieve?version=2023-06-01)

GET/v1/memory\_stores/{memory\_store\_id}/memories/{memory\_id}

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update a Memory](https://platform.claude.com/docs/en/api/http/beta/memory_stores/memories/update?version=2023-06-01)

POST/v1/memory\_stores/{memory\_store\_id}/memories/{memory\_id}

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Delete a Memory](https://platform.claude.com/docs/en/api/http/beta/memory_stores/memories/delete?version=2023-06-01)

DELETE/v1/memory\_stores/{memory\_store\_id}/memories/{memory\_id}

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### Models



BetaManagedAgentsConflictError object{ type: "conflict\_error", message }

type: "conflict\_error"

message: optional string



BetaManagedAgentsContentSha256Precondition object{ type: "content\_sha256", content\_sha256 }

A precondition that applies an update only if the memory's current content has the hash in `content_sha256`.

If the hashes differ, the request fails with HTTP status 409. Retrieve the memory and retry. If the memory already has exactly the requested `content` and `path`, the request succeeds even though the hashes differ.

type: "content\_sha256"

content\_sha256: optional string

Expected `content_sha256` of the stored memory (64 lowercase hexadecimal characters). Typically the `content_sha256` returned by a prior read or list call. Because the server applies no content normalization, clients can also compute this locally as the SHA-256 of the UTF-8 content bytes.



BetaManagedAgentsDeletedMemory object{ type: "memory\_deleted", id }

The confirmation that [Delete a Memory](https://platform.claude.com/docs/en/api/beta/memory_stores/memories/delete?version=2023-06-01) returns.

Deleting a memory doesn't delete its versions. [List Memory Versions](https://platform.claude.com/docs/en/api/beta/memory_stores/memory_versions/list?version=2023-06-01) returns them while they are retained: each version is kept for at least the version retention period after it was written, unless the store itself is deleted.

See the [memory guide](https://platform.claude.com/docs/en/managed-agents/memory) to learn more about how long versions are kept.

type: "memory\_deleted"

id: string

ID of the deleted memory (a `mem_...` value).



BetaManagedAgentsError = [BetaInvalidRequestError](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01) or [BetaAuthenticationError](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01) or [BetaBillingError](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01) or 9 more

One of the following:



BetaInvalidRequestError object{ type: "invalid\_request\_error", message }



type: "invalid\_request\_error"

defaultinvalid\_request\_error



message: string

defaultInvalid request



BetaAuthenticationError object{ type: "authentication\_error", message }



type: "authentication\_error"

defaultauthentication\_error



message: string

defaultAuthentication error



BetaBillingError object{ type: "billing\_error", message }



type: "billing\_error"

defaultbilling\_error



message: string

defaultBilling error



BetaPermissionError object{ type: "permission\_error", message }



type: "permission\_error"

defaultpermission\_error



message: string

defaultPermission denied



BetaNotFoundError object{ type: "not\_found\_error", message }



type: "not\_found\_error"

defaultnot\_found\_error



message: string

defaultNot found



BetaRateLimitError object{ type: "rate\_limit\_error", message }



type: "rate\_limit\_error"

defaultrate\_limit\_error



message: string

defaultRate limited



BetaGatewayTimeoutError object{ type: "timeout\_error", message }



type: "timeout\_error"

defaulttimeout\_error



message: string

defaultRequest timeout



BetaAPIError object{ type: "api\_error", message }



type: "api\_error"

defaultapi\_error



message: string

defaultInternal server error



BetaOverloadedError object{ type: "overloaded\_error", message }



type: "overloaded\_error"

defaultoverloaded\_error



message: string

defaultOverloaded



BetaManagedAgentsMemoryPreconditionFailedError object{ type: "memory\_precondition\_failed\_error", message }

The error returned with HTTP status 409 when a request's precondition doesn't hold for the memory's current state, such as `precondition` on an update or `expected_content_sha256` on a delete.

The error doesn't include the memory's current state. Retrieve the memory to see its current content and `content_sha256` before you retry.

See the [memory guide](https://platform.claude.com/docs/en/managed-agents/memory) to learn more about safe content edits with content hash preconditions.

type: "memory\_precondition\_failed\_error"

message: optional string

A human-readable explanation of why the precondition failed.



BetaManagedAgentsMemoryPathConflictError object{ type: "memory\_path\_conflict\_error", conflicting\_memory\_id, conflicting\_path, message }

The error returned with HTTP status 409 when you create or rename a memory and the path you give is already used by another memory or overlaps another memory's path.

Two paths overlap when one is an ancestor of the other, such as `/notes` and `/notes/todo.md`. To free the path, rename or delete the memory that `conflicting_memory_id` references, then retry. To change that memory instead of creating a new one, update it.

type: "memory\_path\_conflict\_error"



conflicting\_memory\_id: optional string

The ID of the memory that blocked the write (`mem_...`), or an empty string if that memory can't be identified.

Retry the request when it is empty.

conflicting\_path: optional string

The path that blocked the write: the requested path, or the path of a memory that is an ancestor or descendant of it.

message: optional string

A human-readable explanation of the conflict. To handle the error in code, use `conflicting_path` and `conflicting_memory_id` instead.



BetaManagedAgentsConflictError object{ type: "conflict\_error", message }

type: "conflict\_error"

message: optional string



BetaManagedAgentsMemory object{ type: "memory", id, content\_sha256, 7 more }

A text document at a path inside a memory store.

`content` is `null` when the response uses `view=basic`. `content_size_bytes` and `content_sha256` are always set, so you can detect changes without fetching the content. To retrieve, update, or delete a memory, pass its ID, which stays the same when its path changes.

See the [memory guide](https://platform.claude.com/docs/en/managed-agents/memory) to learn more about working with memories.

type: "memory"



id: string

The unique ID of the memory (`mem_...`). It stays the same when the memory's path changes.

To retrieve, update, or delete the memory, pass this ID.

content\_sha256: string

Lowercase hex SHA-256 digest of the UTF-8 `content` bytes (64 characters). The server applies no normalization, so clients can compute the same hash locally for staleness checks and as the value for a `content_sha256` precondition on update. Always populated, regardless of `view`.



content\_size\_bytes: number

The size of the memory's `content` in UTF-8 bytes. It is set regardless of `view`.

formatint32



created\_at: string

When this memory was created, in RFC 3339 format.

formatdate-time

memory\_store\_id: string

ID of the memory store this memory belongs to (a `memstore_...` value).



memory\_version\_id: string

The ID of the memory version that holds the memory's current content (`memver_...`).

Memory versions don't have a flag that marks the latest one. Compare their IDs with this field instead.

See the [memory guide](https://platform.claude.com/docs/en/managed-agents/memory) to learn more about memory versions.

path: string

Hierarchical path of the memory within the store, e.g. `/projects/foo/notes.md`. Always starts with `/`. Paths are case-sensitive and unique within a store. Maximum 1,024 bytes.



updated\_at: string

When the memory was last changed, in RFC 3339.

To find out who made the change, look at `created_by` on the memory version that `memory_version_id` references.

formatdate-time



content: optional string or null

The memory's UTF-8 text content, or `null` when the response uses `view=basic`.

The maximum size is 100 kB (102,400 bytes).



BetaManagedAgentsMemoryListItem = [BetaManagedAgentsMemory](https://platform.claude.com/docs/en/api/http/beta/memory_stores/memories?version=2023-06-01) or [BetaManagedAgentsMemoryPrefix](https://platform.claude.com/docs/en/api/http/beta/memory_stores/memories?version=2023-06-01)

One item in a [List Memories](https://platform.claude.com/docs/en/api/beta/memory_stores/memories/list?version=2023-06-01) response: a `memory`, or a `memory_prefix` marker when `depth` is `1`.

One of the following:



BetaManagedAgentsMemory object{ type: "memory", id, content\_sha256, 7 more }

A text document at a path inside a memory store.

`content` is `null` when the response uses `view=basic`. `content_size_bytes` and `content_sha256` are always set, so you can detect changes without fetching the content. To retrieve, update, or delete a memory, pass its ID, which stays the same when its path changes.

See the [memory guide](https://platform.claude.com/docs/en/managed-agents/memory) to learn more about working with memories.

type: "memory"



id: string

The unique ID of the memory (`mem_...`). It stays the same when the memory's path changes.

To retrieve, update, or delete the memory, pass this ID.

content\_sha256: string

Lowercase hex SHA-256 digest of the UTF-8 `content` bytes (64 characters). The server applies no normalization, so clients can compute the same hash locally for staleness checks and as the value for a `content_sha256` precondition on update. Always populated, regardless of `view`.



content\_size\_bytes: number

The size of the memory's `content` in UTF-8 bytes. It is set regardless of `view`.

formatint32



created\_at: string

When this memory was created, in RFC 3339 format.

formatdate-time

memory\_store\_id: string

ID of the memory store this memory belongs to (a `memstore_...` value).



memory\_version\_id: string

The ID of the memory version that holds the memory's current content (`memver_...`).

Memory versions don't have a flag that marks the latest one. Compare their IDs with this field instead.

See the [memory guide](https://platform.claude.com/docs/en/managed-agents/memory) to learn more about memory versions.

path: string

Hierarchical path of the memory within the store, e.g. `/projects/foo/notes.md`. Always starts with `/`. Paths are case-sensitive and unique within a store. Maximum 1,024 bytes.



updated\_at: string

When the memory was last changed, in RFC 3339.

To find out who made the change, look at `created_by` on the memory version that `memory_version_id` references.

formatdate-time



content: optional string or null

The memory's UTF-8 text content, or `null` when the response uses `view=basic`.

The maximum size is 100 kB (102,400 bytes).



BetaManagedAgentsMemoryPrefix object{ type: "memory\_prefix", path }

A directory marker that [List Memories](https://platform.claude.com/docs/en/api/beta/memory_stores/memories/list?version=2023-06-01) returns instead of the memories below the requested `depth`.

It stands for one or more memories whose paths start with `path`. It isn't a stored object and doesn't have an ID. Each marker counts toward the page `limit`.

type: "memory\_prefix"

path: string

The rolled-up path prefix, including a trailing `/` (e.g. `/projects/foo/`). Pass this value as `path_prefix` on a subsequent list call to drill into the directory.



BetaManagedAgentsMemoryPathConflictError object{ type: "memory\_path\_conflict\_error", conflicting\_memory\_id, conflicting\_path, message }

The error returned with HTTP status 409 when you create or rename a memory and the path you give is already used by another memory or overlaps another memory's path.

Two paths overlap when one is an ancestor of the other, such as `/notes` and `/notes/todo.md`. To free the path, rename or delete the memory that `conflicting_memory_id` references, then retry. To change that memory instead of creating a new one, update it.

type: "memory\_path\_conflict\_error"



conflicting\_memory\_id: optional string

The ID of the memory that blocked the write (`mem_...`), or an empty string if that memory can't be identified.

Retry the request when it is empty.

conflicting\_path: optional string

The path that blocked the write: the requested path, or the path of a memory that is an ancestor or descendant of it.

message: optional string

A human-readable explanation of the conflict. To handle the error in code, use `conflicting_path` and `conflicting_memory_id` instead.



BetaManagedAgentsMemoryPreconditionFailedError object{ type: "memory\_precondition\_failed\_error", message }

The error returned with HTTP status 409 when a request's precondition doesn't hold for the memory's current state, such as `precondition` on an update or `expected_content_sha256` on a delete.

The error doesn't include the memory's current state. Retrieve the memory to see its current content and `content_sha256` before you retry.

See the [memory guide](https://platform.claude.com/docs/en/managed-agents/memory) to learn more about safe content edits with content hash preconditions.

type: "memory\_precondition\_failed\_error"

message: optional string

A human-readable explanation of why the precondition failed.



BetaManagedAgentsMemoryPrefix object{ type: "memory\_prefix", path }

A directory marker that [List Memories](https://platform.claude.com/docs/en/api/beta/memory_stores/memories/list?version=2023-06-01) returns instead of the memories below the requested `depth`.

It stands for one or more memories whose paths start with `path`. It isn't a stored object and doesn't have an ID. Each marker counts toward the page `limit`.

type: "memory\_prefix"

path: string

The rolled-up path prefix, including a trailing `/` (e.g. `/projects/foo/`). Pass this value as `path_prefix` on a subsequent list call to drill into the directory.



BetaManagedAgentsMemoryView = "basic" or "full"

Whether a `memory` or `memory_version` in the response includes its `content`. Defaults to `full` on retrieve operations and to `basic` on list, create, and update operations.

With `full`, list operations return at most 20 items per page.

One of the following:

"basic"

Return the object with `content` set to `null`. The `content_size_bytes` and `content_sha256` fields remain populated, so sync clients can diff without fetching content.

"full"

Return the object with `content` populated. On list endpoints, `view=full` caps `limit` at 20.



BetaManagedAgentsPrecondition object{ type: "content\_sha256", content\_sha256 }

Optional condition that must hold for an update to apply. When omitted, the update is unconditional. Asserts the current state of the memory being updated. When an update changes `path`, the precondition still refers to the memory's current content, not the destination path. Currently the only supported variant is `content_sha256`.

type: "content\_sha256"

content\_sha256: optional string

Expected `content_sha256` of the stored memory (64 lowercase hexadecimal characters). Typically the `content_sha256` returned by a prior read or list call. Because the server applies no content normalization, clients can also compute this locally as the SHA-256 of the UTF-8 content bytes.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fmemory_stores%2Fmemories+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
