# Memory Stores

API versionAPI version: 2023-06-01

LanguageLanguage: CLI



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/cli/beta/memory_stores).

##### Endpoints

##### [Create a Memory Store](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/create?version=2023-06-01)

$ ant beta:memory-stores create

POST/v1/memory\_stores

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Memory Stores](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/list?version=2023-06-01)

$ ant beta:memory-stores list

GET/v1/memory\_stores

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Retrieve a Memory Store](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/retrieve?version=2023-06-01)

$ ant beta:memory-stores retrieve

GET/v1/memory\_stores/{memory\_store\_id}

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update a Memory Store](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/update?version=2023-06-01)

$ ant beta:memory-stores update

POST/v1/memory\_stores/{memory\_store\_id}

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Delete a Memory Store](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/delete?version=2023-06-01)

$ ant beta:memory-stores delete

DELETE/v1/memory\_stores/{memory\_store\_id}

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Archive a Memory Store](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/archive?version=2023-06-01)

$ ant beta:memory-stores archive

POST/v1/memory\_stores/{memory\_store\_id}/archive

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### Models



beta\_managed\_agents\_deleted\_memory\_store: object{ type: "memory\_store\_deleted", id }

Confirmation that a `memory_store` was deleted.

type: "memory\_store\_deleted"

id: string

ID of the deleted memory store (a `memstore_...` identifier). The store and all its memories and versions are no longer retrievable.



beta\_managed\_agents\_memory\_store: object{ type: "memory\_store", id, archived\_at, 5 more }

A `memory_store`: a named container for agent memories, scoped to a workspace. Attach a store to a session via `resources[]` to mount it as a directory the agent can read and write.

type: "memory\_store"

id: string

The unique ID of the memory store (`memstore_...`). Use it to attach the store to a session.



archived\_at: string

When the memory store was archived, in RFC 3339, or `null` if it hasn't been.

Archiving can't be undone. An archived store can't be attached to new sessions. You can't create or update its memories or update the store. You can still read and delete its memories, redact their versions, and delete the store.

See the [memory guide](https://platform.claude.com/docs/en/managed-agents/memory) to learn more about archiving.

formatdate-time



created\_at: string

When the memory store was created, in RFC 3339.

formatdate-time

description: string

Free-text description of what the store contains, up to 1,024 characters. Included in the agent's system prompt when the store is attached, so word it to be useful to the agent. Empty string when unset.



metadata: map[string]

Key-value pairs for your own use, such as the end user that the store belongs to.

A store has at most 16 pairs. Keys are 1 to 64 characters long and values at most 512 characters. You can't filter lists by metadata.

name: string

Human-readable name for the store. 1–255 characters. The store's mount-path slug under `/mnt/memory/` is derived from this name.



updated\_at: string

When the memory store was last changed, in RFC 3339.

Changing its `name`, `description`, or `metadata` updates it. Archiving the store does too. Changes to the store's memories don't.

formatdate-time

#### Memory Stores[Memories](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/memories?version=2023-06-01)

##### [Create a Memory](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/memories/create?version=2023-06-01)

$ ant beta:memory-stores:memories create

POST/v1/memory\_stores/{memory\_store\_id}/memories

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Memories](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/memories/list?version=2023-06-01)

$ ant beta:memory-stores:memories list

GET/v1/memory\_stores/{memory\_store\_id}/memories

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Retrieve a Memory](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/memories/retrieve?version=2023-06-01)

$ ant beta:memory-stores:memories retrieve

GET/v1/memory\_stores/{memory\_store\_id}/memories/{memory\_id}

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update a Memory](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/memories/update?version=2023-06-01)

$ ant beta:memory-stores:memories update

POST/v1/memory\_stores/{memory\_store\_id}/memories/{memory\_id}

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Delete a Memory](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/memories/delete?version=2023-06-01)

$ ant beta:memory-stores:memories delete

DELETE/v1/memory\_stores/{memory\_store\_id}/memories/{memory\_id}

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

#### Memory Stores[Memory Versions](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/memory_versions?version=2023-06-01)

##### [List Memory Versions](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/memory_versions/list?version=2023-06-01)

$ ant beta:memory-stores:memory-versions list

GET/v1/memory\_stores/{memory\_store\_id}/memory\_versions

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Retrieve a Memory Version](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/memory_versions/retrieve?version=2023-06-01)

$ ant beta:memory-stores:memory-versions retrieve

GET/v1/memory\_stores/{memory\_store\_id}/memory\_versions/{memory\_version\_id}

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Redact a Memory Version](https://platform.claude.com/docs/en/api/cli/beta/memory_stores/memory_versions/redact?version=2023-06-01)

$ ant beta:memory-stores:memory-versions redact

POST/v1/memory\_stores/{memory\_store\_id}/memory\_versions/{memory\_version\_id}/redact

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fcli%2Fbeta%2Fmemory_stores+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
