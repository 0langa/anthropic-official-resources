# Batches

API versionAPI version: 2023-06-01

LanguageLanguage: cURL

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/messages/batches).

##### Endpoints

##### [Create a Message Batch](https://platform.claude.com/docs/en/api/http/beta/messages/batches/create?version=2023-06-01)

POST/v1/messages/batches

Send a batch of Message creation requests.

##### [Retrieve a Message Batch](https://platform.claude.com/docs/en/api/http/beta/messages/batches/retrieve?version=2023-06-01)

GET/v1/messages/batches/{message\_batch\_id}

This endpoint is idempotent and can be used to poll for Message Batch completion. To access the results of a Message Batch, make a request to the `results_url` field in the response.

##### [List Message Batches](https://platform.claude.com/docs/en/api/http/beta/messages/batches/list?version=2023-06-01)

GET/v1/messages/batches

List all Message Batches within a Workspace. Most recently created batches are returned first.

##### [Cancel a Message Batch](https://platform.claude.com/docs/en/api/http/beta/messages/batches/cancel?version=2023-06-01)

POST/v1/messages/batches/{message\_batch\_id}/cancel

Batches may be canceled any time before processing ends. Once cancellation is initiated, the batch enters a `canceling` state, at which time the system may complete any in-progress, non-interruptible requests before finalizing cancellation.

##### [Delete a Message Batch](https://platform.claude.com/docs/en/api/http/beta/messages/batches/delete?version=2023-06-01)

DELETE/v1/messages/batches/{message\_batch\_id}

##### [Retrieve Message Batch results](https://platform.claude.com/docs/en/api/http/beta/messages/batches/results?version=2023-06-01)

GET/v1/messages/batches/{message\_batch\_id}/results

Streams the results of a Message Batch as a `.jsonl` file.

##### Models



BetaDeletedMessageBatch object{ type: "message\_batch\_deleted", id }



type: "message\_batch\_deleted"

Deleted object type.

For Message Batches, this is always `"message_batch_deleted"`.

defaultmessage\_batch\_deleted

id: string

ID of the Message Batch.



BetaMessageBatch object{ type: "message\_batch", id, archived\_at, 7 more }



type: "message\_batch"

Object type.

For Message Batches, this is always `"message_batch"`.

defaultmessage\_batch



id: string

Unique object identifier.

The format and length of IDs may change over time.



archived\_at: string or null

RFC 3339 datetime string representing the time at which the Message Batch was archived and its results became unavailable.

formatdate-time



cancel\_initiated\_at: string or null

RFC 3339 datetime string representing the time at which cancellation was initiated for the Message Batch. Specified only if cancellation was initiated.

formatdate-time



created\_at: string

RFC 3339 datetime string representing the time at which the Message Batch was created.

formatdate-time



ended\_at: string or null

RFC 3339 datetime string representing the time at which processing for the Message Batch ended. Specified only once processing ends.

Processing ends when every request in a Message Batch has either succeeded, errored, canceled, or expired.

formatdate-time



expires\_at: string

RFC 3339 datetime string representing the time at which the Message Batch will expire and end processing, which is 24 hours after creation.

formatdate-time



processing\_status: "in\_progress" or "canceling" or "ended"

Processing status of the Message Batch.

One of the following:

"in\_progress"

"canceling"

"ended"



