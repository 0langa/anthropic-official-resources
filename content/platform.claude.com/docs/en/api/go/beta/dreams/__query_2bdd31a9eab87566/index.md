# Dreams

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/dreams).

##### Endpoints

##### [Create a Dream](https://platform.claude.com/docs/en/api/go/beta/dreams/create?version=2023-06-01)

client.Beta.Dreams.New(ctx, params) (\*[BetaDream](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01), error)

POST/v1/dreams

Requires `anthropic-beta: dreaming-2026-04-21`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Start an asynchronous job that uses past sessions to produce a reorganized version of a memory store and get back the dream to poll for the result.

##### [List Dreams](https://platform.claude.com/docs/en/api/go/beta/dreams/list?version=2023-06-01)

client.Beta.Dreams.List(ctx, params) (\*PageCursor[[BetaDream](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01)], error)

GET/v1/dreams

Requires `anthropic-beta: dreaming-2026-04-21`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the dreams in the workspace, newest first.

##### [Get a Dream](https://platform.claude.com/docs/en/api/go/beta/dreams/retrieve?version=2023-06-01)

client.Beta.Dreams.Get(ctx, dreamID, query) (\*[BetaDream](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01), error)

GET/v1/dreams/{dream\_id}

Requires `anthropic-beta: dreaming-2026-04-21`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Get a dream by ID to check its status, output memory store, and token usage.

##### [Cancel a Dream](https://platform.claude.com/docs/en/api/go/beta/dreams/cancel?version=2023-06-01)

client.Beta.Dreams.Cancel(ctx, dreamID, body) (\*[BetaDream](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01), error)

POST/v1/dreams/{dream\_id}/cancel

Requires `anthropic-beta: dreaming-2026-04-21`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Stop a `pending` or `running` dream.

##### [Archive a Dream](https://platform.claude.com/docs/en/api/go/beta/dreams/archive?version=2023-06-01)

client.Beta.Dreams.Archive(ctx, dreamID, body) (\*[BetaDream](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01), error)

POST/v1/dreams/{dream\_id}/archive

Requires `anthropic-beta: dreaming-2026-04-21`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Hide a `completed`, `failed`, or `canceled` dream from the default list of dreams.

##### Models



type BetaDream struct { Type: "dream"; ID; ArchivedAt; /\* 11 more \*/ }

An asynchronous job that reads a memory store and past sessions, then writes a reorganized version of that memory store.

By default the dream writes its result to a new memory store and doesn't change the input memory store. With `output_behavior` set to `update_existing`, it writes its result into the input memory store instead.

The Dreams API is in research preview: the request and response shapes are volatile and may change without the deprecation period that applies to generally-available endpoints.

See the [Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) for what a dream reads and produces.

Type BetaDreamType

ID string

The unique ID of the dream (`drm_...`).



ArchivedAt Time

When the dream was archived, in RFC 3339, or `null` if it hasn't been archived.

formatdate-time



CreatedAt Time

When the dream was created, in RFC 3339.

Lists of dreams are sorted by this time, newest first.

formatdate-time



EndedAt Time

When the dream reached `completed`, `failed`, or `canceled`, in RFC 3339, or `null` if it is still `pending` or `running`.

formatdate-time



Error [BetaDreamError](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01)

Why the dream failed, or `null` if `status` isn't `failed`.



Type string

A code for why the dream failed, such as `timeout` or `internal_error`.

The [Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) lists common error codes and when they occur.

Message string

A human-readable explanation of why the dream failed.



Inputs [][BetaDreamInputUnion](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01)

The sources that the dream reads, from the request that created it.

One of the following:



type BetaDreamMemoryStoreInput struct { Type: "memory\_store"; MemoryStoreID }

The memory store that a dream reads, given as an entry in `inputs`.

With `output_behavior` set to `update_existing`, the dream writes its result into this memory store. Otherwise the dream doesn't change it.

Type BetaDreamMemoryStoreInputType



MemoryStoreID string

