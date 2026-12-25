# Resources

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/sessions/resources).

##### Endpoints

##### [Add Session Resource](https://platform.claude.com/docs/en/api/http/beta/sessions/resources/add?version=2023-06-01)

POST/v1/sessions/{session\_id}/resources

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Session Resources](https://platform.claude.com/docs/en/api/http/beta/sessions/resources/list?version=2023-06-01)

GET/v1/sessions/{session\_id}/resources

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Get Session Resource](https://platform.claude.com/docs/en/api/http/beta/sessions/resources/retrieve?version=2023-06-01)

GET/v1/sessions/{session\_id}/resources/{resource\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update Session Resource](https://platform.claude.com/docs/en/api/http/beta/sessions/resources/update?version=2023-06-01)

POST/v1/sessions/{session\_id}/resources/{resource\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Delete Session Resource](https://platform.claude.com/docs/en/api/http/beta/sessions/resources/delete?version=2023-06-01)

DELETE/v1/sessions/{session\_id}/resources/{resource\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### Models



BetaManagedAgentsDeleteSessionResource object{ type: "session\_resource\_deleted", id }

Confirmation of resource deletion.

type: "session\_resource\_deleted"

id: string



BetaManagedAgentsFileResource object{ type: "file", id, created\_at, 3 more }

type: "file"

id: string



created\_at: string

A timestamp in RFC 3339 format

formatdate-time

file\_id: string

mount\_path: string



updated\_at: string

A timestamp in RFC 3339 format

formatdate-time



BetaManagedAgentsGitHubRepositoryResource object{ type: "github\_repository", id, created\_at, 4 more }

type: "github\_repository"

id: string



created\_at: string

A timestamp in RFC 3339 format

formatdate-time

mount\_path: string



updated\_at: string

A timestamp in RFC 3339 format

formatdate-time

url: string



checkout: optional [BetaManagedAgentsBranchCheckout](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) or [BetaManagedAgentsCommitCheckout](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) or null

One of the following:



BetaManagedAgentsBranchCheckout object{ type: "branch", name }

type: "branch"



name: string

Branch name to check out.

minLength1

maxLength255



BetaManagedAgentsCommitCheckout object{ type: "commit", sha }

type: "commit"



sha: string

Full commit SHA to check out.

minLength7

maxLength64



BetaManagedAgentsMemoryStoreResource object{ type: "memory\_store", memory\_store\_id, access, 4 more }

A memory store attached to an agent session.

type: "memory\_store"

memory\_store\_id: string

The memory store ID (memstore\_...). Must belong to the caller's organization and workspace.



access: optional "read\_write" or "read\_only" or null

Access mode for the mounted store. Defaults to `read_write`. `read_only` mounts the store as a read-only filesystem.

One of the following:

"read\_write"

"read\_only"

description: optional string

Description of the memory store, snapshotted at attach time. Rendered into the agent's system prompt. Empty string when the store has no description.



instructions: optional string or null

Per-attachment guidance for the agent on how to use this store. Rendered into the memory section of the system prompt. Max 4096 chars.

maxLength4096

mount\_path: optional string or null

Filesystem path where the store is mounted in the session container, e.g. /mnt/memory/user-preferences. Derived from the store's name. Output-only.

name: optional string or null

Display name of the memory store, snapshotted at attach time. Later edits to the store's name do not propagate to this resource.



BetaManagedAgentsSessionResource = [BetaManagedAgentsGitHubRepositoryResource](https://platform.claude.com/docs/en/api/http/beta/sessions/resources?version=2023-06-01) or [BetaManagedAgentsFileResource](https://platform.claude.com/docs/en/api/http/beta/sessions/resources?version=2023-06-01) or [BetaManagedAgentsMemoryStoreResource](https://platform.claude.com/docs/en/api/http/beta/sessions/resources?version=2023-06-01)

One of the following:



BetaManagedAgentsGitHubRepositoryResource object{ type: "github\_repository", id, created\_at, 4 more }



BetaManagedAgentsFileResource object{ type: "file", id, created\_at, 3 more }

type: "file"

id: string



created\_at: string

A timestamp in RFC 3339 format

formatdate-time

file\_id: string

mount\_path: string



updated\_at: string

A timestamp in RFC 3339 format

formatdate-time



BetaManagedAgentsMemoryStoreResource object{ type: "memory\_store", memory\_store\_id, access, 4 more }

A memory store attached to an agent session.



ResourceRetrieveResponse = [BetaManagedAgentsGitHubRepositoryResource](https://platform.claude.com/docs/en/api/http/beta/sessions/resources?version=2023-06-01) or [BetaManagedAgentsFileResource](https://platform.claude.com/docs/en/api/http/beta/sessions/resources?version=2023-06-01) or [BetaManagedAgentsMemoryStoreResource](https://platform.claude.com/docs/en/api/http/beta/sessions/resources?version=2023-06-01)

The requested session resource.

One of the following:



BetaManagedAgentsGitHubRepositoryResource object{ type: "github\_repository", id, created\_at, 4 more }



BetaManagedAgentsFileResource object{ type: "file", id, created\_at, 3 more }

type: "file"

id: string



created\_at: string

A timestamp in RFC 3339 format

formatdate-time

file\_id: string

mount\_path: string



updated\_at: string

A timestamp in RFC 3339 format

formatdate-time



BetaManagedAgentsMemoryStoreResource object{ type: "memory\_store", memory\_store\_id, access, 4 more }

A memory store attached to an agent session.



ResourceUpdateResponse = [BetaManagedAgentsGitHubRepositoryResource](https://platform.claude.com/docs/en/api/http/beta/sessions/resources?version=2023-06-01) or [BetaManagedAgentsFileResource](https://platform.claude.com/docs/en/api/http/beta/sessions/resources?version=2023-06-01) or [BetaManagedAgentsMemoryStoreResource](https://platform.claude.com/docs/en/api/http/beta/sessions/resources?version=2023-06-01)

The updated session resource.

One of the following:



BetaManagedAgentsGitHubRepositoryResource object{ type: "github\_repository", id, created\_at, 4 more }



BetaManagedAgentsFileResource object{ type: "file", id, created\_at, 3 more }

type: "file"

id: string



created\_at: string

A timestamp in RFC 3339 format

formatdate-time

file\_id: string

mount\_path: string



updated\_at: string

A timestamp in RFC 3339 format

formatdate-time



BetaManagedAgentsMemoryStoreResource object{ type: "memory\_store", memory\_store\_id, access, 4 more }

A memory store attached to an agent session.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fsessions%2Fresources+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
