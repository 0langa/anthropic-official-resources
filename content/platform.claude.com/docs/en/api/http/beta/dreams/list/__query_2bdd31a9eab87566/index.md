# List Dreams

List the dreams in the workspace, newest first.

GET/v1/dreams

Requires `anthropic-beta: dreaming-2026-04-21`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/dreams/list).

List the dreams in the workspace, newest first.

Archived dreams are left out unless `include_archived` is `true`.

See the [Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) for how to page through dreams.

##### Query parameters



"created\_at[gt]": optional string

Return only dreams created after this time (exclusive), in RFC 3339.

formatdate-time



"created\_at[lt]": optional string

Return only dreams created before this time (exclusive), in RFC 3339.

formatdate-time

include\_archived: optional boolean

Whether to include archived dreams. Defaults to `false`.



limit: optional number

The maximum number of dreams to return, from 1 to 100. Defaults to 20.

formatint32



page: optional string

The cursor for the page to return, taken from `next_page` in a previous response.

Leave it out to get the first page.



"statuses[]": optional array of [BetaDreamStatus](https://platform.claude.com/docs/en/api/http/beta/dreams?version=2023-06-01)

Return only dreams that have one of these statuses.

Repeat the parameter to give more than one status. Leave it out to return dreams of every status.

One of the following:



"pending"

The dream is waiting to start and hasn't read its inputs yet.

`outputs` is empty and every `usage` count is zero.



"running"

The dream is reading its inputs and writing its result.

`usage` updates while the dream has this status.

"completed"

The dream finished and its output memory store holds the complete result.



"failed"

The dream stopped with an error, which `error` describes.

If `outputs` references a memory store, that memory store keeps what the dream wrote before it stopped.



"canceled"

A cancel request stopped the dream before it reached `completed` or `failed`.

If `outputs` references a memory store, that memory store keeps what the dream wrote. `usage` can keep changing after the cancel.

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).



"anthropic-beta": optional array of [AnthropicBeta](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01)

This endpoint is in beta: requests must send `dreaming-2026-04-21` in this header.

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