The ID of the memory store for the dream to read (`memstore_...`).

The memory store must be in the same workspace as the dream and must not be archived.

minLength1



type BetaDreamSessionsInput struct { Type: "sessions"; SessionIDs }

The sessions that a dream reads, given as an entry in `inputs`.

Type BetaDreamSessionsInputType



SessionIDs []string

The IDs of the sessions whose transcripts the dream reads (`sesn_...`).

Give 1 to 100 IDs, with no duplicates. Each session must be in the same workspace as the dream. Responses list the IDs in sorted order.

The [limits table in the Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) lists all the limits on a dream.

Instructions string

The guidance given when the dream was created, or `null` if none was given.



Model [BetaDreamModelConfig](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01)

The model that runs a dream, from the request that created it.

The dream uses this model for all of its work. The response always gives the model as an object, even if the request gave only a model ID.



ID string

The ID of the model that runs the dream, as given in the request that created it.

minLength1

maxLength256



Speed BetaDreamModelConfigSpeed Optional

How fast the model generates output for the dream. Always `standard`.

One of the following:

const BetaDreamModelConfigSpeedStandard BetaDreamModelConfigSpeed = "standard"

const BetaDreamModelConfigSpeedFast BetaDreamModelConfigSpeed = "fast"



OutputBehavior [BetaOutputBehaviorUnion](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01)

Where the dream writes its result, as set in the request that created the dream. If that request left out `output_behavior`, the dream used the `create_new` behavior.

One of the following:



type BetaOutputBehaviorCreateNew struct { Type: "create\_new" }

Write the result to a new memory store that starts as a copy of the input memory store. This is the default.

The new memory store is in the same workspace as the dream. The dream doesn't change the input memory store.

Type BetaOutputBehaviorCreateNewType



type BetaOutputBehaviorUpdateExisting struct { Type: "update\_existing"; MemoryStoreID }

Write the result into the input memory store instead of a new memory store.

The credential must be allowed to write memory stores, or the request returns a 403 error. While another `update_existing` dream on the same memory store hasn't fully stopped, the request returns a 409 error.

Type BetaOutputBehaviorUpdateExistingType



MemoryStoreID string

The ID of the memory store for the dream to write its result to (`memstore_...`). It must be the memory store in the `memory_store` entry of `inputs`.

minLength1



Outputs [][BetaDreamOutput](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01)

The memory store that holds the dream's result, as a one-item array, or an empty array until the dream records that memory store.

The array is empty while the dream is `pending` and for a short time after it starts `running`. It can stay empty if the dream fails or is canceled before then. The memory store holds the complete result only once `status` is `completed`.

See the [Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) for how to review and use the result.

Type BetaDreamOutputType



MemoryStoreID string

The ID of the memory store that the dream writes its result to (`memstore_...`).

With `output_behavior` set to `create_new`, this is a new memory store. With `update_existing`, it is the input memory store.



SessionID string

The ID of the session that runs the dream (`sesn_...`), or `null` if that session hasn't started.

Stream that session's events to follow what the dream reads and writes.

See the [Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) for how to watch a running dream.



Status [BetaDreamStatus](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01)

Where a dream is in its lifecycle.

`completed`, `failed`, and `canceled` are final: once a dream has one of these statuses, its status doesn't change again.

See the [Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) for what each status means.

One of the following:



const BetaDreamStatusPending [BetaDreamStatus](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01) = "pending"

The dream is waiting to start and hasn't read its inputs yet.

`outputs` is empty and every `usage` count is zero.



const BetaDreamStatusRunning [BetaDreamStatus](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01) = "running"

The dream is reading its inputs and writing its result.

`usage` updates while the dream has this status.

const BetaDreamStatusCompleted [BetaDreamStatus](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01) = "completed"

The dream finished and its output memory store holds the complete result.



const BetaDreamStatusFailed [BetaDreamStatus](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01) = "failed"

The dream stopped with an error, which `error` describes.

