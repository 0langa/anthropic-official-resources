# Batches

API versionAPI version: 2023-06-01

LanguageLanguage: cURL

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/messages/batches).

##### Endpoints

##### [Create a Message Batch](https://platform.claude.com/docs/en/api/http/messages/batches/create?version=2023-06-01)

POST/v1/messages/batches

Send a batch of Message creation requests.

##### [Retrieve a Message Batch](https://platform.claude.com/docs/en/api/http/messages/batches/retrieve?version=2023-06-01)

GET/v1/messages/batches/{message\_batch\_id}

This endpoint is idempotent and can be used to poll for Message Batch completion. To access the results of a Message Batch, make a request to the `results_url` field in the response.

##### [List Message Batches](https://platform.claude.com/docs/en/api/http/messages/batches/list?version=2023-06-01)

GET/v1/messages/batches

List all Message Batches within a Workspace. Most recently created batches are returned first.

##### [Cancel a Message Batch](https://platform.claude.com/docs/en/api/http/messages/batches/cancel?version=2023-06-01)

POST/v1/messages/batches/{message\_batch\_id}/cancel

Batches may be canceled any time before processing ends. Once cancellation is initiated, the batch enters a `canceling` state, at which time the system may complete any in-progress, non-interruptible requests before finalizing cancellation.

##### [Delete a Message Batch](https://platform.claude.com/docs/en/api/http/messages/batches/delete?version=2023-06-01)

DELETE/v1/messages/batches/{message\_batch\_id}

##### [Retrieve Message Batch results](https://platform.claude.com/docs/en/api/http/messages/batches/results?version=2023-06-01)

GET/v1/messages/batches/{message\_batch\_id}/results

Streams the results of a Message Batch as a `.jsonl` file.

##### Models



DeletedMessageBatch object{ type: "message\_batch\_deleted", id }



type: "message\_batch\_deleted"

Deleted object type.

For Message Batches, this is always `"message_batch_deleted"`.

defaultmessage\_batch\_deleted

id: string

ID of the Message Batch.



MessageBatch object{ type: "message\_batch", id, archived\_at, 7 more }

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