data: array of [BetaDream](https://platform.claude.com/docs/en/api/http/beta/dreams?version=2023-06-01) { type: "dream", id, archived\_at, 11 more }

The dreams on this page, newest first.

type: "dream"

id: string

The unique ID of the dream (`drm_...`).



archived\_at: string or null

When the dream was archived, in RFC 3339, or `null` if it hasn't been archived.

formatdate-time



created\_at: string

When the dream was created, in RFC 3339.

Lists of dreams are sorted by this time, newest first.

formatdate-time



ended\_at: string or null

When the dream reached `completed`, `failed`, or `canceled`, in RFC 3339, or `null` if it is still `pending` or `running`.

formatdate-time



error: [BetaDreamError](https://platform.claude.com/docs/en/api/http/beta/dreams?version=2023-06-01) { type, message } or null

Why the dream failed, or `null` if `status` isn't `failed`.



type: string

A code for why the dream failed, such as `timeout` or `internal_error`.

The [Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) lists common error codes and when they occur.

message: string

A human-readable explanation of why the dream failed.



inputs: array of [BetaDreamInput](https://platform.claude.com/docs/en/api/http/beta/dreams?version=2023-06-01)

The sources that the dream reads, from the request that created it.

One of the following:



BetaDreamMemoryStoreInput object{ type: "memory\_store", memory\_store\_id }

The memory store that a dream reads, given as an entry in `inputs`.

With `output_behavior` set to `update_existing`, the dream writes its result into this memory store. Otherwise the dream doesn't change it.

type: "memory\_store"



memory\_store\_id: string

The ID of the memory store for the dream to read (`memstore_...`).

The memory store must be in the same workspace as the dream and must not be archived.

minLength1



BetaDreamSessionsInput object{ type: "sessions", session\_ids }

The sessions that a dream reads, given as an entry in `inputs`.

type: "sessions"



session\_ids: array of string

The IDs of the sessions whose transcripts the dream reads (`sesn_...`).

Give 1 to 100 IDs, with no duplicates. Each session must be in the same workspace as the dream. Responses list the IDs in sorted order.

The [limits table in the Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) lists all the limits on a dream.

instructions: string or null

The guidance given when the dream was created, or `null` if none was given.



model: [BetaDreamModelConfig](https://platform.claude.com/docs/en/api/http/beta/dreams?version=2023-06-01) { id, speed }

The model that runs a dream, from the request that created it.

The dream uses this model for all of its work. The response always gives the model as an object, even if the request gave only a model ID.



id: string

The ID of the model that runs the dream, as given in the request that created it.

minLength1

maxLength256



speed: optional "standard" or "fast"⁠

How fast the model generates output for the dream. Always `standard`.

One of the following:

"standard"

"fast"



output\_behavior: [BetaOutputBehavior](https://platform.claude.com/docs/en/api/http/beta/dreams?version=2023-06-01)

Where the dream writes its result, as set in the request that created the dream. If that request left out `output_behavior`, the dream used the `create_new` behavior.

One of the following:



BetaOutputBehaviorCreateNew object{ type: "create\_new" }

Write the result to a new memory store that starts as a copy of the input memory store. This is the default.

The new memory store is in the same workspace as the dream. The dream doesn't change the input memory store.

type: "create\_new"



BetaOutputBehaviorUpdateExisting object{ type: "update\_existing", memory\_store\_id }

Write the result into the input memory store instead of a new memory store.

The credential must be allowed to write memory stores, or the request returns a 403 error. While another `update_existing` dream on the same memory store hasn't fully stopped, the request returns a 409 error.

type: "update\_existing"



memory\_store\_id: string

The ID of the memory store for the dream to write its result to (`memstore_...`). It must be the memory store in the `memory_store` entry of `inputs`.

minLength1



outputs: array of [BetaDreamOutput](https://platform.claude.com/docs/en/api/http/beta/dreams?version=2023-06-01) { type: "memory\_store", memory\_store\_id }

The memory store that holds the dream's result, as a one-item array, or an empty array until the dream records that memory store.

The array is empty while the dream is `pending` and for a short time after it starts `running`. It can stay empty if the dream fails or is canceled before then. The memory store holds the complete result only once `status` is `completed`.

See the [Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) for how to review and use the result.

type: "memory\_store"



memory\_store\_id: string

The ID of the memory store that the dream writes its result to (`memstore_...`).

With `output_behavior` set to `create_new`, this is a new memory store. With `update_existing`, it is the input memory store.



session\_id: string or null

The ID of the session that runs the dream (`sesn_...`), or `null` if that session hasn't started.

Stream that session's events to follow what the dream reads and writes.

See the [Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) for how to watch a running dream.



status: [BetaDreamStatus](https://platform.claude.com/docs/en/api/http/beta/dreams?version=2023-06-01)

Where a dream is in its lifecycle.

`completed`, `failed`, and `canceled` are final: once a dream has one of these statuses, its status doesn't change again.

See the [Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) for what each status means.

One of the following:



"pending"

The dream is waiting to start and hasn't read its inputs yet.

`outputs` is empty and every `usage` count is zero.



"running"

The dream is reading its inputs and writing its result.

`usage` updates while the dream has this status.

"completed"

The dream finished and its output memory store holds the complete result.



"failed"

The dream stopped with an error, which `error` describes.

If `outputs` references a memory store, that memory store keeps what the dream wrote before it stopped.



"canceled"

A cancel request stopped the dream before it reached `completed` or `failed`.

If `outputs` references a memory store, that memory store keeps what the dream wrote. `usage` can keep changing after the cancel.



usage: [BetaDreamUsage](https://platform.claude.com/docs/en/api/http/beta/dreams?version=2023-06-01) { cache\_creation\_input\_tokens, cache\_read\_input\_tokens, input\_tokens, output\_tokens }

The dream's token counts, which stop changing once its `status` is `completed` or `failed`. After a cancel, they can keep changing.



cache\_creation\_input\_tokens: number

The dream's input tokens that were written to the prompt cache, for both the 5-minute and 1-hour cache durations.

formatint32



cache\_read\_input\_tokens: number

The dream's input tokens that were read from the prompt cache.

formatint32



input\_tokens: number

The dream's input tokens that weren't read from or written to the prompt cache.

formatint32



output\_tokens: number

The tokens that the model generated for the dream.

formatint32



next\_page: string or null

The cursor for the next page, or `null` if this is the last page.

Pass it as `page` to get the next page.

List Dreams

cURL

```
curl https://api.anthropic.com/v1/dreams \
    -H 'anthropic-version: 2023-06-01' \
    -H 'anthropic-beta: dreaming-2026-04-21' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY"
```

Response 200



```
{
  "data": [
    {
      "id": "id",
      "archived_at": "2019-12-27T18:11:19.117Z",
      "created_at": "2019-12-27T18:11:19.117Z",
      "ended_at": "2019-12-27T18:11:19.117Z",
      "error": {
        "message": "message",
        "type": "type"
      },
      "inputs": [
        {
          "memory_store_id": "x",
          "type": "memory_store"
        }
      ],
      "instructions": "instructions",
      "model": {
        "id": "x",
        "speed": "standard"
      },
      "output_behavior": {
        "type": "create_new"
      },
      "outputs": [
        {
          "memory_store_id": "memory_store_id",
          "type": "memory_store"
        }
      ],
      "session_id": "session_id",
      "status": "pending",
      "type": "dream",
      "usage": {
        "cache_creation_input_tokens": 0,
        "cache_read_input_tokens": 0,
        "input_tokens": 0,
        "output_tokens": 0
      }
    }
  ],
  "next_page": "next_page"
}
```

##### Response examples

Response 200



```
{
  "data": [
    {
      "id": "id",
      "archived_at": "2019-12-27T18:11:19.117Z",
      "created_at": "2019-12-27T18:11:19.117Z",
      "ended_at": "2019-12-27T18:11:19.117Z",
      "error": {
        "message": "message",
        "type": "type"
      },
      "inputs": [
        {
          "memory_store_id": "x",
          "type": "memory_store"
        }
      ],
      "instructions": "instructions",
      "model": {
        "id": "x",
        "speed": "standard"
      },
      "output_behavior": {
        "type": "create_new"
      },
      "outputs": [
        {
          "memory_store_id": "memory_store_id",
          "type": "memory_store"
        }
      ],
      "session_id": "session_id",
      "status": "pending",
      "type": "dream",
      "usage": {
        "cache_creation_input_tokens": 0,
        "cache_read_input_tokens": 0,
        "input_tokens": 0,
        "output_tokens": 0
      }
    }
  ],
  "next_page": "next_page"
}
```

List Dreams/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fdreams%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