If `outputs` references a memory store, that memory store keeps what the dream wrote before it stopped.



const BetaDreamStatusCanceled [BetaDreamStatus](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01) = "canceled"

A cancel request stopped the dream before it reached `completed` or `failed`.

If `outputs` references a memory store, that memory store keeps what the dream wrote. `usage` can keep changing after the cancel.



Usage [BetaDreamUsage](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01)

The dream's token counts, which stop changing once its `status` is `completed` or `failed`. After a cancel, they can keep changing.



CacheCreationInputTokens int64

The dream's input tokens that were written to the prompt cache, for both the 5-minute and 1-hour cache durations.

formatint32



CacheReadInputTokens int64

The dream's input tokens that were read from the prompt cache.

formatint32



InputTokens int64

The dream's input tokens that weren't read from or written to the prompt cache.

formatint32



OutputTokens int64

The tokens that the model generated for the dream.

formatint32



type BetaDreamError struct { Type; Message }

Failure detail for a Dream whose `status` is `failed`.



Type string

A code for why the dream failed, such as `timeout` or `internal_error`.

The [Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) lists common error codes and when they occur.

Message string

A human-readable explanation of why the dream failed.



type BetaDreamInputUnion interface{…}

A source that a dream reads, such as a memory store or a set of sessions.

One of the following:



type BetaDreamMemoryStoreInput struct { Type: "memory\_store"; MemoryStoreID }

The memory store that a dream reads, given as an entry in `inputs`.

With `output_behavior` set to `update_existing`, the dream writes its result into this memory store. Otherwise the dream doesn't change it.

Type BetaDreamMemoryStoreInputType



MemoryStoreID string

The ID of the memory store for the dream to read (`memstore_...`).

The memory store must be in the same workspace as the dream and must not be archived.

minLength1



type BetaDreamSessionsInput struct { Type: "sessions"; SessionIDs }

The sessions that a dream reads, given as an entry in `inputs`.

Type BetaDreamSessionsInputType



SessionIDs []string

The IDs of the sessions whose transcripts the dream reads (`sesn_...`).

Give 1 to 100 IDs, with no duplicates. Each session must be in the same workspace as the dream. Responses list the IDs in sorted order.

The [limits table in the Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) lists all the limits on a dream.



type BetaDreamMemoryStoreInput struct { Type: "memory\_store"; MemoryStoreID }

The memory store that a dream reads, given as an entry in `inputs`.

With `output_behavior` set to `update_existing`, the dream writes its result into this memory store. Otherwise the dream doesn't change it.

Type BetaDreamMemoryStoreInputType



MemoryStoreID string

The ID of the memory store for the dream to read (`memstore_...`).

The memory store must be in the same workspace as the dream and must not be archived.

minLength1



type BetaDreamMemoryStoreOutput struct { Type: "memory\_store"; MemoryStoreID }

The memory store that holds a dream's result, as an entry in `outputs`.

Type BetaDreamMemoryStoreOutputType



MemoryStoreID string

The ID of the memory store that the dream writes its result to (`memstore_...`).

With `output_behavior` set to `create_new`, this is a new memory store. With `update_existing`, it is the input memory store.



type BetaDreamModelConfig struct { ID; Speed }

The model that runs a dream, from the request that created it.

The dream uses this model for all of its work. The response always gives the model as an object, even if the request gave only a model ID.



ID string

The ID of the model that runs the dream, as given in the request that created it.

minLength1

maxLength256



Speed BetaDreamModelConfigSpeed Optional

How fast the model generates output for the dream. Always `standard`.

One of the following:

const BetaDreamModelConfigSpeedStandard BetaDreamModelConfigSpeed = "standard"

const BetaDreamModelConfigSpeedFast BetaDreamModelConfigSpeed = "fast"



type BetaDreamModelConfigParam struct { ID; Speed }

The object form of `model` in a request to create a dream.



ID string

The ID of the model to run the dream with.

The ID can be 1 to 256 characters long.

The [limits table in the Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) lists the supported models.

