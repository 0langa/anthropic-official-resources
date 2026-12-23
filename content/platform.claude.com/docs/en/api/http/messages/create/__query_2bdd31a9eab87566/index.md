# Create a Message

Send a structured list of input messages with text and/or image content, and the model will generate the next message in the conversation.

POST/v1/messages

API versionAPI version: 2023-06-01

StabilityStability: Stable

Streaming

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/messages/create).

Send a structured list of input messages with text and/or image content, and the model will generate the next message in the conversation.

The Messages API can be used for either single queries or stateless multi-turn conversations.

Learn more about the Messages API in our [user guide](https://platform.claude.com/docs/en/get-started)

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).

"anthropic-user-profile-id": optional string

The user profile ID to attribute this request to. Use when acting on behalf of a party other than your organization.



"anthropic-workspace-id": optional string

Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

##### Body



max\_tokens: number

The maximum number of tokens to generate before stopping.

Note that our models may stop *before* reaching this maximum. This parameter only specifies the absolute maximum number of tokens to generate.

Set to `0` to populate the [prompt cache](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) without generating a response.

Different models have different maximum values for this parameter. See [models](https://platform.claude.com/docs/en/about-claude/models/overview) for details.

minimum0



messages: array of [MessageParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { content, role }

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

content: string or array of [ContentBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

string



array of [ContentBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



TextBlockParam object{ type: "text", text, cache\_control, citations }

type: "text"



text: string

minLength1



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

citations: optional array of [TextCitationParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or null

One of the following:



CitationCharLocationParam object{ type: "char\_location", cited\_text, document\_index, 3 more }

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

CitationPageLocationParam object{ type: "page\_location", cited\_text, document\_index, 3 more }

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

CitationContentBlockLocationParam object{ type: "content\_block\_location", cited\_text, document\_index, 3 more }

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

CitationWebSearchResultLocationParam object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }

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

CitationSearchResultLocationParam object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }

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

ImageBlockParam object{ type: "image", source, cache\_control, transformations }

type: "image"



source: [Base64ImageSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [URLImageSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [FileImageSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



Base64ImageSource object{ type: "base64", data, media\_type }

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

URLImageSource object{ type: "url", url }

type: "url"

url: string



FileImageSource object{ type: "file", file\_id }

type: "file"

file\_id: string



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

transformations: optional [ImageTransformationsParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { oversized\_image } or null

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



oversized\_image: optional "downsize" or "error"

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

"downsize"

"error"



DocumentBlockParam object{ type: "document", source, cache\_control, 3 more }

type: "document"



source: [Base64PDFSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [PlainTextSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ContentBlockSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or 2 more

One of the following:



Base64PDFSource object{ type: "base64", data, media\_type }

type: "base64"



data: string

formatbyte

media\_type: "application/pdf"



PlainTextSource object{ type: "text", data, media\_type }

type: "text"

data: string

media\_type: "text/plain"



ContentBlockSource object{ type: "content", content }

type: "content"



content: string or array of [ContentBlockSourceContent](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

string



ContentBlockSourceContent = array of [ContentBlockSourceContent](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



TextBlockParam object{ type: "text", text, cache\_control, citations }



ImageBlockParam object{ type: "image", source, cache\_control, transformations }



URLPDFSource object{ type: "url", url }

type: "url"

url: string



FileDocumentSource object{ type: "file", file\_id }

type: "file"

file\_id: string



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

citations: optional [CitationsConfigParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { enabled } or null

enabled: optional boolean



context: optional string or null

minLength1



title: optional string or null

minLength1

maxLength500



SearchResultBlockParam object{ type: "search\_result", content, source, 3 more }

type: "search\_result"



content: array of [TextBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "text", text, cache\_control, citations }

type: "text"



text: string

minLength1



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

citations: optional array of [TextCitationParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or null

One of the following:



CitationCharLocationParam object{ type: "char\_location", cited\_text, document\_index, 3 more }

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

CitationPageLocationParam object{ type: "page\_location", cited\_text, document\_index, 3 more }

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

CitationContentBlockLocationParam object{ type: "content\_block\_location", cited\_text, document\_index, 3 more }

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

CitationWebSearchResultLocationParam object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }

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

CitationSearchResultLocationParam object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

citations: optional [CitationsConfigParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { enabled }

enabled: optional boolean



ThinkingBlockParam object{ type: "thinking", signature, thinking }

type: "thinking"



signature: string

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

thinking: string

The `thinking` text of this block as returned by the API.



RedactedThinkingBlockParam object{ type: "redacted\_thinking", data }

type: "redacted\_thinking"

data: string

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



ToolUseBlockParam object{ type: "tool\_use", id, input, 4 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

caller: optional [DirectCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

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

ToolResultBlockParam object{ type: "tool\_result", tool\_use\_id, cache\_control, 3 more }

type: "tool\_result"



tool\_use\_id: string

pattern^[a-zA-Z0-9\_-]+$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

content: optional string or array of [TextBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ImageBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [SearchResultBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or 3 more

One of the following:

string



array of [TextBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ImageBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [SearchResultBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or 3 more

One of the following:



TextBlockParam object{ type: "text", text, cache\_control, citations }



ImageBlockParam object{ type: "image", source, cache\_control, transformations }



SearchResultBlockParam object{ type: "search\_result", content, source, 3 more }



DocumentBlockParam object{ type: "document", source, cache\_control, 3 more }



ToolReferenceBlockParam object{ type: "tool\_reference", tool\_name, cache\_control }

Tool reference block that can be included in tool\_result content.

type: "tool\_reference"



tool\_name: string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

BrowserStateBlockParam object{ type: "browser\_state", tabs, cache\_control, state\_changes }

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

ServerToolUseBlockParam object{ type: "server\_tool\_use", id, input, 3 more }

type: "server\_tool\_use"



id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: map[unknown]



name: "web\_search" or "web\_fetch" or "code\_execution" or 4 more

One of the following:

"web\_search"

"web\_fetch"

"code\_execution"

"bash\_code\_execution"

"text\_editor\_code\_execution"

"tool\_search\_tool\_regex"

"tool\_search\_tool\_bm25"



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

caller: optional [DirectCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



WebSearchToolResultBlockParam object{ type: "web\_search\_tool\_result", content, tool\_use\_id, 2 more }

type: "web\_search\_tool\_result"



content: [WebSearchToolResultBlockParamContent](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

caller: optional [DirectCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



WebFetchToolResultBlockParam object{ type: "web\_fetch\_tool\_result", content, tool\_use\_id, 2 more }

type: "web\_fetch\_tool\_result"



content: [WebFetchToolResultErrorBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [WebFetchBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



WebFetchToolResultErrorBlockParam object{ type: "web\_fetch\_tool\_result\_error", error\_code }

type: "web\_fetch\_tool\_result\_error"



error\_code: [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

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

WebFetchBlockParam object{ type: "web\_fetch\_result", content, url, retrieved\_at }

type: "web\_fetch\_result"



content: [DocumentBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "document", source, cache\_control, 3 more }

url: string

Fetched content URL

retrieved\_at: optional string or null

ISO 8601 timestamp when the content was retrieved



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

caller: optional [DirectCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CodeExecutionToolResultBlockParam object{ type: "code\_execution\_tool\_result", content, tool\_use\_id, cache\_control }

type: "code\_execution\_tool\_result"



content: [CodeExecutionToolResultBlockParamContent](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



CodeExecutionToolResultErrorParam object{ type: "code\_execution\_tool\_result\_error", error\_code }

type: "code\_execution\_tool\_result\_error"



error\_code: [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"



CodeExecutionResultBlockParam object{ type: "code\_execution\_result", content, return\_code, 2 more }

type: "code\_execution\_result"



content: array of [CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "code\_execution\_output", file\_id }

type: "code\_execution\_output"

file\_id: string

return\_code: number

stderr: string

stdout: string



EncryptedCodeExecutionResultBlockParam object{ type: "encrypted\_code\_execution\_result", content, encrypted\_stdout, 2 more }

Code execution result with encrypted stdout for PFC + web\_search results.

type: "encrypted\_code\_execution\_result"



content: array of [CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "code\_execution\_output", file\_id }

type: "code\_execution\_output"

file\_id: string

encrypted\_stdout: string

return\_code: number

stderr: string



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

BashCodeExecutionToolResultBlockParam object{ type: "bash\_code\_execution\_tool\_result", content, tool\_use\_id, cache\_control }

type: "bash\_code\_execution\_tool\_result"



content: [BashCodeExecutionToolResultErrorParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [BashCodeExecutionResultBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



BashCodeExecutionToolResultErrorParam object{ type: "bash\_code\_execution\_tool\_result\_error", error\_code }

type: "bash\_code\_execution\_tool\_result\_error"



error\_code: [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"output\_file\_too\_large"



BashCodeExecutionResultBlockParam object{ type: "bash\_code\_execution\_result", content, return\_code, 2 more }

type: "bash\_code\_execution\_result"



content: array of [BashCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "bash\_code\_execution\_output", file\_id }

type: "bash\_code\_execution\_output"

file\_id: string

return\_code: number

stderr: string

stdout: string



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

TextEditorCodeExecutionToolResultBlockParam object{ type: "text\_editor\_code\_execution\_tool\_result", content, tool\_use\_id, cache\_control }

type: "text\_editor\_code\_execution\_tool\_result"



content: [TextEditorCodeExecutionToolResultErrorParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [TextEditorCodeExecutionViewResultBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [TextEditorCodeExecutionCreateResultBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [TextEditorCodeExecutionStrReplaceResultBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



TextEditorCodeExecutionToolResultErrorParam object{ type: "text\_editor\_code\_execution\_tool\_result\_error", error\_code, error\_message }

type: "text\_editor\_code\_execution\_tool\_result\_error"



error\_code: [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"file\_not\_found"

error\_message: optional string or null



TextEditorCodeExecutionViewResultBlockParam object{ type: "text\_editor\_code\_execution\_view\_result", content, file\_type, 3 more }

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

TextEditorCodeExecutionCreateResultBlockParam object{ type: "text\_editor\_code\_execution\_create\_result", is\_file\_update }

type: "text\_editor\_code\_execution\_create\_result"

is\_file\_update: boolean



TextEditorCodeExecutionStrReplaceResultBlockParam object{ type: "text\_editor\_code\_execution\_str\_replace\_result", lines, new\_lines, 3 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

ToolSearchToolResultBlockParam object{ type: "tool\_search\_tool\_result", content, tool\_use\_id, cache\_control }

type: "tool\_search\_tool\_result"



content: [ToolSearchToolResultErrorParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ToolSearchToolSearchResultBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



ToolSearchToolResultErrorParam object{ type: "tool\_search\_tool\_result\_error", error\_code, error\_message }

type: "tool\_search\_tool\_result\_error"



error\_code: [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

error\_message: optional string or null



ToolSearchToolSearchResultBlockParam object{ type: "tool\_search\_tool\_search\_result", tool\_references }



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

ContainerUploadBlockParam object{ type: "container\_upload", file\_id, cache\_control }

A content block that represents a file to be uploaded to the container
Files uploaded via this block will be available in the container's input directory.

type: "container\_upload"

file\_id: string



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

role: "user" or "assistant" or "system"

One of the following:

"user"

"assistant"

"system"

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

container: optional [MessageCreateParamsContainer](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or null

Container identifier for reuse across requests.

One of the following:



ContainerParams object{ id, skills }

Container parameters with skills to be loaded.

id: optional string or null

Container id



skills: optional array of [SkillParams](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type, skill\_id, version } or null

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

diagnostics: optional [DiagnosticsParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { previous\_message\_id } or null

Request-level diagnostics. Supply `previous_message_id` to have the response include `diagnostics.cache_miss_reason` explaining any prompt-cache divergence from that prior request.



previous\_message\_id: optional string or null

The `id` (`msg_...`) from this client's previous /v1/messages response. The server compares that request's prompt fingerprint against this one and returns `diagnostics.cache_miss_reason` when the prompt-cache prefix could not be reused. Pass `null` on the first turn to opt in without a prior message to compare.

maxLength256

inference\_geo: optional string or null

Specifies the geographic region for inference processing. If not specified, the workspace's `default_inference_geo` is used.



metadata: optional [Metadata](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { user\_id }

An object describing metadata about the request.



user\_id: optional string or null

An external identifier for the user who is associated with the request.

This should be a uuid, hash value, or other opaque identifier. Anthropic may use this id to help detect abuse. Do not include any identifying information such as name, email address, or phone number.

maxLength512



output\_config: optional [OutputConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { effort, format }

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

format: optional [JSONOutputFormat](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "json\_schema", schema } or null

A schema to specify Claude's output format in responses. See [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)

type: "json\_schema"

schema: map[unknown]

The JSON schema of the format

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

system: optional string or array of [TextBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

System prompt.

A system prompt is a way of providing context and instructions to Claude, such as specifying a particular goal or role. See our [guide to system prompts](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices).

One of the following:

string



array of [TextBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "text", text, cache\_control, citations }

type: "text"



text: string

minLength1



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

citations: optional array of [TextCitationParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or null

One of the following:



CitationCharLocationParam object{ type: "char\_location", cited\_text, document\_index, 3 more }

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

CitationPageLocationParam object{ type: "page\_location", cited\_text, document\_index, 3 more }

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

CitationContentBlockLocationParam object{ type: "content\_block\_location", cited\_text, document\_index, 3 more }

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

CitationWebSearchResultLocationParam object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }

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

CitationSearchResultLocationParam object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }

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

thinking: optional [ThinkingConfigParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Configuration for Claude's thinking.

With `{"type": "adaptive"}`, Claude decides when and how much to think. With `{"type": "enabled"}` (manual extended thinking), you set a `budget_tokens` of at least 1,024. Thinking tokens count toward your `max_tokens` limit.

Which `type` values are accepted, and what happens when you omit `thinking`, depend on the model. See [thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) for each model's behavior.

One of the following:



ThinkingConfigEnabled object{ type: "enabled", budget\_tokens, display }

type: "enabled"



budget\_tokens: number

Determines how many tokens Claude can use for its internal reasoning process. Larger budgets can enable more thorough analysis for complex problems, improving response quality.

Must be ≥1024 and less than `max_tokens`.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

minimum1024



display: optional "summarized" or "omitted" or null

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

"summarized"

"omitted"



ThinkingConfigDisabled object{ type: "disabled" }

type: "disabled"



ThinkingConfigBetweenTools object{ type: "between\_tools" }

type: "between\_tools"



ThinkingConfigAdaptive object{ type: "adaptive", display }

type: "adaptive"



display: optional "summarized" or "omitted" or null

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

"summarized"

"omitted"



tool\_choice: optional [ToolChoice](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

How the model should use the provided tools. The model can use a specific tool, any available tool, decide by itself, or not use tools at all.

One of the following:



ToolChoiceAuto object{ type: "auto", disable\_parallel\_tool\_use }

The model will automatically decide whether to use tools.

type: "auto"



disable\_parallel\_tool\_use: optional boolean

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output at most one tool use.



ToolChoiceAny object{ type: "any", disable\_parallel\_tool\_use }

The model will use any available tools.

type: "any"



disable\_parallel\_tool\_use: optional boolean

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



ToolChoiceTool object{ type: "tool", name, disable\_parallel\_tool\_use }

The model will use the specified tool with `tool_choice.name`.

type: "tool"

name: string

The name of the tool to use.



disable\_parallel\_tool\_use: optional boolean

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



ToolChoiceNone object{ type: "none" }

The model will not be allowed to use tools.

type: "none"



tools: optional array of [ToolUnion](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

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

Tool object{ type, input\_schema, name, 7 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

ToolBash20250124 object{ type: "bash\_20250124", name, allowed\_callers, 4 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

CodeExecutionTool20250522 object{ type: "code\_execution\_20250522", name, allowed\_callers, 3 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

CodeExecutionTool20250825 object{ type: "code\_execution\_20250825", name, allowed\_callers, 3 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

CodeExecutionTool20260120 object{ type: "code\_execution\_20260120", name, allowed\_callers, 3 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

CodeExecutionTool20260521 object{ type: "code\_execution\_20260521", name, allowed\_callers, 3 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

BrowserToolset20260801 object{ type: "browser\_toolset\_20260801", cache\_control, configs }

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.

type: "browser\_toolset\_20260801"



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

configs: optional [BrowserToolsetConfigs](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type, close\_tab, double\_click, 28 more } or null

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



MemoryTool20250818 object{ type: "memory\_20250818", name, allowed\_callers, 4 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

ComputerToolset20260801 object{ type: "computer\_toolset\_20260801", cache\_control, configs }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

configs: optional [ComputerToolsetConfigs](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type, cursor\_position, double\_click, 14 more } or null

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



ToolTextEditor20250124 object{ type: "text\_editor\_20250124", name, allowed\_callers, 4 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

ToolTextEditor20250429 object{ type: "text\_editor\_20250429", name, allowed\_callers, 4 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

ToolTextEditor20250728 object{ type: "text\_editor\_20250728", name, allowed\_callers, 5 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

WebSearchTool20250305 object{ type: "web\_search\_20250305", name, allowed\_callers, 7 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

user\_location: optional [UserLocation](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "approximate", city, country, 2 more } or null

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

WebFetchTool20250910 object{ type: "web\_fetch\_20250910", name, allowed\_callers, 9 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

citations: optional [CitationsConfigParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { enabled } or null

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

url\_sources: optional [WebFetchURLSources](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { client\_tool\_results, server\_tool\_results, user\_input } or null

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.



WebSearchTool20260209 object{ type: "web\_search\_20260209", name, allowed\_callers, 7 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

user\_location: optional [UserLocation](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "approximate", city, country, 2 more } or null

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

WebFetchTool20260209 object{ type: "web\_fetch\_20260209", name, allowed\_callers, 9 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

citations: optional [CitationsConfigParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { enabled } or null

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

url\_sources: optional [WebFetchURLSources](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { client\_tool\_results, server\_tool\_results, user\_input } or null

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.



WebFetchTool20260309 object{ type: "web\_fetch\_20260309", name, allowed\_callers, 10 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

citations: optional [CitationsConfigParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { enabled } or null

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

url\_sources: optional [WebFetchURLSources](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { client\_tool\_results, server\_tool\_results, user\_input } or null

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.

use\_cache: optional boolean

Whether to use cached content. Set to false to bypass the cache and fetch fresh content. Only set to false when the user explicitly requests fresh content or when fetching rapidly-changing sources.



WebSearchTool20260318 object{ type: "web\_search\_20260318", name, allowed\_callers, 8 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

user\_location: optional [UserLocation](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "approximate", city, country, 2 more } or null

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

WebFetchTool20260318 object{ type: "web\_fetch\_20260318", name, allowed\_callers, 11 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

citations: optional [CitationsConfigParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { enabled } or null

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

url\_sources: optional [WebFetchURLSources](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { client\_tool\_results, server\_tool\_results, user\_input } or null

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.

use\_cache: optional boolean

Whether to use cached content. Set to false to bypass the cache and fetch fresh content. Only set to false when the user explicitly requests fresh content or when fetching rapidly-changing sources.



ToolSearchToolBm25\_20251119 object{ type, name, allowed\_callers, 3 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

ToolSearchToolRegex20251119 object{ type, name, allowed\_callers, 3 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

Message object{ type: "message", id, container, 8 more }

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

type: "text"

defaulttext



citations: array of [TextCitation](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or null

Citations supporting the text block.

The type of citation returned will depend on the type of document being cited. Citing a PDF results in `page_location`, plain text results in `char_location`, and content document results in `content_block_location`.

One of the following:



CitationCharLocation object{ type: "char\_location", cited\_text, document\_index, 4 more }



type: "char\_location"

defaultchar\_location

cited\_text: string



document\_index: number

minimum0

document\_title: string or null

end\_char\_index: number

file\_id: string or null



start\_char\_index: number

minimum0



CitationPageLocation object{ type: "page\_location", cited\_text, document\_index, 4 more }



type: "page\_location"

defaultpage\_location

cited\_text: string



document\_index: number

minimum0

document\_title: string or null

end\_page\_number: number

file\_id: string or null



start\_page\_number: number

minimum1



CitationContentBlockLocation object{ type: "content\_block\_location", cited\_text, document\_index, 4 more }



type: "content\_block\_location"

defaultcontent\_block\_location



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0

document\_title: string or null



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

file\_id: string or null



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0



CitationsWebSearchResultLocation object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }



type: "web\_search\_result\_location"

defaultweb\_search\_result\_location

cited\_text: string

encrypted\_index: string



title: string or null

maxLength512

url: string



CitationsSearchResultLocation object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }



type: "search\_result\_location"

defaultsearch\_result\_location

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

text: string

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

type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [DirectCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

default{"type":"direct"}

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: map[unknown]



name: string

minLength1



toolset\_name: optional string or null

For a toolset member tool\_use, the toolset family.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



ServerToolUseBlock object{ type: "server\_tool\_use", id, caller, 2 more }



type: "server\_tool\_use"

defaultserver\_tool\_use



id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



caller: [DirectCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

default{"type":"direct"}

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: map[unknown]



name: "web\_search" or "web\_fetch" or "code\_execution" or 4 more

One of the following:

"web\_search"

"web\_fetch"

"code\_execution"

"bash\_code\_execution"

"text\_editor\_code\_execution"

"tool\_search\_tool\_regex"

"tool\_search\_tool\_bm25"



WebSearchToolResultBlock object{ type: "web\_search\_tool\_result", caller, content, tool\_use\_id }



type: "web\_search\_tool\_result"

defaultweb\_search\_tool\_result



caller: [DirectCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

default{"type":"direct"}

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



content: [WebSearchToolResultBlockContent](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



WebFetchToolResultBlock object{ type: "web\_fetch\_tool\_result", caller, content, tool\_use\_id }



type: "web\_fetch\_tool\_result"

defaultweb\_fetch\_tool\_result



caller: [DirectCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

default{"type":"direct"}

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



content: [WebFetchToolResultErrorBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [WebFetchBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



WebFetchToolResultErrorBlock object{ type: "web\_fetch\_tool\_result\_error", error\_code }



type: "web\_fetch\_tool\_result\_error"

defaultweb\_fetch\_tool\_result\_error



error\_code: [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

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

WebFetchBlock object{ type: "web\_fetch\_result", content, retrieved\_at, url }



type: "web\_fetch\_result"

defaultweb\_fetch\_result



content: [DocumentBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "document", citations, source, title }

retrieved\_at: string or null

ISO 8601 timestamp when the content was retrieved

url: string

Fetched content URL



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CodeExecutionToolResultBlock object{ type: "code\_execution\_tool\_result", content, tool\_use\_id }



type: "code\_execution\_tool\_result"

defaultcode\_execution\_tool\_result



content: [CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



CodeExecutionToolResultError object{ type: "code\_execution\_tool\_result\_error", error\_code }



type: "code\_execution\_tool\_result\_error"

defaultcode\_execution\_tool\_result\_error



error\_code: [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"



CodeExecutionResultBlock object{ type: "code\_execution\_result", content, return\_code, 2 more }



type: "code\_execution\_result"

defaultcode\_execution\_result



content: array of [CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "code\_execution\_output", file\_id }



type: "code\_execution\_output"

defaultcode\_execution\_output

file\_id: string

return\_code: number

stderr: string

stdout: string



EncryptedCodeExecutionResultBlock object{ type: "encrypted\_code\_execution\_result", content, encrypted\_stdout, 2 more }

Code execution result with encrypted stdout for PFC + web\_search results.



type: "encrypted\_code\_execution\_result"

defaultencrypted\_code\_execution\_result



content: array of [CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "code\_execution\_output", file\_id }



type: "code\_execution\_output"

defaultcode\_execution\_output

file\_id: string

encrypted\_stdout: string

return\_code: number

stderr: string



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



BashCodeExecutionToolResultBlock object{ type: "bash\_code\_execution\_tool\_result", content, tool\_use\_id }



type: "bash\_code\_execution\_tool\_result"

defaultbash\_code\_execution\_tool\_result



content: [BashCodeExecutionToolResultError](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [BashCodeExecutionResultBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



BashCodeExecutionToolResultError object{ type: "bash\_code\_execution\_tool\_result\_error", error\_code }



type: "bash\_code\_execution\_tool\_result\_error"

defaultbash\_code\_execution\_tool\_result\_error



error\_code: [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"output\_file\_too\_large"



BashCodeExecutionResultBlock object{ type: "bash\_code\_execution\_result", content, return\_code, 2 more }



type: "bash\_code\_execution\_result"

defaultbash\_code\_execution\_result



content: array of [BashCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "bash\_code\_execution\_output", file\_id }



type: "bash\_code\_execution\_output"

defaultbash\_code\_execution\_output

file\_id: string

return\_code: number

stderr: string

stdout: string



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



TextEditorCodeExecutionToolResultBlock object{ type: "text\_editor\_code\_execution\_tool\_result", content, tool\_use\_id }



type: "text\_editor\_code\_execution\_tool\_result"

defaulttext\_editor\_code\_execution\_tool\_result



content: [TextEditorCodeExecutionToolResultError](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [TextEditorCodeExecutionViewResultBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [TextEditorCodeExecutionCreateResultBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [TextEditorCodeExecutionStrReplaceResultBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



TextEditorCodeExecutionToolResultError object{ type: "text\_editor\_code\_execution\_tool\_result\_error", error\_code, error\_message }



type: "text\_editor\_code\_execution\_tool\_result\_error"

defaulttext\_editor\_code\_execution\_tool\_result\_error



error\_code: [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"file\_not\_found"

error\_message: string or null



TextEditorCodeExecutionViewResultBlock object{ type: "text\_editor\_code\_execution\_view\_result", content, file\_type, 3 more }



type: "text\_editor\_code\_execution\_view\_result"

defaulttext\_editor\_code\_execution\_view\_result

content: string



file\_type: "text" or "image" or "pdf"

One of the following:

"text"

"image"

"pdf"

num\_lines: number or null

start\_line: number or null

total\_lines: number or null



TextEditorCodeExecutionCreateResultBlock object{ type: "text\_editor\_code\_execution\_create\_result", is\_file\_update }



type: "text\_editor\_code\_execution\_create\_result"

defaulttext\_editor\_code\_execution\_create\_result

is\_file\_update: boolean



TextEditorCodeExecutionStrReplaceResultBlock object{ type: "text\_editor\_code\_execution\_str\_replace\_result", lines, new\_lines, 3 more }



type: "text\_editor\_code\_execution\_str\_replace\_result"

defaulttext\_editor\_code\_execution\_str\_replace\_result

lines: array of string or null

new\_lines: number or null

new\_start: number or null

old\_lines: number or null

old\_start: number or null



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ToolSearchToolResultBlock object{ type: "tool\_search\_tool\_result", content, tool\_use\_id }



type: "tool\_search\_tool\_result"

defaulttool\_search\_tool\_result



content: [ToolSearchToolResultError](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ToolSearchToolSearchResultBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



ToolSearchToolResultError object{ type: "tool\_search\_tool\_result\_error", error\_code, error\_message }



type: "tool\_search\_tool\_result\_error"

defaulttool\_search\_tool\_result\_error



error\_code: [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

error\_message: string or null



ToolSearchToolSearchResultBlock object{ type: "tool\_search\_tool\_search\_result", tool\_references }



type: "tool\_search\_tool\_search\_result"

defaulttool\_search\_tool\_search\_result



tool\_references: array of [ToolReferenceBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "tool\_reference", tool\_name }



type: "tool\_reference"

defaulttool\_reference



tool\_name: string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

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

CacheMissModelChanged object{ type: "model\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `model` or `speed` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: "model\_changed"

defaultmodel\_changed

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



CacheMissSystemChanged object{ type: "system\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `system` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: "system\_changed"

defaultsystem\_changed

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



CacheMissToolsChanged object{ type: "tools\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `tools` differ from the previous request's, for example because tools were added, removed, or reordered.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: "tools\_changed"

defaulttools\_changed

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



CacheMissMessagesChanged object{ type: "messages\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `messages` differ from the previous request's in an earlier entry, instead of only having entries appended. The `model`, `system`, and `tools` match.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: "messages\_changed"

defaultmessages\_changed

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



CacheMissPreviousMessageNotFound object{ type: "previous\_message\_not\_found" }

A `cache_miss_reason` for when the API doesn't have a stored record of the request that `diagnostics.previous_message_id` references.

This doesn't mean that this request changed.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: "previous\_message\_not\_found"

defaultprevious\_message\_not\_found



CacheMissUnavailable object{ type: "unavailable" }

A `cache_miss_reason` for when the API can't give a diagnosis. The request itself was processed normally.

This includes a request whose `model`, `system`, and `tools` match the previous request's but whose other prompt-affecting parameters, such as `thinking` or `tool_choice`, differ.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: "unavailable"

defaultunavailable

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



cache\_creation: [CacheCreation](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { ephemeral\_1h\_input\_tokens, ephemeral\_5m\_input\_tokens } or null

Breakdown of cached tokens by TTL



ephemeral\_1h\_input\_tokens: number

The number of input tokens used to create the 1 hour cache entry.

default0

minimum0



ephemeral\_5m\_input\_tokens: number

The number of input tokens used to create the 5 minute cache entry.

default0

minimum0



cache\_creation\_input\_tokens: number or null

The number of input tokens used to create the cache entry.

minimum0



cache\_read\_input\_tokens: number or null

The number of input tokens read from the cache.

minimum0

inference\_geo: string or null

The geographic region where inference was performed for this request.



input\_tokens: number

The number of input tokens which were used.

minimum0



output\_tokens: number

The number of output tokens which were used.

minimum0



output\_tokens\_details: [OutputTokensDetails](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { thinking\_tokens } or null

Breakdown of output tokens by category.

`output_tokens` remains the inclusive, authoritative total used for billing.
This object provides a read-only decomposition for observability — for example,
how many of the billed output tokens were spent on internal reasoning that may
have been summarized before being returned to you.



thinking\_tokens: number

Number of output tokens the model generated as internal reasoning, including
the thinking-block delimiter tokens.

Reflects the raw reasoning the model produced, not the (possibly shorter)
summarized thinking text returned in the response body. Computed by
re-tokenizing the raw reasoning text, so it may differ from the model's exact
generation count by a small number of tokens. Always ≤ `output_tokens`;
`output_tokens - thinking_tokens` approximates the non-reasoning output.

default0

minimum0



server\_tool\_use: [ServerToolUsage](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { web\_fetch\_requests, web\_search\_requests } or null

The number of server tool requests.



web\_fetch\_requests: number

The number of web fetch tool requests.

default0

minimum0



web\_search\_requests: number

The number of web search tool requests.

default0

minimum0



service\_tier: "standard" or "priority" or "batch" or null

If the request used the priority, standard, or batch tier.

One of the following:

"standard"

"priority"

"batch"



speed: "standard" or "fast" or null

The inference speed mode used for this request.

One of the following:

"standard"

"fast"

Create a Message

cURL

```
curl https://api.anthropic.com/v1/messages \
    -H 'Content-Type: application/json' \
    -H 'anthropic-version: 2023-06-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY" \
    --max-time 600 \
    -d '{
          "max_tokens": 1024,
          "messages": [
            {
              "content": "Hello, world",
              "role": "user"
            }
          ],
          "model": "claude-opus-5-5",
          "stream": false,
          "system": [
            {
              "text": "Today'\''s date is 2024-06-01.",
              "type": "text"
            }
          ],
          "temperature": 1,
          "thinking": {
            "type": "adaptive"
          },
          "tools": [
            {
              "input_schema": {
                "type": "object",
                "properties": {
                  "location": {
                    "description": "The city and state, e.g. San Francisco, CA",
                    "type": "string"
                  },
                  "unit": {
                    "description": "Unit for the output - one of (celsius, fahrenheit)",
                    "type": "string"
                  }
                },
                "required": [
                  "location"
                ]
              },
              "name": "name"
            }
          ],
          "top_k": 5,
          "top_p": 0.7
        }'
```

Response 200



```
{
  "id": "msg_013Zva2CMHLNnXjNJJKqJ2EF",
  "container": {
    "id": "container_011CpZohnwH4vuy7gazohgSP",
    "expires_at": "2019-12-27T18:11:19.117Z",
    "skills": [
      {
        "skill_id": "pdf",
        "type": "anthropic",
        "version": "latest"
      }
    ]
  },
  "content": [
    {
      "citations": null,
      "text": "Hi! My name is Claude.",
      "type": "text"
    }
  ],
  "diagnostics": null,
  "model": "claude-opus-5-5",
  "role": "assistant",
  "stop_details": null,
  "stop_reason": "end_turn",
  "stop_sequence": null,
  "type": "message",
  "usage": {
    "cache_creation": {
      "ephemeral_1h_input_tokens": 0,
      "ephemeral_5m_input_tokens": 0
    },
    "cache_creation_input_tokens": 2051,
    "cache_read_input_tokens": 2051,
    "inference_geo": "global",
    "input_tokens": 2095,
    "output_tokens": 503,
    "output_tokens_details": {
      "thinking_tokens": 0
    },
    "server_tool_use": {
      "web_fetch_requests": 2,
      "web_search_requests": 0
    },
    "service_tier": "standard",
    "speed": "standard"
  }
}
```

##### Response examples

Response 200



```
{
  "id": "msg_013Zva2CMHLNnXjNJJKqJ2EF",
  "container": {
    "id": "container_011CpZohnwH4vuy7gazohgSP",
    "expires_at": "2019-12-27T18:11:19.117Z",
    "skills": [
      {
        "skill_id": "pdf",
        "type": "anthropic",
        "version": "latest"
      }
    ]
  },
  "content": [
    {
      "citations": null,
      "text": "Hi! My name is Claude.",
      "type": "text"
    }
  ],
  "diagnostics": null,
  "model": "claude-opus-5-5",
  "role": "assistant",
  "stop_details": null,
  "stop_reason": "end_turn",
  "stop_sequence": null,
  "type": "message",
  "usage": {
    "cache_creation": {
      "ephemeral_1h_input_tokens": 0,
      "ephemeral_5m_input_tokens": 0
    },
    "cache_creation_input_tokens": 2051,
    "cache_read_input_tokens": 2051,
    "inference_geo": "global",
    "input_tokens": 2095,
    "output_tokens": 503,
    "output_tokens_details": {
      "thinking_tokens": 0
    },
    "server_tool_use": {
      "web_fetch_requests": 2,
      "web_search_requests": 0
    },
    "service_tier": "standard",
    "speed": "standard"
  }
}
```

Create a Message/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fmessages%2Fcreate+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
