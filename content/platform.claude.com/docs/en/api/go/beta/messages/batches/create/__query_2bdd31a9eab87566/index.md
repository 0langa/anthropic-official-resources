# Create a Message Batch

Send a batch of Message creation requests.

client.Beta.Messages.Batches.New(ctx, params) (\*[BetaMessageBatch](https://platform.claude.com/docs/en/api/go/beta/messages/batches?version=2023-06-01), error)

POST/v1/messages/batches

API versionAPI version: 2023-06-01

StabilityStability: Beta

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/messages/batches/create).

Send a batch of Message creation requests.

The Message Batches API can be used to process multiple Messages API requests at once. Once a Message Batch is created, it begins processing immediately. Batches can take up to 24 hours to complete.

Learn more about the Message Batches API in our [user guide](https://platform.claude.com/docs/en/build-with-claude/batch-processing)

##### Parameters



params BetaMessageBatchNewParams



Requests []BetaMessageBatchNewParamsRequest

List of requests for prompt completion. Each is an individual request to create a Message.

minItems1

maxItems100000



CustomID string

Developer-provided ID created for each request in a Message Batch. Useful for matching results to requests, as results may be given out of request order.

Must be unique for each request within the Message Batch.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]{1,64}$



Params BetaMessageBatchNewParamsRequestParams

Messages API creation parameters for the individual request.

See the [Messages API reference](https://platform.claude.com/docs/en/api/messages?version=2023-06-01) for full documentation on available parameters.



MaxTokens int64

The maximum number of tokens to generate before stopping.

Note that our models may stop *before* reaching this maximum. This parameter only specifies the absolute maximum number of tokens to generate.

Set to `0` to populate the [prompt cache](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) without generating a response.

Different models have different maximum values for this parameter. See [models](https://platform.claude.com/docs/en/about-claude/models/overview) for details.

minimum0



Messages [][BetaMessageParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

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

Content [][BetaContentBlockParamUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



[][BetaContentBlockParamUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



type BetaTextBlockParam struct { Type: "text"; Text; CacheControl; Citations }

Type Text



Text string

minLength1



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Citations [][BetaTextCitationParamUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

One of the following:



type BetaCitationCharLocationParam struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type CharLocation

CitedText string



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500

EndCharIndex int64



StartCharIndex int64

minimum0



type BetaCitationPageLocationParam struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type PageLocation

CitedText string



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500

EndPageNumber int64



StartPageNumber int64

minimum1



type BetaCitationContentBlockLocationParam struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type ContentBlockLocation



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0



type BetaCitationWebSearchResultLocationParam struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }

Type WebSearchResultLocation

CitedText string

EncryptedIndex string



Title string

minLength1

maxLength512



URL string

minLength1



type BetaCitationSearchResultLocationParam struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }

Type SearchResultLocation



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



SearchResultIndex int64

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

Source string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0

Title string



type BetaImageBlockParam struct { Type: "image"; Source; CacheControl; Transformations }

Type Image



Source BetaImageBlockParamSourceUnion

One of the following:



type BetaBase64ImageSourceParam struct { Type: "base64"; Data; MediaType }

Type Base64



Data string

formatbyte



MediaType BetaBase64ImageSourceMediaType

One of the following:

const BetaBase64ImageSourceMediaTypeImageJPEG BetaBase64ImageSourceMediaType = "image/jpeg"

const BetaBase64ImageSourceMediaTypeImagePNG BetaBase64ImageSourceMediaType = "image/png"

const BetaBase64ImageSourceMediaTypeImageGIF BetaBase64ImageSourceMediaType = "image/gif"

const BetaBase64ImageSourceMediaTypeImageWebP BetaBase64ImageSourceMediaType = "image/webp"



type BetaURLImageSourceParam struct { Type: "url"; URL }

Type URL

URL string



type BetaFileImageSourceParam struct { Type: "file"; FileID }

Type File

FileID string



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Transformations [BetaImageTransformationsParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



OversizedImage BetaImageTransformationsParamOversizedImage Optional

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

const BetaImageTransformationsParamOversizedImageDownsize BetaImageTransformationsParamOversizedImage = "downsize"

const BetaImageTransformationsParamOversizedImageError BetaImageTransformationsParamOversizedImage = "error"



type BetaRequestDocumentBlockParam struct { Type: "document"; Source; CacheControl; /\* 3 more \*/ }

Type Document



Source BetaRequestDocumentBlockSourceUnionParam

One of the following:



type BetaBase64PDFSource struct { Type: "base64"; Data; MediaType }

Type Base64



Data string

formatbyte

MediaType ApplicationPDF



type BetaPlainTextSource struct { Type: "text"; Data; MediaType }

Type Text

Data string

MediaType TextPlain



type BetaContentBlockSourceParam struct { Type: "content"; Content }

Type Content



Content BetaContentBlockSourceContentUnionParam

One of the following:

string



[][BetaContentBlockSourceContentUnionParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



type BetaTextBlockParam struct { Type: "text"; Text; CacheControl; Citations }



type BetaImageBlockParam struct { Type: "image"; Source; CacheControl; Transformations }



type BetaURLPDFSourceParam struct { Type: "url"; URL }

Type URL

URL string



type BetaFileDocumentSourceParam struct { Type: "file"; FileID }

Type File

FileID string



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Citations [BetaCitationsConfigParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Enabled bool Optional



Context string Optional

minLength1



Title string Optional

minLength1

maxLength500



type BetaSearchResultBlockParam struct { Type: "search\_result"; Content; Source; /\* 3 more \*/ }

Type SearchResult



Content [][BetaTextBlockParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type Text



Text string

minLength1



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Citations [][BetaTextCitationParamUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

One of the following:



type BetaCitationCharLocationParam struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type CharLocation

CitedText string



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500

EndCharIndex int64



StartCharIndex int64

minimum0



type BetaCitationPageLocationParam struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type PageLocation

CitedText string



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500

EndPageNumber int64



StartPageNumber int64

minimum1



type BetaCitationContentBlockLocationParam struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type ContentBlockLocation



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0



type BetaCitationWebSearchResultLocationParam struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }

Type WebSearchResultLocation

CitedText string

EncryptedIndex string



Title string

minLength1

maxLength512



URL string

minLength1



type BetaCitationSearchResultLocationParam struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }

Type SearchResultLocation



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



SearchResultIndex int64

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

Source string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0

Title string

Source string

Title string



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Citations [BetaCitationsConfigParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Enabled bool Optional



type BetaThinkingBlockParam struct { Type: "thinking"; Signature; Thinking }

Type Thinking



Signature string

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

Thinking string

The `thinking` text of this block as returned by the API.



type BetaRedactedThinkingBlockParam struct { Type: "redacted\_thinking"; Data }

Type RedactedThinking

Data string

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



type BetaToolUseBlockParam struct { Type: "tool\_use"; ID; Input; /\* 4 more \*/ }

Type ToolUse



ID string

pattern^[a-zA-Z0-9\_-]+$

Input map[string]any



Name string

minLength1

maxLength200



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Caller BetaToolUseBlockParamCallerUnion Optional

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ToolsetName string Optional

For a toolset member tool\_use, the toolset family this member belongs to.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



type BetaToolResultBlockParam struct { Type: "tool\_result"; ToolUseID; CacheControl; /\* 3 more \*/ }

Type ToolResult



ToolUseID string

pattern^[a-zA-Z0-9\_-]+$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Content []BetaToolResultBlockParamContentUnion Optional

One of the following:



[]BetaToolResultBlockParamContentUnion

One of the following:



type BetaTextBlockParam struct { Type: "text"; Text; CacheControl; Citations }



type BetaImageBlockParam struct { Type: "image"; Source; CacheControl; Transformations }



type BetaSearchResultBlockParam struct { Type: "search\_result"; Content; Source; /\* 3 more \*/ }



type BetaRequestDocumentBlockParam struct { Type: "document"; Source; CacheControl; /\* 3 more \*/ }



type BetaToolReferenceBlockParam struct { Type: "tool\_reference"; ToolName; CacheControl }

Tool reference block that can be included in tool\_result content.

Type ToolReference



ToolName string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaBrowserStateBlockParam struct { Type: "browser\_state"; Tabs; CacheControl; StateChanges }

The caller's browser state after a browser toolset member call —
the full inventory of open tabs, which tab is active, and any side
effects (tabs opened, download state changes) the call produced.

At most one per `tool_result`, only on a non-error result answering a
browser toolset member `tool_use`. The server renders the
model-visible text from it; the model never sees the raw fields.

IsError bool Optional



ToolsetName string Optional

For a toolset member tool\_result, the toolset family of the paired tool\_use.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



type BetaServerToolUseBlockParam struct { Type: "server\_tool\_use"; ID; Input; /\* 3 more \*/ }

Type ServerToolUse



ID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

Input map[string]any



Name BetaServerToolUseBlockParamName

One of the following:

const BetaServerToolUseBlockParamNameAdvisor BetaServerToolUseBlockParamName = "advisor"⁠

const BetaServerToolUseBlockParamNameWebSearch BetaServerToolUseBlockParamName = "web\_search"

const BetaServerToolUseBlockParamNameWebFetch BetaServerToolUseBlockParamName = "web\_fetch"

const BetaServerToolUseBlockParamNameCodeExecution BetaServerToolUseBlockParamName = "code\_execution"

const BetaServerToolUseBlockParamNameBashCodeExecution BetaServerToolUseBlockParamName = "bash\_code\_execution"

const BetaServerToolUseBlockParamNameTextEditorCodeExecution BetaServerToolUseBlockParamName = "text\_editor\_code\_execution"

const BetaServerToolUseBlockParamNameToolSearchToolRegex BetaServerToolUseBlockParamName = "tool\_search\_tool\_regex"

const BetaServerToolUseBlockParamNameToolSearchToolBm25 BetaServerToolUseBlockParamName = "tool\_search\_tool\_bm25"



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Caller BetaServerToolUseBlockParamCallerUnion Optional

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaWebSearchToolResultBlockParam struct { Type: "web\_search\_tool\_result"; Content; ToolUseID; /\* 2 more \*/ }

Type WebSearchToolResult



Content [BetaWebSearchToolResultBlockParamContentUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Caller BetaWebSearchToolResultBlockParamCallerUnion Optional

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaWebFetchToolResultBlockParam struct { Type: "web\_fetch\_tool\_result"; Content; ToolUseID; /\* 2 more \*/ }

Type WebFetchToolResult



Content BetaWebFetchToolResultBlockParamContentUnion

One of the following:



type BetaWebFetchToolResultErrorBlockParam struct { Type: "web\_fetch\_tool\_result\_error"; ErrorCode }



type BetaWebFetchBlockParam struct { Type: "web\_fetch\_result"; Content; URL; RetrievedAt }

Type WebFetchResult



Content [BetaRequestDocumentBlockParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

URL string

Fetched content URL

RetrievedAt string Optional

ISO 8601 timestamp when the content was retrieved



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Caller BetaWebFetchToolResultBlockParamCallerUnion Optional

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaAdvisorToolResultBlockParam struct { Type: "advisor\_tool\_result"; Content; ToolUseID; CacheControl }⁠

Type AdvisorToolResult



Content BetaAdvisorToolResultBlockParamContentUnion

One of the following:



type BetaAdvisorToolResultErrorParam struct { Type: "advisor\_tool\_result\_error"; ErrorCode }

Type AdvisorToolResultError



ErrorCode BetaAdvisorToolResultErrorParamErrorCode

One of the following:

const BetaAdvisorToolResultErrorParamErrorCodeMaxUsesExceeded BetaAdvisorToolResultErrorParamErrorCode = "max\_uses\_exceeded"

const BetaAdvisorToolResultErrorParamErrorCodePromptTooLong BetaAdvisorToolResultErrorParamErrorCode = "prompt\_too\_long"

const BetaAdvisorToolResultErrorParamErrorCodeTooManyRequests BetaAdvisorToolResultErrorParamErrorCode = "too\_many\_requests"

const BetaAdvisorToolResultErrorParamErrorCodeOverloaded BetaAdvisorToolResultErrorParamErrorCode = "overloaded"

const BetaAdvisorToolResultErrorParamErrorCodeUnavailable BetaAdvisorToolResultErrorParamErrorCode = "unavailable"

const BetaAdvisorToolResultErrorParamErrorCodeExecutionTimeExceeded BetaAdvisorToolResultErrorParamErrorCode = "execution\_time\_exceeded"

const BetaAdvisorToolResultErrorParamErrorCodeModelNotFound BetaAdvisorToolResultErrorParamErrorCode = "model\_not\_found"



type BetaAdvisorResultBlockParam struct { Type: "advisor\_result"; Text; StopReason }

Type AdvisorResult

Text string

StopReason string Optional



type BetaAdvisorRedactedResultBlockParam struct { Type: "advisor\_redacted\_result"; EncryptedContent; StopReason }

Type AdvisorRedactedResult

EncryptedContent string

Opaque blob produced by a prior response; must be round-tripped verbatim.

StopReason string Optional



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaCodeExecutionToolResultBlockParam struct { Type: "code\_execution\_tool\_result"; Content; ToolUseID; CacheControl }

Type CodeExecutionToolResult



Content [BetaCodeExecutionToolResultBlockParamContentUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



type BetaCodeExecutionToolResultErrorParam struct { Type: "code\_execution\_tool\_result\_error"; ErrorCode }

Type CodeExecutionToolResultError



ErrorCode [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:

const BetaCodeExecutionToolResultErrorCodeInvalidToolInput [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "invalid\_tool\_input"

const BetaCodeExecutionToolResultErrorCodeUnavailable [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "unavailable"

const BetaCodeExecutionToolResultErrorCodeTooManyRequests [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "too\_many\_requests"

const BetaCodeExecutionToolResultErrorCodeExecutionTimeExceeded [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "execution\_time\_exceeded"



type BetaCodeExecutionResultBlockParam struct { Type: "code\_execution\_result"; Content; ReturnCode; /\* 2 more \*/ }

Type CodeExecutionResult



Content [][BetaCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type CodeExecutionOutput

FileID string

ReturnCode int64

Stderr string

Stdout string



type BetaEncryptedCodeExecutionResultBlockParam struct { Type: "encrypted\_code\_execution\_result"; Content; EncryptedStdout; /\* 2 more \*/ }

Code execution result with encrypted stdout for PFC + web\_search results.

Type EncryptedCodeExecutionResult



Content [][BetaCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type CodeExecutionOutput

FileID string

EncryptedStdout string

ReturnCode int64

Stderr string



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaBashCodeExecutionToolResultBlockParam struct { Type: "bash\_code\_execution\_tool\_result"; Content; ToolUseID; CacheControl }

Type BashCodeExecutionToolResult



Content BetaBashCodeExecutionToolResultBlockParamContentUnion

One of the following:



type BetaBashCodeExecutionToolResultErrorParam struct { Type: "bash\_code\_execution\_tool\_result\_error"; ErrorCode }

Type BashCodeExecutionToolResultError



ErrorCode BetaBashCodeExecutionToolResultErrorParamErrorCode

One of the following:

const BetaBashCodeExecutionToolResultErrorParamErrorCodeInvalidToolInput BetaBashCodeExecutionToolResultErrorParamErrorCode = "invalid\_tool\_input"

const BetaBashCodeExecutionToolResultErrorParamErrorCodeUnavailable BetaBashCodeExecutionToolResultErrorParamErrorCode = "unavailable"

const BetaBashCodeExecutionToolResultErrorParamErrorCodeTooManyRequests BetaBashCodeExecutionToolResultErrorParamErrorCode = "too\_many\_requests"

const BetaBashCodeExecutionToolResultErrorParamErrorCodeExecutionTimeExceeded BetaBashCodeExecutionToolResultErrorParamErrorCode = "execution\_time\_exceeded"

const BetaBashCodeExecutionToolResultErrorParamErrorCodeOutputFileTooLarge BetaBashCodeExecutionToolResultErrorParamErrorCode = "output\_file\_too\_large"



type BetaBashCodeExecutionResultBlockParam struct { Type: "bash\_code\_execution\_result"; Content; ReturnCode; /\* 2 more \*/ }

Type BashCodeExecutionResult



Content [][BetaBashCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type BashCodeExecutionOutput

FileID string

ReturnCode int64

Stderr string

Stdout string



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaTextEditorCodeExecutionToolResultBlockParam struct { Type: "text\_editor\_code\_execution\_tool\_result"; Content; ToolUseID; CacheControl }

Type TextEditorCodeExecutionToolResult



Content BetaTextEditorCodeExecutionToolResultBlockParamContentUnion

One of the following:



type BetaTextEditorCodeExecutionToolResultErrorParam struct { Type: "text\_editor\_code\_execution\_tool\_result\_error"; ErrorCode; ErrorMessage }

Type TextEditorCodeExecutionToolResultError



ErrorCode BetaTextEditorCodeExecutionToolResultErrorParamErrorCode

One of the following:

const BetaTextEditorCodeExecutionToolResultErrorParamErrorCodeInvalidToolInput BetaTextEditorCodeExecutionToolResultErrorParamErrorCode = "invalid\_tool\_input"

const BetaTextEditorCodeExecutionToolResultErrorParamErrorCodeUnavailable BetaTextEditorCodeExecutionToolResultErrorParamErrorCode = "unavailable"

const BetaTextEditorCodeExecutionToolResultErrorParamErrorCodeTooManyRequests BetaTextEditorCodeExecutionToolResultErrorParamErrorCode = "too\_many\_requests"

const BetaTextEditorCodeExecutionToolResultErrorParamErrorCodeExecutionTimeExceeded BetaTextEditorCodeExecutionToolResultErrorParamErrorCode = "execution\_time\_exceeded"

const BetaTextEditorCodeExecutionToolResultErrorParamErrorCodeFileNotFound BetaTextEditorCodeExecutionToolResultErrorParamErrorCode = "file\_not\_found"

ErrorMessage string Optional



type BetaTextEditorCodeExecutionViewResultBlockParam struct { Type: "text\_editor\_code\_execution\_view\_result"; Content; FileType; /\* 3 more \*/ }

Type TextEditorCodeExecutionViewResult

Content string



FileType BetaTextEditorCodeExecutionViewResultBlockParamFileType

One of the following:

const BetaTextEditorCodeExecutionViewResultBlockParamFileTypeText BetaTextEditorCodeExecutionViewResultBlockParamFileType = "text"

const BetaTextEditorCodeExecutionViewResultBlockParamFileTypeImage BetaTextEditorCodeExecutionViewResultBlockParamFileType = "image"

const BetaTextEditorCodeExecutionViewResultBlockParamFileTypePDF BetaTextEditorCodeExecutionViewResultBlockParamFileType = "pdf"

NumLines int64 Optional

StartLine int64 Optional

TotalLines int64 Optional



type BetaTextEditorCodeExecutionCreateResultBlockParam struct { Type: "text\_editor\_code\_execution\_create\_result"; IsFileUpdate }

Type TextEditorCodeExecutionCreateResult

IsFileUpdate bool



type BetaTextEditorCodeExecutionStrReplaceResultBlockParam struct { Type: "text\_editor\_code\_execution\_str\_replace\_result"; Lines; NewLines; /\* 3 more \*/ }

Type TextEditorCodeExecutionStrReplaceResult

Lines []string Optional

NewLines int64 Optional

NewStart int64 Optional

OldLines int64 Optional

OldStart int64 Optional



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaToolSearchToolResultBlockParam struct { Type: "tool\_search\_tool\_result"; Content; ToolUseID; CacheControl }

Type ToolSearchToolResult



Content BetaToolSearchToolResultBlockParamContentUnion

One of the following:



type BetaToolSearchToolResultErrorParam struct { Type: "tool\_search\_tool\_result\_error"; ErrorCode; ErrorMessage }

Type ToolSearchToolResultError



ErrorCode BetaToolSearchToolResultErrorParamErrorCode

One of the following:

const BetaToolSearchToolResultErrorParamErrorCodeInvalidToolInput BetaToolSearchToolResultErrorParamErrorCode = "invalid\_tool\_input"

const BetaToolSearchToolResultErrorParamErrorCodeUnavailable BetaToolSearchToolResultErrorParamErrorCode = "unavailable"

const BetaToolSearchToolResultErrorParamErrorCodeTooManyRequests BetaToolSearchToolResultErrorParamErrorCode = "too\_many\_requests"

const BetaToolSearchToolResultErrorParamErrorCodeExecutionTimeExceeded BetaToolSearchToolResultErrorParamErrorCode = "execution\_time\_exceeded"

ErrorMessage string Optional



type BetaToolSearchToolSearchResultBlockParam struct { Type: "tool\_search\_tool\_search\_result"; ToolReferences }

Type ToolSearchToolSearchResult



ToolReferences [][BetaToolReferenceBlockParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type ToolReference



ToolName string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaMCPToolUseBlockParam struct { Type: "mcp\_tool\_use"; ID; Input; /\* 3 more \*/ }⁠

Type MCPToolUse



ID string

pattern^[a-zA-Z0-9\_-]+$

Input map[string]any

Name string

ServerName string

The name of the MCP server



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaRequestMCPToolResultBlockParam struct { Type: "mcp\_tool\_result"; ToolUseID; CacheControl; /\* 2 more \*/ }⁠

Type MCPToolResult



ToolUseID string

pattern^[a-zA-Z0-9\_-]+$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Content BetaRequestMCPToolResultBlockParamContentUnion Optional

One of the following:

string



[][BetaTextBlockParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type Text



Text string

minLength1



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Citations [][BetaTextCitationParamUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

One of the following:



type BetaCitationCharLocationParam struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type CharLocation

CitedText string



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500

EndCharIndex int64



StartCharIndex int64

minimum0



type BetaCitationPageLocationParam struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type PageLocation

CitedText string



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500

EndPageNumber int64



StartPageNumber int64

minimum1



type BetaCitationContentBlockLocationParam struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type ContentBlockLocation



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0



type BetaCitationWebSearchResultLocationParam struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }

Type WebSearchResultLocation

CitedText string

EncryptedIndex string



Title string

minLength1

maxLength512



URL string

minLength1



type BetaCitationSearchResultLocationParam struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }

Type SearchResultLocation



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



SearchResultIndex int64

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

Source string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0

Title string

IsError bool Optional



type BetaContainerUploadBlockParam struct { Type: "container\_upload"; FileID; CacheControl }

A content block that represents a file to be uploaded to the container
Files uploaded via this block will be available in the container's input directory.

Type ContainerUpload

FileID string



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaCompactionBlockParam struct { Type: "compaction"; CacheControl; Content; /\* 3 more \*/ }⁠

A compaction block containing summary of previous context.

Users should round-trip these blocks from responses to subsequent requests
to maintain context across compaction boundaries.

When content is None, the block represents a failed compaction. The server
treats these as no-ops. Empty string content is not allowed.

Type Compaction



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

Content string Optional

Summary of previously compacted content, or null if compaction failed

EncryptedContent string Optional

Opaque metadata from prior compaction, to be round-tripped verbatim

Signature string Optional

The block's signature as returned, to be sent back verbatim



ToolChanges []BetaCompactionBlockParamToolChangeUnion Optional

The tool changes of the compacted range, as the server returned them on this block: the `tool_addition` and `tool_removal` entries that take the request's `tools` to the tool set in effect at the end of the range. Send them back unchanged with the block.

One of the following:



type BetaRequestToolAdditionBlockParam struct { Type: "tool\_addition"; Tool; CacheControl }

Mid-conversation directive to make a tool available.

`tool` is a reference to a tool (or MCP toolset) declared in the
request's `tools`. Under the `inline-tools-2026-09-15` beta it may
instead be a reference to a tool defined earlier in `messages`, or a
`tool_definition` object that carries an inline tool definition in
`definition` (the same object a `tools` entry holds). An `mcp_toolset`
definition also requires the `mcp-client-2026-09-15` beta. The tool is
offered to the model from this point in the conversation onward.



type BetaRequestToolRemovalBlockParam struct { Type: "tool\_removal"; Tool; CacheControl }

Mid-conversation directive to withdraw a tool.

`tool` references a tool (or MCP toolset) by name: one declared in the
request's `tools` or defined earlier in `messages`. It is no longer
offered to the model from this point in the conversation onward.



type BetaRequestToolAdditionBlockParam struct { Type: "tool\_addition"; Tool; CacheControl }⁠

Mid-conversation directive to make a tool available.

`tool` is a reference to a tool (or MCP toolset) declared in the
request's `tools`. Under the `inline-tools-2026-09-15` beta it may
instead be a reference to a tool defined earlier in `messages`, or a
`tool_definition` object that carries an inline tool definition in
`definition` (the same object a `tools` entry holds). An `mcp_toolset`
definition also requires the `mcp-client-2026-09-15` beta. The tool is
offered to the model from this point in the conversation onward.

Type ToolAddition



Tool BetaRequestToolAdditionBlockToolUnionParam

One of the following:



type BetaToolChangeToolReferenceParam struct { Type: "tool\_reference"; Name }

Reference to a single tool, by the name the model uses to call it: a
tool declared in `tools` or defined by an earlier `tool_addition`
block. Does not accept the composed `{server}_{name}` form the server
assigns to MCP-resolved tools; use `mcp_tool_reference` or
`mcp_toolset_reference` for those.

Type ToolReference



Name string

pattern^[a-zA-Z0-9\_-]{1,128}$



type BetaToolChangeMCPToolReferenceParam struct { Type: "mcp\_tool\_reference"; Name; ServerName }⁠

Reference to a single MCP tool by its server and remote name; the
same `server_name`/`name` pair `mcp_tool_use` carries.

Type MCPToolReference

Name string

ServerName string



type BetaToolChangeMCPToolsetReferenceParam struct { Type: "mcp\_toolset\_reference"; ServerName }⁠

Reference to every tool in the named MCP server's toolset.

Type MCPToolsetReference

ServerName string



type BetaToolChangeToolDefinitionParam struct { Type: "tool\_definition"; Definition }⁠

A tool defined by value: `definition` is a `tools` entry (any kind
`tools` accepts, an MCP toolset included). An `mcp_toolset` given here
also requires the `mcp-client-2026-09-15` beta.

Type ToolDefinition



Definition [BetaToolUnionParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaRequestToolRemovalBlockParam struct { Type: "tool\_removal"; Tool; CacheControl }⁠

Mid-conversation directive to withdraw a tool.

`tool` references a tool (or MCP toolset) by name: one declared in the
request's `tools` or defined earlier in `messages`. It is no longer
offered to the model from this point in the conversation onward.

Type ToolRemoval



Tool BetaRequestToolRemovalBlockToolUnionParam

One of the following:



type BetaToolChangeToolReferenceParam struct { Type: "tool\_reference"; Name }

Reference to a single tool, by the name the model uses to call it: a
tool declared in `tools` or defined by an earlier `tool_addition`
block. Does not accept the composed `{server}_{name}` form the server
assigns to MCP-resolved tools; use `mcp_tool_reference` or
`mcp_toolset_reference` for those.

Type ToolReference



Name string

pattern^[a-zA-Z0-9\_-]{1,128}$



type BetaToolChangeMCPToolReferenceParam struct { Type: "mcp\_tool\_reference"; Name; ServerName }⁠

Reference to a single MCP tool by its server and remote name; the
same `server_name`/`name` pair `mcp_tool_use` carries.

Type MCPToolReference

Name string

ServerName string



type BetaToolChangeMCPToolsetReferenceParam struct { Type: "mcp\_toolset\_reference"; ServerName }⁠

Reference to every tool in the named MCP server's toolset.

Type MCPToolsetReference

ServerName string



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaMCPToolListingBlockParam struct { Type: "mcp\_tool\_listing"; MCPServerName; Tools }⁠

The tool listing an MCP server returned while an earlier response was
produced, as that response carried it. Send the assistant message back
unchanged, this block included, and the server uses this listing for the
matching `mcp_toolset` instead of asking the MCP server again.

Type MCPToolListing



MCPServerName string

The name of the MCP server this listing came from, as `mcp_servers` declares it.

minLength1

maxLength255



Tools [][BetaMCPToolParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

The server's tools, exactly as the response listed them.

InputSchema map[string]any

The tool's input schema as the MCP server lists it, verbatim.



Name string

The tool's name as the MCP server lists it (not prefixed with the server name).

minLength1

Description string Optional

The tool's description as the MCP server lists it.



type BetaFallbackBlockParam struct { Type: "fallback"; From; To; Trigger }⁠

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

Type Fallback



From [BetaFallbackInfoParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Identifies one hop of a fallback transition.



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:

const ModelClaudeHaiku5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-5-5"

Fastest model for high-volume, real-time tasks

const ModelClaudeSonnet5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-5-5"

Efficient model for coding and agents

const ModelClaudeFable5\_1 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-fable-5-1"

Frontier intelligence for ambitious tasks across coding, scientific discovery, and enterprise workflows

const ModelClaudeOpus5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-5-5"

Powerful intelligence for coding, knowledge work, and long-running agents

const ModelClaudeMythos5\_1 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-5-1"

Our most capable model for cybersecurity and biology research, available through trusted access programs

const ModelClaudeSonnet5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-5"

Efficient model for coding and agents

const ModelClaudeFable5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-fable-5"

Next generation of intelligence for the hardest knowledge work and coding problems

const ModelClaudeMythos5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-5"

Most capable model for cybersecurity and biology research

const ModelClaudeOpus5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-5"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_8 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-8"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_7 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-7"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_6 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-6"

Powerful intelligence for long-running agents and coding

const ModelClaudeSonnet4\_6 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-6"

Best combination of speed and intelligence

const ModelClaudeHaiku4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-4-5"

const ModelClaudeHaiku4\_5\_20251001 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-4-5-20251001"

const ModelClaudeOpus4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-5"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_5\_20251101 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-5-20251101"

Powerful intelligence for long-running agents and coding



const ModelClaudeMythosPreview [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-preview"⁠Deprecated

New class of intelligence, strongest in coding and cybersecurity

Will reach end-of-life on June 30, 2026. Please migrate to claude-mythos-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



const ModelClaudeSonnet4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-5"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



const ModelClaudeSonnet4\_5\_20250929 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-5-20250929"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



To [BetaFallbackInfoParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Identifies one hop of a fallback transition.



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:

const ModelClaudeHaiku5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-5-5"

Fastest model for high-volume, real-time tasks

const ModelClaudeSonnet5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-5-5"

Efficient model for coding and agents

const ModelClaudeFable5\_1 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-fable-5-1"

Frontier intelligence for ambitious tasks across coding, scientific discovery, and enterprise workflows

const ModelClaudeOpus5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-5-5"

Powerful intelligence for coding, knowledge work, and long-running agents

const ModelClaudeMythos5\_1 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-5-1"

Our most capable model for cybersecurity and biology research, available through trusted access programs

const ModelClaudeSonnet5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-5"

Efficient model for coding and agents

const ModelClaudeFable5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-fable-5"

Next generation of intelligence for the hardest knowledge work and coding problems

const ModelClaudeMythos5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-5"

Most capable model for cybersecurity and biology research

const ModelClaudeOpus5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-5"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_8 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-8"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_7 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-7"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_6 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-6"

Powerful intelligence for long-running agents and coding

const ModelClaudeSonnet4\_6 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-6"

Best combination of speed and intelligence

const ModelClaudeHaiku4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-4-5"

const ModelClaudeHaiku4\_5\_20251001 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-4-5-20251001"

const ModelClaudeOpus4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-5"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_5\_20251101 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-5-20251101"

Powerful intelligence for long-running agents and coding



const ModelClaudeMythosPreview [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-preview"⁠Deprecated

New class of intelligence, strongest in coding and cybersecurity

Will reach end-of-life on June 30, 2026. Please migrate to claude-mythos-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



const ModelClaudeSonnet4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-5"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



const ModelClaudeSonnet4\_5\_20250929 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-5-20250929"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.

Trigger any Optional

The response block's `trigger`, echoed verbatim. Accepted and ignored by the server; any object or `null` is allowed.



Role BetaMessageParamRole

One of the following:

const BetaMessageParamRoleUser BetaMessageParamRole = "user"

const BetaMessageParamRoleAssistant BetaMessageParamRole = "assistant"

const BetaMessageParamRoleSystem BetaMessageParamRole = "system"



ClearAt BetaMessageParamClearAt Optional

How long this system message's text stays in front of the model. `"never"` (the default) renders it on every request that includes it. `"next_user_message"` renders it only for the user turn it follows: once a later `role: "user"` message exists in `messages` the message stays in the array (send it unchanged) but is no longer shown to the model. Only permitted on `role: "system"` messages.

One of the following:

const BetaMessageParamClearAtNextUserMessage BetaMessageParamClearAt = "next\_user\_message"

const BetaMessageParamClearAtNever BetaMessageParamClearAt = "never"



OutputConfig [BetaSystemMessageOutputConfigParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Per-message output configuration on a role:"system" input message.

Fields here apply per-turn; `format` remains top-level only. An
empty `{}` is accepted on a message that carries content; a message
with neither content nor output\_config fields is rejected.



Effort BetaSystemMessageOutputConfigEffort Optional

How much effort the model should put into its response. Higher effort levels may result in more thorough analysis but take longer.

Valid values are `low`, `medium`, `high`, `xhigh`, or `max`.

One of the following:

const BetaSystemMessageOutputConfigEffortLow BetaSystemMessageOutputConfigEffort = "low"

const BetaSystemMessageOutputConfigEffortMedium BetaSystemMessageOutputConfigEffort = "medium"

const BetaSystemMessageOutputConfigEffortHigh BetaSystemMessageOutputConfigEffort = "high"

const BetaSystemMessageOutputConfigEffortXhigh BetaSystemMessageOutputConfigEffort = "xhigh"

const BetaSystemMessageOutputConfigEffortMax BetaSystemMessageOutputConfigEffort = "max"



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:

const ModelClaudeHaiku5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-5-5"

Fastest model for high-volume, real-time tasks

const ModelClaudeSonnet5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-5-5"

Efficient model for coding and agents

const ModelClaudeFable5\_1 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-fable-5-1"

Frontier intelligence for ambitious tasks across coding, scientific discovery, and enterprise workflows

const ModelClaudeOpus5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-5-5"

Powerful intelligence for coding, knowledge work, and long-running agents

const ModelClaudeMythos5\_1 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-5-1"

Our most capable model for cybersecurity and biology research, available through trusted access programs

const ModelClaudeSonnet5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-5"

Efficient model for coding and agents

const ModelClaudeFable5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-fable-5"

Next generation of intelligence for the hardest knowledge work and coding problems

const ModelClaudeMythos5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-5"

Most capable model for cybersecurity and biology research

const ModelClaudeOpus5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-5"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_8 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-8"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_7 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-7"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_6 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-6"

Powerful intelligence for long-running agents and coding

const ModelClaudeSonnet4\_6 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-6"

Best combination of speed and intelligence

const ModelClaudeHaiku4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-4-5"

const ModelClaudeHaiku4\_5\_20251001 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-4-5-20251001"

const ModelClaudeOpus4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-5"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_5\_20251101 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-5-20251101"

Powerful intelligence for long-running agents and coding



const ModelClaudeMythosPreview [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-preview"⁠Deprecated

New class of intelligence, strongest in coding and cybersecurity

Will reach end-of-life on June 30, 2026. Please migrate to claude-mythos-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



const ModelClaudeSonnet4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-5"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



const ModelClaudeSonnet4\_5\_20250929 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-5-20250929"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Top-level cache control automatically applies a cache\_control marker to the last cacheable block in the request.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Compaction [BetaCompactionConfigParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Compaction configuration.

When set on `POST /v1/messages`, the request is a compaction request: the conversation in `messages` is summarized and the response holds only the resulting `compaction` block (`stop_reason` `"compaction"`), which later requests send first in `messages` in place of the messages it summarizes. `POST /v1/messages/count_tokens` accepts this parameter and ignores it: the count it returns is for the conversation in `messages` as sent. Cannot be combined with `context_management`.

Type Summarize



Instructions string Optional

Replaces the server's default summarization prompt for this request. An empty or whitespace-only value counts as absent.

maxLength16384



Container BetaMessageBatchNewParamsRequestParamsContainerUnion Optional

Container identifier for reuse across requests.

One of the following:



type BetaContainerParams struct { ID; Skills }

Container parameters with skills to be loaded.

ID string Optional

Container id



Skills [][BetaSkillParams](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

List of skills to load in the container

maxItems20



Type BetaSkillParamsType

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

const BetaSkillParamsTypeAnthropic BetaSkillParamsType = "anthropic"

const BetaSkillParamsTypeCustom BetaSkillParamsType = "custom"



SkillID string

Skill ID

minLength1

maxLength64



Version string Optional

Skill version or 'latest' for most recent version

minLength1

maxLength64

string



ContextManagement [BetaContextManagementConfigParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Context management configuration.

This allows you to control how Claude manages context across multiple requests, such as whether to clear function results or not.



Edits []BetaContextManagementConfigEditUnionParam Optional

List of context management edits to apply

One of the following:



type BetaClearToolUses20250919EditParam struct { Type: "clear\_tool\_uses\_20250919"; ClearAtLeast; ClearToolInputs; /\* 3 more \*/ }



type BetaClearThinking20251015EditParam struct { Type: "clear\_thinking\_20251015"; Keep }⁠

Type ClearThinking20251015



Keep BetaClearThinking20251015EditKeepUnionParam Optional

Number of most recent assistant turns to keep thinking blocks for. Older turns will have their thinking blocks removed.

One of the following:



type BetaThinkingTurnsParam struct { Type: "thinking\_turns"; Value }

Type ThinkingTurns



Value int64

minimum1



type BetaAllThinkingTurnsParam struct { Type: "all" }

Type All

All



type BetaCompact20260112EditParam struct { Type: "compact\_20260112"; Instructions; PauseAfterCompaction; Trigger }⁠

Automatically compact older context when reaching the configured trigger threshold.

Type Compact20260112

Instructions string Optional

Additional instructions for summarization.

PauseAfterCompaction bool Optional

Whether to pause after compaction and return the compaction block to the user.



Trigger [BetaInputTokensTriggerParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

When to trigger compaction. Defaults to 150000 input tokens.

Type InputTokens



Value int64

minimum1



Diagnostics [BetaDiagnosticsParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Request-level diagnostics. Supply `previous_message_id` to have the response include `diagnostics.cache_miss_reason` explaining any prompt-cache divergence from that prior request.



PreviousMessageID string Optional

The `id` (`msg_...`) from this client's previous /v1/messages response. The server compares that request's prompt fingerprint against this one and returns `diagnostics.cache_miss_reason` when the prompt-cache prefix could not be reused. Pass `null` on the first turn to opt in without a prior message to compare.

maxLength256



FallbackCreditToken BetaMessageBatchNewParamsRequestParamsFallbackCreditTokenUnion Optional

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

type BetaFallbackCreditTokenParam struct { Token; Mode }

Object form of `fallback_credit_token`: the token plus a redemption
mode.

Requires `anthropic-beta: fallback-credit-2026-07-01`; without that
header the field accepts the bare string only. The bare string and the
mode-less object are equivalent (both select `strict`), so wrapping
an existing token changes nothing by itself.



Token string

The opaque `fallback_credit_token` from a prior refusal's `stop_details` — the same string the bare-string form carries.

minLength1

maxLength2048



Mode BetaFallbackCreditTokenParamMode Optional

How a failing token affects the retry. `strict` (the default, and the bare-string behavior): a failing redemption is a 400 and the retry is not served. `best_effort`: the retry is served either way — a token-layer failure no longer rejects the request; the retry proceeds at normal price and the outcome is reported on the response's `usage.fallback_credit`. Two failures stay hard in both modes: a malformed token, and combining `fallback_credit_token` with `fallbacks`.

One of the following:

const BetaFallbackCreditTokenParamModeStrict BetaFallbackCreditTokenParamMode = "strict"

const BetaFallbackCreditTokenParamModeBestEffort BetaFallbackCreditTokenParamMode = "best\_effort"



Fallbacks [BetaFallbacksParamUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Opt-in server-side retry on one or more substitute models when the requested model declines for policy reasons. Tried in order: if the first entry also declines, the second is tried, and so on. Some models don't support fallbacks; on those models, a list of fallback models returns a 400 error. See [Server-side fallback](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback). The string "default" requests the requested model's server-defined default fallback configuration. On a model that doesn't support fallbacks, the request runs on the requested model alone, so a declined request stays declined.

One of the following:



[][BetaFallbackParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



MaxTokens int64 Optional

The `max_tokens` for the fallback attempt that uses this `fallbacks` entry's `model`, in place of the request's `max_tokens`. If you leave it out or set it to `null`, the attempt uses the request's `max_tokens`.

See the [refusals and fallback guide](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback) to learn more about fallback entries.



OutputConfig [BetaOutputConfigParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Output parameters for the fallback attempt that uses this `fallbacks` entry's `model`, combined with the request's `output_config` one field at a time.

- `format`: If you leave it out, the attempt uses the request's `format`. If you set it to `null`, the attempt runs without a format.
- `effort`: If you leave it out, the attempt uses the request's `effort` when `model` supports that level with the attempt's `thinking`. If the request doesn't set `effort`, if `model` doesn't support the level, or if you set `effort` to `null`, the attempt runs at the default effort of `model`.
- `task_budget`: If you leave it out, the attempt uses the request's `task_budget` when `model` accepts a task budget of that size. If the request doesn't set `task_budget`, if `model` doesn't accept it, or if you set `task_budget` to `null`, the attempt runs without a task budget.

Set `output_config` to `null` to run the attempt without a format or a task budget, at the default effort of `model`.

These rules apply with the `server-side-fallback-2026-07-01` beta header.



Speed BetaFallbackParamSpeed Optional

The inference speed mode for the fallback attempt that uses this `fallbacks` entry's `model`. If you leave it out, the attempt runs at `fast` speed only when the request sets `speed` to `fast` and your organization can use fast mode on `model`.

Otherwise, or when you set this field to `null`, the attempt runs at `standard` speed.

These rules apply with the `server-side-fallback-2026-07-01` beta header.

One of the following:

const BetaFallbackParamSpeedStandard BetaFallbackParamSpeed = "standard"

const BetaFallbackParamSpeedFast BetaFallbackParamSpeed = "fast"



Thinking BetaFallbackParamThinkingUnion Optional

The thinking configuration for the fallback attempt that uses this `fallbacks` entry's `model`. If you leave it out, the attempt uses the request's `thinking` when `model` supports that thinking `type`.

If you leave it out and the request's thinking `type` is `between_tools` but `model` doesn't support `between_tools`, the attempt uses `disabled` if `model` supports it. Otherwise, if `model` doesn't support the request's thinking `type`, if the request doesn't set `thinking`, or if you set this field to `null`, the attempt uses the thinking `type` that `model` uses when a request leaves out `thinking`. The request's `thinking.display` still applies where `model` allows it.

These rules apply with the `server-side-fallback-2026-07-01` beta header.

One of the following:



type BetaThinkingConfigEnabledParam struct { Type: "enabled"; BudgetTokens; BlockBinding; Display }



type BetaThinkingConfigDisabledParam struct { Type: "disabled" }

Type Disabled



type BetaThinkingConfigBetweenToolsParam struct { Type: "between\_tools" }

Type BetweenTools



type BetaThinkingConfigAdaptiveParam struct { Type: "adaptive"; BlockBinding; Display }

Type Adaptive



BlockBinding [BetaThinkingBlockBindingParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Controls for block binding: what happens when a thinking block this request sends back fails the conversation check. `null`, absent or an empty object means every default.



PrefixMismatchBehavior [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

"error" (default) | "drop\_block". What happens when a thinking block in `messages` fails the conversation check (it was created in a different conversation, or the messages before it have changed since). "error" fails the request with a 400 error. "drop\_block" removes the failing blocks and the request proceeds; each removal is reported in `input_transformations`.

One of the following:

const BetaThinkingPrefixMismatchBehaviorError [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "error"

const BetaThinkingPrefixMismatchBehaviorDropBlock [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "drop\_block"



Display BetaThinkingConfigAdaptiveDisplay Optional

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

const BetaThinkingConfigAdaptiveDisplaySummarized BetaThinkingConfigAdaptiveDisplay = "summarized"

const BetaThinkingConfigAdaptiveDisplayOmitted BetaThinkingConfigAdaptiveDisplay = "omitted"

const BetaThinkingConfigAdaptiveDisplayUpdates BetaThinkingConfigAdaptiveDisplay = "updates"⁠

Default

InferenceGeo string Optional

Specifies the geographic region for inference processing. If not specified, the workspace's `default_inference_geo` is used.



MCPServers [][BetaRequestMCPServerURLDefinitionParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

MCP servers to be utilized in this request

maxItems20

Type URL

Name string

URL string

AuthorizationToken string Optional



ToolConfiguration [BetaRequestMCPServerToolConfigurationParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

AllowedTools []string Optional

Enabled bool Optional



Metadata [BetaMetadataParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

An object describing metadata about the request.



UserID string Optional

An external identifier for the user who is associated with the request.

This should be a uuid, hash value, or other opaque identifier. Anthropic may use this id to help detect abuse. Do not include any identifying information such as name, email address, or phone number.

maxLength512



OutputConfig [BetaOutputConfigParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Configuration options for the model's output, such as the output format.



Effort BetaOutputConfigEffort Optional

How much effort the model should put into its response. Higher effort levels may result in more thorough analysis but take longer.

Valid values are `low`, `medium`, `high`, `xhigh`, or `max`.

One of the following:

const BetaOutputConfigEffortLow BetaOutputConfigEffort = "low"

const BetaOutputConfigEffortMedium BetaOutputConfigEffort = "medium"

const BetaOutputConfigEffortHigh BetaOutputConfigEffort = "high"

const BetaOutputConfigEffortXhigh BetaOutputConfigEffort = "xhigh"

const BetaOutputConfigEffortMax BetaOutputConfigEffort = "max"



Format [BetaJSONOutputFormatParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

A schema to specify Claude's output format in responses. See [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)

Type JSONSchema

Schema map[string]any

The JSON schema of the format



TaskBudget [BetaTokenTaskBudgetParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Configuration for token budget tracking across contexts.

Type Tokens

The budget type. Currently only 'tokens' is supported.



Total int64

Total token budget across all contexts in the session.

minimum1024



Remaining int64 Optional

Remaining tokens in the budget. Use this to track usage across contexts when implementing compaction client-side. Defaults to total if not provided.

minimum0



ServiceTier string Optional

Determines whether to use priority capacity (if available) or standard capacity for this request.

Anthropic offers different levels of service for your API requests. See [service-tiers](https://platform.claude.com/docs/en/api/service-tiers?version=2023-06-01) for details.

One of the following:

"auto"

"standard\_only"



Speed string Optional

The inference speed mode for this request. `"fast"` enables high output-tokens-per-second inference.

Some models require the `fast-mode-2026-02-01` beta header for any `speed` value. See [fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode) for which models.

One of the following:

"standard"

"fast"



StopSequences []string Optional

Custom text sequences that will cause the model to stop generating.

Our models will normally stop when they have naturally completed their turn, which will result in a response `stop_reason` of `"end_turn"`.

If you want the model to stop generating when it encounters custom strings of text, you can use the `stop_sequences` parameter. If the model encounters one of the custom sequences, the response `stop_reason` value will be `"stop_sequence"` and the response `stop_sequence` value will contain the matched stop sequence.



Stream bool Optional

Whether to incrementally stream the response using server-sent events. When `true`, SDKs return a raw event stream.

In the TypeScript, Python and Ruby SDKs, the recommended way to stream is `messages.stream()`. It sets `stream` for you and accumulates the events into the final message. See [Streaming with SDKs](https://platform.claude.com/docs/en/build-with-claude/streaming) for an example in each language.



System [][BetaTextBlockParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

System prompt.

A system prompt is a way of providing context and instructions to Claude, such as specifying a particular goal or role. See our [guide to system prompts](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices).

One of the following:



[][BetaTextBlockParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type Text



Text string

minLength1



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Citations [][BetaTextCitationParamUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

One of the following:



type BetaCitationCharLocationParam struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type CharLocation

CitedText string



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500

EndCharIndex int64



StartCharIndex int64

minimum0



type BetaCitationPageLocationParam struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type PageLocation

CitedText string



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500

EndPageNumber int64



StartPageNumber int64

minimum1



type BetaCitationContentBlockLocationParam struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type ContentBlockLocation



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0



type BetaCitationWebSearchResultLocationParam struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }

Type WebSearchResultLocation

CitedText string

EncryptedIndex string



Title string

minLength1

maxLength512



URL string

minLength1



type BetaCitationSearchResultLocationParam struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }

Type SearchResultLocation



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



SearchResultIndex int64

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

Source string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0

Title string



Thinking [BetaThinkingConfigParamUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Configuration for Claude's thinking.

With `{"type": "adaptive"}`, Claude decides when and how much to think. With `{"type": "enabled"}` (manual extended thinking), you set a `budget_tokens` of at least 1,024. Thinking tokens count toward your `max_tokens` limit.

Which `type` values are accepted, and what happens when you omit `thinking`, depend on the model. See [thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) for each model's behavior.

One of the following:



type BetaThinkingConfigEnabledParam struct { Type: "enabled"; BudgetTokens; BlockBinding; Display }



type BetaThinkingConfigDisabledParam struct { Type: "disabled" }

Type Disabled



type BetaThinkingConfigBetweenToolsParam struct { Type: "between\_tools" }

Type BetweenTools



type BetaThinkingConfigAdaptiveParam struct { Type: "adaptive"; BlockBinding; Display }

Type Adaptive



BlockBinding [BetaThinkingBlockBindingParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Controls for block binding: what happens when a thinking block this request sends back fails the conversation check. `null`, absent or an empty object means every default.



PrefixMismatchBehavior [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

"error" (default) | "drop\_block". What happens when a thinking block in `messages` fails the conversation check (it was created in a different conversation, or the messages before it have changed since). "error" fails the request with a 400 error. "drop\_block" removes the failing blocks and the request proceeds; each removal is reported in `input_transformations`.

One of the following:

const BetaThinkingPrefixMismatchBehaviorError [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "error"

const BetaThinkingPrefixMismatchBehaviorDropBlock [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "drop\_block"



Display BetaThinkingConfigAdaptiveDisplay Optional

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

const BetaThinkingConfigAdaptiveDisplaySummarized BetaThinkingConfigAdaptiveDisplay = "summarized"

const BetaThinkingConfigAdaptiveDisplayOmitted BetaThinkingConfigAdaptiveDisplay = "omitted"

const BetaThinkingConfigAdaptiveDisplayUpdates BetaThinkingConfigAdaptiveDisplay = "updates"⁠



ToolChoice [BetaToolChoiceUnionParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

How the model should use the provided tools. The model can use a specific tool, any available tool, decide by itself, or not use tools at all.

One of the following:



type BetaToolChoiceAutoParam struct { Type: "auto"; DisableParallelToolUse }

The model will automatically decide whether to use tools.

Type Auto



DisableParallelToolUse bool Optional

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output at most one tool use.



type BetaToolChoiceAnyParam struct { Type: "any"; DisableParallelToolUse }

The model will use any available tools.

Type Any



DisableParallelToolUse bool Optional

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



type BetaToolChoiceToolParam struct { Type: "tool"; Name; DisableParallelToolUse }

The model will use the specified tool with `tool_choice.name`.

Type Tool

Name string

The name of the tool to use.



DisableParallelToolUse bool Optional

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



type BetaToolChoiceNoneParam struct { Type: "none" }

The model will not be allowed to use tools.

Type None



Tools [][BetaToolUnionParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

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

type BetaToolParam struct { Type: "custom"; InputSchema; Name; /\* 7 more \*/ }

Type BetaToolType Optional



InputSchema BetaToolInputSchemaParam

[JSON schema](https://json-schema.org/draft/2020-12) for this tool's input.

This defines the shape of the `input` that your tool accepts and that the model will produce.

Type Object

Properties map[string]any Optional

Required []string Optional



Name string

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

minLength1

maxLength128

pattern^[a-zA-Z0-9\_-]{1,128}$



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



Description string Optional

Description of what this tool does.

Tool descriptions should be as detailed as possible. The more information that the model has about what the tool is and how to use it, the better it will perform. You can use natural language descriptions to reinforce important aspects of the tool input JSON schema.

EagerInputStreaming bool Optional

Enable eager input streaming for this tool. When true, tool input parameters will be streamed incrementally as they are generated, and types will be inferred on-the-fly rather than buffering the full JSON output. When false, streaming is disabled for this tool even if the fine-grained-tool-streaming beta is active. When null (default), uses the default behavior based on beta headers.

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaToolBash20241022 struct { Type: "bash\_20241022"; Name; AllowedCallers; /\* 4 more \*/ }⁠

Type Bash20241022



Name Bash

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaToolBash20250124 struct { Type: "bash\_20250124"; Name; AllowedCallers; /\* 4 more \*/ }

Type Bash20250124



Name Bash

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaCodeExecutionTool20250522 struct { Type: "code\_execution\_20250522"; Name; AllowedCallers; /\* 3 more \*/ }

Type CodeExecution20250522



Name CodeExecution

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaCodeExecutionTool20250825 struct { Type: "code\_execution\_20250825"; Name; AllowedCallers; /\* 3 more \*/ }

Type CodeExecution20250825



Name CodeExecution

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaCodeExecutionTool20260120 struct { Type: "code\_execution\_20260120"; Name; AllowedCallers; /\* 3 more \*/ }

Code execution tool with REPL state persistence (daemon mode + gVisor checkpoint).

Type CodeExecution20260120



Name CodeExecution

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaCodeExecutionTool20260521 struct { Type: "code\_execution\_20260521"; Name; AllowedCallers; /\* 3 more \*/ }

Code execution tool with REPL state persistence.

Type CodeExecution20260521



Name CodeExecution

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaBrowserToolset20260801 struct { Type: "browser\_toolset\_20260801"; CacheControl; Configs }

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.

Type BrowserToolset20260801



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Configs [BetaBrowserToolsetConfigs](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



Type [BetaBrowserTypeConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`type`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



CloseTab [BetaBrowserCloseTabConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`close_tab`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



DoubleClick [BetaBrowserDoubleClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`double_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



FileUpload [BetaBrowserFileUploadConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`file_upload`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Find [BetaBrowserFindConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`find`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



FormInput [BetaBrowserFormInputConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`form_input`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



GetPageText [BetaBrowserGetPageTextConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`get_page_text`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



HoldKey [BetaBrowserHoldKeyConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`hold_key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Hover [BetaBrowserHoverConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`hover`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



JavascriptExec [BetaBrowserJavascriptExecConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`javascript_exec`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Key [BetaBrowserKeyConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftClick [BetaBrowserLeftClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`left_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftClickDrag [BetaBrowserLeftClickDragConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`left_click_drag`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftMouseDown [BetaBrowserLeftMouseDownConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`left_mouse_down`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftMouseUp [BetaBrowserLeftMouseUpConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`left_mouse_up`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ListTabs [BetaBrowserListTabsConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`list_tabs`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



MiddleClick [BetaBrowserMiddleClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`middle_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



MouseMove [BetaBrowserMouseMoveConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`mouse_move`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Navigate [BetaBrowserNavigateConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`navigate`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



NewTab [BetaBrowserNewTabConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`new_tab`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ReadConsole [BetaBrowserReadConsoleConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`read_console`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ReadNetwork [BetaBrowserReadNetworkConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`read_network`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ReadPage [BetaBrowserReadPageConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`read_page`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



RightClick [BetaBrowserRightClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`right_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Screenshot [BetaBrowserScreenshotConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`screenshot`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Scroll [BetaBrowserScrollConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`scroll`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ScrollTo [BetaBrowserScrollToConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`scroll_to`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



SwitchTab [BetaBrowserSwitchTabConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`switch_tab`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



TripleClick [BetaBrowserTripleClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`triple_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Wait [BetaBrowserWaitConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`wait`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Zoom [BetaBrowserZoomConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`zoom`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaToolComputerUse20241022 struct { Type: "computer\_20241022"; DisplayHeightPx; DisplayWidthPx; /\* 7 more \*/ }⁠

Type Computer20241022



DisplayHeightPx int64

The height of the display in pixels.

minimum1



DisplayWidthPx int64

The width of the display in pixels.

minimum1



Name Computer

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



DisplayNumber int64 Optional

The X11 display number (e.g. 0, 1) for the display.

minimum0

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaMemoryTool20250818 struct { Type: "memory\_20250818"; Name; AllowedCallers; /\* 4 more \*/ }

Type Memory20250818



Name Memory

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaToolComputerUse20250124 struct { Type: "computer\_20250124"; DisplayHeightPx; DisplayWidthPx; /\* 7 more \*/ }⁠

Type Computer20250124



DisplayHeightPx int64

The height of the display in pixels.

minimum1



DisplayWidthPx int64

The width of the display in pixels.

minimum1



Name Computer

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



DisplayNumber int64 Optional

The X11 display number (e.g. 0, 1) for the display.

minimum0

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaToolTextEditor20241022 struct { Type: "text\_editor\_20241022"; Name; AllowedCallers; /\* 4 more \*/ }⁠

Type TextEditor20241022



Name StrReplaceEditor

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaToolComputerUse20251124 struct { Type: "computer\_20251124"; DisplayHeightPx; DisplayWidthPx; /\* 8 more \*/ }⁠

Type Computer20251124



DisplayHeightPx int64

The height of the display in pixels.

minimum1



DisplayWidthPx int64

The width of the display in pixels.

minimum1



Name Computer

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



DisplayNumber int64 Optional

The X11 display number (e.g. 0, 1) for the display.

minimum0

EnableZoom bool Optional

Whether to enable an action to take a zoomed-in screenshot of the screen.

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaComputerToolset20260801 struct { Type: "computer\_toolset\_20260801"; CacheControl; Configs }

The computer toolset: a single `tools[]` entry (carrying no
`name`) that declares the computer tool family. The model is
served the family's tool with any members disabled via `configs`
removed from its schema. Every member is enabled by default, zoom
included. The single-tool options `display_number` and
`enable_zoom` are not fields of a toolset entry — it carries only
`type`, `configs`, and `cache_control`; zoom is controlled
via `configs.zoom.enabled`.

Type ComputerToolset20260801



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Configs [BetaComputerToolsetConfigs](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



Type [BetaComputerTypeConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`type`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



CursorPosition [BetaComputerCursorPositionConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`cursor_position`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



DoubleClick [BetaComputerDoubleClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`double_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



HoldKey [BetaComputerHoldKeyConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`hold_key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Key [BetaComputerKeyConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftClick [BetaComputerLeftClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`left_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftClickDrag [BetaComputerLeftClickDragConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`left_click_drag`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftMouseDown [BetaComputerLeftMouseDownConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`left_mouse_down`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftMouseUp [BetaComputerLeftMouseUpConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`left_mouse_up`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



MiddleClick [BetaComputerMiddleClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`middle_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



MouseMove [BetaComputerMouseMoveConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`mouse_move`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



RightClick [BetaComputerRightClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`right_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Screenshot [BetaComputerScreenshotConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`screenshot`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Scroll [BetaComputerScrollConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`scroll`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



TripleClick [BetaComputerTripleClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`triple_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Wait [BetaComputerWaitConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`wait`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Zoom [BetaComputerZoomConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`zoom`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaToolTextEditor20250124 struct { Type: "text\_editor\_20250124"; Name; AllowedCallers; /\* 4 more \*/ }

Type TextEditor20250124



Name StrReplaceEditor

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaToolTextEditor20250429 struct { Type: "text\_editor\_20250429"; Name; AllowedCallers; /\* 4 more \*/ }

Type TextEditor20250429



Name StrReplaceBasedEditTool

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaToolTextEditor20250728 struct { Type: "text\_editor\_20250728"; Name; AllowedCallers; /\* 5 more \*/ }

Type TextEditor20250728



Name StrReplaceBasedEditTool

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

InputExamples []map[string]any Optional



MaxCharacters int64 Optional

Maximum number of characters to display when viewing a file. If not specified, defaults to displaying the full file.

minimum1

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaWebSearchTool20250305 struct { Type: "web\_search\_20250305"; Name; AllowedCallers; /\* 7 more \*/ }

Type WebSearch20250305



Name WebSearch

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

AllowedDomains []string Optional

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

BlockedDomains []string Optional

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



MaxUses int64 Optional

Maximum number of times the tool can be used in the API request.

minimum1

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



UserLocation [BetaUserLocation](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Parameters for the user's location. Used to provide more relevant search results.

Type Approximate



City string Optional

The city of the user.

minLength1

maxLength255



Country string Optional

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



Region string Optional

The region of the user.

minLength1

maxLength255



Timezone string Optional

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



type BetaWebFetchTool20250910 struct { Type: "web\_fetch\_20250910"; Name; AllowedCallers; /\* 9 more \*/ }

Type WebFetch20250910



Name WebFetch

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

AllowedDomains []string Optional

List of domains to allow fetching from

BlockedDomains []string Optional

List of domains to block fetching from



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Citations [BetaCitationsConfigParamResp](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Citations configuration for fetched documents. Citations are disabled by default.

Enabled bool Optional

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



MaxContentTokens int64 Optional

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



MaxUses int64 Optional

Maximum number of times the tool can be used in the API request.

minimum1

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



URLSources [BetaWebFetchURLSources](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.



type BetaWebSearchTool20260209 struct { Type: "web\_search\_20260209"; Name; AllowedCallers; /\* 7 more \*/ }

Type WebSearch20260209



Name WebSearch

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

AllowedDomains []string Optional

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

BlockedDomains []string Optional

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



MaxUses int64 Optional

Maximum number of times the tool can be used in the API request.

minimum1

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



UserLocation [BetaUserLocation](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Parameters for the user's location. Used to provide more relevant search results.

Type Approximate



City string Optional

The city of the user.

minLength1

maxLength255



Country string Optional

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



Region string Optional

The region of the user.

minLength1

maxLength255



Timezone string Optional

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



type BetaWebFetchTool20260209 struct { Type: "web\_fetch\_20260209"; Name; AllowedCallers; /\* 9 more \*/ }

Type WebFetch20260209



Name WebFetch

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

AllowedDomains []string Optional

List of domains to allow fetching from

BlockedDomains []string Optional

List of domains to block fetching from



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Citations [BetaCitationsConfigParamResp](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Citations configuration for fetched documents. Citations are disabled by default.

Enabled bool Optional

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



MaxContentTokens int64 Optional

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



MaxUses int64 Optional

Maximum number of times the tool can be used in the API request.

minimum1

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



URLSources [BetaWebFetchURLSources](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.



type BetaWebFetchTool20260309 struct { Type: "web\_fetch\_20260309"; Name; AllowedCallers; /\* 10 more \*/ }

Web fetch tool with use\_cache parameter for bypassing cached content.

Type WebFetch20260309



Name WebFetch

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

AllowedDomains []string Optional

List of domains to allow fetching from

BlockedDomains []string Optional

List of domains to block fetching from



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Citations [BetaCitationsConfigParamResp](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Citations configuration for fetched documents. Citations are disabled by default.

Enabled bool Optional

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



MaxContentTokens int64 Optional

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



MaxUses int64 Optional

Maximum number of times the tool can be used in the API request.

minimum1

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



URLSources [BetaWebFetchURLSources](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.

UseCache bool Optional

Whether to use cached content. Set to false to bypass the cache and fetch fresh content. Only set to false when the user explicitly requests fresh content or when fetching rapidly-changing sources.



type BetaWebSearchTool20260318 struct { Type: "web\_search\_20260318"; Name; AllowedCallers; /\* 8 more \*/ }

Type WebSearch20260318



Name WebSearch

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

AllowedDomains []string Optional

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

BlockedDomains []string Optional

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



MaxUses int64 Optional

Maximum number of times the tool can be used in the API request.

minimum1



ResponseInclusion BetaWebSearchTool20260318ResponseInclusion Optional

How this tool's result blocks appear in the API response when the result was consumed by a completed code\_execution call in the same turn. 'full' returns the complete content (default). 'excluded' drops the nested server\_tool\_use and result block pair entirely. Results from direct calls, or from code\_execution calls that paused before completing, are always returned in full so they can be sent back on the next turn.

One of the following:

const BetaWebSearchTool20260318ResponseInclusionFull BetaWebSearchTool20260318ResponseInclusion = "full"

const BetaWebSearchTool20260318ResponseInclusionExcluded BetaWebSearchTool20260318ResponseInclusion = "excluded"

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



UserLocation [BetaUserLocation](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Parameters for the user's location. Used to provide more relevant search results.

Type Approximate



City string Optional

The city of the user.

minLength1

maxLength255



Country string Optional

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



Region string Optional

The region of the user.

minLength1

maxLength255



Timezone string Optional

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



type BetaWebFetchTool20260318 struct { Type: "web\_fetch\_20260318"; Name; AllowedCallers; /\* 11 more \*/ }

Type WebFetch20260318



Name WebFetch

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

AllowedDomains []string Optional

List of domains to allow fetching from

BlockedDomains []string Optional

List of domains to block fetching from



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Citations [BetaCitationsConfigParamResp](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Citations configuration for fetched documents. Citations are disabled by default.

Enabled bool Optional

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



MaxContentTokens int64 Optional

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



MaxUses int64 Optional

Maximum number of times the tool can be used in the API request.

minimum1



ResponseInclusion BetaWebFetchTool20260318ResponseInclusion Optional

How this tool's result blocks appear in the API response when the result was consumed by a completed code\_execution call in the same turn. 'full' returns the complete content (default). 'excluded' drops the nested server\_tool\_use and result block pair entirely. Results from direct calls, or from code\_execution calls that paused before completing, are always returned in full so they can be sent back on the next turn.

One of the following:

const BetaWebFetchTool20260318ResponseInclusionFull BetaWebFetchTool20260318ResponseInclusion = "full"

const BetaWebFetchTool20260318ResponseInclusionExcluded BetaWebFetchTool20260318ResponseInclusion = "excluded"

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



URLSources [BetaWebFetchURLSources](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.

UseCache bool Optional

Whether to use cached content. Set to false to bypass the cache and fetch fresh content. Only set to false when the user explicitly requests fresh content or when fetching rapidly-changing sources.



type BetaAdvisorTool20260301 struct { Type: "advisor\_20260301"; Model; Name; /\* 7 more \*/ }⁠

Type Advisor20260301



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



Name Advisor

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Caching [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Caching for the advisor's own prompt. When set, each advisor call writes a cache entry at the given TTL so subsequent calls in the same conversation read the stable prefix. When omitted, the advisor prompt is not cached.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



MaxTokens int64 Optional

Bounds the advisor's total output (thinking + text) per call. When the advisor hits this cap, the returned advisor\_result or advisor\_redacted\_result block carries stop\_reason='max\_tokens', and a truncation note is appended to the advice text the worker model sees (inside the encrypted blob in redacted mode). When set, the server also emits a remaining-tokens budget block in the advisor's prompt so the advisor self-shapes toward the cap. When omitted, the advisor model's default output cap applies and no budget block is emitted.

minimum1024



MaxUses int64 Optional

Maximum number of times the tool can be used in the API request.

minimum1

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaToolSearchToolBm25\_20251119 struct { Type; Name; AllowedCallers; /\* 3 more \*/ }



Type BetaToolSearchToolBm25\_20251119Type

One of the following:

const BetaToolSearchToolBm25\_20251119TypeToolSearchToolBm25\_20251119 BetaToolSearchToolBm25\_20251119Type = "tool\_search\_tool\_bm25\_20251119"

const BetaToolSearchToolBm25\_20251119TypeToolSearchToolBm25 BetaToolSearchToolBm25\_20251119Type = "tool\_search\_tool\_bm25"



Name ToolSearchToolBm25

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaToolSearchToolRegex20251119 struct { Type; Name; AllowedCallers; /\* 3 more \*/ }



Type BetaToolSearchToolRegex20251119Type

One of the following:

const BetaToolSearchToolRegex20251119TypeToolSearchToolRegex20251119 BetaToolSearchToolRegex20251119Type = "tool\_search\_tool\_regex\_20251119"

const BetaToolSearchToolRegex20251119TypeToolSearchToolRegex BetaToolSearchToolRegex20251119Type = "tool\_search\_tool\_regex"



Name ToolSearchToolRegex

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaMCPToolset struct { Type: "mcp\_toolset"; MCPServerName; CacheControl; /\* 3 more \*/ }⁠

Configuration for a group of tools from an MCP server.

Allows configuring enabled status and defer\_loading for all tools
from an MCP server, with optional per-tool overrides.

Type MCPToolset



MCPServerName string

Name of the MCP server to configure tools for

minLength1

maxLength255



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Configs map[string][BetaMCPToolConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Configuration overrides for specific tools, keyed by tool name

DeferLoading bool Optional

Enabled bool Optional



DefaultConfig [BetaMCPToolDefaultConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Default configuration applied to all tools from this server

DeferLoading bool Optional

Enabled bool Optional



Tools [][BetaMCPToolParamResp](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

The server's tool listing, pinned: when present, the server is not asked for its tools before sampling and exactly these entries, with `default_config` and `configs` applied, are the toolset's tools. Copy it from the `mcp_tool_listing` block of an earlier response.

InputSchema map[string]any

The tool's input schema as the MCP server lists it, verbatim.



Name string

The tool's name as the MCP server lists it (not prefixed with the server name).

minLength1

Description string Optional

The tool's description as the MCP server lists it.



OutputFormat [BetaJSONOutputFormatParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) OptionalDeprecated

Deprecated: Use `output_config.format` instead. See [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)

A schema to specify Claude's output format in responses. This parameter will be removed in a future release.

Type JSONSchema

Schema map[string]any

The JSON schema of the format



Temperature float64 OptionalDeprecated

Amount of randomness injected into the response.

Deprecated. Models released after Claude Opus 4.6 do not support setting temperature. A value of 1.0 will be accepted for backwards compatibility, all other values will be rejected with a 400 error.

Defaults to `1.0`. Ranges from `0.0` to `1.0`. Use `temperature` closer to `0.0` for analytical / multiple choice, and closer to `1.0` for creative and generative tasks.

Note that even with `temperature` of `0.0`, the results will not be fully deterministic.

minimum0

maximum1



TopK int64 OptionalDeprecated

Only sample from the top K options for each subsequent token.

Deprecated. Models released after Claude Opus 4.6 do not accept top\_k; any value will be rejected with a 400 error.

Used to remove "long tail" low probability responses. [Learn more technical details here](https://towardsdatascience.com/how-to-sample-from-language-models-682bceb97277).

Recommended for advanced use cases only.

minimum0



TopP float64 OptionalDeprecated

Use nucleus sampling.

Deprecated. Models released after Claude Opus 4.6 do not support setting top\_p. A value >= 0.99 will be accepted for backwards compatibility, all other values will be rejected with a 400 error.

In nucleus sampling, we compute the cumulative distribution over all the options for each subsequent token in decreasing probability order and cut it off once it reaches a particular probability specified by `top_p`.

Recommended for advanced use cases only.

minimum0

maximum1



Betas [][AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) OptionalHeader parameter

Optional header to specify the beta version(s) you want to use.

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

UserProfileID param.Opt[string] OptionalHeader parameter

The user profile ID to attribute the requests in this batch to. Use when acting on behalf of a party other than your organization. Applies to every request in the batch; an individual request whose `user_profile_id` body field conflicts with this header is errored.



WorkspaceID param.Opt[string] OptionalHeader parameter

Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

##### Returns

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

Create a Message Batch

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
	betaMessageBatch, err := client.Beta.Messages.Batches.New(context.TODO(), anthropic.BetaMessageBatchNewParams{
		Requests: []anthropic.BetaMessageBatchNewParamsRequest{{
			CustomID: "my-custom-id-1",
			Params: anthropic.BetaMessageBatchNewParamsRequestParams{
				MaxTokens: 1024,
				Messages: []anthropic.BetaMessageParam{{
					Content: []anthropic.BetaContentBlockParamUnion{{
						OfText: &anthropic.BetaTextBlockParam{
							Text: "x",
						},
					}},
					Role: anthropic.BetaMessageParamRoleUser,
				}},
				Model: anthropic.ModelClaudeOpus5_5,
			},
		}},
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", betaMessageBatch.ID)
}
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

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Fmessages%2Fbatches%2Fcreate+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
