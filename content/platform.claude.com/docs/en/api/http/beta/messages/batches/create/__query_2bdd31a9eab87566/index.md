# Create a Message Batch

Send a batch of Message creation requests.

POST/v1/messages/batches

API versionAPI version: 2023-06-01

StabilityStability: Beta

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/messages/batches/create).

Send a batch of Message creation requests.

The Message Batches API can be used to process multiple Messages API requests at once. Once a Message Batch is created, it begins processing immediately. Batches can take up to 24 hours to complete.

Learn more about the Message Batches API in our [user guide](https://platform.claude.com/docs/en/build-with-claude/batch-processing)

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).



"anthropic-beta": optional array of [AnthropicBeta](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01)

Optional header to specify the beta version(s) you want to use.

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

"anthropic-user-profile-id": optional string

The user profile ID to attribute the requests in this batch to. Use when acting on behalf of a party other than your organization. Applies to every request in the batch; an individual request whose `user_profile_id` body field conflicts with this header is errored.



"anthropic-workspace-id": optional string

Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

##### Body



requests: array of object{ custom\_id, params }

List of requests for prompt completion. Each is an individual request to create a Message.

minItems1

maxItems100000



custom\_id: string

Developer-provided ID created for each request in a Message Batch. Useful for matching results to requests, as results may be given out of request order.

Must be unique for each request within the Message Batch.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]{1,64}$



params: object{ max\_tokens, messages, model, 23 more }

Messages API creation parameters for the individual request.