request\_counts: [MessageBatchRequestCounts](https://platform.claude.com/docs/en/api/http/messages/batches?version=2023-06-01) { canceled, errored, expired, 2 more }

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

MessageBatchCanceledResult object{ type: "canceled" }



type: "canceled"

defaultcanceled



MessageBatchErroredResult object{ type: "errored", error }



type: "errored"

defaulterrored



error: [ErrorResponse](https://platform.claude.com/docs/en/api/http/$shared?version=2023-06-01) { type: "error", error, request\_id }



type: "error"

defaulterror



error: [ErrorObject](https://platform.claude.com/docs/en/api/http/$shared?version=2023-06-01)

One of the following:



InvalidRequestError object{ type: "invalid\_request\_error", message }



type: "invalid\_request\_error"

defaultinvalid\_request\_error



message: string

defaultInvalid request



AuthenticationError object{ type: "authentication\_error", message }



type: "authentication\_error"

defaultauthentication\_error



message: string

defaultAuthentication error



BillingError object{ type: "billing\_error", message }



type: "billing\_error"

defaultbilling\_error



message: string

defaultBilling error



PermissionError object{ type: "permission\_error", message }



type: "permission\_error"

defaultpermission\_error



message: string

defaultPermission denied



NotFoundError object{ type: "not\_found\_error", message }



type: "not\_found\_error"

defaultnot\_found\_error



message: string

defaultNot found



RateLimitError object{ type: "rate\_limit\_error", message }



type: "rate\_limit\_error"

defaultrate\_limit\_error



message: string

defaultRate limited



GatewayTimeoutError object{ type: "timeout\_error", message }



type: "timeout\_error"

defaulttimeout\_error



message: string

defaultRequest timeout



APIErrorObject object{ type: "api\_error", message }



type: "api\_error"

defaultapi\_error



message: string

defaultInternal server error



OverloadedError object{ type: "overloaded\_error", message }



type: "overloaded\_error"

defaultoverloaded\_error



message: string

defaultOverloaded

request\_id: string or null



MessageBatchExpiredResult object{ type: "expired" }



type: "expired"

defaultexpired



MessageBatchIndividualResponse object{ custom\_id, result }

This is a single line in the response `.jsonl` file and does not represent the response as a whole.



custom\_id: string

Developer-provided ID created for each request in a Message Batch. Useful for matching results to requests, as results may be given out of request order.

Must be unique for each request within the Message Batch.



result: [MessageBatchResult](https://platform.claude.com/docs/en/api/http/messages/batches?version=2023-06-01)

Processing result for this request.

Contains a Message output if processing was successful, an error response if processing failed, or the reason why processing was not attempted, such as cancellation or expiration.

One of the following:



MessageBatchSucceededResult object{ type: "succeeded", message }



type: "succeeded"

defaultsucceeded



message: [Message](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "message", id, container, 8 more }



MessageBatchErroredResult object{ type: "errored", error }



type: "errored"

defaulterrored



error: [ErrorResponse](https://platform.claude.com/docs/en/api/http/$shared?version=2023-06-01) { type: "error", error, request\_id }



type: "error"

defaulterror



error: [ErrorObject](https://platform.claude.com/docs/en/api/http/$shared?version=2023-06-01)

One of the following:

request\_id: string or null



MessageBatchCanceledResult object{ type: "canceled" }



type: "canceled"

defaultcanceled



MessageBatchExpiredResult object{ type: "expired" }



type: "expired"

defaultexpired



MessageBatchRequestCounts object{ canceled, errored, expired, 2 more }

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

MessageBatchResult = [MessageBatchSucceededResult](https://platform.claude.com/docs/en/api/http/messages/batches?version=2023-06-01) or [MessageBatchErroredResult](https://platform.claude.com/docs/en/api/http/messages/batches?version=2023-06-01) or [MessageBatchCanceledResult](https://platform.claude.com/docs/en/api/http/messages/batches?version=2023-06-01) or [MessageBatchExpiredResult](https://platform.claude.com/docs/en/api/http/messages/batches?version=2023-06-01)

Processing result for this request.

Contains a Message output if processing was successful, an error response if processing failed, or the reason why processing was not attempted, such as cancellation or expiration.

One of the following:



MessageBatchSucceededResult object{ type: "succeeded", message }



type: "succeeded"

defaultsucceeded



message: [Message](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "message", id, container, 8 more }



MessageBatchErroredResult object{ type: "errored", error }



type: "errored"

defaulterrored



error: [ErrorResponse](https://platform.claude.com/docs/en/api/http/$shared?version=2023-06-01) { type: "error", error, request\_id }



type: "error"

defaulterror



error: [ErrorObject](https://platform.claude.com/docs/en/api/http/$shared?version=2023-06-01)

One of the following:

request\_id: string or null



MessageBatchCanceledResult object{ type: "canceled" }



type: "canceled"

defaultcanceled



MessageBatchExpiredResult object{ type: "expired" }



type: "expired"

defaultexpired



MessageBatchSucceededResult object{ type: "succeeded", message }



type: "succeeded"

defaultsucceeded



message: [Message](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "message", id, container, 8 more }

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

container: [Container](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { id, expires\_at, skills } or null

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.

id: string

Identifier for the container used in this request



expires\_at: string

The time at which the container will expire.

formatdate-time



skills: array of [ContainerSkill](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type, skill\_id, version } or null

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

content: array of [ContentBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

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

TextBlock object{ type: "text", citations, text }



ThinkingBlock object{ type: "thinking", signature, thinking }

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

RedactedThinkingBlock object{ type: "redacted\_thinking", data }



type: "redacted\_thinking"

defaultredacted\_thinking



data: string

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



ToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



ServerToolUseBlock object{ type: "server\_tool\_use", id, caller, 2 more }



WebSearchToolResultBlock object{ type: "web\_search\_tool\_result", caller, content, tool\_use\_id }



WebFetchToolResultBlock object{ type: "web\_fetch\_tool\_result", caller, content, tool\_use\_id }



CodeExecutionToolResultBlock object{ type: "code\_execution\_tool\_result", content, tool\_use\_id }



type: "code\_execution\_tool\_result"

defaultcode\_execution\_tool\_result



content: [CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



BashCodeExecutionToolResultBlock object{ type: "bash\_code\_execution\_tool\_result", content, tool\_use\_id }



TextEditorCodeExecutionToolResultBlock object{ type: "text\_editor\_code\_execution\_tool\_result", content, tool\_use\_id }



ToolSearchToolResultBlock object{ type: "tool\_search\_tool\_result", content, tool\_use\_id }



ContainerUploadBlock object{ type: "container\_upload", file\_id }

Response model for a file uploaded to the container.



type: "container\_upload"

defaultcontainer\_upload

file\_id: string



diagnostics: [Diagnostics](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { cache\_miss\_reason } or null

Request-level diagnostics. `null` when the request did not supply `diagnostics`, or when it did and no prompt-cache divergence was detected.



cache\_miss\_reason: [CacheMissReason](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or null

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

stop\_details: [RefusalStopDetails](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "refusal", category, explanation } or null

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.



type: "refusal"

defaultrefusal



category: "cyber" or "bio" or "frontier\_llm" or 2 more or null

The policy category that triggered the refusal.

`null` when the refusal doesn't map to a named category.

One of the following:

"cyber"

The request could enable cyber harm, such as malware or exploit development. Benign cybersecurity work can also trigger this category.

"bio"

The request could enable biological harm, such as dangerous lab methods. Beneficial life sciences work can also trigger this category.

"frontier\_llm"

The request could assist the development of competing AI models, which is restricted under [Anthropic's commercial terms](https://www.anthropic.com/legal/commercial-terms). Benign machine learning work can also trigger this category.

"reasoning\_extraction"

The request asks the model to reproduce its internal reasoning in the response text. To get reasoning in a structured form instead, use [adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking).

"general\_harms"

The request could be related to an area that was determined as harmful. Benign work might sometimes trigger this category.



explanation: string or null

Human-readable explanation of the refusal.

This text is not guaranteed to be stable. `null` when no explanation is available for the category.



stop\_reason: [StopReason](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or null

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

"refusal"

"model\_context\_window\_exceeded"



stop\_sequence: string or null

Which custom stop sequence was generated, if any.

This value will be a non-null string if one of your custom stop sequences was generated.



usage: [Usage](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { cache\_creation, cache\_creation\_input\_tokens, cache\_read\_input\_tokens, 7 more }

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fmessages%2Fbatches+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