minLength1

maxLength256



Speed BetaDreamModelConfigParamSpeed Optional

How fast the model generates output for the dream. Defaults to `standard`.

Dreams accept only `standard`.

One of the following:

const BetaDreamModelConfigParamSpeedStandard BetaDreamModelConfigParamSpeed = "standard"

const BetaDreamModelConfigParamSpeedFast BetaDreamModelConfigParamSpeed = "fast"



type BetaDreamOutput struct { Type: "memory\_store"; MemoryStoreID }

An entry in a dream's `outputs` that references the memory store holding its result.

Type BetaDreamOutputType



MemoryStoreID string

The ID of the memory store that the dream writes its result to (`memstore_...`).

With `output_behavior` set to `create_new`, this is a new memory store. With `update_existing`, it is the input memory store.



type BetaDreamSessionsInput struct { Type: "sessions"; SessionIDs }

The sessions that a dream reads, given as an entry in `inputs`.

Type BetaDreamSessionsInputType



SessionIDs []string

The IDs of the sessions whose transcripts the dream reads (`sesn_...`).

Give 1 to 100 IDs, with no duplicates. Each session must be in the same workspace as the dream. Responses list the IDs in sorted order.

The [limits table in the Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) lists all the limits on a dream.



type BetaDreamStatus string

Where a dream is in its lifecycle.

`completed`, `failed`, and `canceled` are final: once a dream has one of these statuses, its status doesn't change again.

See the [Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) for what each status means.

One of the following:



const BetaDreamStatusPending [BetaDreamStatus](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01) = "pending"

The dream is waiting to start and hasn't read its inputs yet.

`outputs` is empty and every `usage` count is zero.



const BetaDreamStatusRunning [BetaDreamStatus](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01) = "running"

The dream is reading its inputs and writing its result.

`usage` updates while the dream has this status.

const BetaDreamStatusCompleted [BetaDreamStatus](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01) = "completed"

The dream finished and its output memory store holds the complete result.



const BetaDreamStatusFailed [BetaDreamStatus](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01) = "failed"

The dream stopped with an error, which `error` describes.

If `outputs` references a memory store, that memory store keeps what the dream wrote before it stopped.



const BetaDreamStatusCanceled [BetaDreamStatus](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01) = "canceled"

A cancel request stopped the dream before it reached `completed` or `failed`.

If `outputs` references a memory store, that memory store keeps what the dream wrote. `usage` can keep changing after the cancel.



type BetaDreamUsage struct { CacheCreationInputTokens; CacheReadInputTokens; InputTokens; OutputTokens }

The tokens that a dream has used so far.

The counts are zero while the dream is `pending` and update while it is `running`. They can keep changing after a cancel.