See the [Messages API reference](https://platform.claude.com/docs/en/api/messages?version=2023-06-01) for full documentation on available parameters.



max\_tokens: number

The maximum number of tokens to generate before stopping.

Note that our models may stop *before* reaching this maximum. This parameter only specifies the absolute maximum number of tokens to generate.

Set to `0` to populate the [prompt cache](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) without generating a response.

Different models have different maximum values for this parameter. See [models](https://platform.claude.com/docs/en/about-claude/models/overview) for details.

minimum0



messages: array of [BetaMessageParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { content, role, clear\_at, output\_config }

Input messages.

Our models are trained to operate on alternating `user` and `assistant` conversational turns. When creating a new `Message`, you specify the prior conversational turns with the `messages` parameter, and the model then generates the next `Message` in the conversation. Consecutive `user` or `assistant` turns in your request will be combined into a single turn.

Each input message must be an object with a `role` and `content`. You can specify a single `user`-role message, or you can include multiple `user` and `assistant` messages.

If the final message uses the `assistant` role, the response content will continue immediately from the content in that message. This can be used to constrain part of the model's response. This is called prefill. On models that don't support prefill, creating a message that ends with a partial `assistant` response returns a 400 error. See [Prefill not supported](https://platform.claude.com/docs/en/api/errors?version=2023-06-01).

Example with a single `user` message:

```
[{"role": "user", "content": "Hello, Claude"}]
```



Example with multiple conversational turns:

```
[
  {"role": "user", "content": "Hello there."},
  {"role": "assistant", "content": "Hi, I'm Claude. How can I help you?"},
  {"role": "user", "content": "Can you explain LLMs in plain English?"},
]
```



Example with a partially-filled response from Claude, for models that support prefill:

```
[
  {"role": "user", "content": "What's the Greek name for Sun? (A) Sol (B) Helios (C) Sun"},
  {"role": "assistant", "content": "The best answer is ("},
]
```



Each input message `content` may be either a single `string` or an array of content blocks, where each block has a specific `type`. Using a `string` for `content` is shorthand for an array of one content block of type `"text"`. The following input messages are equivalent:

```
{"role": "user", "content": "Hello, Claude"}
```



```
{"role": "user", "content": [{"type": "text", "text": "Hello, Claude"}]}
```



See [input examples](https://platform.claude.com/docs/en/build-with-claude/working-with-messages).

Note that if you want to include a [system prompt](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), you can use the top-level `system` parameter — there is no `"system"` role for input messages in the Messages API.

There is a limit of 100,000 messages in a single request.



content: string or array of [BetaContentBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

One of the following:

string



array of [BetaContentBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

One of the following:



BetaTextBlockParam object{ type: "text", text, cache\_control, citations }

type: "text"



text: string

minLength1



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: optional array of [BetaTextCitationParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or null

One of the following:



BetaCitationCharLocationParam object{ type: "char\_location", cited\_text, document\_index, 3 more }

type: "char\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string or null

minLength1

maxLength500

end\_char\_index: number



start\_char\_index: number

minimum0



BetaCitationPageLocationParam object{ type: "page\_location", cited\_text, document\_index, 3 more }

type: "page\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string or null

minLength1

maxLength500

end\_page\_number: number



start\_page\_number: number

minimum1



BetaCitationContentBlockLocationParam object{ type: "content\_block\_location", cited\_text, document\_index, 3 more }

type: "content\_block\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0



document\_title: string or null

minLength1

maxLength500



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0



BetaCitationWebSearchResultLocationParam object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }

type: "web\_search\_result\_location"

cited\_text: string

encrypted\_index: string



title: string or null

minLength1

maxLength512



url: string

minLength1



BetaCitationSearchResultLocationParam object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }

type: "search\_result\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: number

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: string



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0

title: string or null



BetaImageBlockParam object{ type: "image", source, cache\_control, transformations }

type: "image"



source: [BetaBase64ImageSource](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaURLImageSource](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaFileImageSource](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

One of the following:



BetaBase64ImageSource object{ type: "base64", data, media\_type }

type: "base64"



data: string

formatbyte



media\_type: "image/jpeg" or "image/png" or "image/gif" or "image/webp"

One of the following:

"image/jpeg"

"image/png"

"image/gif"

"image/webp"



BetaURLImageSource object{ type: "url", url }

type: "url"

url: string



BetaFileImageSource object{ type: "file", file\_id }

type: "file"

file\_id: string



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



transformations: optional [BetaImageTransformationsParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { oversized\_image } or null

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



oversized\_image: optional "downsize" or "error"

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

"downsize"

"error"



BetaRequestDocumentBlock object{ type: "document", source, cache\_control, 3 more }

type: "document"



source: [BetaBase64PDFSource](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaPlainTextSource](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaContentBlockSource](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or 2 more

One of the following:



BetaBase64PDFSource object{ type: "base64", data, media\_type }

type: "base64"



data: string

formatbyte

media\_type: "application/pdf"



BetaPlainTextSource object{ type: "text", data, media\_type }

type: "text"

data: string

media\_type: "text/plain"



BetaContentBlockSource object{ type: "content", content }

type: "content"



content: string or array of [BetaContentBlockSourceContent](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

One of the following:

string



BetaContentBlockSourceContent = array of [BetaContentBlockSourceContent](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

One of the following:



BetaTextBlockParam object{ type: "text", text, cache\_control, citations }



BetaImageBlockParam object{ type: "image", source, cache\_control, transformations }



BetaURLPDFSource object{ type: "url", url }

type: "url"

url: string



BetaFileDocumentSource object{ type: "file", file\_id }

type: "file"

file\_id: string



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: optional [BetaCitationsConfigParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { enabled } or null

enabled: optional boolean



context: optional string or null

minLength1



title: optional string or null

minLength1

maxLength500



BetaSearchResultBlockParam object{ type: "search\_result", content, source, 3 more }

type: "search\_result"



content: array of [BetaTextBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "text", text, cache\_control, citations }

type: "text"



text: string

minLength1



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: optional array of [BetaTextCitationParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or null

One of the following:



BetaCitationCharLocationParam object{ type: "char\_location", cited\_text, document\_index, 3 more }

type: "char\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string or null

minLength1

maxLength500

end\_char\_index: number



start\_char\_index: number

minimum0



BetaCitationPageLocationParam object{ type: "page\_location", cited\_text, document\_index, 3 more }

type: "page\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string or null

minLength1

maxLength500

end\_page\_number: number



start\_page\_number: number

minimum1



BetaCitationContentBlockLocationParam object{ type: "content\_block\_location", cited\_text, document\_index, 3 more }

type: "content\_block\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0



document\_title: string or null

minLength1

maxLength500



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0



BetaCitationWebSearchResultLocationParam object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }

type: "web\_search\_result\_location"

cited\_text: string

encrypted\_index: string



title: string or null

minLength1

maxLength512



url: string

minLength1



BetaCitationSearchResultLocationParam object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }

type: "search\_result\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: number

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: string



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0

title: string or null

source: string

title: string



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: optional [BetaCitationsConfigParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { enabled }

enabled: optional boolean



BetaThinkingBlockParam object{ type: "thinking", signature, thinking }

type: "thinking"



signature: string

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

thinking: string

The `thinking` text of this block as returned by the API.



BetaRedactedThinkingBlockParam object{ type: "redacted\_thinking", data }

type: "redacted\_thinking"

data: string

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



BetaToolUseBlockParam object{ type: "tool\_use", id, input, 4 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$

input: map[unknown]



name: string

minLength1

maxLength200



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

One of the following:



BetaDirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



BetaServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



BetaServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



toolset\_name: optional string or null

For a toolset member tool\_use, the toolset family this member belongs to.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



BetaToolResultBlockParam object{ type: "tool\_result", tool\_use\_id, cache\_control, 3 more }

type: "tool\_result"



tool\_use\_id: string

pattern^[a-zA-Z0-9\_-]+$



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



content: optional string or array of [BetaTextBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaImageBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaSearchResultBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or 3 more

One of the following:

string



array of [BetaTextBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaImageBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaSearchResultBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or 3 more

One of the following:



BetaTextBlockParam object{ type: "text", text, cache\_control, citations }



BetaImageBlockParam object{ type: "image", source, cache\_control, transformations }



BetaSearchResultBlockParam object{ type: "search\_result", content, source, 3 more }



BetaRequestDocumentBlock object{ type: "document", source, cache\_control, 3 more }



BetaToolReferenceBlockParam object{ type: "tool\_reference", tool\_name, cache\_control }

Tool reference block that can be included in tool\_result content.

type: "tool\_reference"



tool\_name: string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



BetaBrowserStateBlockParam object{ type: "browser\_state", tabs, cache\_control, state\_changes }

The caller's browser state after a browser toolset member call —
the full inventory of open tabs, which tab is active, and any side
effects (tabs opened, download state changes) the call produced.

At most one per `tool_result`, only on a non-error result answering a
browser toolset member `tool_use`. The server renders the
model-visible text from it; the model never sees the raw fields.

is\_error: optional boolean



toolset\_name: optional string or null

For a toolset member tool\_result, the toolset family of the paired tool\_use.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



BetaServerToolUseBlockParam object{ type: "server\_tool\_use", id, input, 3 more }

type: "server\_tool\_use"



id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: map[unknown]



name: "advisor" or "web\_search" or "web\_fetch" or 5 more

One of the following:

"advisor"⁠

"web\_search"

"web\_fetch"

"code\_execution"

"bash\_code\_execution"

"text\_editor\_code\_execution"

"tool\_search\_tool\_regex"

"tool\_search\_tool\_bm25"



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

One of the following:



BetaDirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



BetaServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



BetaServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



BetaWebSearchToolResultBlockParam object{ type: "web\_search\_tool\_result", content, tool\_use\_id, 2 more }

type: "web\_search\_tool\_result"



content: [BetaWebSearchToolResultBlockParamContent](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

One of the following:



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

One of the following:



BetaDirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



BetaServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



BetaServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



BetaWebFetchToolResultBlockParam object{ type: "web\_fetch\_tool\_result", content, tool\_use\_id, 2 more }

type: "web\_fetch\_tool\_result"



content: [BetaWebFetchToolResultErrorBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaWebFetchBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

One of the following:



BetaWebFetchToolResultErrorBlockParam object{ type: "web\_fetch\_tool\_result\_error", error\_code }

type: "web\_fetch\_tool\_result\_error"



error\_code: [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"url\_too\_long"

"url\_not\_allowed"

"url\_not\_in\_prior\_context"

"url\_not\_accessible"

"unsupported\_content\_type"

"too\_many\_requests"

"max\_uses\_exceeded"

"unavailable"

"content\_too\_large"



BetaWebFetchBlockParam object{ type: "web\_fetch\_result", content, url, retrieved\_at }

type: "web\_fetch\_result"



content: [BetaRequestDocumentBlock](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "document", source, cache\_control, 3 more }

url: string

Fetched content URL

retrieved\_at: optional string or null

ISO 8601 timestamp when the content was retrieved



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

One of the following:



BetaDirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



BetaServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



BetaServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



BetaAdvisorToolResultBlockParam object{ type: "advisor\_tool\_result", content, tool\_use\_id, cache\_control }⁠

type: "advisor\_tool\_result"



content: [BetaAdvisorToolResultErrorParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaAdvisorResultBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaAdvisorRedactedResultBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

One of the following:



BetaAdvisorToolResultErrorParam object{ type: "advisor\_tool\_result\_error", error\_code }

type: "advisor\_tool\_result\_error"



error\_code: "max\_uses\_exceeded" or "prompt\_too\_long" or "too\_many\_requests" or 4 more

One of the following:

"max\_uses\_exceeded"

"prompt\_too\_long"

"too\_many\_requests"

"overloaded"

"unavailable"

"execution\_time\_exceeded"

"model\_not\_found"



BetaAdvisorResultBlockParam object{ type: "advisor\_result", text, stop\_reason }

type: "advisor\_result"

text: string

stop\_reason: optional string or null



BetaAdvisorRedactedResultBlockParam object{ type: "advisor\_redacted\_result", encrypted\_content, stop\_reason }

type: "advisor\_redacted\_result"

encrypted\_content: string

Opaque blob produced by a prior response; must be round-tripped verbatim.

stop\_reason: optional string or null



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



BetaCodeExecutionToolResultBlockParam object{ type: "code\_execution\_tool\_result", content, tool\_use\_id, cache\_control }

type: "code\_execution\_tool\_result"



content: [BetaCodeExecutionToolResultBlockParamContent](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

One of the following:



BetaCodeExecutionToolResultErrorParam object{ type: "code\_execution\_tool\_result\_error", error\_code }

type: "code\_execution\_tool\_result\_error"



error\_code: [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"



BetaCodeExecutionResultBlockParam object{ type: "code\_execution\_result", content, return\_code, 2 more }

type: "code\_execution\_result"



content: array of [BetaCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "code\_execution\_output", file\_id }

type: "code\_execution\_output"

file\_id: string

return\_code: number

stderr: string

stdout: string



BetaEncryptedCodeExecutionResultBlockParam object{ type: "encrypted\_code\_execution\_result", content, encrypted\_stdout, 2 more }

Code execution result with encrypted stdout for PFC + web\_search results.

type: "encrypted\_code\_execution\_result"



content: array of [BetaCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "code\_execution\_output", file\_id }

type: "code\_execution\_output"

file\_id: string

encrypted\_stdout: string

return\_code: number

stderr: string



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



BetaBashCodeExecutionToolResultBlockParam object{ type: "bash\_code\_execution\_tool\_result", content, tool\_use\_id, cache\_control }

type: "bash\_code\_execution\_tool\_result"



content: [BetaBashCodeExecutionToolResultErrorParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaBashCodeExecutionResultBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

One of the following:



BetaBashCodeExecutionToolResultErrorParam object{ type: "bash\_code\_execution\_tool\_result\_error", error\_code }

type: "bash\_code\_execution\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "unavailable" or "too\_many\_requests" or 2 more

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"output\_file\_too\_large"



BetaBashCodeExecutionResultBlockParam object{ type: "bash\_code\_execution\_result", content, return\_code, 2 more }

type: "bash\_code\_execution\_result"



content: array of [BetaBashCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "bash\_code\_execution\_output", file\_id }

type: "bash\_code\_execution\_output"

file\_id: string

return\_code: number

stderr: string

stdout: string



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



BetaTextEditorCodeExecutionToolResultBlockParam object{ type: "text\_editor\_code\_execution\_tool\_result", content, tool\_use\_id, cache\_control }

type: "text\_editor\_code\_execution\_tool\_result"



content: [BetaTextEditorCodeExecutionToolResultErrorParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaTextEditorCodeExecutionViewResultBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaTextEditorCodeExecutionCreateResultBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaTextEditorCodeExecutionStrReplaceResultBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

One of the following:



BetaTextEditorCodeExecutionToolResultErrorParam object{ type: "text\_editor\_code\_execution\_tool\_result\_error", error\_code, error\_message }

type: "text\_editor\_code\_execution\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "unavailable" or "too\_many\_requests" or 2 more

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"file\_not\_found"

error\_message: optional string or null



BetaTextEditorCodeExecutionViewResultBlockParam object{ type: "text\_editor\_code\_execution\_view\_result", content, file\_type, 3 more }

type: "text\_editor\_code\_execution\_view\_result"

content: string



file\_type: "text" or "image" or "pdf"

One of the following:

"text"

"image"

"pdf"

num\_lines: optional number or null

start\_line: optional number or null

total\_lines: optional number or null



BetaTextEditorCodeExecutionCreateResultBlockParam object{ type: "text\_editor\_code\_execution\_create\_result", is\_file\_update }

type: "text\_editor\_code\_execution\_create\_result"

is\_file\_update: boolean



BetaTextEditorCodeExecutionStrReplaceResultBlockParam object{ type: "text\_editor\_code\_execution\_str\_replace\_result", lines, new\_lines, 3 more }

type: "text\_editor\_code\_execution\_str\_replace\_result"

lines: optional array of string or null

new\_lines: optional number or null

new\_start: optional number or null

old\_lines: optional number or null

old\_start: optional number or null



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



BetaToolSearchToolResultBlockParam object{ type: "tool\_search\_tool\_result", content, tool\_use\_id, cache\_control }

type: "tool\_search\_tool\_result"



content: [BetaToolSearchToolResultErrorParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaToolSearchToolSearchResultBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

One of the following:



BetaToolSearchToolResultErrorParam object{ type: "tool\_search\_tool\_result\_error", error\_code, error\_message }

type: "tool\_search\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "unavailable" or "too\_many\_requests" or "execution\_time\_exceeded"

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

error\_message: optional string or null



BetaToolSearchToolSearchResultBlockParam object{ type: "tool\_search\_tool\_search\_result", tool\_references }



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



BetaMCPToolUseBlockParam object{ type: "mcp\_tool\_use", id, input, 3 more }⁠

type: "mcp\_tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$

input: map[unknown]

name: string

server\_name: string

The name of the MCP server



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



BetaRequestMCPToolResultBlockParam object{ type: "mcp\_tool\_result", tool\_use\_id, cache\_control, 2 more }⁠

type: "mcp\_tool\_result"



tool\_use\_id: string

pattern^[a-zA-Z0-9\_-]+$



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



content: optional string or array of [BetaTextBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

One of the following:

string



BetaMCPToolResultBlockParamContent = array of [BetaTextBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "text", text, cache\_control, citations }

type: "text"



text: string

minLength1



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: optional array of [BetaTextCitationParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or null

One of the following:



BetaCitationCharLocationParam object{ type: "char\_location", cited\_text, document\_index, 3 more }

type: "char\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string or null

minLength1

maxLength500

end\_char\_index: number



start\_char\_index: number

minimum0



BetaCitationPageLocationParam object{ type: "page\_location", cited\_text, document\_index, 3 more }

type: "page\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string or null

minLength1

maxLength500

end\_page\_number: number



start\_page\_number: number

minimum1



BetaCitationContentBlockLocationParam object{ type: "content\_block\_location", cited\_text, document\_index, 3 more }

type: "content\_block\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0



document\_title: string or null

minLength1

maxLength500



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0



BetaCitationWebSearchResultLocationParam object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }

type: "web\_search\_result\_location"

cited\_text: string

encrypted\_index: string



title: string or null

minLength1

maxLength512



url: string

minLength1



BetaCitationSearchResultLocationParam object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }

type: "search\_result\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: number

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: string



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0

title: string or null

is\_error: optional boolean



BetaContainerUploadBlockParam object{ type: "container\_upload", file\_id, cache\_control }

A content block that represents a file to be uploaded to the container
Files uploaded via this block will be available in the container's input directory.

type: "container\_upload"

file\_id: string



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



BetaCompactionBlockParam object{ type: "compaction", cache\_control, content, 3 more }⁠

A compaction block containing summary of previous context.

Users should round-trip these blocks from responses to subsequent requests
to maintain context across compaction boundaries.

When content is None, the block represents a failed compaction. The server
treats these as no-ops. Empty string content is not allowed.

type: "compaction"



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

content: optional string or null

Summary of previously compacted content, or null if compaction failed

encrypted\_content: optional string or null⁠

Opaque metadata from prior compaction, to be round-tripped verbatim

signature: optional string or null⁠

The block's signature as returned, to be sent back verbatim



tool\_changes: optional array of [BetaRequestToolAdditionBlock](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaRequestToolRemovalBlock](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or null⁠

The tool changes of the compacted range, as the server returned them on this block: the `tool_addition` and `tool_removal` entries that take the request's `tools` to the tool set in effect at the end of the range. Send them back unchanged with the block.

One of the following:



BetaRequestToolAdditionBlock object{ type: "tool\_addition", tool, cache\_control }

Mid-conversation directive to make a tool available.

`tool` is a reference to a tool (or MCP toolset) declared in the
request's `tools`. Under the `inline-tools-2026-09-15` beta it may
instead be a reference to a tool defined earlier in `messages`, or a
`tool_definition` object that carries an inline tool definition in
`definition` (the same object a `tools` entry holds). An `mcp_toolset`
definition also requires the `mcp-client-2026-09-15` beta. The tool is
offered to the model from this point in the conversation onward.



BetaRequestToolRemovalBlock object{ type: "tool\_removal", tool, cache\_control }

Mid-conversation directive to withdraw a tool.

`tool` references a tool (or MCP toolset) by name: one declared in the
request's `tools` or defined earlier in `messages`. It is no longer
offered to the model from this point in the conversation onward.



BetaRequestToolAdditionBlock object{ type: "tool\_addition", tool, cache\_control }⁠

Mid-conversation directive to make a tool available.

`tool` is a reference to a tool (or MCP toolset) declared in the
request's `tools`. Under the `inline-tools-2026-09-15` beta it may
instead be a reference to a tool defined earlier in `messages`, or a
`tool_definition` object that carries an inline tool definition in
`definition` (the same object a `tools` entry holds). An `mcp_toolset`
definition also requires the `mcp-client-2026-09-15` beta. The tool is
offered to the model from this point in the conversation onward.

type: "tool\_addition"



tool: [BetaToolChangeToolReference](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaToolChangeMCPToolReference](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaToolChangeMCPToolsetReference](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaToolChangeToolDefinitionParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

One of the following:



BetaToolChangeToolReference object{ type: "tool\_reference", name }

Reference to a single tool, by the name the model uses to call it: a
tool declared in `tools` or defined by an earlier `tool_addition`
block. Does not accept the composed `{server}_{name}` form the server
assigns to MCP-resolved tools; use `mcp_tool_reference` or
`mcp_toolset_reference` for those.

type: "tool\_reference"



name: string

pattern^[a-zA-Z0-9\_-]{1,128}$



BetaToolChangeMCPToolReference object{ type: "mcp\_tool\_reference", name, server\_name }⁠

Reference to a single MCP tool by its server and remote name; the
same `server_name`/`name` pair `mcp_tool_use` carries.

type: "mcp\_tool\_reference"

name: string

server\_name: string



BetaToolChangeMCPToolsetReference object{ type: "mcp\_toolset\_reference", server\_name }⁠

Reference to every tool in the named MCP server's toolset.

type: "mcp\_toolset\_reference"

server\_name: string



BetaToolChangeToolDefinitionParam object{ type: "tool\_definition", definition }⁠

A tool defined by value: `definition` is a `tools` entry (any kind
`tools` accepts, an MCP toolset included). An `mcp_toolset` given here
also requires the `mcp-client-2026-09-15` beta.

type: "tool\_definition"



definition: [BetaToolUnion](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

One of the following:



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



BetaRequestToolRemovalBlock object{ type: "tool\_removal", tool, cache\_control }⁠

Mid-conversation directive to withdraw a tool.

`tool` references a tool (or MCP toolset) by name: one declared in the
request's `tools` or defined earlier in `messages`. It is no longer
offered to the model from this point in the conversation onward.

type: "tool\_removal"



tool: [BetaToolChangeToolReference](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaToolChangeMCPToolReference](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaToolChangeMCPToolsetReference](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

One of the following:



BetaToolChangeToolReference object{ type: "tool\_reference", name }

Reference to a single tool, by the name the model uses to call it: a
tool declared in `tools` or defined by an earlier `tool_addition`
block. Does not accept the composed `{server}_{name}` form the server
assigns to MCP-resolved tools; use `mcp_tool_reference` or
`mcp_toolset_reference` for those.

type: "tool\_reference"



name: string

pattern^[a-zA-Z0-9\_-]{1,128}$



BetaToolChangeMCPToolReference object{ type: "mcp\_tool\_reference", name, server\_name }⁠

Reference to a single MCP tool by its server and remote name; the
same `server_name`/`name` pair `mcp_tool_use` carries.

type: "mcp\_tool\_reference"

name: string

server\_name: string



BetaToolChangeMCPToolsetReference object{ type: "mcp\_toolset\_reference", server\_name }⁠

Reference to every tool in the named MCP server's toolset.

type: "mcp\_toolset\_reference"

server\_name: string



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



BetaMCPToolListingBlockParam object{ type: "mcp\_tool\_listing", mcp\_server\_name, tools }⁠

The tool listing an MCP server returned while an earlier response was
produced, as that response carried it. Send the assistant message back
unchanged, this block included, and the server uses this listing for the
matching `mcp_toolset` instead of asking the MCP server again.

type: "mcp\_tool\_listing"



mcp\_server\_name: string

The name of the MCP server this listing came from, as `mcp_servers` declares it.

minLength1

maxLength255



tools: array of [BetaMCPToolParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { input\_schema, name, description }

The server's tools, exactly as the response listed them.

input\_schema: map[unknown]

The tool's input schema as the MCP server lists it, verbatim.



name: string

The tool's name as the MCP server lists it (not prefixed with the server name).

minLength1

description: optional string or null

The tool's description as the MCP server lists it.



BetaFallbackBlockParam object{ type: "fallback", from, to, trigger }⁠

A `fallback` block echoed back from a prior response.

Accepted in `messages[].content` and not rendered into the prompt; not
validated against the request's `fallbacks` chain or top-level `model`.

Echo the assistant turn back verbatim, including this block in its
original position. The block marks the boundary between content produced
before and after a fallback hop, and the server relies on that boundary
to validate the turn: when thinking runs flank the boundary, omitting
the block merges them into one span the server cannot validate (the
request is rejected), and moving it into the middle of a single run is
likewise rejected; between non-thinking blocks the block's placement has
no validation effect.

type: "fallback"



from: [BetaFallbackInfoParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { model }

Identifies one hop of a fallback transition.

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

to: [BetaFallbackInfoParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { model }

Identifies one hop of a fallback transition.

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

trigger: optional unknown

The response block's `trigger`, echoed verbatim. Accepted and ignored by the server; any object or `null` is allowed.



role: "user" or "assistant" or "system"

One of the following:

"user"

"assistant"

"system"



clear\_at: optional "next\_user\_message" or "never" or null⁠

How long this system message's text stays in front of the model. `"never"` (the default) renders it on every request that includes it. `"next_user_message"` renders it only for the user turn it follows: once a later `role: "user"` message exists in `messages` the message stays in the array (send it unchanged) but is no longer shown to the model. Only permitted on `role: "system"` messages.

One of the following:

"next\_user\_message"

"never"



output\_config: optional [BetaSystemMessageOutputConfig](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { effort } or null⁠

Per-message output configuration on a role:"system" input message.

Fields here apply per-turn; `format` remains top-level only. An
empty `{}` is accepted on a message that carries content; a message
with neither content nor output\_config fields is rejected.



effort: optional "low" or "medium" or "high" or 2 more or null

How much effort the model should put into its response. Higher effort levels may result in more thorough analysis but take longer.

Valid values are `low`, `medium`, `high`, `xhigh`, or `max`.

One of the following:

"low"

"medium"

"high"

"xhigh"

"max"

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

cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Top-level cache control automatically applies a cache\_control marker to the last cacheable block in the request.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



compaction: optional [BetaCompactionConfig](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "summarize", instructions } or null⁠

Compaction configuration.

When set on `POST /v1/messages`, the request is a compaction request: the conversation in `messages` is summarized and the response holds only the resulting `compaction` block (`stop_reason` `"compaction"`), which later requests send first in `messages` in place of the messages it summarizes. `POST /v1/messages/count_tokens` accepts this parameter and ignores it: the count it returns is for the conversation in `messages` as sent. Cannot be combined with `context_management`.

type: "summarize"



instructions: optional string or null

Replaces the server's default summarization prompt for this request. An empty or whitespace-only value counts as absent.

maxLength16384



container: optional [BetaContainerParams](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or string or null

Container identifier for reuse across requests.

One of the following:



BetaContainerParams object{ id, skills }

Container parameters with skills to be loaded.

id: optional string or null

Container id



skills: optional array of [BetaSkillParams](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type, skill\_id, version } or null

List of skills to load in the container

maxItems20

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

version: optional string

Skill version or 'latest' for most recent version

minLength1

maxLength64

string



context\_management: optional [BetaContextManagementConfig](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { edits } or null⁠

Context management configuration.

This allows you to control how Claude manages context across multiple requests, such as whether to clear function results or not.



edits: optional array of [BetaClearToolUses20250919Edit](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaClearThinking20251015Edit](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaCompact20260112Edit](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

List of context management edits to apply

One of the following:



BetaClearToolUses20250919Edit object{ type: "clear\_tool\_uses\_20250919", clear\_at\_least, clear\_tool\_inputs, 3 more }



BetaClearThinking20251015Edit object{ type: "clear\_thinking\_20251015", keep }⁠

type: "clear\_thinking\_20251015"



keep: optional [BetaThinkingTurns](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaAllThinkingTurns](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or "all"

Number of most recent assistant turns to keep thinking blocks for. Older turns will have their thinking blocks removed.

One of the following:



BetaThinkingTurns object{ type: "thinking\_turns", value }

type: "thinking\_turns"



value: number

minimum1



BetaAllThinkingTurns object{ type: "all" }

type: "all"

"all"



BetaCompact20260112Edit object{ type: "compact\_20260112", instructions, pause\_after\_compaction, trigger }⁠

Automatically compact older context when reaching the configured trigger threshold.

type: "compact\_20260112"

instructions: optional string or null

Additional instructions for summarization.

pause\_after\_compaction: optional boolean

Whether to pause after compaction and return the compaction block to the user.



trigger: optional [BetaInputTokensTrigger](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "input\_tokens", value } or null

When to trigger compaction. Defaults to 150000 input tokens.

type: "input\_tokens"



value: number

minimum1



diagnostics: optional [BetaDiagnosticsParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { previous\_message\_id } or null

Request-level diagnostics. Supply `previous_message_id` to have the response include `diagnostics.cache_miss_reason` explaining any prompt-cache divergence from that prior request.



previous\_message\_id: optional string or null

The `id` (`msg_...`) from this client's previous /v1/messages response. The server compares that request's prompt fingerprint against this one and returns `diagnostics.cache_miss_reason` when the prompt-cache prefix could not be reused. Pass `null` on the first turn to opt in without a prior message to compare.

maxLength256



fallback\_credit\_token: optional string or [BetaFallbackCreditTokenParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or null⁠

The `fallback_credit_token` from a prior refusal's `stop_details`.

When a preceding request was refused and returned a `fallback_credit_token`,
pass that code here on the retry to have the retry's cache-creation tokens
for the prefix that was warm on the refused model billed at the cache-read
rate. Must be redeemed by the same organization and workspace, with the same
request body (optionally extended by one appended `assistant` message whose
content is the partial text — with any trailing whitespace stripped from
the final text block — and paired server-tool blocks streamed before the
refusal; the appended-assistant form is not available for requests with
`output_format` set or forced `tool_choice`), on an eligible fallback
model, on the same platform,
and within 5 minutes of the refusal; a mismatch is a 400. A token minted
mid-server-tool-loop whose partial content was continuable may only be
redeemed with the appended-assistant form — if an exact-body retry is
rejected with a 400 saying the token must be redeemed by continuing the
partial response, retry with the appended-assistant form instead.

When the appended-assistant form is used on a model that otherwise disallows
assistant-turn prefill, this token also authorizes that one prefill.

One of the following:

string



BetaFallbackCreditTokenParam object{ token, mode }

Object form of `fallback_credit_token`: the token plus a redemption
mode.

Requires `anthropic-beta: fallback-credit-2026-07-01`; without that
header the field accepts the bare string only. The bare string and the
mode-less object are equivalent (both select `strict`), so wrapping
an existing token changes nothing by itself.



token: string

The opaque `fallback_credit_token` from a prior refusal's `stop_details` — the same string the bare-string form carries.

minLength1

maxLength2048



mode: optional "strict" or "best\_effort"

How a failing token affects the retry. `strict` (the default, and the bare-string behavior): a failing redemption is a 400 and the retry is not served. `best_effort`: the retry is served either way — a token-layer failure no longer rejects the request; the retry proceeds at normal price and the outcome is reported on the response's `usage.fallback_credit`. Two failures stay hard in both modes: a malformed token, and combining `fallback_credit_token` with `fallbacks`.

One of the following:

"strict"

"best\_effort"



fallbacks: optional [BetaFallbacksParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or null⁠

Opt-in server-side retry on one or more substitute models when the requested model declines for policy reasons. Tried in order: if the first entry also declines, the second is tried, and so on. Some models don't support fallbacks; on those models, a list of fallback models returns a 400 error. See [Server-side fallback](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback). The string "default" requests the requested model's server-defined default fallback configuration. On a model that doesn't support fallbacks, the request runs on the requested model alone, so a declined request stays declined.

One of the following:



array of [BetaFallbackParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { model, max\_tokens, output\_config, 2 more }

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

max\_tokens: optional number or null

The `max_tokens` for the fallback attempt that uses this `fallbacks` entry's `model`, in place of the request's `max_tokens`. If you leave it out or set it to `null`, the attempt uses the request's `max_tokens`.

See the [refusals and fallback guide](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback) to learn more about fallback entries.



output\_config: optional [BetaOutputConfig](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { effort, format, task\_budget } or null

Output parameters for the fallback attempt that uses this `fallbacks` entry's `model`, combined with the request's `output_config` one field at a time.

- `format`: If you leave it out, the attempt uses the request's `format`. If you set it to `null`, the attempt runs without a format.
- `effort`: If you leave it out, the attempt uses the request's `effort` when `model` supports that level with the attempt's `thinking`. If the request doesn't set `effort`, if `model` doesn't support the level, or if you set `effort` to `null`, the attempt runs at the default effort of `model`.
- `task_budget`: If you leave it out, the attempt uses the request's `task_budget` when `model` accepts a task budget of that size. If the request doesn't set `task_budget`, if `model` doesn't accept it, or if you set `task_budget` to `null`, the attempt runs without a task budget.

Set `output_config` to `null` to run the attempt without a format or a task budget, at the default effort of `model`.

These rules apply with the `server-side-fallback-2026-07-01` beta header.



speed: optional "standard" or "fast" or null

The inference speed mode for the fallback attempt that uses this `fallbacks` entry's `model`. If you leave it out, the attempt runs at `fast` speed only when the request sets `speed` to `fast` and your organization can use fast mode on `model`.

Otherwise, or when you set this field to `null`, the attempt runs at `standard` speed.

These rules apply with the `server-side-fallback-2026-07-01` beta header.

One of the following:

"standard"

"fast"



thinking: optional [BetaThinkingConfigEnabled](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaThinkingConfigDisabled](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaThinkingConfigBetweenTools](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or [BetaThinkingConfigAdaptive](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or null

The thinking configuration for the fallback attempt that uses this `fallbacks` entry's `model`. If you leave it out, the attempt uses the request's `thinking` when `model` supports that thinking `type`.

If you leave it out and the request's thinking `type` is `between_tools` but `model` doesn't support `between_tools`, the attempt uses `disabled` if `model` supports it. Otherwise, if `model` doesn't support the request's thinking `type`, if the request doesn't set `thinking`, or if you set this field to `null`, the attempt uses the thinking `type` that `model` uses when a request leaves out `thinking`. The request's `thinking.display` still applies where `model` allows it.

These rules apply with the `server-side-fallback-2026-07-01` beta header.

One of the following:



BetaThinkingConfigEnabled object{ type: "enabled", budget\_tokens, block\_binding, display }



BetaThinkingConfigDisabled object{ type: "disabled" }

type: "disabled"



BetaThinkingConfigBetweenTools object{ type: "between\_tools" }

type: "between\_tools"



BetaThinkingConfigAdaptive object{ type: "adaptive", block\_binding, display }

type: "adaptive"



block\_binding: optional [BetaThinkingBlockBinding](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { prefix\_mismatch\_behavior } or null⁠

Controls for block binding: what happens when a thinking block this request sends back fails the conversation check. `null`, absent or an empty object means every default.



prefix\_mismatch\_behavior: optional [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or null

"error" (default) | "drop\_block". What happens when a thinking block in `messages` fails the conversation check (it was created in a different conversation, or the messages before it have changed since). "error" fails the request with a 400 error. "drop\_block" removes the failing blocks and the request proceeds; each removal is reported in `input_transformations`.

One of the following:

"error"

"drop\_block"



display: optional "summarized" or "omitted" or "updates" or null

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

"summarized"

"omitted"

"updates"⁠

"default"

inference\_geo: optional string or null

Specifies the geographic region for inference processing. If not specified, the workspace's `default_inference_geo` is used.



mcp\_servers: optional array of [BetaRequestMCPServerURLDefinition](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "url", name, url, 2 more }⁠

MCP servers to be utilized in this request

maxItems20

type: "url"

name: string

url: string

authorization\_token: optional string or null



tool\_configuration: optional [BetaRequestMCPServerToolConfiguration](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { allowed\_tools, enabled } or null

allowed\_tools: optional array of string or null

enabled: optional boolean or null



metadata: optional [BetaMetadata](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { user\_id }

An object describing metadata about the request.



user\_id: optional string or null

An external identifier for the user who is associated with the request.

This should be a uuid, hash value, or other opaque identifier. Anthropic may use this id to help detect abuse. Do not include any identifying information such as name, email address, or phone number.

maxLength512



output\_config: optional [BetaOutputConfig](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { effort, format, task\_budget }

Configuration options for the model's output, such as the output format.



effort: optional "low" or "medium" or "high" or 2 more or null

How much effort the model should put into its response. Higher effort levels may result in more thorough analysis but take longer.

Valid values are `low`, `medium`, `high`, `xhigh`, or `max`.

One of the following:

"low"

"medium"

"high"

"xhigh"

"max"



format: optional [BetaJSONOutputFormat](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "json\_schema", schema } or null

A schema to specify Claude's output format in responses. See [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)

type: "json\_schema"

schema: map[unknown]

The JSON schema of the format



task\_budget: optional [BetaTokenTaskBudget](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "tokens", total, remaining } or null⁠

Configuration for token budget tracking across contexts.

type: "tokens"

The budget type. Currently only 'tokens' is supported.



total: number

Total token budget across all contexts in the session.

minimum1024



remaining: optional number or null

Remaining tokens in the budget. Use this to track usage across contexts when implementing compaction client-side. Defaults to total if not provided.

minimum0



service\_tier: optional "auto" or "standard\_only"

Determines whether to use priority capacity (if available) or standard capacity for this request.

Anthropic offers different levels of service for your API requests. See [service-tiers](https://platform.claude.com/docs/en/api/service-tiers?version=2023-06-01) for details.

One of the following:

"auto"

"standard\_only"



speed: optional "standard" or "fast" or null

The inference speed mode for this request. `"fast"` enables high output-tokens-per-second inference.

Some models require the `fast-mode-2026-02-01` beta header for any `speed` value. See [fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode) for which models.

One of the following:

"standard"

"fast"



stop\_sequences: optional array of string

Custom text sequences that will cause the model to stop generating.

Our models will normally stop when they have naturally completed their turn, which will result in a response `stop_reason` of `"end_turn"`.

If you want the model to stop generating when it encounters custom strings of text, you can use the `stop_sequences` parameter. If the model encounters one of the custom sequences, the response `stop_reason` value will be `"stop_sequence"` and the response `stop_sequence` value will contain the matched stop sequence.



stream: optional boolean

Whether to incrementally stream the response using server-sent events. When `true`, SDKs return a raw event stream.

In the TypeScript, Python and Ruby SDKs, the recommended way to stream is `messages.stream()`. It sets `stream` for you and accumulates the events into the final message. See [Streaming with SDKs](https://platform.claude.com/docs/en/build-with-claude/streaming) for an example in each language.



system: optional string or array of [BetaTextBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

System prompt.

A system prompt is a way of providing context and instructions to Claude, such as specifying a particular goal or role. See our [guide to system prompts](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices).

One of the following:

string



array of [BetaTextBlockParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "text", text, cache\_control, citations }

type: "text"



text: string

minLength1



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: optional array of [BetaTextCitationParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or null

One of the following:



BetaCitationCharLocationParam object{ type: "char\_location", cited\_text, document\_index, 3 more }

type: "char\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string or null

minLength1

maxLength500

end\_char\_index: number



start\_char\_index: number

minimum0



BetaCitationPageLocationParam object{ type: "page\_location", cited\_text, document\_index, 3 more }

type: "page\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string or null

minLength1

maxLength500

end\_page\_number: number



start\_page\_number: number

minimum1



BetaCitationContentBlockLocationParam object{ type: "content\_block\_location", cited\_text, document\_index, 3 more }

type: "content\_block\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0



document\_title: string or null

minLength1

maxLength500



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0



BetaCitationWebSearchResultLocationParam object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }

type: "web\_search\_result\_location"

cited\_text: string

encrypted\_index: string



title: string or null

minLength1

maxLength512



url: string

minLength1



BetaCitationSearchResultLocationParam object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }

type: "search\_result\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: number

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: string



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0

title: string or null



thinking: optional [BetaThinkingConfigParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

Configuration for Claude's thinking.

With `{"type": "adaptive"}`, Claude decides when and how much to think. With `{"type": "enabled"}` (manual extended thinking), you set a `budget_tokens` of at least 1,024. Thinking tokens count toward your `max_tokens` limit.

Which `type` values are accepted, and what happens when you omit `thinking`, depend on the model. See [thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) for each model's behavior.

One of the following:



BetaThinkingConfigEnabled object{ type: "enabled", budget\_tokens, block\_binding, display }



BetaThinkingConfigDisabled object{ type: "disabled" }

type: "disabled"



BetaThinkingConfigBetweenTools object{ type: "between\_tools" }

type: "between\_tools"



BetaThinkingConfigAdaptive object{ type: "adaptive", block\_binding, display }

type: "adaptive"



block\_binding: optional [BetaThinkingBlockBinding](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { prefix\_mismatch\_behavior } or null⁠

Controls for block binding: what happens when a thinking block this request sends back fails the conversation check. `null`, absent or an empty object means every default.



prefix\_mismatch\_behavior: optional [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) or null

"error" (default) | "drop\_block". What happens when a thinking block in `messages` fails the conversation check (it was created in a different conversation, or the messages before it have changed since). "error" fails the request with a 400 error. "drop\_block" removes the failing blocks and the request proceeds; each removal is reported in `input_transformations`.

One of the following:

"error"

"drop\_block"



display: optional "summarized" or "omitted" or "updates" or null

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

"summarized"

"omitted"

"updates"⁠



tool\_choice: optional [BetaToolChoice](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

How the model should use the provided tools. The model can use a specific tool, any available tool, decide by itself, or not use tools at all.

One of the following:



BetaToolChoiceAuto object{ type: "auto", disable\_parallel\_tool\_use }

The model will automatically decide whether to use tools.

type: "auto"



disable\_parallel\_tool\_use: optional boolean

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output at most one tool use.



BetaToolChoiceAny object{ type: "any", disable\_parallel\_tool\_use }

The model will use any available tools.

type: "any"



disable\_parallel\_tool\_use: optional boolean

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



BetaToolChoiceTool object{ type: "tool", name, disable\_parallel\_tool\_use }

The model will use the specified tool with `tool_choice.name`.

type: "tool"

name: string

The name of the tool to use.



disable\_parallel\_tool\_use: optional boolean

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



BetaToolChoiceNone object{ type: "none" }

The model will not be allowed to use tools.

type: "none"



tools: optional array of [BetaToolUnion](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

Definitions of tools that the model may use.

If you include `tools` in your API request, the model may return `tool_use` content blocks that represent the model's use of those tools. You can then run those tools using the tool input generated by the model and then optionally return results back to the model using `tool_result` content blocks.

There are two types of tools: **client tools** and **server tools**. The behavior described below applies to client tools. For [server tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/server-tools), see their individual documentation as each has its own behavior (e.g., the [web search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)).

Each tool definition includes:

- `name`: Name of the tool.
- `description`: Optional, but strongly-recommended description of the tool.
- `input_schema`: [JSON schema](https://json-schema.org/draft/2020-12) for the tool `input` shape that the model will produce in `tool_use` output content blocks.

For example, if you defined `tools` as:

```
[
  {
    "name": "get_stock_price",
    "description": "Get the current stock price for a given ticker symbol.",
    "input_schema": {
      "type": "object",
      "properties": {
        "ticker": {
          "type": "string",
          "description": "The stock ticker symbol, e.g. AAPL for Apple Inc."
        }
      },
      "required": ["ticker"]
    }
  }
]
```



And then asked the model "What's the S&P 500 at today?", the model might produce `tool_use` content blocks in the response like this:

```
[
  {
    "type": "tool_use",
    "id": "toolu_01D7FLrfh4GYq7yT1ULFeyMV",
    "name": "get_stock_price",
    "input": { "ticker": "^GSPC" }
  }
]
```



You might then run your `get_stock_price` tool with `{"ticker": "^GSPC"}` as an input, and return the following back to the model in a subsequent `user` message:

```
[
  {
    "type": "tool_result",
    "tool_use_id": "toolu_01D7FLrfh4GYq7yT1ULFeyMV",
    "content": "259.75 USD"
  }
]
```



Tools can be used for workflows that include running client-side tools and functions, or more generally whenever you want the model to produce a particular JSON structure of output.

See our [guide](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) for more details.

One of the following:



BetaTool object{ type, input\_schema, name, 7 more }

type: optional "custom" or null



input\_schema: object{ type: "object", properties, required }

[JSON schema](https://json-schema.org/draft/2020-12) for this tool's input.

This defines the shape of the `input` that your tool accepts and that the model will produce.

type: "object"

properties: optional map[unknown] or null

required: optional array of string or null



name: string

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

minLength1

maxLength128

pattern^[a-zA-Z0-9\_-]{1,128}$



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



description: optional string

Description of what this tool does.

Tool descriptions should be as detailed as possible. The more information that the model has about what the tool is and how to use it, the better it will perform. You can use natural language descriptions to reinforce important aspects of the tool input JSON schema.

eager\_input\_streaming: optional boolean or null

Enable eager input streaming for this tool. When true, tool input parameters will be streamed incrementally as they are generated, and types will be inferred on-the-fly rather than buffering the full JSON output. When false, streaming is disabled for this tool even if the fine-grained-tool-streaming beta is active. When null (default), uses the default behavior based on beta headers.

input\_examples: optional array of map[unknown]

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



BetaToolBash20241022 object{ type: "bash\_20241022", name, allowed\_callers, 4 more }⁠

type: "bash\_20241022"



name: "bash"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

input\_examples: optional array of map[unknown]

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



BetaToolBash20250124 object{ type: "bash\_20250124", name, allowed\_callers, 4 more }

type: "bash\_20250124"



name: "bash"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

input\_examples: optional array of map[unknown]

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



BetaCodeExecutionTool20250522 object{ type: "code\_execution\_20250522", name, allowed\_callers, 3 more }

type: "code\_execution\_20250522"



name: "code\_execution"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



BetaCodeExecutionTool20250825 object{ type: "code\_execution\_20250825", name, allowed\_callers, 3 more }

type: "code\_execution\_20250825"



name: "code\_execution"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



BetaCodeExecutionTool20260120 object{ type: "code\_execution\_20260120", name, allowed\_callers, 3 more }

Code execution tool with REPL state persistence (daemon mode + gVisor checkpoint).

type: "code\_execution\_20260120"



name: "code\_execution"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



BetaCodeExecutionTool20260521 object{ type: "code\_execution\_20260521", name, allowed\_callers, 3 more }

Code execution tool with REPL state persistence.

type: "code\_execution\_20260521"



name: "code\_execution"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



BetaBrowserToolset20260801 object{ type: "browser\_toolset\_20260801", cache\_control, configs }

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.

type: "browser\_toolset\_20260801"



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



configs: optional [BetaBrowserToolsetConfigs](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type, close\_tab, double\_click, 28 more } or null

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



BetaToolComputerUse20241022 object{ type: "computer\_20241022", display\_height\_px, display\_width\_px, 7 more }⁠

type: "computer\_20241022"



display\_height\_px: number

The height of the display in pixels.

minimum1



display\_width\_px: number

The width of the display in pixels.

minimum1



name: "computer"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



display\_number: optional number or null

The X11 display number (e.g. 0, 1) for the display.

minimum0

input\_examples: optional array of map[unknown]

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



BetaMemoryTool20250818 object{ type: "memory\_20250818", name, allowed\_callers, 4 more }

type: "memory\_20250818"



name: "memory"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

input\_examples: optional array of map[unknown]

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



BetaToolComputerUse20250124 object{ type: "computer\_20250124", display\_height\_px, display\_width\_px, 7 more }⁠

type: "computer\_20250124"



display\_height\_px: number

The height of the display in pixels.

minimum1



display\_width\_px: number

The width of the display in pixels.

minimum1



name: "computer"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



display\_number: optional number or null

The X11 display number (e.g. 0, 1) for the display.

minimum0

input\_examples: optional array of map[unknown]

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



BetaToolTextEditor20241022 object{ type: "text\_editor\_20241022", name, allowed\_callers, 4 more }⁠

type: "text\_editor\_20241022"



name: "str\_replace\_editor"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

input\_examples: optional array of map[unknown]

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



BetaToolComputerUse20251124 object{ type: "computer\_20251124", display\_height\_px, display\_width\_px, 8 more }⁠

type: "computer\_20251124"



display\_height\_px: number

The height of the display in pixels.

minimum1



display\_width\_px: number

The width of the display in pixels.

minimum1



name: "computer"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



display\_number: optional number or null

The X11 display number (e.g. 0, 1) for the display.

minimum0

enable\_zoom: optional boolean

Whether to enable an action to take a zoomed-in screenshot of the screen.

input\_examples: optional array of map[unknown]

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



BetaComputerToolset20260801 object{ type: "computer\_toolset\_20260801", cache\_control, configs }

The computer toolset: a single `tools[]` entry (carrying no
`name`) that declares the computer tool family. The model is
served the family's tool with any members disabled via `configs`
removed from its schema. Every member is enabled by default, zoom
included. The single-tool options `display_number` and
`enable_zoom` are not fields of a toolset entry — it carries only
`type`, `configs`, and `cache_control`; zoom is controlled
via `configs.zoom.enabled`.

type: "computer\_toolset\_20260801"



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



configs: optional [BetaComputerToolsetConfigs](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type, cursor\_position, double\_click, 14 more } or null

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



BetaToolTextEditor20250124 object{ type: "text\_editor\_20250124", name, allowed\_callers, 4 more }

type: "text\_editor\_20250124"



name: "str\_replace\_editor"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

input\_examples: optional array of map[unknown]

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



BetaToolTextEditor20250429 object{ type: "text\_editor\_20250429", name, allowed\_callers, 4 more }

type: "text\_editor\_20250429"



name: "str\_replace\_based\_edit\_tool"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

input\_examples: optional array of map[unknown]

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



BetaToolTextEditor20250728 object{ type: "text\_editor\_20250728", name, allowed\_callers, 5 more }

type: "text\_editor\_20250728"



name: "str\_replace\_based\_edit\_tool"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

input\_examples: optional array of map[unknown]



max\_characters: optional number or null

Maximum number of characters to display when viewing a file. If not specified, defaults to displaying the full file.

minimum1

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



BetaWebSearchTool20250305 object{ type: "web\_search\_20250305", name, allowed\_callers, 7 more }

type: "web\_search\_20250305"



name: "web\_search"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

allowed\_domains: optional array of string or null

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

blocked\_domains: optional array of string or null

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_uses: optional number or null

Maximum number of times the tool can be used in the API request.

minimum1

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



user\_location: optional [BetaUserLocation](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "approximate", city, country, 2 more } or null

Parameters for the user's location. Used to provide more relevant search results.

type: "approximate"



city: optional string or null

The city of the user.

minLength1

maxLength255



country: optional string or null

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



region: optional string or null

The region of the user.

minLength1

maxLength255



timezone: optional string or null

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



BetaWebFetchTool20250910 object{ type: "web\_fetch\_20250910", name, allowed\_callers, 9 more }

type: "web\_fetch\_20250910"



name: "web\_fetch"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

allowed\_domains: optional array of string or null

List of domains to allow fetching from

blocked\_domains: optional array of string or null

List of domains to block fetching from



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: optional [BetaCitationsConfigParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { enabled } or null

Citations configuration for fetched documents. Citations are disabled by default.

enabled: optional boolean

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_content\_tokens: optional number or null

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



max\_uses: optional number or null

Maximum number of times the tool can be used in the API request.

minimum1

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



url\_sources: optional [BetaWebFetchURLSources](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { client\_tool\_results, server\_tool\_results, user\_input } or null

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.



BetaWebSearchTool20260209 object{ type: "web\_search\_20260209", name, allowed\_callers, 7 more }

type: "web\_search\_20260209"



name: "web\_search"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

allowed\_domains: optional array of string or null

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

blocked\_domains: optional array of string or null

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_uses: optional number or null

Maximum number of times the tool can be used in the API request.

minimum1

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



user\_location: optional [BetaUserLocation](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "approximate", city, country, 2 more } or null

Parameters for the user's location. Used to provide more relevant search results.

type: "approximate"



city: optional string or null

The city of the user.

minLength1

maxLength255



country: optional string or null

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



region: optional string or null

The region of the user.

minLength1

maxLength255



timezone: optional string or null

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



BetaWebFetchTool20260209 object{ type: "web\_fetch\_20260209", name, allowed\_callers, 9 more }

type: "web\_fetch\_20260209"



name: "web\_fetch"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

allowed\_domains: optional array of string or null

List of domains to allow fetching from

blocked\_domains: optional array of string or null

List of domains to block fetching from



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: optional [BetaCitationsConfigParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { enabled } or null

Citations configuration for fetched documents. Citations are disabled by default.

enabled: optional boolean

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_content\_tokens: optional number or null

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



max\_uses: optional number or null

Maximum number of times the tool can be used in the API request.

minimum1

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



url\_sources: optional [BetaWebFetchURLSources](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { client\_tool\_results, server\_tool\_results, user\_input } or null

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.



BetaWebFetchTool20260309 object{ type: "web\_fetch\_20260309", name, allowed\_callers, 10 more }

Web fetch tool with use\_cache parameter for bypassing cached content.

type: "web\_fetch\_20260309"



name: "web\_fetch"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

allowed\_domains: optional array of string or null

List of domains to allow fetching from

blocked\_domains: optional array of string or null

List of domains to block fetching from



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: optional [BetaCitationsConfigParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { enabled } or null

Citations configuration for fetched documents. Citations are disabled by default.

enabled: optional boolean

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_content\_tokens: optional number or null

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



max\_uses: optional number or null

Maximum number of times the tool can be used in the API request.

minimum1

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



url\_sources: optional [BetaWebFetchURLSources](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { client\_tool\_results, server\_tool\_results, user\_input } or null

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.

use\_cache: optional boolean

Whether to use cached content. Set to false to bypass the cache and fetch fresh content. Only set to false when the user explicitly requests fresh content or when fetching rapidly-changing sources.



BetaWebSearchTool20260318 object{ type: "web\_search\_20260318", name, allowed\_callers, 8 more }

type: "web\_search\_20260318"



name: "web\_search"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

allowed\_domains: optional array of string or null

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

blocked\_domains: optional array of string or null

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_uses: optional number or null

Maximum number of times the tool can be used in the API request.

minimum1



response\_inclusion: optional "full" or "excluded"

How this tool's result blocks appear in the API response when the result was consumed by a completed code\_execution call in the same turn. 'full' returns the complete content (default). 'excluded' drops the nested server\_tool\_use and result block pair entirely. Results from direct calls, or from code\_execution calls that paused before completing, are always returned in full so they can be sent back on the next turn.

One of the following:

"full"

"excluded"

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



user\_location: optional [BetaUserLocation](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "approximate", city, country, 2 more } or null

Parameters for the user's location. Used to provide more relevant search results.

type: "approximate"



city: optional string or null

The city of the user.

minLength1

maxLength255



country: optional string or null

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



region: optional string or null

The region of the user.

minLength1

maxLength255



timezone: optional string or null

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



BetaWebFetchTool20260318 object{ type: "web\_fetch\_20260318", name, allowed\_callers, 11 more }

type: "web\_fetch\_20260318"



name: "web\_fetch"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

allowed\_domains: optional array of string or null

List of domains to allow fetching from

blocked\_domains: optional array of string or null

List of domains to block fetching from



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: optional [BetaCitationsConfigParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { enabled } or null

Citations configuration for fetched documents. Citations are disabled by default.

enabled: optional boolean

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_content\_tokens: optional number or null

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



max\_uses: optional number or null

Maximum number of times the tool can be used in the API request.

minimum1



response\_inclusion: optional "full" or "excluded"

How this tool's result blocks appear in the API response when the result was consumed by a completed code\_execution call in the same turn. 'full' returns the complete content (default). 'excluded' drops the nested server\_tool\_use and result block pair entirely. Results from direct calls, or from code\_execution calls that paused before completing, are always returned in full so they can be sent back on the next turn.

One of the following:

"full"

"excluded"

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



url\_sources: optional [BetaWebFetchURLSources](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { client\_tool\_results, server\_tool\_results, user\_input } or null

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.

use\_cache: optional boolean

Whether to use cached content. Set to false to bypass the cache and fetch fresh content. Only set to false when the user explicitly requests fresh content or when fetching rapidly-changing sources.



BetaAdvisorTool20260301 object{ type: "advisor\_20260301", model, name, 7 more }⁠

type: "advisor\_20260301"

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

name: "advisor"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



caching: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Caching for the advisor's own prompt. When set, each advisor call writes a cache entry at the given TTL so subsequent calls in the same conversation read the stable prefix. When omitted, the advisor prompt is not cached.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_tokens: optional number or null

Bounds the advisor's total output (thinking + text) per call. When the advisor hits this cap, the returned advisor\_result or advisor\_redacted\_result block carries stop\_reason='max\_tokens', and a truncation note is appended to the advice text the worker model sees (inside the encrypted blob in redacted mode). When set, the server also emits a remaining-tokens budget block in the advisor's prompt so the advisor self-shapes toward the cap. When omitted, the advisor model's default output cap applies and no budget block is emitted.

minimum1024



max\_uses: optional number or null

Maximum number of times the tool can be used in the API request.

minimum1

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



BetaToolSearchToolBm25\_20251119 object{ type, name, allowed\_callers, 3 more }



type: "tool\_search\_tool\_bm25\_20251119" or "tool\_search\_tool\_bm25"

One of the following:

"tool\_search\_tool\_bm25\_20251119"

"tool\_search\_tool\_bm25"



name: "tool\_search\_tool\_bm25"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



BetaToolSearchToolRegex20251119 object{ type, name, allowed\_callers, 3 more }



type: "tool\_search\_tool\_regex\_20251119" or "tool\_search\_tool\_regex"

One of the following:

"tool\_search\_tool\_regex\_20251119"

"tool\_search\_tool\_regex"



name: "tool\_search\_tool\_regex"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



BetaMCPToolset object{ type: "mcp\_toolset", mcp\_server\_name, cache\_control, 3 more }⁠

Configuration for a group of tools from an MCP server.

Allows configuring enabled status and defer\_loading for all tools
from an MCP server, with optional per-tool overrides.

type: "mcp\_toolset"



mcp\_server\_name: string

Name of the MCP server to configure tools for

minLength1

maxLength255



cache\_control: optional [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



configs: optional map[[BetaMCPToolConfig](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { defer\_loading, enabled }] or null

Configuration overrides for specific tools, keyed by tool name

defer\_loading: optional boolean

enabled: optional boolean



default\_config: optional [BetaMCPToolDefaultConfig](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { defer\_loading, enabled }

Default configuration applied to all tools from this server

defer\_loading: optional boolean

enabled: optional boolean



tools: optional array of [BetaMCPToolParam](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { input\_schema, name, description } or null⁠

The server's tool listing, pinned: when present, the server is not asked for its tools before sampling and exactly these entries, with `default_config` and `configs` applied, are the toolset's tools. Copy it from the `mcp_tool_listing` block of an earlier response.

input\_schema: map[unknown]

The tool's input schema as the MCP server lists it, verbatim.



name: string

The tool's name as the MCP server lists it (not prefixed with the server name).

minLength1

description: optional string or null

The tool's description as the MCP server lists it.



output\_format: optional [BetaJSONOutputFormat](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { type: "json\_schema", schema } or null⁠Deprecated

Deprecated: Use `output_config.format` instead. See [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)

A schema to specify Claude's output format in responses. This parameter will be removed in a future release.

type: "json\_schema"

schema: map[unknown]

The JSON schema of the format



temperature: optional number⁠Deprecated

Amount of randomness injected into the response.

Deprecated. Models released after Claude Opus 4.6 do not support setting temperature. A value of 1.0 will be accepted for backwards compatibility, all other values will be rejected with a 400 error.

Defaults to `1.0`. Ranges from `0.0` to `1.0`. Use `temperature` closer to `0.0` for analytical / multiple choice, and closer to `1.0` for creative and generative tasks.

Note that even with `temperature` of `0.0`, the results will not be fully deterministic.

minimum0

maximum1



top\_k: optional number⁠Deprecated

Only sample from the top K options for each subsequent token.

Deprecated. Models released after Claude Opus 4.6 do not accept top\_k; any value will be rejected with a 400 error.

Used to remove "long tail" low probability responses. [Learn more technical details here](https://towardsdatascience.com/how-to-sample-from-language-models-682bceb97277).

Recommended for advanced use cases only.

minimum0



top\_p: optional number⁠Deprecated

Use nucleus sampling.

Deprecated. Models released after Claude Opus 4.6 do not support setting top\_p. A value >= 0.99 will be accepted for backwards compatibility, all other values will be rejected with a 400 error.

In nucleus sampling, we compute the cumulative distribution over all the options for each subsequent token in decreasing probability order and cut it off once it reaches a particular probability specified by `top_p`.

Recommended for advanced use cases only.

minimum0

maximum1

##### Returns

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

Create a Message Batch

cURL

```
curl https://api.anthropic.com/v1/messages/batches \
    -H 'Content-Type: application/json' \
    -H 'anthropic-version: 2023-06-01' \
    -H 'anthropic-beta: message-batches-2024-09-24' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY" \
    -d '{
          "requests": [
            {
              "custom_id": "my-custom-id-1",
              "params": {
                "max_tokens": 1024,
                "messages": [
                  {
                    "content": "Hello, world",
                    "role": "user"
                  }
                ],
                "model": "claude-opus-5-5"
              }
            }
          ]
        }'
```

Response 200



```
{
  "id": "msgbatch_013Zva2CMHLNnXjNJJKqJ2EF",
  "archived_at": "2024-08-20T18:37:24.100435Z",
  "cancel_initiated_at": "2024-08-20T18:37:24.100435Z",
  "created_at": "2024-08-20T18:37:24.100435Z",
  "ended_at": "2024-08-20T18:37:24.100435Z",
  "expires_at": "2024-08-20T18:37:24.100435Z",
  "processing_status": "in_progress",
  "request_counts": {
    "canceled": 10,
    "errored": 30,
    "expired": 10,
    "processing": 100,
    "succeeded": 50
  },
  "results_url": "https://api.anthropic.com/v1/messages/batches/msgbatch_013Zva2CMHLNnXjNJJKqJ2EF/results",
  "type": "message_batch"
}
```

##### Response examples

Response 200



```
{
  "id": "msgbatch_013Zva2CMHLNnXjNJJKqJ2EF",
  "archived_at": "2024-08-20T18:37:24.100435Z",
  "cancel_initiated_at": "2024-08-20T18:37:24.100435Z",
  "created_at": "2024-08-20T18:37:24.100435Z",
  "ended_at": "2024-08-20T18:37:24.100435Z",
  "expires_at": "2024-08-20T18:37:24.100435Z",
  "processing_status": "in_progress",
  "request_counts": {
    "canceled": 10,
    "errored": 30,
    "expired": 10,
    "processing": 100,
    "succeeded": 50
  },
  "results_url": "https://api.anthropic.com/v1/messages/batches/msgbatch_013Zva2CMHLNnXjNJJKqJ2EF/results",
  "type": "message_batch"
}
```

Create a Message Batch/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fmessages%2Fbatches%2Fcreate+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
