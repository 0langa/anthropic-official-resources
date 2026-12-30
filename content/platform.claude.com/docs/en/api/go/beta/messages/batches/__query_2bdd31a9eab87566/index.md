# Batches

API versionAPI version: 2023-06-01

LanguageLanguage: Go

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/messages/batches).

##### Endpoints

##### [Create a Message Batch](https://platform.claude.com/docs/en/api/go/beta/messages/batches/create?version=2023-06-01)

client.Beta.Messages.Batches.New(ctx, params) (\*[BetaMessageBatch](https://platform.claude.com/docs/en/api/go/beta/messages/batches?version=2023-06-01), error)

POST/v1/messages/batches

Send a batch of Message creation requests.

##### [Retrieve a Message Batch](https://platform.claude.com/docs/en/api/go/beta/messages/batches/retrieve?version=2023-06-01)

client.Beta.Messages.Batches.Get(ctx, messageBatchID, query) (\*[BetaMessageBatch](https://platform.claude.com/docs/en/api/go/beta/messages/batches?version=2023-06-01), error)

GET/v1/messages/batches/{message\_batch\_id}

This endpoint is idempotent and can be used to poll for Message Batch completion. To access the results of a Message Batch, make a request to the `results_url` field in the response.

##### [List Message Batches](https://platform.claude.com/docs/en/api/go/beta/messages/batches/list?version=2023-06-01)

client.Beta.Messages.Batches.List(ctx, params) (\*Page[[BetaMessageBatch](https://platform.claude.com/docs/en/api/go/beta/messages/batches?version=2023-06-01)], error)

GET/v1/messages/batches

List all Message Batches within a Workspace. Most recently created batches are returned first.

##### [Cancel a Message Batch](https://platform.claude.com/docs/en/api/go/beta/messages/batches/cancel?version=2023-06-01)

client.Beta.Messages.Batches.Cancel(ctx, messageBatchID, body) (\*[BetaMessageBatch](https://platform.claude.com/docs/en/api/go/beta/messages/batches?version=2023-06-01), error)

POST/v1/messages/batches/{message\_batch\_id}/cancel

Batches may be canceled any time before processing ends. Once cancellation is initiated, the batch enters a `canceling` state, at which time the system may complete any in-progress, non-interruptible requests before finalizing cancellation.

##### [Delete a Message Batch](https://platform.claude.com/docs/en/api/go/beta/messages/batches/delete?version=2023-06-01)

client.Beta.Messages.Batches.Delete(ctx, messageBatchID, body) (\*[BetaDeletedMessageBatch](https://platform.claude.com/docs/en/api/go/beta/messages/batches?version=2023-06-01), error)

DELETE/v1/messages/batches/{message\_batch\_id}

##### [Retrieve Message Batch results](https://platform.claude.com/docs/en/api/go/beta/messages/batches/results?version=2023-06-01)

client.Beta.Messages.Batches.ResultsStreaming(ctx, messageBatchID, query) \*jsonl.Stream[[BetaMessageBatchIndividualResponse](https://platform.claude.com/docs/en/api/go/beta/messages/batches?version=2023-06-01)]

GET/v1/messages/batches/{message\_batch\_id}/results

Streams the results of a Message Batch as a `.jsonl` file.

##### Models



type BetaDeletedMessageBatch struct { Type: "message\_batch\_deleted"; ID }



Type MessageBatchDeleted

Deleted object type.

For Message Batches, this is always `"message_batch_deleted"`.

defaultmessage\_batch\_deleted

ID string

ID of the Message Batch.



type BetaMessageBatch struct { Type: "message\_batch"; ID; ArchivedAt; /\* 7 more \*/ }



Type MessageBatch

Object type.

For Message Batches, this is always `"message_batch"`.

defaultmessage\_batch



ID string

Unique object identifier.

The format and length of IDs may change over time.



ArchivedAt Time

RFC 3339 datetime string representing the time at which the Message Batch was archived and its results became unavailable.

formatdate-time



CancelInitiatedAt Time

RFC 3339 datetime string representing the time at which cancellation was initiated for the Message Batch. Specified only if cancellation was initiated.

formatdate-time



CreatedAt Time

RFC 3339 datetime string representing the time at which the Message Batch was created.

formatdate-time



EndedAt Time

RFC 3339 datetime string representing the time at which processing for the Message Batch ended. Specified only once processing ends.

Processing ends when every request in a Message Batch has either succeeded, errored, canceled, or expired.

formatdate-time



ExpiresAt Time

RFC 3339 datetime string representing the time at which the Message Batch will expire and end processing, which is 24 hours after creation.

formatdate-time



ProcessingStatus BetaMessageBatchProcessingStatus

Processing status of the Message Batch.

One of the following:

const BetaMessageBatchProcessingStatusInProgress BetaMessageBatchProcessingStatus = "in\_progress"

const BetaMessageBatchProcessingStatusCanceling BetaMessageBatchProcessingStatus = "canceling"

const BetaMessageBatchProcessingStatusEnded BetaMessageBatchProcessingStatus = "ended"



RequestCounts [BetaMessageBatchRequestCounts](https://platform.claude.com/docs/en/api/go/beta/messages/batches?version=2023-06-01)

Tallies requests within the Message Batch, categorized by their status.

Requests start as `processing` and move to one of the other statuses only once processing of the entire batch ends. The sum of all values always matches the total number of requests in the batch.



Canceled int64

Number of requests in the Message Batch that have been canceled.

This is zero until processing of the entire Message Batch has ended.

default0



Errored int64

Number of requests in the Message Batch that encountered an error.

This is zero until processing of the entire Message Batch has ended.

default0



Expired int64

Number of requests in the Message Batch that have expired.

This is zero until processing of the entire Message Batch has ended.

default0



Processing int64

Number of requests in the Message Batch that are processing.

default0



Succeeded int64

Number of requests in the Message Batch that have completed successfully.

This is zero until processing of the entire Message Batch has ended.

default0



ResultsURL string

URL to a `.jsonl` file containing the results of the Message Batch requests. Specified only once processing ends.

Results in the file are not guaranteed to be in the same order as requests. Use the `custom_id` field to match results to requests.



type BetaMessageBatchCanceledResult struct { Type: "canceled" }



Type Canceled

defaultcanceled



type BetaMessageBatchErroredResult struct { Type: "errored"; Error }



Type Errored

defaulterrored



Error [BetaErrorResponse](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01)



Type Error

defaulterror



Error [BetaErrorUnion](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01)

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

RequestID string



type BetaMessageBatchExpiredResult struct { Type: "expired" }



Type Expired

defaultexpired



type BetaMessageBatchIndividualResponse struct { CustomID; Result }

This is a single line in the response `.jsonl` file and does not represent the response as a whole.



CustomID string

Developer-provided ID created for each request in a Message Batch. Useful for matching results to requests, as results may be given out of request order.

Must be unique for each request within the Message Batch.



Result [BetaMessageBatchResultUnion](https://platform.claude.com/docs/en/api/go/beta/messages/batches?version=2023-06-01)

Processing result for this request.

Contains a Message output if processing was successful, an error response if processing failed, or the reason why processing was not attempted, such as cancellation or expiration.

One of the following:



type BetaMessageBatchSucceededResult struct { Type: "succeeded"; Message }



Type Succeeded

defaultsucceeded



Message [BetaMessage](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)



type BetaMessageBatchErroredResult struct { Type: "errored"; Error }



Type Errored

defaulterrored



Error [BetaErrorResponse](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01)



Type Error

defaulterror



Error [BetaErrorUnion](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01)

One of the following:

RequestID string



type BetaMessageBatchCanceledResult struct { Type: "canceled" }



Type Canceled

defaultcanceled



type BetaMessageBatchExpiredResult struct { Type: "expired" }



Type Expired

defaultexpired



type BetaMessageBatchRequestCounts struct { Canceled; Errored; Expired; /\* 2 more \*/ }



Canceled int64

Number of requests in the Message Batch that have been canceled.

This is zero until processing of the entire Message Batch has ended.

default0



Errored int64

Number of requests in the Message Batch that encountered an error.

This is zero until processing of the entire Message Batch has ended.

default0



Expired int64

Number of requests in the Message Batch that have expired.

This is zero until processing of the entire Message Batch has ended.

default0



Processing int64

Number of requests in the Message Batch that are processing.

default0



Succeeded int64

Number of requests in the Message Batch that have completed successfully.

This is zero until processing of the entire Message Batch has ended.

default0



type BetaMessageBatchResultUnion interface{…}

Processing result for this request.

Contains a Message output if processing was successful, an error response if processing failed, or the reason why processing was not attempted, such as cancellation or expiration.

One of the following:



type BetaMessageBatchSucceededResult struct { Type: "succeeded"; Message }



Type Succeeded

defaultsucceeded



Message [BetaMessage](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)



type BetaMessageBatchErroredResult struct { Type: "errored"; Error }



Type Errored

defaulterrored



Error [BetaErrorResponse](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01)



Type Error

defaulterror



Error [BetaErrorUnion](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01)

One of the following:

RequestID string



type BetaMessageBatchCanceledResult struct { Type: "canceled" }



Type Canceled

defaultcanceled



type BetaMessageBatchExpiredResult struct { Type: "expired" }



Type Expired

defaultexpired



type BetaMessageBatchSucceededResult struct { Type: "succeeded"; Message }



Type Succeeded

defaultsucceeded



Message [BetaMessage](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)



Type Message

Object type.

For Messages, this is always `"message"`.

defaultmessage



ID string

Unique object identifier.

The format and length of IDs may change over time.



Container [BetaContainer](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.

ID string

Identifier for the container used in this request



ExpiresAt Time

The time at which the container will expire.

formatdate-time



Skills [][BetaContainerSkill](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Skills loaded in the container



Type BetaContainerSkillType

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

const BetaContainerSkillTypeAnthropic BetaContainerSkillType = "anthropic"

const BetaContainerSkillTypeCustom BetaContainerSkillType = "custom"



SkillID string

Skill ID

minLength1

maxLength64



Version string

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



Content [][BetaContentBlockUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Content generated by the model.

This is an array of content blocks, each of which has a `type` that determines its shape.

Example:

```
[{"type": "text", "text": "Hi, I'm Claude."}]
```



If the request input `messages` ended with an `assistant` turn, then the response `content` will continue directly from that last turn. You can use this to constrain the model's output.

For example, if the input `messages` were:

```
[
  {"role": "user", "content": "What's the Greek name for Sun? (A) Sol (B) Helios (C) Sun"},
  {"role": "assistant", "content": "The best answer is ("}
]
```



Then the response `content` might be:

```
[{"type": "text", "text": "B)"}]
```



One of the following:



type BetaTextBlock struct { Type: "text"; Citations; Text }



type BetaThinkingBlock struct { Type: "thinking"; Signature; Thinking }



Type Thinking

defaultthinking



Signature string

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

Thinking string

The text of Claude's thinking process for this block.



type BetaRedactedThinkingBlock struct { Type: "redacted\_thinking"; Data }



Type RedactedThinking

defaultredacted\_thinking



Data string

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



type BetaToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaServerToolUseBlock struct { Type: "server\_tool\_use"; ID; Input; /\* 2 more \*/ }



type BetaWebSearchToolResultBlock struct { Type: "web\_search\_tool\_result"; Content; ToolUseID; Caller }



type BetaWebFetchToolResultBlock struct { Type: "web\_fetch\_tool\_result"; Content; ToolUseID; Caller }



type BetaAdvisorToolResultBlock struct { Type: "advisor\_tool\_result"; Content; ToolUseID }⁠



type BetaCodeExecutionToolResultBlock struct { Type: "code\_execution\_tool\_result"; Content; ToolUseID }



Type CodeExecutionToolResult

defaultcode\_execution\_tool\_result



Content [BetaCodeExecutionToolResultBlockContentUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBashCodeExecutionToolResultBlock struct { Type: "bash\_code\_execution\_tool\_result"; Content; ToolUseID }



type BetaTextEditorCodeExecutionToolResultBlock struct { Type: "text\_editor\_code\_execution\_tool\_result"; Content; ToolUseID }



type BetaToolSearchToolResultBlock struct { Type: "tool\_search\_tool\_result"; Content; ToolUseID }



type BetaMCPToolUseBlock struct { Type: "mcp\_tool\_use"; ID; Input; /\* 2 more \*/ }⁠



Type MCPToolUse

defaultmcp\_tool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$

Input map[string]any

Name string

The name of the MCP tool

ServerName string

The name of the MCP server



type BetaMCPToolResultBlock struct { Type: "mcp\_tool\_result"; Content; IsError; ToolUseID }⁠



type BetaContainerUploadBlock struct { Type: "container\_upload"; FileID }

Response model for a file uploaded to the container.



Type ContainerUpload

defaultcontainer\_upload

FileID string



type BetaCompactionBlock struct { Type: "compaction"; Content; EncryptedContent; /\* 2 more \*/ }⁠

A compaction block returned when autocompact is triggered.

When content is None, it indicates the compaction failed to produce a valid
summary (e.g., malformed output from the model). Clients may round-trip
compaction blocks with null content; the server treats them as no-ops.



Type Compaction

defaultcompaction

Content string

Summary of compacted content, or null if compaction failed

EncryptedContent string⁠

Opaque metadata from prior compaction, to be round-tripped verbatim

Signature string Optional

Signature over the summary, to be sent back with the block verbatim



ToolChanges []BetaCompactionBlockToolChangeUnion Optional

The tool changes of the compacted range: the `tool_addition` and `tool_removal` blocks that take the request's `tools` to the tool set in effect at the end of the range, or `[]` when the range changed no tool. Absent when the server did not compute them. Send the block back unchanged.

One of the following:



type BetaResponseToolAdditionBlock struct { Type: "tool\_addition"; Tool }

An entry of a `compaction` block's `tool_changes`: a tool the
compacted range made available, as a reference to a `tools` entry or
MCP toolset, or as the tool definition in effect at the end of the
range, by value. Send it back unchanged.



type BetaResponseToolRemovalBlock struct { Type: "tool\_removal"; Tool }

An entry of a `compaction` block's `tool_changes`: a tool of the
request's `tools` (or an MCP tool or toolset) that the compacted range
withdrew. Send it back unchanged.



type BetaFallbackBlock struct { Type: "fallback"; From; To; Trigger }⁠

Marks the point in `content` where one model's output gives way to the next.

One block appears per hop where a preceding model actually ran this turn and
declined. A turn where no preceding model ran and declined has no such
boundary and carries no block — the signal for whether a fallback model
served the response is the presence of a `fallback_message` entry in
`usage.iterations`, not this block.

The block is treated like a server-tool content block for streaming: it
arrives via the standard `content_block_start` / `content_block_stop`
pair and carries no deltas.



type BetaMCPToolListingBlock struct { Type: "mcp\_tool\_listing"; MCPServerName; Tools }⁠

The tool listing the server fetched from an MCP server while producing
this response. Send the assistant message back unchanged, this block
included, so later requests use this listing instead of asking the MCP
server again.



Type MCPToolListing

defaultmcp\_tool\_listing

MCPServerName string



Tools [][BetaMCPTool](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

InputSchema map[string]any

Name string

Description string Optional



ContextManagement [BetaContextManagementResponse](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)⁠

Context management response.

Information about context management strategies applied during the request.



AppliedEdits []BetaContextManagementResponseAppliedEditUnion

List of context management edits that were applied.

One of the following:



type BetaClearToolUses20250919EditResponse struct { Type: "clear\_tool\_uses\_20250919"; ClearedInputTokens; ClearedToolUses }



Type ClearToolUses20250919

The type of context management edit applied.

defaultclear\_tool\_uses\_20250919



ClearedInputTokens int64

Number of input tokens cleared by this edit.

minimum0



ClearedToolUses int64

Number of tool uses that were cleared.

minimum0



type BetaClearThinking20251015EditResponse struct { Type: "clear\_thinking\_20251015"; ClearedInputTokens; ClearedThinkingTurns }⁠



Type ClearThinking20251015

The type of context management edit applied.

defaultclear\_thinking\_20251015



ClearedInputTokens int64

Number of input tokens cleared by this edit.

minimum0



ClearedThinkingTurns int64

Number of thinking turns that were cleared.

minimum0



Diagnostics [BetaDiagnostics](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Request-level diagnostics. `null` when the request did not supply `diagnostics`, or when it did and no prompt-cache divergence was detected.



CacheMissReason [BetaCacheMissReasonUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed.

One of the following:



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



Role Assistant

Conversational role of the generated message.

This will always be `"assistant"`.

defaultassistant



StopDetails [BetaRefusalStopDetails](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.



StopReason [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

The reason that we stopped.

This may be one the following values:

- `"end_turn"`: the model reached a natural stopping point
- `"max_tokens"`: we exceeded the requested `max_tokens` or the model's maximum
- `"stop_sequence"`: one of your provided custom `stop_sequences` was generated
- `"tool_use"`: the model invoked one or more tools
- `"pause_turn"`: we paused a long-running turn. You may provide the response back as-is in a subsequent request to let the model continue.
- `"refusal"`: when streaming classifiers intervene to handle potential policy violations
- `"model_context_window_exceeded"`: we exceeded the model's context window

In non-streaming mode this value is always non-null. In streaming mode, it is null in the `message_start` event and non-null otherwise.

One of the following:

const BetaStopReasonEndTurn [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "end\_turn"

const BetaStopReasonMaxTokens [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "max\_tokens"

const BetaStopReasonStopSequence [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "stop\_sequence"

const BetaStopReasonToolUse [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "tool\_use"

const BetaStopReasonPauseTurn [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "pause\_turn"

const BetaStopReasonCompaction [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "compaction"

const BetaStopReasonRefusal [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "refusal"

const BetaStopReasonModelContextWindowExceeded [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "model\_context\_window\_exceeded"



StopSequence string

Which custom stop sequence was generated, if any.

This value will be a non-null string if one of your custom stop sequences was generated.



Usage [BetaUsage](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



InputTransformations [][BetaInputTransformationUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Changes the API made to the request's input before showing it to the model,
and blocks that failed a binding check but were left unchanged: one entry per
block, in request order. Two entry types today. `thinking_dropped` — a
`thinking`, `redacted_thinking` or `connector_text` block from the request's
`messages` that was removed from the prompt instead of being shown to the
model because it failed a binding check. `thinking_mismatch_allowed` — a
`thinking` or `redacted_thinking` block that failed the conversation check
(the conversation before it differs from the one it was created in, or it
carries no record of one on a model that requires it) and was shown to the
model all the same, because that check is not enforced for this request.
More entry types may be added over time; ignore types you do not recognize.

Requires `anthropic-beta: thinking-binding-controls-2026-08-01`. Present on
every such response from a model that supports extended thinking, as `[]`
when there is no entry to report; without the beta, blocks are removed or
left in place all the same but nothing is reported. Removed blocks contribute
nothing to `usage.input_tokens`; blocks left in place count as sent. When
streaming, the array is final in `message_start`; the final `message_delta`
event carries it only when a server-side model fallback happened mid-stream,
in which case it holds the serving model's entries and replaces the one in
`message_start`.

One of the following:



type BetaThinkingDroppedInputTransformation struct { Type: "thinking\_dropped"; Path; Reason }



Type ThinkingDropped

Always `thinking_dropped` for this entry type.

defaultthinking\_dropped

Path string

Where the removed block was in your request, as `messages.{i}.content.{j}`:
`i` indexes the `messages` array you sent and `j` that message's `content`
array — the same form error messages use.



Reason BetaThinkingDroppedInputTransformationReason

Which binding check removed the block: `model_binding_mismatch` — it was
created by a model whose reasoning the requested model may not read;
`prefix_binding_mismatch` — the conversation before it differs from the
conversation it was created in (the rest of that turn's consecutive thinking
blocks are removed with it, each with this reason);
`organization_binding_mismatch` — it was created under a different
organization (an Anthropic organization, AWS account or Google Cloud project)
and this organization is not one of its additional organizations;
`end_user_binding_mismatch` — it was created for a different end user, or
was removed by the consumer-organization binding. A block that would fail
several checks reports one reason, in this order of precedence:
`organization_binding_mismatch`, `end_user_binding_mismatch`,
`model_binding_mismatch`, `prefix_binding_mismatch`.

One of the following:

const BetaThinkingDroppedInputTransformationReasonModelBindingMismatch BetaThinkingDroppedInputTransformationReason = "model\_binding\_mismatch"

const BetaThinkingDroppedInputTransformationReasonPrefixBindingMismatch BetaThinkingDroppedInputTransformationReason = "prefix\_binding\_mismatch"

const BetaThinkingDroppedInputTransformationReasonOrganizationBindingMismatch BetaThinkingDroppedInputTransformationReason = "organization\_binding\_mismatch"

const BetaThinkingDroppedInputTransformationReasonEndUserBindingMismatch BetaThinkingDroppedInputTransformationReason = "end\_user\_binding\_mismatch"



type BetaThinkingMismatchAllowedInputTransformation struct { Type: "thinking\_mismatch\_allowed"; Path; Reason }



Type ThinkingMismatchAllowed

Always `thinking_mismatch_allowed` for this entry type.

defaultthinking\_mismatch\_allowed

Path string

Where the block is in your request, as `messages.{i}.content.{j}`:
`i` indexes the `messages` array you sent and `j` that message's `content`
array — the same form error messages use.



Reason BetaThinkingMismatchAllowedInputTransformationReason

Which binding check the block failed; the block was shown to the model all
the same. Always `prefix_binding_mismatch` today — the conversation before
the block differs from the conversation it was created in, or the block
carries no record of one on a model that requires it. Were the check
enforced for this request, the block would have been removed or the request
rejected (`thinking.block_binding.prefix_mismatch_behavior`). A removal also
takes the rest of that turn's consecutive thinking blocks, whereas here each
block is checked on its own, so `thinking_mismatch_allowed` entries are a
lower bound on what enforcement would remove.

One of the following:

const BetaThinkingMismatchAllowedInputTransformationReasonModelBindingMismatch BetaThinkingMismatchAllowedInputTransformationReason = "model\_binding\_mismatch"

const BetaThinkingMismatchAllowedInputTransformationReasonPrefixBindingMismatch BetaThinkingMismatchAllowedInputTransformationReason = "prefix\_binding\_mismatch"

const BetaThinkingMismatchAllowedInputTransformationReasonOrganizationBindingMismatch BetaThinkingMismatchAllowedInputTransformationReason = "organization\_binding\_mismatch"

const BetaThinkingMismatchAllowedInputTransformationReasonEndUserBindingMismatch BetaThinkingMismatchAllowedInputTransformationReason = "end\_user\_binding\_mismatch"

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Fmessages%2Fbatches+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
