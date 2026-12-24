# Dreams

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/dreams).

##### Endpoints

##### [Create a Dream](https://platform.claude.com/docs/en/api/http/beta/dreams/create?version=2023-06-01)

POST/v1/dreams

Requires `anthropic-beta: dreaming-2026-04-21`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Start an asynchronous job that uses past sessions to produce a reorganized version of a memory store and get back the dream to poll for the result.

##### [List Dreams](https://platform.claude.com/docs/en/api/http/beta/dreams/list?version=2023-06-01)

GET/v1/dreams

Requires `anthropic-beta: dreaming-2026-04-21`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the dreams in the workspace, newest first.

##### [Get a Dream](https://platform.claude.com/docs/en/api/http/beta/dreams/retrieve?version=2023-06-01)

GET/v1/dreams/{dream\_id}

Requires `anthropic-beta: dreaming-2026-04-21`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Get a dream by ID to check its status, output memory store, and token usage.

##### [Cancel a Dream](https://platform.claude.com/docs/en/api/http/beta/dreams/cancel?version=2023-06-01)

POST/v1/dreams/{dream\_id}/cancel

Requires `anthropic-beta: dreaming-2026-04-21`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Stop a `pending` or `running` dream.

##### [Archive a Dream](https://platform.claude.com/docs/en/api/http/beta/dreams/archive?version=2023-06-01)

POST/v1/dreams/{dream\_id}/archive

Requires `anthropic-beta: dreaming-2026-04-21`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Hide a `completed`, `failed`, or `canceled` dream from the default list of dreams.

##### Models



BetaDream object{ type: "dream", id, archived\_at, 11 more }

An asynchronous job that reads a memory store and past sessions, then writes a reorganized version of that memory store.

By default the dream writes its result to a new memory store and doesn't change the input memory store. With `output_behavior` set to `update_existing`, it writes its result into the input memory store instead.

The Dreams API is in research preview: the request and response shapes are volatile and may change without the deprecation period that applies to generally-available endpoints.

See the [Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) for what a dream reads and produces.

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

BetaDreamError object{ type, message }

Failure detail for a Dream whose `status` is `failed`.



type: string

A code for why the dream failed, such as `timeout` or `internal_error`.

The [Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) lists common error codes and when they occur.

message: string

A human-readable explanation of why the dream failed.



BetaDreamInput = [BetaDreamMemoryStoreInput](https://platform.claude.com/docs/en/api/http/beta/dreams?version=2023-06-01) or [BetaDreamSessionsInput](https://platform.claude.com/docs/en/api/http/beta/dreams?version=2023-06-01)

A source that a dream reads, such as a memory store or a set of sessions.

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

BetaDreamMemoryStoreOutput object{ type: "memory\_store", memory\_store\_id }

The memory store that holds a dream's result, as an entry in `outputs`.

type: "memory\_store"



memory\_store\_id: string

The ID of the memory store that the dream writes its result to (`memstore_...`).

With `output_behavior` set to `create_new`, this is a new memory store. With `update_existing`, it is the input memory store.



BetaDreamModelConfig object{ id, speed }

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

BetaDreamModelConfigParam object{ id, speed }

The object form of `model` in a request to create a dream.



id: string

The ID of the model to run the dream with.

The ID can be 1 to 256 characters long.

The [limits table in the Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) lists the supported models.

minLength1

maxLength256



speed: optional "standard" or "fast" or null

How fast the model generates output for the dream. Defaults to `standard`.

Dreams accept only `standard`.

One of the following:

"standard"

"fast"



BetaDreamOutput object{ type: "memory\_store", memory\_store\_id }

An entry in a dream's `outputs` that references the memory store holding its result.

type: "memory\_store"



memory\_store\_id: string

The ID of the memory store that the dream writes its result to (`memstore_...`).

With `output_behavior` set to `create_new`, this is a new memory store. With `update_existing`, it is the input memory store.



BetaDreamSessionsInput object{ type: "sessions", session\_ids }

The sessions that a dream reads, given as an entry in `inputs`.

type: "sessions"



session\_ids: array of string

The IDs of the sessions whose transcripts the dream reads (`sesn_...`).

Give 1 to 100 IDs, with no duplicates. Each session must be in the same workspace as the dream. Responses list the IDs in sorted order.

The [limits table in the Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) lists all the limits on a dream.



BetaDreamStatus = "pending" or "running" or "completed" or 2 more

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

BetaDreamUsage object{ cache\_creation\_input\_tokens, cache\_read\_input\_tokens, input\_tokens, output\_tokens }

The tokens that a dream has used so far.

The counts are zero while the dream is `pending` and update while it is `running`. They can keep changing after a cancel.

See the [Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) for how dreams are billed. See the [prompt caching guide](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for how the input token counts add up.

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

BetaDreamingError = [BetaInvalidRequestError](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01) or [BetaAuthenticationError](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01) or [BetaBillingError](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01) or 7 more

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

BetaTargetStoreHeldError object{ type: "conflict\_error", message }

Returned with status 409 when a request to create a dream sets `output_behavior` to `update_existing` and another dream that writes into the same memory store hasn't fully stopped.

The other dream is `pending` or `running`, or it has just stopped and is still finishing its last writes. `message` gives the ID of the other dream when the server can identify it. If that dream has already reached `completed`, `failed`, or `canceled`, retry after a short wait. Otherwise, wait for the other dream to end or cancel it, then retry. The response sets the `x-should-retry` header to `false`.

type: "conflict\_error"

message: optional string

A human-readable explanation of why the memory store can't be used yet, with the ID of the dream that is using it when the server can identify it.



BetaOutputBehavior = [BetaOutputBehaviorCreateNew](https://platform.claude.com/docs/en/api/http/beta/dreams?version=2023-06-01) or [BetaOutputBehaviorUpdateExisting](https://platform.claude.com/docs/en/api/http/beta/dreams?version=2023-06-01)

Which memory store a dream writes its result to. Defaults to `create_new` when left out of a create request.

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

BetaTargetStoreHeldError object{ type: "conflict\_error", message }

Returned with status 409 when a request to create a dream sets `output_behavior` to `update_existing` and another dream that writes into the same memory store hasn't fully stopped.

The other dream is `pending` or `running`, or it has just stopped and is still finishing its last writes. `message` gives the ID of the other dream when the server can identify it. If that dream has already reached `completed`, `failed`, or `canceled`, retry after a short wait. Otherwise, wait for the other dream to end or cancel it, then retry. The response sets the `x-should-retry` header to `false`.

type: "conflict\_error"

message: optional string

A human-readable explanation of why the memory store can't be used yet, with the ID of the dream that is using it when the server can identify it.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fdreams+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