request\_counts: [BetaMessageBatchRequestCounts](https://platform.claude.com/docs/en/api/http/beta/messages/batches?version=2023-06-01) { canceled, errored, expired, 2 more }

Tallies requests within the Message Batch, categorized by their status.

Requests start as `processing` and move to one of the other statuses only once processing of the entire batch ends. The sum of all values always matches the total number of requests in the batch.



canceled: number

Number of requests in the Message Batch that have been canceled.

This is zero until processing of the entire Message Batch has ended.

default0



errored: number

Number of requests in the Message Batch that encountered an error.

This is zero until processing of the entire Message Batch has ended.

default0



expired: number

Number of requests in the Message Batch that have expired.

This is zero until processing of the entire Message Batch has ended.

default0



processing: number

Number of requests in the Message Batch that are processing.

default0



succeeded: number

Number of requests in the Message Batch that have completed successfully.

This is zero until processing of the entire Message Batch has ended.

default0



results\_url: string or null

URL to a `.jsonl` file containing the results of the Message Batch requests. Specified only once processing ends.

Results in the file are not guaranteed to be in the same order as requests. Use the `custom_id` field to match results to requests.



BetaMessageBatchCanceledResult object{ type: "canceled" }



type: "canceled"

defaultcanceled



BetaMessageBatchErroredResult object{ type: "errored", error }



type: "errored"

defaulterrored



error: [BetaErrorResponse](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01) { type: "error", error, request\_id }



type: "error"

defaulterror



error: [BetaError](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01)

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

request\_id: string or null



BetaMessageBatchExpiredResult object{ type: "expired" }



type: "expired"

defaultexpired



BetaMessageBatchIndividualResponse object{ custom\_id, result }

This is a single line in the response `.jsonl` file and does not represent the response as a whole.



custom\_id: string

Developer-provided ID created for each request in a Message Batch. Useful for matching results to requests, as results may be given out of request order.

Must be unique for each request within the Message Batch.



result: [BetaMessageBatchResult](https://platform.claude.com/docs/en/api/http/beta/messages/batches?version=2023-06-01)

Processing result for this request.

Contains a Message output if processing was successful, an error response if processing failed, or the reason why processing was not attempted, such as cancellation or expiration.

One of the following:



BetaMessageBatchSucceededResult object{ type: "succeeded", message }



type: "succeeded"

defaultsucceeded



message: [BetaMessage](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "message", id, container, 10 more }



BetaMessageBatchErroredResult object{ type: "errored", error }



type: "errored"

defaulterrored



error: [BetaErrorResponse](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01) { type: "error", error, request\_id }



type: "error"

defaulterror



error: [BetaError](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01)

One of the following:

request\_id: string or null



BetaMessageBatchCanceledResult object{ type: "canceled" }



type: "canceled"

defaultcanceled



BetaMessageBatchExpiredResult object{ type: "expired" }



type: "expired"

defaultexpired



BetaMessageBatchRequestCounts object{ canceled, errored, expired, 2 more }



canceled: number

Number of requests in the Message Batch that have been canceled.

This is zero until processing of the entire Message Batch has ended.

default0



errored: number

Number of requests in the Message Batch that encountered an error.

This is zero until processing of the entire Message Batch has ended.

default0



expired: number

Number of requests in the Message Batch that have expired.

This is zero until processing of the entire Message Batch has ended.

default0



processing: number

Number of requests in the Message Batch that are processing.

default0



succeeded: number

Number of requests in the Message Batch that have completed successfully.

This is zero until processing of the entire Message Batch has ended.

default0



BetaMessageBatchResult = [BetaMessageBatchSucceededResult](https://platform.claude.com/docs/en/api/http/beta/messages/batches?version=2023-06-01) or [BetaMessageBatchErroredResult](https://platform.claude.com/docs/en/api/http/beta/messages/batches?version=2023-06-01) or [BetaMessageBatchCanceledResult](https://platform.claude.com/docs/en/api/http/beta/messages/batches?version=2023-06-01) or [BetaMessageBatchExpiredResult](https://platform.claude.com/docs/en/api/http/beta/messages/batches?version=2023-06-01)

Processing result for this request.

Contains a Message output if processing was successful, an error response if processing failed, or the reason why processing was not attempted, such as cancellation or expiration.

One of the following:



BetaMessageBatchSucceededResult object{ type: "succeeded", message }



type: "succeeded"

defaultsucceeded



message: [BetaMessage](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "message", id, container, 10 more }



BetaMessageBatchErroredResult object{ type: "errored", error }



type: "errored"

defaulterrored



error: [BetaErrorResponse](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01) { type: "error", error, request\_id }



type: "error"

defaulterror



error: [BetaError](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01)

One of the following:

request\_id: string or null



BetaMessageBatchCanceledResult object{ type: "canceled" }



type: "canceled"

defaultcanceled



BetaMessageBatchExpiredResult object{ type: "expired" }



type: "expired"

defaultexpired



BetaMessageBatchSucceededResult object{ type: "succeeded", message }



type: "succeeded"

defaultsucceeded



message: [BetaMessage](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "message", id, container, 10 more }



type: "message"

Object type.

For Messages, this is always `"message"`.

defaultmessage



id: string

Unique object identifier.

The format and length of IDs may change over time.



container: [BetaContainer](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { id, expires\_at, skills } or null

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.

id: string

Identifier for the container used in this request



expires\_at: string

The time at which the container will expire.

formatdate-time



skills: array of [BetaContainerSkill](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type, skill\_id, version } or null

Skills loaded in the container



type: "anthropic" or "custom"

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

"anthropic"

"custom"



skill\_id: string

Skill ID

minLength1

maxLength64



version: string

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



content: array of [BetaContentBlock](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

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

BetaTextBlock object{ type: "text", citations, text }



BetaThinkingBlock object{ type: "thinking", signature, thinking }



type: "thinking"

defaultthinking



signature: string

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

thinking: string

The text of Claude's thinking process for this block.



BetaRedactedThinkingBlock object{ type: "redacted\_thinking", data }



type: "redacted\_thinking"

defaultredacted\_thinking



data: string

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



BetaToolUseBlock object{ type: "tool\_use", id, input, 3 more }



BetaServerToolUseBlock object{ type: "server\_tool\_use", id, input, 2 more }



BetaWebSearchToolResultBlock object{ type: "web\_search\_tool\_result", content, tool\_use\_id, caller }



BetaWebFetchToolResultBlock object{ type: "web\_fetch\_tool\_result", content, tool\_use\_id, caller }



BetaAdvisorToolResultBlock object{ type: "advisor\_tool\_result", content, tool\_use\_id }⁠



BetaCodeExecutionToolResultBlock object{ type: "code\_execution\_tool\_result", content, tool\_use\_id }



type: "code\_execution\_tool\_result"

defaultcode\_execution\_tool\_result



content: [BetaCodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

One of the following:



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



BetaBashCodeExecutionToolResultBlock object{ type: "bash\_code\_execution\_tool\_result", content, tool\_use\_id }



BetaTextEditorCodeExecutionToolResultBlock object{ type: "text\_editor\_code\_execution\_tool\_result", content, tool\_use\_id }



BetaToolSearchToolResultBlock object{ type: "tool\_search\_tool\_result", content, tool\_use\_id }



BetaMCPToolUseBlock object{ type: "mcp\_tool\_use", id, input, 2 more }⁠



type: "mcp\_tool\_use"

defaultmcp\_tool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$

input: map[unknown]

name: string

The name of the MCP tool

server\_name: string

The name of the MCP server



BetaMCPToolResultBlock object{ type: "mcp\_tool\_result", content, is\_error, tool\_use\_id }⁠



BetaContainerUploadBlock object{ type: "container\_upload", file\_id }

Response model for a file uploaded to the container.



type: "container\_upload"

defaultcontainer\_upload

file\_id: string



BetaCompactionBlock object{ type: "compaction", content, encrypted\_content, 2 more }⁠

A compaction block returned when autocompact is triggered.

When content is None, it indicates the compaction failed to produce a valid
summary (e.g., malformed output from the model). Clients may round-trip
compaction blocks with null content; the server treats them as no-ops.



BetaFallbackBlock object{ type: "fallback", from, to, trigger }⁠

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

BetaMCPToolListingBlock object{ type: "mcp\_tool\_listing", mcp\_server\_name, tools }⁠

The tool listing the server fetched from an MCP server while producing
this response. Send the assistant message back unchanged, this block
included, so later requests use this listing instead of asking the MCP
server again.



type: "mcp\_tool\_listing"

defaultmcp\_tool\_listing

mcp\_server\_name: string



tools: array of [BetaMCPTool](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { input\_schema, name, description }

input\_schema: map[unknown]

name: string

description: optional string



context\_management: [BetaContextManagementResponse](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { applied\_edits } or null⁠

Context management response.

Information about context management strategies applied during the request.



diagnostics: [BetaDiagnostics](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { cache\_miss\_reason } or null

Request-level diagnostics. `null` when the request did not supply `diagnostics`, or when it did and no prompt-cache divergence was detected.



cache\_miss\_reason: [BetaCacheMissReason](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or null

Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed.

One of the following:



model: [Model](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:

"claude-haiku-5-5"

Fastest model for high-volume, real-time tasks

"claude-sonnet-5-5"

Efficient model for coding and agents

"claude-fable-5-1"

Frontier intelligence for ambitious tasks across coding, scientific discovery, and enterprise workflows

"claude-opus-5-5"

Powerful intelligence for coding, knowledge work, and long-running agents

"claude-mythos-5-1"

Our most capable model for cybersecurity and biology research, available through trusted access programs

"claude-sonnet-5"

Efficient model for coding and agents

"claude-fable-5"

Next generation of intelligence for the hardest knowledge work and coding problems

"claude-mythos-5"

Most capable model for cybersecurity and biology research

"claude-opus-5"

Powerful intelligence for long-running agents and coding

"claude-opus-4-8"

Powerful intelligence for long-running agents and coding

"claude-opus-4-7"

Powerful intelligence for long-running agents and coding

"claude-opus-4-6"

Powerful intelligence for long-running agents and coding

"claude-sonnet-4-6"

Best combination of speed and intelligence

"claude-haiku-4-5"

"claude-haiku-4-5-20251001"

"claude-opus-4-5"

Powerful intelligence for long-running agents and coding

"claude-opus-4-5-20251101"

Powerful intelligence for long-running agents and coding



"claude-mythos-preview"⁠Deprecated

New class of intelligence, strongest in coding and cybersecurity

Will reach end-of-life on June 30, 2026. Please migrate to claude-mythos-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



"claude-sonnet-4-5"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



"claude-sonnet-4-5-20250929"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.

string



role: "assistant"

Conversational role of the generated message.

This will always be `"assistant"`.

defaultassistant



stop\_details: [BetaRefusalStopDetails](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "refusal", category, explanation, 3 more } or null

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.



stop\_reason: [BetaStopReason](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or null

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

"end\_turn"

"max\_tokens"

"stop\_sequence"

"tool\_use"

"pause\_turn"

"compaction"

"refusal"

"model\_context\_window\_exceeded"



stop\_sequence: string or null

Which custom stop sequence was generated, if any.

This value will be a non-null string if one of your custom stop sequences was generated.



usage: [BetaUsage](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { cache\_creation, cache\_creation\_input\_tokens, cache\_read\_input\_tokens, 9 more }

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



input\_transformations: optional array of [BetaInputTransformation](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or null⁠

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

BetaThinkingDroppedInputTransformation object{ type: "thinking\_dropped", path, reason }



type: "thinking\_dropped"

Always `thinking_dropped` for this entry type.

defaultthinking\_dropped

path: string

Where the removed block was in your request, as `messages.{i}.content.{j}`:
`i` indexes the `messages` array you sent and `j` that message's `content`
array — the same form error messages use.



reason: "model\_binding\_mismatch" or "prefix\_binding\_mismatch" or "organization\_binding\_mismatch" or "end\_user\_binding\_mismatch"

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

"model\_binding\_mismatch"

"prefix\_binding\_mismatch"

"organization\_binding\_mismatch"

"end\_user\_binding\_mismatch"



BetaThinkingMismatchAllowedInputTransformation object{ type: "thinking\_mismatch\_allowed", path, reason }



type: "thinking\_mismatch\_allowed"

Always `thinking_mismatch_allowed` for this entry type.

defaultthinking\_mismatch\_allowed

path: string

Where the block is in your request, as `messages.{i}.content.{j}`:
`i` indexes the `messages` array you sent and `j` that message's `content`
array — the same form error messages use.



reason: "model\_binding\_mismatch" or "prefix\_binding\_mismatch" or "organization\_binding\_mismatch" or "end\_user\_binding\_mismatch"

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

"model\_binding\_mismatch"

"prefix\_binding\_mismatch"

"organization\_binding\_mismatch"

"end\_user\_binding\_mismatch"

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fmessages%2Fbatches+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
