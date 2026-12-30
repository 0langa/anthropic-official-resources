# Memory Versions

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/memory_stores/memory_versions).

##### Endpoints

##### [List Memory Versions](https://platform.claude.com/docs/en/api/go/beta/memory_stores/memory_versions/list?version=2023-06-01)

client.Beta.MemoryStores.MemoryVersions.List(ctx, memoryStoreID, params) (\*PageCursor[[BetaManagedAgentsMemoryVersion](https://platform.claude.com/docs/en/api/go/beta/memory_stores/memory_versions?version=2023-06-01)], error)

GET/v1/memory\_stores/{memory\_store\_id}/memory\_versions

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Retrieve a Memory Version](https://platform.claude.com/docs/en/api/go/beta/memory_stores/memory_versions/retrieve?version=2023-06-01)

client.Beta.MemoryStores.MemoryVersions.Get(ctx, memoryVersionID, params) (\*[BetaManagedAgentsMemoryVersion](https://platform.claude.com/docs/en/api/go/beta/memory_stores/memory_versions?version=2023-06-01), error)

GET/v1/memory\_stores/{memory\_store\_id}/memory\_versions/{memory\_version\_id}

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Redact a Memory Version](https://platform.claude.com/docs/en/api/go/beta/memory_stores/memory_versions/redact?version=2023-06-01)

client.Beta.MemoryStores.MemoryVersions.Redact(ctx, memoryVersionID, params) (\*[BetaManagedAgentsMemoryVersion](https://platform.claude.com/docs/en/api/go/beta/memory_stores/memory_versions?version=2023-06-01), error)

POST/v1/memory\_stores/{memory\_store\_id}/memory\_versions/{memory\_version\_id}/redact

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### Models



type BetaManagedAgentsActorUnion interface{…}

Identifies who performed an operation. Recorded when the operation happens and not updated afterwards, so the ID may refer to a user, service account, API key, or session that has since been deleted.

One of the following:



type BetaManagedAgentsSessionActor struct { Type: "session\_actor"; SessionID }

An agent acting during a session, for example through the session's mounted filesystem. It names the session itself, not the user or API key that started the session.

Type BetaManagedAgentsSessionActorType



SessionID string

ID of the session (a `sesn_...` value). Look up the session via [Retrieve a session](https://platform.claude.com/docs/en/api/beta/sessions/retrieve?version=2023-06-01) for further provenance.

minLength1



type BetaManagedAgentsAPIActor struct { Type: "api\_actor"; APIKeyID }

A direct caller of the public API, identified by the API key that authenticated the request.

Type BetaManagedAgentsAPIActorType



APIKeyID string

ID of the API key (an `apikey_...` value). This identifies the key, not the secret.

minLength1



type BetaManagedAgentsUserActor struct { Type: "user\_actor"; UserID }

A human user, for example acting through the Anthropic Console.

Type BetaManagedAgentsUserActorType



UserID string

ID of the user (a `user_...` value).

minLength1



type BetaManagedAgentsServiceAccountActor struct { Type: "service\_account\_actor"; ServiceAccountID }

A workload authenticated as a service account, for example via Workload Identity Federation.

Type ServiceAccountActor



ServiceAccountID string

ID of the service account (a `svac_...` value).

minLength1



type BetaManagedAgentsAPIActor struct { Type: "api\_actor"; APIKeyID }

A direct caller of the public API, identified by the API key that authenticated the request.

Type BetaManagedAgentsAPIActorType



APIKeyID string

ID of the API key (an `apikey_...` value). This identifies the key, not the secret.

minLength1



type BetaManagedAgentsMemoryVersion struct { Type: "memory\_version"; ID; CreatedAt; /\* 10 more \*/ }

One entry in a memory's history, recording a single change and who made it.

Every change to a memory adds one version. Only redaction can change a version after that. Versions belong to the memory store and stay after the memory is deleted. Each version is retained for at least the version retention period after it was written, unless the store itself is deleted.

Retrieving a redacted version succeeds, with `content`, `path`, `content_size_bytes`, and `content_sha256` set to `null`. Check `redacted_at` to find out whether a version was redacted.

See the [memory guide](https://platform.claude.com/docs/en/managed-agents/memory) to learn more about memory versions.

Type BetaManagedAgentsMemoryVersionType

ID string

Unique identifier for this version (a `memver_...` value).



CreatedAt Time

When this version was written, in RFC 3339 format.

formatdate-time



MemoryID string

The ID of the memory that this version belongs to (`mem_...`).

The ID stays valid after the memory is deleted. Pass it as `memory_id` to [List Memory Versions](https://platform.claude.com/docs/en/api/beta/memory_stores/memory_versions/list?version=2023-06-01) to get the memory's retained versions, including its `deleted` version while the lineage is retained.

MemoryStoreID string

ID of the memory store this version belongs to (a `memstore_...` value).



Operation [BetaManagedAgentsMemoryVersionOperation](https://platform.claude.com/docs/en/api/go/beta/memory_stores/memory_versions?version=2023-06-01)

The kind of mutation this version records: `created`, `modified`, or `deleted`.

One of the following:

const BetaManagedAgentsMemoryVersionOperationCreated [BetaManagedAgentsMemoryVersionOperation](https://platform.claude.com/docs/en/api/go/beta/memory_stores/memory_versions?version=2023-06-01) = "created"

The memory was created. The first version in any memory's lineage.

const BetaManagedAgentsMemoryVersionOperationModified [BetaManagedAgentsMemoryVersionOperation](https://platform.claude.com/docs/en/api/go/beta/memory_stores/memory_versions?version=2023-06-01) = "modified"

The memory's `content`, `path`, or both were changed via update. Writes the agent makes through the filesystem mount also appear as `modified`.

const BetaManagedAgentsMemoryVersionOperationDeleted [BetaManagedAgentsMemoryVersionOperation](https://platform.claude.com/docs/en/api/go/beta/memory_stores/memory_versions?version=2023-06-01) = "deleted"

The memory was deleted. The `content`, `content_size_bytes`, and `content_sha256` fields are `null` on this version. The preceding version, while it is retained, records the deleted content's size and hash.

Content string Optional

The memory's UTF-8 text content as of this version. `null` when `view=basic`, when `operation` is `deleted`, or when `redacted_at` is set.

ContentSha256 string Optional

Lowercase hex SHA-256 digest of `content` as of this version (64 characters). `null` when `redacted_at` is set or `operation` is `deleted`. Populated regardless of `view` otherwise.



ContentSizeBytes int64 Optional

Size of `content` in bytes as of this version. `null` when `redacted_at` is set or `operation` is `deleted`. Populated regardless of `view` otherwise.

formatint32



CreatedBy [BetaManagedAgentsActorUnion](https://platform.claude.com/docs/en/api/go/beta/memory_stores/memory_versions?version=2023-06-01) Optional

Who made this change to the memory, or `null` if the author wasn't recorded.

Redacting the version doesn't change this field. A `session_actor` here is an agent that wrote through the store's mounted filesystem at `/mnt/memory/`. The version doesn't record the API key that created that session. So the author in `created_by` is who made the change, not who is ultimately responsible for it.

You can [retrieve the session](https://platform.claude.com/docs/en/api/beta/sessions/retrieve?version=2023-06-01) to learn more about where the change came from.

One of the following:

Path string Optional

The memory's path at the time of this write. `null` if and only if `redacted_at` is set.



RedactedAt Time Optional

When the version was redacted, in RFC 3339, or `null` if it hasn't been.

When set, `content`, `path`, `content_size_bytes`, and `content_sha256` are `null`.

See the [memory guide](https://platform.claude.com/docs/en/managed-agents/memory) to learn more about redaction.

formatdate-time



RedactedBy [BetaManagedAgentsActorUnion](https://platform.claude.com/docs/en/api/go/beta/memory_stores/memory_versions?version=2023-06-01) Optional

Who redacted this version, or `null` if it has not been redacted. In practice always an `api_actor`, `user_actor`, or `service_account_actor` (agents do not have a redact capability).

One of the following:



type BetaManagedAgentsMemoryVersionOperation string

The kind of change that a memory version records.

Every change to a memory adds one version. If you update a memory and nothing changes, the memory doesn't get a new version.

One of the following:

const BetaManagedAgentsMemoryVersionOperationCreated [BetaManagedAgentsMemoryVersionOperation](https://platform.claude.com/docs/en/api/go/beta/memory_stores/memory_versions?version=2023-06-01) = "created"

The memory was created. The first version in any memory's lineage.

const BetaManagedAgentsMemoryVersionOperationModified [BetaManagedAgentsMemoryVersionOperation](https://platform.claude.com/docs/en/api/go/beta/memory_stores/memory_versions?version=2023-06-01) = "modified"

The memory's `content`, `path`, or both were changed via update. Writes the agent makes through the filesystem mount also appear as `modified`.

const BetaManagedAgentsMemoryVersionOperationDeleted [BetaManagedAgentsMemoryVersionOperation](https://platform.claude.com/docs/en/api/go/beta/memory_stores/memory_versions?version=2023-06-01) = "deleted"

The memory was deleted. The `content`, `content_size_bytes`, and `content_sha256` fields are `null` on this version. The preceding version, while it is retained, records the deleted content's size and hash.



type BetaManagedAgentsServiceAccountActor struct { Type: "service\_account\_actor"; ServiceAccountID }

A workload authenticated as a service account, for example via Workload Identity Federation.

Type ServiceAccountActor



ServiceAccountID string

ID of the service account (a `svac_...` value).

minLength1



type BetaManagedAgentsSessionActor struct { Type: "session\_actor"; SessionID }

An agent acting during a session, for example through the session's mounted filesystem. It names the session itself, not the user or API key that started the session.

Type BetaManagedAgentsSessionActorType



SessionID string

ID of the session (a `sesn_...` value). Look up the session via [Retrieve a session](https://platform.claude.com/docs/en/api/beta/sessions/retrieve?version=2023-06-01) for further provenance.

minLength1



type BetaManagedAgentsUserActor struct { Type: "user\_actor"; UserID }

A human user, for example acting through the Anthropic Console.

Type BetaManagedAgentsUserActorType



UserID string

ID of the user (a `user_...` value).

minLength1

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Fmemory_stores%2Fmemory_versions+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