See the [Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) for how dreams are billed. See the [prompt caching guide](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for how the input token counts add up.



CacheCreationInputTokens int64

The dream's input tokens that were written to the prompt cache, for both the 5-minute and 1-hour cache durations.

formatint32



CacheReadInputTokens int64

The dream's input tokens that were read from the prompt cache.

formatint32



InputTokens int64

The dream's input tokens that weren't read from or written to the prompt cache.

formatint32



OutputTokens int64

The tokens that the model generated for the dream.

formatint32



type BetaDreamingErrorUnion interface{…}

One of the following:



type BetaInvalidRequestError struct { Type: "invalid\_request\_error"; Message }



Type InvalidRequestError

defaultinvalid\_request\_error



Message string

defaultInvalid request



type BetaAuthenticationError struct { Type: "authentication\_error"; Message }



Type AuthenticationError

defaultauthentication\_error



Message string

defaultAuthentication error



type BetaBillingError struct { Type: "billing\_error"; Message }



Type BillingError

defaultbilling\_error



Message string

defaultBilling error



type BetaPermissionError struct { Type: "permission\_error"; Message }



Type PermissionError

defaultpermission\_error



Message string

defaultPermission denied



type BetaNotFoundError struct { Type: "not\_found\_error"; Message }



Type NotFoundError

defaultnot\_found\_error



Message string

defaultNot found



type BetaRateLimitError struct { Type: "rate\_limit\_error"; Message }



Type RateLimitError

defaultrate\_limit\_error



Message string

defaultRate limited



type BetaGatewayTimeoutError struct { Type: "timeout\_error"; Message }



Type TimeoutError

defaulttimeout\_error



Message string

defaultRequest timeout



type BetaAPIError struct { Type: "api\_error"; Message }



Type APIError

defaultapi\_error



Message string

defaultInternal server error



type BetaOverloadedError struct { Type: "overloaded\_error"; Message }



Type OverloadedError

defaultoverloaded\_error



Message string

defaultOverloaded



type BetaTargetStoreHeldError struct { Type: "conflict\_error"; Message }

Returned with status 409 when a request to create a dream sets `output_behavior` to `update_existing` and another dream that writes into the same memory store hasn't fully stopped.

The other dream is `pending` or `running`, or it has just stopped and is still finishing its last writes. `message` gives the ID of the other dream when the server can identify it. If that dream has already reached `completed`, `failed`, or `canceled`, retry after a short wait. Otherwise, wait for the other dream to end or cancel it, then retry. The response sets the `x-should-retry` header to `false`.

Type ConflictError

Message string Optional

A human-readable explanation of why the memory store can't be used yet, with the ID of the dream that is using it when the server can identify it.



type BetaOutputBehaviorUnion interface{…}

Which memory store a dream writes its result to. Defaults to `create_new` when left out of a create request.

One of the following:



type BetaOutputBehaviorCreateNew struct { Type: "create\_new" }

Write the result to a new memory store that starts as a copy of the input memory store. This is the default.

The new memory store is in the same workspace as the dream. The dream doesn't change the input memory store.

Type BetaOutputBehaviorCreateNewType



type BetaOutputBehaviorUpdateExisting struct { Type: "update\_existing"; MemoryStoreID }

Write the result into the input memory store instead of a new memory store.

The credential must be allowed to write memory stores, or the request returns a 403 error. While another `update_existing` dream on the same memory store hasn't fully stopped, the request returns a 409 error.

Type BetaOutputBehaviorUpdateExistingType



MemoryStoreID string

The ID of the memory store for the dream to write its result to (`memstore_...`). It must be the memory store in the `memory_store` entry of `inputs`.

minLength1



type BetaOutputBehaviorCreateNew struct { Type: "create\_new" }

Write the result to a new memory store that starts as a copy of the input memory store. This is the default.

The new memory store is in the same workspace as the dream. The dream doesn't change the input memory store.

Type BetaOutputBehaviorCreateNewType



type BetaOutputBehaviorUpdateExisting struct { Type: "update\_existing"; MemoryStoreID }

Write the result into the input memory store instead of a new memory store.

The credential must be allowed to write memory stores, or the request returns a 403 error. While another `update_existing` dream on the same memory store hasn't fully stopped, the request returns a 409 error.

Type BetaOutputBehaviorUpdateExistingType



MemoryStoreID string

The ID of the memory store for the dream to write its result to (`memstore_...`). It must be the memory store in the `memory_store` entry of `inputs`.

minLength1



type BetaTargetStoreHeldError struct { Type: "conflict\_error"; Message }

Returned with status 409 when a request to create a dream sets `output_behavior` to `update_existing` and another dream that writes into the same memory store hasn't fully stopped.

The other dream is `pending` or `running`, or it has just stopped and is still finishing its last writes. `message` gives the ID of the other dream when the server can identify it. If that dream has already reached `completed`, `failed`, or `canceled`, retry after a short wait. Otherwise, wait for the other dream to end or cancel it, then retry. The response sets the `x-should-retry` header to `false`.

Type ConflictError

Message string Optional

A human-readable explanation of why the memory store can't be used yet, with the ID of the dream that is using it when the server can identify it.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Fdreams+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
