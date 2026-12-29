# Create a Dream

Start an asynchronous job that uses past sessions to produce a reorganized version of a memory store and get back the dream to poll for the result.

client.Beta.Dreams.New(ctx, params) (\*[BetaDream](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01), error)

POST/v1/dreams

Requires `anthropic-beta: dreaming-2026-04-21`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/dreams/create).

Start an asynchronous job that uses past sessions to produce a reorganized version of a memory store and get back the dream to poll for the result.

By default the dream writes its result to a new memory store and doesn't change the input memory store. The response has `status` set to `pending` and an empty `outputs` array. Poll the dream until `status` is `completed`, `failed`, or `canceled`.

See the [Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) to learn more about creating dreams.

##### Parameters



params BetaDreamNewParams



Inputs [][BetaDreamInputUnionParam](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01)

The memory store and sessions for the dream to read, as exactly one `memory_store` entry and exactly one `sessions` entry.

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

Model [BetaDreamNewParamsModelUnion](https://platform.claude.com/docs/en/api/go/beta/dreams/create?version=2023-06-01)

The model that runs a dream, given as a model ID or as an object with `id` and `speed`.

In the object form, `speed` can only be `standard`.

The [limits table in the Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) lists the supported models.

string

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

Instructions param.Opt[string] Optional

Guidance that steers how the dream reads the sessions and organizes the output memory store, from 1 to 4,096 characters.

See the [Dreams guide](https://platform.claude.com/docs/en/managed-agents/dreams) for what kinds of instructions work well.

minLength1

maxLength4096

OutputBehavior [BetaOutputBehaviorUnionParam](https://platform.claude.com/docs/en/api/go/beta/dreams?version=2023-06-01) Optional

Which memory store a dream writes its result to. Defaults to `create_new` when left out of a create request.



Betas [][AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) OptionalHeader parameter

This endpoint is in beta: requests must send `dreaming-2026-04-21` in this header.

const AnthropicBetaMessageBatches2024\_09\_24 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "message-batches-2024-09-24"

const AnthropicBetaPromptCaching2024\_07\_31 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "prompt-caching-2024-07-31"

const AnthropicBetaComputerUse2024\_10\_22 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "computer-use-2024-10-22"

const AnthropicBetaComputerUse2025\_01\_24 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "computer-use-2025-01-24"

const AnthropicBetaPDFs2024\_09\_25 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "pdfs-2024-09-25"

const AnthropicBetaTokenCounting2024\_11\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "token-counting-2024-11-01"

const AnthropicBetaTokenEfficientTools2025\_02\_19 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "token-efficient-tools-2025-02-19"

const AnthropicBetaOutput128k2025\_02\_19 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "output-128k-2025-02-19"

const AnthropicBetaFilesAPI2025\_04\_14 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "files-api-2025-04-14"

const AnthropicBetaMCPClient2025\_04\_04 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "mcp-client-2025-04-04"

const AnthropicBetaMCPClient2025\_11\_20 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "mcp-client-2025-11-20"

const AnthropicBetaDevFullThinking2025\_05\_14 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "dev-full-thinking-2025-05-14"

const AnthropicBetaInterleavedThinking2025\_05\_14 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "interleaved-thinking-2025-05-14"

const AnthropicBetaCodeExecution2025\_05\_22 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "code-execution-2025-05-22"

const AnthropicBetaExtendedCacheTTL2025\_04\_11 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "extended-cache-ttl-2025-04-11"

const AnthropicBetaContext1m2025\_08\_07 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "context-1m-2025-08-07"

const AnthropicBetaContextManagement2025\_06\_27 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "context-management-2025-06-27"

const AnthropicBetaModelContextWindowExceeded2025\_08\_26 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "model-context-window-exceeded-2025-08-26"

const AnthropicBetaSkills2025\_10\_02 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "skills-2025-10-02"

const AnthropicBetaFastMode2026\_02\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "fast-mode-2026-02-01"

const AnthropicBetaOutput300k2026\_03\_24 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "output-300k-2026-03-24"

const AnthropicBetaUserProfiles2026\_03\_24 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "user-profiles-2026-03-24"

const AnthropicBetaUserProfiles2026\_08\_18 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "user-profiles-2026-08-18"

const AnthropicBetaUserProfiles2026\_09\_04 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "user-profiles-2026-09-04"

const AnthropicBetaAdvisorTool2026\_03\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "advisor-tool-2026-03-01"

const AnthropicBetaManagedAgents2026\_04\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "managed-agents-2026-04-01"

const AnthropicBetaCacheDiagnosis2026\_04\_07 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "cache-diagnosis-2026-04-07"

const AnthropicBetaDreaming2026\_04\_21 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "dreaming-2026-04-21"

const AnthropicBetaThinkingTokenCount2026\_05\_13 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "thinking-token-count-2026-05-13"

const AnthropicBetaServerSideFallback2026\_06\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "server-side-fallback-2026-06-01"

const AnthropicBetaServerSideFallback2026\_07\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "server-side-fallback-2026-07-01"

const AnthropicBetaFallbackCredit2026\_06\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "fallback-credit-2026-06-01"

const AnthropicBetaFallbackCredit2026\_07\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "fallback-credit-2026-07-01"

const AnthropicBetaAgentMemory2026\_07\_22 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "agent-memory-2026-07-22"

const AnthropicBetaMidConversationToolChanges2026\_07\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "mid-conversation-tool-changes-2026-07-01"

const AnthropicBetaCompact2026\_01\_12 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "compact-2026-01-12"

const AnthropicBetaComputerUse2025\_11\_24 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "computer-use-2025-11-24"

const AnthropicBetaMCPTunnels2026\_06\_22 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "mcp-tunnels-2026-06-22"

const AnthropicBetaStructuredOutputs2025\_11\_13 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "structured-outputs-2025-11-13"

const AnthropicBetaTaskBudgets2026\_03\_13 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "task-budgets-2026-03-13"

const AnthropicBetaThinkingDisplayUpdates2026\_08\_18 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "thinking-display-updates-2026-08-18"

const AnthropicBetaCEUserManagement2026\_07\_13 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "ce-user-management-2026-07-13"

const AnthropicBetaMidConversationOutputConfig2026\_07\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "mid-conversation-output-config-2026-07-01"

const AnthropicBetaThinkingBindingControls2026\_08\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "thinking-binding-controls-2026-08-01"

const AnthropicBetaMidConversationSystemClearAt2026\_08\_21 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "mid-conversation-system-clear-at-2026-08-21"

const AnthropicBetaCompact2026\_09\_04 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "compact-2026-09-04"

const AnthropicBetaInlineTools2026\_09\_15 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "inline-tools-2026-09-15"

const AnthropicBetaMCPClient2026\_09\_15 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "mcp-client-2026-09-15"

const AnthropicBetaCEPlugins2026\_09\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "ce-plugins-2026-09-01"

const AnthropicBetaSpendLimitReads2026\_09\_26 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "spend-limit-reads-2026-09-26"

const AnthropicBetaTelemetryDestinations2026\_08\_11 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "telemetry-destinations-2026-08-11"

const AnthropicBetaWebhooks2026\_10\_07 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "webhooks-2026-10-07"



WorkspaceID param.Opt[string] OptionalHeader parameter

Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

##### Returns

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

Create a Dream

Go

```
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go"
	"github.com/anthropics/anthropic-sdk-go/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	betaDream, err := client.Beta.Dreams.New(context.TODO(), anthropic.BetaDreamNewParams{
		Inputs: []anthropic.BetaDreamInputUnionParam{{
			OfMemoryStore: &anthropic.BetaDreamMemoryStoreInputParam{
				MemoryStoreID: "x",
				Type:          anthropic.BetaDreamMemoryStoreInputTypeMemoryStore,
			},
		}},
		Model: anthropic.BetaDreamNewParamsModelUnion{
			OfString: anthropic.String("string"),
		},
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", betaDream.ID)
}
```

Response 200



```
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
```

##### Response examples

Response 200



```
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
```

Create a Dream/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Fdreams%2Fcreate+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
