# Messages

API versionAPI version: 2023-06-01

LanguageLanguage: CLI

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/cli/beta/messages).

##### Endpoints

##### [Create a Message](https://platform.claude.com/docs/en/api/cli/beta/messages/create?version=2023-06-01)

$ ant beta:messages create

POST/v1/messages

Send a structured list of input messages with text and/or image content, and the model will generate the next message in the conversation.

##### [Count tokens in a Message](https://platform.claude.com/docs/en/api/cli/beta/messages/count_tokens?version=2023-06-01)

$ ant beta:messages count-tokens

POST/v1/messages/count\_tokens

Count the number of tokens in a Message.

##### Models



beta\_advisor\_message\_iteration\_usage: object{ type: "advisor\_message", cache\_creation, cache\_creation\_input\_tokens, 4 more }

Token usage for an advisor sub-inference iteration.

type: "advisor\_message"

Usage for an advisor sub-inference iteration



cache\_creation: object{ ephemeral\_1h\_input\_tokens, ephemeral\_5m\_input\_tokens }

Breakdown of cached tokens by TTL



ephemeral\_1h\_input\_tokens: number

The number of input tokens used to create the 1 hour cache entry.

minimum0



ephemeral\_5m\_input\_tokens: number

The number of input tokens used to create the 5 minute cache entry.

minimum0



cache\_creation\_input\_tokens: number

The number of input tokens used to create the cache entry.

minimum0



cache\_read\_input\_tokens: number

The number of input tokens read from the cache.

minimum0



input\_tokens: number

The number of input tokens which were used.

minimum0



model: "claude-haiku-5-5" or "claude-sonnet-5-5" or "claude-fable-5-1" or 17 more or string

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



output\_tokens: number

The number of output tokens which were used.

minimum0



beta\_advisor\_redacted\_result\_block: object{ type: "advisor\_redacted\_result", encrypted\_content, stop\_reason }

type: "advisor\_redacted\_result"

encrypted\_content: string

Opaque blob containing the advisor's output. Round-trip verbatim; do not inspect or modify.

stop\_reason: string

The advisor sub-inference's stop reason (same values as the top-level message `stop_reason`).



beta\_advisor\_redacted\_result\_block\_param: object{ type: "advisor\_redacted\_result", encrypted\_content, stop\_reason }

type: "advisor\_redacted\_result"

encrypted\_content: string

Opaque blob produced by a prior response; must be round-tripped verbatim.

stop\_reason: optional string



beta\_advisor\_result\_block: object{ type: "advisor\_result", stop\_reason, text }

type: "advisor\_result"

stop\_reason: string

The advisor sub-inference's stop reason (same values as the top-level message `stop_reason`). `max_tokens` indicates the advisor's output was truncated at the tool's `max_tokens` value or the advisor model's policy cap.

text: string



beta\_advisor\_result\_block\_param: object{ type: "advisor\_result", text, stop\_reason }

type: "advisor\_result"

text: string

stop\_reason: optional string



beta\_advisor\_tool\_20260301: object{ type: "advisor\_20260301", model, name, 7 more }

type: "advisor\_20260301"



model: "claude-haiku-5-5" or "claude-sonnet-5-5" or "claude-fable-5-1" or 17 more or string

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



name: "advisor"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



caching: optional object{ type: "ephemeral", ttl }

Caching for the advisor's own prompt. When set, each advisor call writes a cache entry at the given TTL so subsequent calls in the same conversation read the stable prefix. When omitted, the advisor prompt is not cached.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_tokens: optional number

Bounds the advisor's total output (thinking + text) per call. When the advisor hits this cap, the returned advisor\_result or advisor\_redacted\_result block carries stop\_reason='max\_tokens', and a truncation note is appended to the advice text the worker model sees (inside the encrypted blob in redacted mode). When set, the server also emits a remaining-tokens budget block in the advisor's prompt so the advisor self-shapes toward the cap. When omitted, the advisor model's default output cap applies and no budget block is emitted.

minimum1024



max\_uses: optional number

Maximum number of times the tool can be used in the API request.

minimum1

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



beta\_advisor\_tool\_result\_block: object{ type: "advisor\_tool\_result", content, tool\_use\_id }

type: "advisor\_tool\_result"



content: [BetaAdvisorToolResultError](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaAdvisorResultBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaAdvisorRedactedResultBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_advisor\_tool\_result\_error: object{ type: "advisor\_tool\_result\_error", error\_code }

type: "advisor\_tool\_result\_error"



error\_code: "max\_uses\_exceeded" or "prompt\_too\_long" or "too\_many\_requests" or 4 more

One of the following:

"max\_uses\_exceeded"

"prompt\_too\_long"

"too\_many\_requests"

"overloaded"

"unavailable"

"execution\_time\_exceeded"

"model\_not\_found"



beta\_advisor\_result\_block: object{ type: "advisor\_result", stop\_reason, text }

type: "advisor\_result"

stop\_reason: string

The advisor sub-inference's stop reason (same values as the top-level message `stop_reason`). `max_tokens` indicates the advisor's output was truncated at the tool's `max_tokens` value or the advisor model's policy cap.

text: string



beta\_advisor\_redacted\_result\_block: object{ type: "advisor\_redacted\_result", encrypted\_content, stop\_reason }

type: "advisor\_redacted\_result"

encrypted\_content: string

Opaque blob containing the advisor's output. Round-trip verbatim; do not inspect or modify.

stop\_reason: string

The advisor sub-inference's stop reason (same values as the top-level message `stop_reason`).



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_advisor\_tool\_result\_block\_param: object{ type: "advisor\_tool\_result", content, tool\_use\_id, cache\_control }

type: "advisor\_tool\_result"



content: [BetaAdvisorToolResultErrorParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaAdvisorResultBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaAdvisorRedactedResultBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_advisor\_tool\_result\_error\_param: object{ type: "advisor\_tool\_result\_error", error\_code }

type: "advisor\_tool\_result\_error"



error\_code: "max\_uses\_exceeded" or "prompt\_too\_long" or "too\_many\_requests" or 4 more

One of the following:

"max\_uses\_exceeded"

"prompt\_too\_long"

"too\_many\_requests"

"overloaded"

"unavailable"

"execution\_time\_exceeded"

"model\_not\_found"



beta\_advisor\_result\_block\_param: object{ type: "advisor\_result", text, stop\_reason }

type: "advisor\_result"

text: string

stop\_reason: optional string



beta\_advisor\_redacted\_result\_block\_param: object{ type: "advisor\_redacted\_result", encrypted\_content, stop\_reason }

type: "advisor\_redacted\_result"

encrypted\_content: string

Opaque blob produced by a prior response; must be round-tripped verbatim.

stop\_reason: optional string



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



beta\_advisor\_tool\_result\_error: object{ type: "advisor\_tool\_result\_error", error\_code }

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

beta\_advisor\_tool\_result\_error\_param: object{ type: "advisor\_tool\_result\_error", error\_code }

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

beta\_all\_thinking\_turns: object{ type: "all" }

type: "all"



beta\_base64\_image\_source: object{ type: "base64", data, media\_type }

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

beta\_base64\_pdf\_source: object{ type: "base64", data, media\_type }

type: "base64"



data: string

formatbyte

media\_type: "application/pdf"



beta\_bash\_code\_execution\_output\_block: object{ type: "bash\_code\_execution\_output", file\_id }

type: "bash\_code\_execution\_output"

file\_id: string



beta\_bash\_code\_execution\_output\_block\_param: object{ type: "bash\_code\_execution\_output", file\_id }

type: "bash\_code\_execution\_output"

file\_id: string



beta\_bash\_code\_execution\_result\_block: object{ type: "bash\_code\_execution\_result", content, return\_code, 2 more }

type: "bash\_code\_execution\_result"



content: array of [BetaBashCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "bash\_code\_execution\_output", file\_id }

type: "bash\_code\_execution\_output"

file\_id: string

return\_code: number

stderr: string

stdout: string



beta\_bash\_code\_execution\_result\_block\_param: object{ type: "bash\_code\_execution\_result", content, return\_code, 2 more }

type: "bash\_code\_execution\_result"



content: array of [BetaBashCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "bash\_code\_execution\_output", file\_id }

type: "bash\_code\_execution\_output"

file\_id: string

return\_code: number

stderr: string

stdout: string



beta\_bash\_code\_execution\_tool\_result\_block: object{ type: "bash\_code\_execution\_tool\_result", content, tool\_use\_id }

type: "bash\_code\_execution\_tool\_result"



content: [BetaBashCodeExecutionToolResultError](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaBashCodeExecutionResultBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_bash\_code\_execution\_tool\_result\_error: object{ type: "bash\_code\_execution\_tool\_result\_error", error\_code }

type: "bash\_code\_execution\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "unavailable" or "too\_many\_requests" or 2 more

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"output\_file\_too\_large"



beta\_bash\_code\_execution\_result\_block: object{ type: "bash\_code\_execution\_result", content, return\_code, 2 more }

type: "bash\_code\_execution\_result"



content: array of [BetaBashCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "bash\_code\_execution\_output", file\_id }

type: "bash\_code\_execution\_output"

file\_id: string

return\_code: number

stderr: string

stdout: string



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_bash\_code\_execution\_tool\_result\_block\_param: object{ type: "bash\_code\_execution\_tool\_result", content, tool\_use\_id, cache\_control }

type: "bash\_code\_execution\_tool\_result"



content: [BetaBashCodeExecutionToolResultErrorParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaBashCodeExecutionResultBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_bash\_code\_execution\_tool\_result\_error\_param: object{ type: "bash\_code\_execution\_tool\_result\_error", error\_code }

type: "bash\_code\_execution\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "unavailable" or "too\_many\_requests" or 2 more

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"output\_file\_too\_large"



beta\_bash\_code\_execution\_result\_block\_param: object{ type: "bash\_code\_execution\_result", content, return\_code, 2 more }

type: "bash\_code\_execution\_result"



content: array of [BetaBashCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "bash\_code\_execution\_output", file\_id }

type: "bash\_code\_execution\_output"

file\_id: string

return\_code: number

stderr: string

stdout: string



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



beta\_bash\_code\_execution\_tool\_result\_error: object{ type: "bash\_code\_execution\_tool\_result\_error", error\_code }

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

beta\_bash\_code\_execution\_tool\_result\_error\_param: object{ type: "bash\_code\_execution\_tool\_result\_error", error\_code }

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

beta\_browser\_click\_target: [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaBrowserRefTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.



beta\_browser\_coordinate\_target: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0



beta\_browser\_ref\_target: object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



beta\_browser\_close\_tab\_config: object{ defer\_loading, enabled }

`close_tab`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_close\_tab\_input: object{ tab\_id }

Close the tab with the given tab\_id.

tab\_id: string

The tab to close.



beta\_browser\_close\_tab\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ tab\_id }

Close the tab with the given tab\_id.

tab\_id: string

The tab to close.

name: "close\_tab"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_browser\_coordinate\_target: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0



beta\_browser\_double\_click\_config: object{ defer\_loading, enabled }

`double_click`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_double\_click\_input: object{ target, modifiers, tab\_id }

Double left-click at a viewport coordinate or on an element by reference.



target: [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaBrowserRefTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



beta\_browser\_coordinate\_target: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0



beta\_browser\_ref\_target: object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: optional string

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_double\_click\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ target, modifiers, tab\_id }

Double left-click at a viewport coordinate or on an element by reference.



target: [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaBrowserRefTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



beta\_browser\_coordinate\_target: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0



beta\_browser\_ref\_target: object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: optional string

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "double\_click"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_browser\_file\_upload\_config: object{ defer\_loading, enabled }

`file_upload`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_file\_upload\_input: object{ target, document\_ids, paths, tab\_id }

Set the value of a file-input element to one or more files. The target must be an
element reference; at least one of paths or document\_ids is required.



target: object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



document\_ids: optional array of string

References to files the harness has staged, for deployments where the browser executor cannot read the caller's filesystem.

minItems1



paths: optional array of string

File paths on the browser executor's filesystem.

minItems1

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_file\_upload\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ target, document\_ids, paths, tab\_id }

Set the value of a file-input element to one or more files. The target must be an
element reference; at least one of paths or document\_ids is required.



target: object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



document\_ids: optional array of string

References to files the harness has staged, for deployments where the browser executor cannot read the caller's filesystem.

minItems1



paths: optional array of string

File paths on the browser executor's filesystem.

minItems1

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "file\_upload"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_find\_config: object{ defer\_loading, enabled }

`find`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_find\_input: object{ query, tab\_id }

Find elements matching a natural-language description (e.g. "search bar", "add to
cart button") and return up to 20 matches with element references.

query: string

Natural-language description of the element(s) to find.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_find\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ query, tab\_id }

Find elements matching a natural-language description (e.g. "search bar", "add to
cart button") and return up to 20 matches with element references.

query: string

Natural-language description of the element(s) to find.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "find"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_form\_input\_config: object{ defer\_loading, enabled }

`form_input`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_form\_input\_input: object{ target, value, tab\_id }

Set the value of a form element (input, textarea, select, checkbox). Use a
boolean for checkboxes, an option value or text for selects.



target: object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



value: string or number or boolean

The value to set.

One of the following:

union\_member\_0: string

union\_member\_1: number

union\_member\_2: boolean

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_form\_input\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ target, value, tab\_id }

Set the value of a form element (input, textarea, select, checkbox). Use a
boolean for checkboxes, an option value or text for selects.



target: object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



value: string or number or boolean

The value to set.

One of the following:

union\_member\_0: string

union\_member\_1: number

union\_member\_2: boolean

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "form\_input"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_form\_input\_value: string or number or boolean

union\_member\_0: string

union\_member\_1: number

union\_member\_2: boolean



beta\_browser\_get\_page\_text\_config: object{ defer\_loading, enabled }

`get_page_text`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_get\_page\_text\_input: object{ tab\_id }

Return the page's visible text content as plain text, prioritizing article
content. Suited to articles, documentation, and other text-heavy pages.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_get\_page\_text\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ tab\_id }

Return the page's visible text content as plain text, prioritizing article
content. Suited to articles, documentation, and other text-heavy pages.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "get\_page\_text"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_browser\_hold\_key\_config: object{ defer\_loading, enabled }

`hold_key`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_hold\_key\_input: object{ duration, text, tab\_id }

Hold a key or key chord down for a duration, then release it. Uses the same key
names and "+" chord syntax as the key action.



duration: number

Seconds to hold the key down (maximum 30).

minimum0

maximum30

text: string

The key or chord to hold.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_hold\_key\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ duration, text, tab\_id }

Hold a key or key chord down for a duration, then release it. Uses the same key
names and "+" chord syntax as the key action.



duration: number

Seconds to hold the key down (maximum 30).

minimum0

maximum30

text: string

The key or chord to hold.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "hold\_key"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_hover\_config: object{ defer\_loading, enabled }

`hover`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_hover\_input: object{ target, tab\_id }

Move the cursor to a coordinate or element without clicking.



target: [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaBrowserRefTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



beta\_browser\_coordinate\_target: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0



beta\_browser\_ref\_target: object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_hover\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ target, tab\_id }

Move the cursor to a coordinate or element without clicking.



target: [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaBrowserRefTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



beta\_browser\_coordinate\_target: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0



beta\_browser\_ref\_target: object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "hover"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_browser\_javascript\_exec\_config: object{ defer\_loading, enabled }

`javascript_exec`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_javascript\_exec\_input: object{ text, tab\_id }

Execute JavaScript in the page context and return the value of the last
expression. The code runs with access to the DOM, `window`, and page variables.
Write the expression you want evaluated — do NOT use `return`.

text: string

JavaScript to execute in the page context.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_javascript\_exec\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ text, tab\_id }

Execute JavaScript in the page context and return the value of the last
expression. The code runs with access to the DOM, `window`, and page variables.
Write the expression you want evaluated — do NOT use `return`.

text: string

JavaScript to execute in the page context.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "javascript\_exec"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_key\_config: object{ defer\_loading, enabled }

`key`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_key\_input: object{ text, repeat, tab\_id }

Press a key or key chord. Use "+" to combine modifiers with a key (e.g. "ctrl+a",
"cmd+shift+p") and space to sequence presses (e.g. "Backspace Backspace Delete").
Common names like "Return", "Tab", "Escape", "BackSpace" are supported.

text: string

The key, chord, or space-separated sequence to press.



repeat: optional number

Number of times to repeat. Default 1.

minimum1

maximum100

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_key\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ text, repeat, tab\_id }

Press a key or key chord. Use "+" to combine modifiers with a key (e.g. "ctrl+a",
"cmd+shift+p") and space to sequence presses (e.g. "Backspace Backspace Delete").
Common names like "Return", "Tab", "Escape", "BackSpace" are supported.

text: string

The key, chord, or space-separated sequence to press.



repeat: optional number

Number of times to repeat. Default 1.

minimum1

maximum100

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "key"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_left\_click\_config: object{ defer\_loading, enabled }

`left_click`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_left\_click\_drag\_config: object{ defer\_loading, enabled }

`left_click_drag`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_left\_click\_drag\_input: object{ from, target, tab\_id }

Press at `from`, drag to `target`, release. Both must be coordinate targets.



from: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0



target: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_left\_click\_drag\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ from, target, tab\_id }

Press at `from`, drag to `target`, release. Both must be coordinate targets.



from: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0



target: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "left\_click\_drag"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_browser\_left\_click\_input: object{ target, modifiers, tab\_id }

Left-click at a viewport coordinate or on an element by reference.



target: [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaBrowserRefTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



beta\_browser\_coordinate\_target: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0



beta\_browser\_ref\_target: object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: optional string

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_left\_click\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ target, modifiers, tab\_id }

Left-click at a viewport coordinate or on an element by reference.



target: [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaBrowserRefTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



beta\_browser\_coordinate\_target: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0



beta\_browser\_ref\_target: object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: optional string

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "left\_click"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_browser\_left\_mouse\_down\_config: object{ defer\_loading, enabled }

`left_mouse_down`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_left\_mouse\_down\_input: object{ target, tab\_id }

Press and hold the left mouse button at a viewport coordinate. Pair with
left\_mouse\_up to perform a custom drag.



target: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_left\_mouse\_down\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ target, tab\_id }

Press and hold the left mouse button at a viewport coordinate. Pair with
left\_mouse\_up to perform a custom drag.



target: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "left\_mouse\_down"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_left\_mouse\_up\_config: object{ defer\_loading, enabled }

`left_mouse_up`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_left\_mouse\_up\_input: object{ target, tab\_id }

Release the left mouse button at a viewport coordinate.



target: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_left\_mouse\_up\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ target, tab\_id }

Release the left mouse button at a viewport coordinate.



target: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "left\_mouse\_up"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_list\_tabs\_config: object{ defer\_loading, enabled }

`list_tabs`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

beta\_browser\_list\_tabs\_input: object{  }

List all open tabs with each tab's tab\_id, title, and URL.



beta\_browser\_list\_tabs\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$

input: object{  }

List all open tabs with each tab's tab\_id, title, and URL.

name: "list\_tabs"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_browser\_middle\_click\_config: object{ defer\_loading, enabled }

`middle_click`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_middle\_click\_input: object{ target, modifiers, tab\_id }

Middle-click at a viewport coordinate or on an element by reference.



target: [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaBrowserRefTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



beta\_browser\_coordinate\_target: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0



beta\_browser\_ref\_target: object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: optional string

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_middle\_click\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ target, modifiers, tab\_id }

Middle-click at a viewport coordinate or on an element by reference.



target: [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaBrowserRefTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



beta\_browser\_coordinate\_target: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0



beta\_browser\_ref\_target: object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: optional string

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "middle\_click"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_browser\_mouse\_move\_config: object{ defer\_loading, enabled }

`mouse_move`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_mouse\_move\_input: object{ target, tab\_id }

Move the pointer to a viewport coordinate without clicking.



target: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_mouse\_move\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ target, tab\_id }

Move the pointer to a viewport coordinate without clicking.



target: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "mouse\_move"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_navigate\_config: object{ defer\_loading, enabled }

`navigate`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_navigate\_input: object{ url, tab\_id }

Navigate to a URL, or go back/forward/reload in history. The protocol may be
omitted (defaults to https://).

url: string

The URL to navigate to, or "back" / "forward" / "reload" for history navigation.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_navigate\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ url, tab\_id }

Navigate to a URL, or go back/forward/reload in history. The protocol may be
omitted (defaults to https://).

url: string

The URL to navigate to, or "back" / "forward" / "reload" for history navigation.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "navigate"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_new\_tab\_config: object{ defer\_loading, enabled }

`new_tab`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

beta\_browser\_new\_tab\_input: object{  }

Open a new empty tab and return its tab\_id.



beta\_browser\_new\_tab\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$

input: object{  }

Open a new empty tab and return its tab\_id.

name: "new\_tab"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_browser\_read\_console\_config: object{ defer\_loading, enabled }

`read_console`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_read\_console\_input: object{ tab\_id }

Return console output (log entries, errors, warnings) accumulated since the
driver attached to the tab and since the last read, one line per entry. An empty
result does not mean no traffic for a tab that predates attach.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_read\_console\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ tab\_id }

Return console output (log entries, errors, warnings) accumulated since the
driver attached to the tab and since the last read, one line per entry. An empty
result does not mean no traffic for a tab that predates attach.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "read\_console"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_browser\_read\_network\_config: object{ defer\_loading, enabled }

`read_network`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_read\_network\_input: object{ tab\_id }

Return the network requests (method, URL, status, MIME type, timing) recorded
since the driver attached to the tab and since the last read, one line per entry.
An empty result does not mean no traffic for a tab that predates attach.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_read\_network\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ tab\_id }

Return the network requests (method, URL, status, MIME type, timing) recorded
since the driver attached to the tab and since the last read, one line per entry.
An empty result does not mean no traffic for a tab that predates attach.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "read\_network"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_browser\_read\_page\_config: object{ defer\_loading, enabled }

`read_page`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_read\_page\_filter: "all" or "interactive"

"all"

"interactive"



beta\_browser\_read\_page\_input: object{ depth, filter, ref, tab\_id }

Return a structured accessibility tree of the page (or the subtree rooted at
`ref`), with element references like [ref\_7] that can be used as targets on later
actions. Output is capped at 50,000 characters — narrow with `ref` or a smaller
`depth` when exceeded.



depth: optional number

Maximum tree depth. Default 15.

minimum1



filter: optional "all" or "interactive"

Which elements to include. Omitted: every visible element. "interactive": interactive elements only. "all": additionally includes off-viewport elements.

One of the following:

"all"

"interactive"

ref: optional string

Element reference to read a subtree from. Omit to read from the page root.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_read\_page\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ depth, filter, ref, tab\_id }

Return a structured accessibility tree of the page (or the subtree rooted at
`ref`), with element references like [ref\_7] that can be used as targets on later
actions. Output is capped at 50,000 characters — narrow with `ref` or a smaller
`depth` when exceeded.



depth: optional number

Maximum tree depth. Default 15.

minimum1



filter: optional "all" or "interactive"

Which elements to include. Omitted: every visible element. "interactive": interactive elements only. "all": additionally includes off-viewport elements.

One of the following:

"all"

"interactive"

ref: optional string

Element reference to read a subtree from. Omit to read from the page root.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "read\_page"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_ref\_target: object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



beta\_browser\_right\_click\_config: object{ defer\_loading, enabled }

`right_click`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_right\_click\_input: object{ target, modifiers, tab\_id }

Right-click at a viewport coordinate or on an element by reference.



target: [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaBrowserRefTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



beta\_browser\_coordinate\_target: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0



beta\_browser\_ref\_target: object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: optional string

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_right\_click\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ target, modifiers, tab\_id }

Right-click at a viewport coordinate or on an element by reference.



target: [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaBrowserRefTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



beta\_browser\_coordinate\_target: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0



beta\_browser\_ref\_target: object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: optional string

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "right\_click"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_browser\_screenshot\_config: object{ defer\_loading, enabled }

`screenshot`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_screenshot\_input: object{ tab\_id }

Capture the current browser viewport.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_screenshot\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ tab\_id }

Capture the current browser viewport.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "screenshot"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_browser\_scroll\_config: object{ defer\_loading, enabled }

`scroll`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_scroll\_direction: "up" or "down" or "left" or "right"

"up"

"down"

"left"

"right"



beta\_browser\_scroll\_input: object{ scroll\_direction, target, scroll\_amount, tab\_id }

Scroll at a viewport position. `target` must be a coordinate target.



scroll\_direction: "up" or "down" or "left" or "right"

One of the following:

"up"

"down"

"left"

"right"



target: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0



scroll\_amount: optional number

Scroll-wheel notches (1–10). Default 3.

minimum1

maximum10

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_scroll\_to\_config: object{ defer\_loading, enabled }

`scroll_to`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_scroll\_to\_input: object{ target, tab\_id }

Scroll an element into view.



target: object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_scroll\_to\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ target, tab\_id }

Scroll an element into view.



target: object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "scroll\_to"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_scroll\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ scroll\_direction, target, scroll\_amount, tab\_id }

Scroll at a viewport position. `target` must be a coordinate target.



scroll\_direction: "up" or "down" or "left" or "right"

One of the following:

"up"

"down"

"left"

"right"



target: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0



scroll\_amount: optional number

Scroll-wheel notches (1–10). Default 3.

minimum1

maximum10

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "scroll"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_state\_block\_param: object{ type: "browser\_state", tabs, cache\_control, state\_changes }

The caller's browser state after a browser toolset member call —
the full inventory of open tabs, which tab is active, and any side
effects (tabs opened, download state changes) the call produced.

At most one per `tool_result`, only on a non-error result answering a
browser toolset member `tool_use`. The server renders the
model-visible text from it; the model never sees the raw fields.

type: "browser\_state"



tabs: array of [BetaBrowserStateTabEntry](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { tab\_id, title, url, active }

All tabs open in the browser after this call — the full inventory, not a delta. May be empty. Whenever non-empty, exactly one entry carries `active: true`.

maxItems100



tab\_id: string

The caller-assigned identifier for this tab, unique within the inventory.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



title: string

The title of the page the tab is showing. May be empty.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: string

The URL of the page the tab is showing. May be empty.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$

active: optional boolean

Whether this tab is the active tab after this call. Whenever `tabs` is non-empty, exactly one entry is marked `active: true`.



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



state\_changes: optional array of [BetaBrowserStateChange](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Tabs opened and download state changes during this call. "Nothing to report" is expressed by omitting the field, never by an empty list.

minItems1

maxItems200

One of the following:



beta\_browser\_state\_change\_tab\_opened: object{ type: "tab\_opened", tab\_id }

A tab this call's execution opened that remains open at its end —
the creation delta of the `tabs` inventory, not an event log.

Carries only the `tab_id`; the tab's `title` and `url` live on its
`tabs` entry, which must include the same `tab_id`. A tab opened
during a failed call gets no deferred `tab_opened`; it simply appears
in the next result's `tabs` inventory.

type: "tab\_opened"



tab\_id: string

The `tab_id` of the opened tab, present in `tabs`.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



beta\_browser\_state\_change\_download\_started: object{ type: "download\_started", download\_id, url }

A file download that started during this call.

type: "download\_started"



download\_id: string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



beta\_browser\_state\_change\_download\_completed: object{ type: "download\_completed", download\_id, url, 2 more }

A file download that finished during this call, reported with the
same `download_id` as its `download_started` — or without a prior
`download_started`, when the download finished during the call that
started it (at most one state change per `download_id` per result).

type: "download\_completed"



download\_id: string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



path: optional string

Where the executor saved the file, on the executor's filesystem. Only included when another tool in the same environment can read the file at that path.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



size\_bytes: optional number

The completed download's size.

minimum0



beta\_browser\_state\_change\_download\_failed: object{ type: "download\_failed", download\_id, url, error }

A file download that failed — or was cancelled — during this call.

type: "download\_failed"



download\_id: string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



error: optional string

The failure or cancellation detail, when known.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



beta\_browser\_state\_change: [BetaBrowserStateChangeTabOpened](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaBrowserStateChangeDownloadStarted](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaBrowserStateChangeDownloadCompleted](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaBrowserStateChangeDownloadFailed](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)



beta\_browser\_state\_change\_tab\_opened: object{ type: "tab\_opened", tab\_id }

A tab this call's execution opened that remains open at its end —
the creation delta of the `tabs` inventory, not an event log.

Carries only the `tab_id`; the tab's `title` and `url` live on its
`tabs` entry, which must include the same `tab_id`. A tab opened
during a failed call gets no deferred `tab_opened`; it simply appears
in the next result's `tabs` inventory.

type: "tab\_opened"



tab\_id: string

The `tab_id` of the opened tab, present in `tabs`.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



beta\_browser\_state\_change\_download\_started: object{ type: "download\_started", download\_id, url }

A file download that started during this call.

type: "download\_started"



download\_id: string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



beta\_browser\_state\_change\_download\_completed: object{ type: "download\_completed", download\_id, url, 2 more }

A file download that finished during this call, reported with the
same `download_id` as its `download_started` — or without a prior
`download_started`, when the download finished during the call that
started it (at most one state change per `download_id` per result).

type: "download\_completed"



download\_id: string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



path: optional string

Where the executor saved the file, on the executor's filesystem. Only included when another tool in the same environment can read the file at that path.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



size\_bytes: optional number

The completed download's size.

minimum0



beta\_browser\_state\_change\_download\_failed: object{ type: "download\_failed", download\_id, url, error }

A file download that failed — or was cancelled — during this call.

type: "download\_failed"



download\_id: string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



error: optional string

The failure or cancellation detail, when known.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



beta\_browser\_state\_change\_download\_completed: object{ type: "download\_completed", download\_id, url, 2 more }

A file download that finished during this call, reported with the
same `download_id` as its `download_started` — or without a prior
`download_started`, when the download finished during the call that
started it (at most one state change per `download_id` per result).

type: "download\_completed"



download\_id: string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



path: optional string

Where the executor saved the file, on the executor's filesystem. Only included when another tool in the same environment can read the file at that path.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



size\_bytes: optional number

The completed download's size.

minimum0



beta\_browser\_state\_change\_download\_failed: object{ type: "download\_failed", download\_id, url, error }

A file download that failed — or was cancelled — during this call.

type: "download\_failed"



download\_id: string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



error: optional string

The failure or cancellation detail, when known.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



beta\_browser\_state\_change\_download\_started: object{ type: "download\_started", download\_id, url }

A file download that started during this call.

type: "download\_started"



download\_id: string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



beta\_browser\_state\_change\_tab\_opened: object{ type: "tab\_opened", tab\_id }

A tab this call's execution opened that remains open at its end —
the creation delta of the `tabs` inventory, not an event log.

Carries only the `tab_id`; the tab's `title` and `url` live on its
`tabs` entry, which must include the same `tab_id`. A tab opened
during a failed call gets no deferred `tab_opened`; it simply appears
in the next result's `tabs` inventory.

type: "tab\_opened"



tab\_id: string

The `tab_id` of the opened tab, present in `tabs`.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



beta\_browser\_state\_tab\_entry: object{ tab\_id, title, url, active }

One open browser tab reported in a `browser_state` block's `tabs`
inventory.

`tab_id` is the caller-assigned identifier for the tab; `title` and
`url` describe the page the tab is currently showing and may be empty
strings (a blank tab legitimately has both empty). `active` marks the
tab that is active after this call; whenever `tabs` is non-empty,
exactly one entry is marked.



tab\_id: string

The caller-assigned identifier for this tab, unique within the inventory.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



title: string

The title of the page the tab is showing. May be empty.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: string

The URL of the page the tab is showing. May be empty.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$

active: optional boolean

Whether this tab is the active tab after this call. Whenever `tabs` is non-empty, exactly one entry is marked `active: true`.



beta\_browser\_switch\_tab\_config: object{ defer\_loading, enabled }

`switch_tab`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_switch\_tab\_input: object{ tab\_id }

Make the tab with the given tab\_id the active tab — the tab that actions without
a tab\_id apply to.

tab\_id: string

The tab to switch to.



beta\_browser\_switch\_tab\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ tab\_id }

Make the tab with the given tab\_id the active tab — the tab that actions without
a tab\_id apply to.

tab\_id: string

The tab to switch to.

name: "switch\_tab"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_browser\_tool\_use\_block: [BetaBrowserNavigateToolUseBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaBrowserListTabsToolUseBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaBrowserNewTabToolUseBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 28 more



beta\_browser\_navigate\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_browser\_list\_tabs\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$

input: object{  }

List all open tabs with each tab's tab\_id, title, and URL.

name: "list\_tabs"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_new\_tab\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$

input: object{  }

Open a new empty tab and return its tab\_id.

name: "new\_tab"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_switch\_tab\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ tab\_id }

Make the tab with the given tab\_id the active tab — the tab that actions without
a tab\_id apply to.

tab\_id: string

The tab to switch to.

name: "switch\_tab"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_close\_tab\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ tab\_id }

Close the tab with the given tab\_id.

tab\_id: string

The tab to close.

name: "close\_tab"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_read\_page\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_browser\_get\_page\_text\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ tab\_id }

Return the page's visible text content as plain text, prioritizing article
content. Suited to articles, documentation, and other text-heavy pages.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "get\_page\_text"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_read\_console\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ tab\_id }

Return console output (log entries, errors, warnings) accumulated since the
driver attached to the tab and since the last read, one line per entry. An empty
result does not mean no traffic for a tab that predates attach.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "read\_console"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_read\_network\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ tab\_id }

Return the network requests (method, URL, status, MIME type, timing) recorded
since the driver attached to the tab and since the last read, one line per entry.
An empty result does not mean no traffic for a tab that predates attach.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "read\_network"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_find\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_browser\_form\_input\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_browser\_file\_upload\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_browser\_scroll\_to\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_browser\_screenshot\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ tab\_id }

Capture the current browser viewport.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "screenshot"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_zoom\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_browser\_left\_click\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ target, modifiers, tab\_id }

Left-click at a viewport coordinate or on an element by reference.

name: "left\_click"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_right\_click\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ target, modifiers, tab\_id }

Right-click at a viewport coordinate or on an element by reference.

name: "right\_click"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_middle\_click\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ target, modifiers, tab\_id }

Middle-click at a viewport coordinate or on an element by reference.

name: "middle\_click"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_double\_click\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ target, modifiers, tab\_id }

Double left-click at a viewport coordinate or on an element by reference.

name: "double\_click"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_triple\_click\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ target, modifiers, tab\_id }

Triple left-click at a viewport coordinate or on an element by reference
(typically selects a line or paragraph).

name: "triple\_click"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_hover\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ target, tab\_id }

Move the cursor to a coordinate or element without clicking.

name: "hover"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_left\_click\_drag\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ from, target, tab\_id }

Press at `from`, drag to `target`, release. Both must be coordinate targets.

name: "left\_click\_drag"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_left\_mouse\_down\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_browser\_left\_mouse\_up\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_browser\_mouse\_move\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_browser\_scroll\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_browser\_type\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_browser\_key\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_browser\_hold\_key\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_browser\_wait\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_browser\_javascript\_exec\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_browser\_toolset\_20260801: object{ type: "browser\_toolset\_20260801", cache\_control, configs }

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.

type: "browser\_toolset\_20260801"



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



configs: optional object{ type, close\_tab, double\_click, 28 more }

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



beta\_browser\_toolset\_configs: object{ type, close\_tab, double\_click, 28 more }

Per-member configuration for `browser_toolset_20260801`: one
optional field per member tool, keyed by the member name — the same
name the member's `tool_use` blocks carry. Every member is an
accepted key, and a member's defaults apply wherever its key is
absent. Unknown keys are rejected: the field set is this toolset
version's complete member set.



type: optional object{ defer\_loading, enabled }

`type`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



close\_tab: optional object{ defer\_loading, enabled }

`close_tab`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



double\_click: optional object{ defer\_loading, enabled }

`double_click`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



file\_upload: optional object{ defer\_loading, enabled }

`file_upload`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



find: optional object{ defer\_loading, enabled }

`find`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



form\_input: optional object{ defer\_loading, enabled }

`form_input`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



get\_page\_text: optional object{ defer\_loading, enabled }

`get_page_text`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



hold\_key: optional object{ defer\_loading, enabled }

`hold_key`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



hover: optional object{ defer\_loading, enabled }

`hover`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



javascript\_exec: optional object{ defer\_loading, enabled }

`javascript_exec`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



key: optional object{ defer\_loading, enabled }

`key`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_click: optional object{ defer\_loading, enabled }

`left_click`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_click\_drag: optional object{ defer\_loading, enabled }

`left_click_drag`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_mouse\_down: optional object{ defer\_loading, enabled }

`left_mouse_down`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_mouse\_up: optional object{ defer\_loading, enabled }

`left_mouse_up`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



list\_tabs: optional object{ defer\_loading, enabled }

`list_tabs`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



middle\_click: optional object{ defer\_loading, enabled }

`middle_click`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



mouse\_move: optional object{ defer\_loading, enabled }

`mouse_move`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



navigate: optional object{ defer\_loading, enabled }

`navigate`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



new\_tab: optional object{ defer\_loading, enabled }

`new_tab`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



read\_console: optional object{ defer\_loading, enabled }

`read_console`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



read\_network: optional object{ defer\_loading, enabled }

`read_network`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



read\_page: optional object{ defer\_loading, enabled }

`read_page`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



right\_click: optional object{ defer\_loading, enabled }

`right_click`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



screenshot: optional object{ defer\_loading, enabled }

`screenshot`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



scroll: optional object{ defer\_loading, enabled }

`scroll`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



scroll\_to: optional object{ defer\_loading, enabled }

`scroll_to`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



switch\_tab: optional object{ defer\_loading, enabled }

`switch_tab`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



triple\_click: optional object{ defer\_loading, enabled }

`triple_click`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



wait: optional object{ defer\_loading, enabled }

`wait`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



zoom: optional object{ defer\_loading, enabled }

`zoom`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_triple\_click\_config: object{ defer\_loading, enabled }

`triple_click`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_triple\_click\_input: object{ target, modifiers, tab\_id }

Triple left-click at a viewport coordinate or on an element by reference
(typically selects a line or paragraph).



target: [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaBrowserRefTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



beta\_browser\_coordinate\_target: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0



beta\_browser\_ref\_target: object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: optional string

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_triple\_click\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ target, modifiers, tab\_id }

Triple left-click at a viewport coordinate or on an element by reference
(typically selects a line or paragraph).



target: [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaBrowserRefTarget](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



beta\_browser\_coordinate\_target: object{ type: "coordinate", x, y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: "coordinate"



x: number

Pixels from the left edge of the viewport.

minimum0



y: number

Pixels from the top edge of the viewport.

minimum0



beta\_browser\_ref\_target: object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: optional string

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "triple\_click"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_browser\_type\_config: object{ defer\_loading, enabled }

`type`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_type\_input: object{ text, tab\_id }

Type a literal string at the current focus.

text: string

The text to type.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_type\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ text, tab\_id }

Type a literal string at the current focus.

text: string

The text to type.

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "type"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_wait\_config: object{ defer\_loading, enabled }

`wait`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_wait\_input: object{ duration, tab\_id }

Pause for the given duration.



duration: number

Seconds to wait (maximum 30).

minimum0

maximum30

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_wait\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ duration, tab\_id }

Pause for the given duration.



duration: number

Seconds to wait (maximum 30).

minimum0

maximum30

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "wait"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_browser\_zoom\_config: object{ defer\_loading, enabled }

`zoom`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_browser\_zoom\_input: object{ region, tab\_id }

Return a cropped screenshot of the given viewport region, scaled up for closer
inspection — useful for small icons, buttons, or text. Coordinates are in the
same viewport-pixel space as a full screenshot.



region: array of number

[x0, y0, x1, y1] in viewport pixels.

minItems4

maxItems4

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.



beta\_browser\_zoom\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ region, tab\_id }

Return a cropped screenshot of the given viewport region, scaled up for closer
inspection — useful for small icons, buttons, or text. Coordinates are in the
same viewport-pixel space as a full screenshot.



region: array of number

[x0, y0, x1, y1] in viewport pixels.

minItems4

maxItems4

tab\_id: optional string

Tab to act on. Defaults to the active tab when omitted.

name: "zoom"

toolset\_name: "browser"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_cache\_control\_ephemeral: object{ type: "ephemeral", ttl }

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

beta\_cache\_creation: object{ ephemeral\_1h\_input\_tokens, ephemeral\_5m\_input\_tokens }



ephemeral\_1h\_input\_tokens: number

The number of input tokens used to create the 1 hour cache entry.

minimum0



ephemeral\_5m\_input\_tokens: number

The number of input tokens used to create the 5 minute cache entry.

minimum0



beta\_cache\_miss\_messages\_changed: object{ type: "messages\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `messages` differ from the previous request's in an earlier entry, instead of only having entries appended. The `model`, `system`, and `tools` match.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: "messages\_changed"

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



beta\_cache\_miss\_model\_changed: object{ type: "model\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `model` or `speed` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: "model\_changed"

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



beta\_cache\_miss\_previous\_message\_not\_found: object{ type: "previous\_message\_not\_found" }

A `cache_miss_reason` for when the API doesn't have a stored record of the request that `diagnostics.previous_message_id` references.

This doesn't mean that this request changed.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: "previous\_message\_not\_found"



beta\_cache\_miss\_reason: [BetaCacheMissModelChanged](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCacheMissSystemChanged](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCacheMissToolsChanged](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 3 more



beta\_cache\_miss\_model\_changed: object{ type: "model\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `model` or `speed` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: "model\_changed"

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



beta\_cache\_miss\_system\_changed: object{ type: "system\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `system` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: "system\_changed"

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



beta\_cache\_miss\_tools\_changed: object{ type: "tools\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `tools` differ from the previous request's, for example because tools were added, removed, or reordered.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: "tools\_changed"

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



beta\_cache\_miss\_messages\_changed: object{ type: "messages\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `messages` differ from the previous request's in an earlier entry, instead of only having entries appended. The `model`, `system`, and `tools` match.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: "messages\_changed"

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



beta\_cache\_miss\_previous\_message\_not\_found: object{ type: "previous\_message\_not\_found" }

A `cache_miss_reason` for when the API doesn't have a stored record of the request that `diagnostics.previous_message_id` references.

This doesn't mean that this request changed.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: "previous\_message\_not\_found"



beta\_cache\_miss\_unavailable: object{ type: "unavailable" }

A `cache_miss_reason` for when the API can't give a diagnosis. The request itself was processed normally.

This includes a request whose `model`, `system`, and `tools` match the previous request's but whose other prompt-affecting parameters, such as `thinking` or `tool_choice`, differ.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: "unavailable"



beta\_cache\_miss\_system\_changed: object{ type: "system\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `system` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: "system\_changed"

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



beta\_cache\_miss\_tools\_changed: object{ type: "tools\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `tools` differ from the previous request's, for example because tools were added, removed, or reordered.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: "tools\_changed"

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



beta\_cache\_miss\_unavailable: object{ type: "unavailable" }

A `cache_miss_reason` for when the API can't give a diagnosis. The request itself was processed normally.

This includes a request whose `model`, `system`, and `tools` match the previous request's but whose other prompt-affecting parameters, such as `thinking` or `tool_choice`, differ.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: "unavailable"



beta\_citation\_char\_location: object{ type: "char\_location", cited\_text, document\_index, 4 more }

type: "char\_location"

cited\_text: string



document\_index: number

minimum0

document\_title: string

end\_char\_index: number

file\_id: string



start\_char\_index: number

minimum0



beta\_citation\_char\_location\_param: object{ type: "char\_location", cited\_text, document\_index, 3 more }

type: "char\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string

minLength1

maxLength500

end\_char\_index: number



start\_char\_index: number

minimum0



beta\_citation\_config: object{ enabled }

enabled: boolean



beta\_citation\_content\_block\_location: object{ type: "content\_block\_location", cited\_text, document\_index, 4 more }

type: "content\_block\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0

document\_title: string



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

file\_id: string



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0



beta\_citation\_content\_block\_location\_param: object{ type: "content\_block\_location", cited\_text, document\_index, 3 more }

type: "content\_block\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0



document\_title: string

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

beta\_citation\_page\_location: object{ type: "page\_location", cited\_text, document\_index, 4 more }

type: "page\_location"

cited\_text: string



document\_index: number

minimum0

document\_title: string

end\_page\_number: number

file\_id: string



start\_page\_number: number

minimum1



beta\_citation\_page\_location\_param: object{ type: "page\_location", cited\_text, document\_index, 3 more }

type: "page\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string

minLength1

maxLength500

end\_page\_number: number



start\_page\_number: number

minimum1



beta\_citation\_search\_result\_location: object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }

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

title: string



beta\_citation\_search\_result\_location\_param: object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }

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

title: string



beta\_citation\_web\_search\_result\_location\_param: object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }

type: "web\_search\_result\_location"

cited\_text: string

encrypted\_index: string



title: string

minLength1

maxLength512



url: string

minLength1



beta\_citations\_config\_param: object{ enabled }

enabled: optional boolean



beta\_citations\_delta: object{ type: "citations\_delta", citation }

type: "citations\_delta"



citation: [BetaCitationCharLocation](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCitationPageLocation](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCitationContentBlockLocation](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 2 more

One of the following:



beta\_citation\_char\_location: object{ type: "char\_location", cited\_text, document\_index, 4 more }

type: "char\_location"

cited\_text: string



document\_index: number

minimum0

document\_title: string

end\_char\_index: number

file\_id: string



start\_char\_index: number

minimum0



beta\_citation\_page\_location: object{ type: "page\_location", cited\_text, document\_index, 4 more }

type: "page\_location"

cited\_text: string



document\_index: number

minimum0

document\_title: string

end\_page\_number: number

file\_id: string



start\_page\_number: number

minimum1



beta\_citation\_content\_block\_location: object{ type: "content\_block\_location", cited\_text, document\_index, 4 more }

type: "content\_block\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0

document\_title: string



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

file\_id: string



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0



beta\_citations\_web\_search\_result\_location: object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }

type: "web\_search\_result\_location"

cited\_text: string

encrypted\_index: string



title: string

maxLength512

url: string



beta\_citation\_search\_result\_location: object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }

type: "search\_result\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: number

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: string



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0

title: string



beta\_citations\_web\_search\_result\_location: object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }

type: "web\_search\_result\_location"

cited\_text: string

encrypted\_index: string



title: string

maxLength512

url: string



beta\_clear\_thinking\_20251015\_edit: object{ type: "clear\_thinking\_20251015", keep }

type: "clear\_thinking\_20251015"



keep: optional [BetaThinkingTurns](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaAllThinkingTurns](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or "all"

Number of most recent assistant turns to keep thinking blocks for. Older turns will have their thinking blocks removed.

One of the following:



beta\_thinking\_turns: object{ type: "thinking\_turns", value }

type: "thinking\_turns"



value: number

minimum1



beta\_all\_thinking\_turns: object{ type: "all" }

type: "all"

union\_member\_2: "all"



beta\_clear\_thinking\_20251015\_edit\_response: object{ type: "clear\_thinking\_20251015", cleared\_input\_tokens, cleared\_thinking\_turns }

type: "clear\_thinking\_20251015"

The type of context management edit applied.



cleared\_input\_tokens: number

Number of input tokens cleared by this edit.

minimum0



cleared\_thinking\_turns: number

Number of thinking turns that were cleared.

minimum0



beta\_clear\_tool\_uses\_20250919\_edit: object{ type: "clear\_tool\_uses\_20250919", clear\_at\_least, clear\_tool\_inputs, 3 more }

type: "clear\_tool\_uses\_20250919"



clear\_at\_least: optional object{ type: "input\_tokens", value }

Minimum number of tokens that must be cleared when triggered. Context will only be modified if at least this many tokens can be removed.

type: "input\_tokens"



value: number

minimum0



clear\_tool\_inputs: optional boolean or array of string

Whether to clear all tool inputs (bool) or specific tool inputs to clear (list)

One of the following:

union\_member\_0: boolean

union\_member\_1: array of string

exclude\_tools: optional array of string

Tool names whose uses are preserved from clearing



keep: optional object{ type: "tool\_uses", value }

Number of tool uses to retain in the conversation

type: "tool\_uses"



value: number

minimum0



trigger: optional [BetaInputTokensTrigger](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaToolUsesTrigger](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Condition that triggers the context management strategy

One of the following:



beta\_input\_tokens\_trigger: object{ type: "input\_tokens", value }

type: "input\_tokens"



value: number

minimum1



beta\_tool\_uses\_trigger: object{ type: "tool\_uses", value }

type: "tool\_uses"



value: number

minimum1



beta\_clear\_tool\_uses\_20250919\_edit\_response: object{ type: "clear\_tool\_uses\_20250919", cleared\_input\_tokens, cleared\_tool\_uses }

type: "clear\_tool\_uses\_20250919"

The type of context management edit applied.



cleared\_input\_tokens: number

Number of input tokens cleared by this edit.

minimum0



cleared\_tool\_uses: number

Number of tool uses that were cleared.

minimum0



beta\_code\_execution\_output\_block: object{ type: "code\_execution\_output", file\_id }

type: "code\_execution\_output"

file\_id: string



beta\_code\_execution\_output\_block\_param: object{ type: "code\_execution\_output", file\_id }

type: "code\_execution\_output"

file\_id: string



beta\_code\_execution\_result\_block: object{ type: "code\_execution\_result", content, return\_code, 2 more }

type: "code\_execution\_result"



content: array of [BetaCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "code\_execution\_output", file\_id }

type: "code\_execution\_output"

file\_id: string

return\_code: number

stderr: string

stdout: string



beta\_code\_execution\_result\_block\_param: object{ type: "code\_execution\_result", content, return\_code, 2 more }

type: "code\_execution\_result"



content: array of [BetaCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "code\_execution\_output", file\_id }

type: "code\_execution\_output"

file\_id: string

return\_code: number

stderr: string

stdout: string



beta\_code\_execution\_tool\_20250522: object{ type: "code\_execution\_20250522", name, allowed\_callers, 3 more }

type: "code\_execution\_20250522"



name: "code\_execution"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



beta\_code\_execution\_tool\_20250825: object{ type: "code\_execution\_20250825", name, allowed\_callers, 3 more }

type: "code\_execution\_20250825"



name: "code\_execution"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



beta\_code\_execution\_tool\_20260120: object{ type: "code\_execution\_20260120", name, allowed\_callers, 3 more }

Code execution tool with REPL state persistence (daemon mode + gVisor checkpoint).

type: "code\_execution\_20260120"



name: "code\_execution"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



beta\_code\_execution\_tool\_20260521: object{ type: "code\_execution\_20260521", name, allowed\_callers, 3 more }

Code execution tool with REPL state persistence.

type: "code\_execution\_20260521"



name: "code\_execution"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



beta\_code\_execution\_tool\_result\_block: object{ type: "code\_execution\_tool\_result", content, tool\_use\_id }

type: "code\_execution\_tool\_result"



content: [BetaCodeExecutionToolResultError](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCodeExecutionResultBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaEncryptedCodeExecutionResultBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_code\_execution\_tool\_result\_error: object{ type: "code\_execution\_tool\_result\_error", error\_code }

type: "code\_execution\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "unavailable" or "too\_many\_requests" or "execution\_time\_exceeded"

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"



beta\_code\_execution\_result\_block: object{ type: "code\_execution\_result", content, return\_code, 2 more }

type: "code\_execution\_result"



content: array of [BetaCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "code\_execution\_output", file\_id }

type: "code\_execution\_output"

file\_id: string

return\_code: number

stderr: string

stdout: string



beta\_encrypted\_code\_execution\_result\_block: object{ type: "encrypted\_code\_execution\_result", content, encrypted\_stdout, 2 more }

Code execution result with encrypted stdout for PFC + web\_search results.

type: "encrypted\_code\_execution\_result"



content: array of [BetaCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "code\_execution\_output", file\_id }

type: "code\_execution\_output"

file\_id: string

encrypted\_stdout: string

return\_code: number

stderr: string



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_code\_execution\_tool\_result\_block\_content: [BetaCodeExecutionToolResultError](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCodeExecutionResultBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaEncryptedCodeExecutionResultBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)



beta\_code\_execution\_tool\_result\_error: object{ type: "code\_execution\_tool\_result\_error", error\_code }

type: "code\_execution\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "unavailable" or "too\_many\_requests" or "execution\_time\_exceeded"

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"



beta\_code\_execution\_result\_block: object{ type: "code\_execution\_result", content, return\_code, 2 more }

type: "code\_execution\_result"



content: array of [BetaCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "code\_execution\_output", file\_id }

type: "code\_execution\_output"

file\_id: string

return\_code: number

stderr: string

stdout: string



beta\_encrypted\_code\_execution\_result\_block: object{ type: "encrypted\_code\_execution\_result", content, encrypted\_stdout, 2 more }

Code execution result with encrypted stdout for PFC + web\_search results.

type: "encrypted\_code\_execution\_result"



content: array of [BetaCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "code\_execution\_output", file\_id }

type: "code\_execution\_output"

file\_id: string

encrypted\_stdout: string

return\_code: number

stderr: string



beta\_code\_execution\_tool\_result\_block\_param: object{ type: "code\_execution\_tool\_result", content, tool\_use\_id, cache\_control }

type: "code\_execution\_tool\_result"



content: [BetaCodeExecutionToolResultErrorParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCodeExecutionResultBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaEncryptedCodeExecutionResultBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



beta\_code\_execution\_tool\_result\_block\_param\_content: [BetaCodeExecutionToolResultErrorParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCodeExecutionResultBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaEncryptedCodeExecutionResultBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)



beta\_code\_execution\_tool\_result\_error\_param: object{ type: "code\_execution\_tool\_result\_error", error\_code }

type: "code\_execution\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "unavailable" or "too\_many\_requests" or "execution\_time\_exceeded"

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"



beta\_code\_execution\_result\_block\_param: object{ type: "code\_execution\_result", content, return\_code, 2 more }

type: "code\_execution\_result"



content: array of [BetaCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "code\_execution\_output", file\_id }

type: "code\_execution\_output"

file\_id: string

return\_code: number

stderr: string

stdout: string



beta\_encrypted\_code\_execution\_result\_block\_param: object{ type: "encrypted\_code\_execution\_result", content, encrypted\_stdout, 2 more }

Code execution result with encrypted stdout for PFC + web\_search results.

type: "encrypted\_code\_execution\_result"



content: array of [BetaCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "code\_execution\_output", file\_id }

type: "code\_execution\_output"

file\_id: string

encrypted\_stdout: string

return\_code: number

stderr: string



beta\_code\_execution\_tool\_result\_error: object{ type: "code\_execution\_tool\_result\_error", error\_code }

type: "code\_execution\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "unavailable" or "too\_many\_requests" or "execution\_time\_exceeded"

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"



beta\_code\_execution\_tool\_result\_error\_code: "invalid\_tool\_input" or "unavailable" or "too\_many\_requests" or "execution\_time\_exceeded"

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"



beta\_code\_execution\_tool\_result\_error\_param: object{ type: "code\_execution\_tool\_result\_error", error\_code }

type: "code\_execution\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "unavailable" or "too\_many\_requests" or "execution\_time\_exceeded"

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"



beta\_compact\_20260112\_edit: object{ type: "compact\_20260112", instructions, pause\_after\_compaction, trigger }

Automatically compact older context when reaching the configured trigger threshold.

type: "compact\_20260112"

instructions: optional string

Additional instructions for summarization.

pause\_after\_compaction: optional boolean

Whether to pause after compaction and return the compaction block to the user.



trigger: optional object{ type: "input\_tokens", value }

When to trigger compaction. Defaults to 150000 input tokens.

type: "input\_tokens"



value: number

minimum1



beta\_compaction\_block: object{ type: "compaction", content, encrypted\_content, 2 more }

A compaction block returned when autocompact is triggered.

When content is None, it indicates the compaction failed to produce a valid
summary (e.g., malformed output from the model). Clients may round-trip
compaction blocks with null content; the server treats them as no-ops.

type: "compaction"

content: string

Summary of compacted content, or null if compaction failed

encrypted\_content: string⁠

Opaque metadata from prior compaction, to be round-tripped verbatim

signature: optional string⁠

Signature over the summary, to be sent back with the block verbatim



tool\_changes: optional array of [BetaResponseToolAdditionBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaResponseToolRemovalBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)⁠

The tool changes of the compacted range: the `tool_addition` and `tool_removal` blocks that take the request's `tools` to the tool set in effect at the end of the range, or `[]` when the range changed no tool. Absent when the server did not compute them. Send the block back unchanged.

One of the following:



beta\_response\_tool\_addition\_block: object{ type: "tool\_addition", tool }

An entry of a `compaction` block's `tool_changes`: a tool the
compacted range made available, as a reference to a `tools` entry or
MCP toolset, or as the tool definition in effect at the end of the
range, by value. Send it back unchanged.



beta\_response\_tool\_removal\_block: object{ type: "tool\_removal", tool }

An entry of a `compaction` block's `tool_changes`: a tool of the
request's `tools` (or an MCP tool or toolset) that the compacted range
withdrew. Send it back unchanged.



beta\_compaction\_block\_param: object{ type: "compaction", cache\_control, content, 3 more }

A compaction block containing summary of previous context.

Users should round-trip these blocks from responses to subsequent requests
to maintain context across compaction boundaries.

When content is None, the block represents a failed compaction. The server
treats these as no-ops. Empty string content is not allowed.

type: "compaction"



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

content: optional string

Summary of previously compacted content, or null if compaction failed

encrypted\_content: optional string⁠

Opaque metadata from prior compaction, to be round-tripped verbatim

signature: optional string⁠

The block's signature as returned, to be sent back verbatim



tool\_changes: optional array of [BetaRequestToolAdditionBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaRequestToolRemovalBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)⁠

The tool changes of the compacted range, as the server returned them on this block: the `tool_addition` and `tool_removal` entries that take the request's `tools` to the tool set in effect at the end of the range. Send them back unchanged with the block.

One of the following:



beta\_request\_tool\_addition\_block: object{ type: "tool\_addition", tool, cache\_control }

Mid-conversation directive to make a tool available.

`tool` is a reference to a tool (or MCP toolset) declared in the
request's `tools`. Under the `inline-tools-2026-09-15` beta it may
instead be a reference to a tool defined earlier in `messages`, or a
`tool_definition` object that carries an inline tool definition in
`definition` (the same object a `tools` entry holds). An `mcp_toolset`
definition also requires the `mcp-client-2026-09-15` beta. The tool is
offered to the model from this point in the conversation onward.



beta\_request\_tool\_removal\_block: object{ type: "tool\_removal", tool, cache\_control }

Mid-conversation directive to withdraw a tool.

`tool` references a tool (or MCP toolset) by name: one declared in the
request's `tools` or defined earlier in `messages`. It is no longer
offered to the model from this point in the conversation onward.



beta\_compaction\_config: object{ type: "summarize", instructions }

Compact the whole conversation and return a signed `compaction` block,
alone, that a later request sends back first in `messages`, in place of
the messages it summarizes. There is no trigger and no pause flag: sending
the parameter compacts, and nothing is sampled after the block.

The summarization prompt is the server's own unless `instructions` are
given, which then replace it for this request; a value that is empty or
only whitespace counts as absent.

type: "summarize"



instructions: optional string

Replaces the server's default summarization prompt for this request. An empty or whitespace-only value counts as absent.

maxLength16384



beta\_compaction\_content\_block\_delta: object{ type: "compaction\_delta", content, encrypted\_content }

type: "compaction\_delta"

content: string

encrypted\_content: string⁠

Opaque metadata from prior compaction, to be round-tripped verbatim



beta\_compaction\_iteration\_usage: object{ type: "compaction", cache\_creation, cache\_creation\_input\_tokens, 3 more }

Token usage for a compaction iteration.

type: "compaction"

Usage for a compaction iteration



cache\_creation: object{ ephemeral\_1h\_input\_tokens, ephemeral\_5m\_input\_tokens }

Breakdown of cached tokens by TTL



ephemeral\_1h\_input\_tokens: number

The number of input tokens used to create the 1 hour cache entry.

minimum0



ephemeral\_5m\_input\_tokens: number

The number of input tokens used to create the 5 minute cache entry.

minimum0



cache\_creation\_input\_tokens: number

The number of input tokens used to create the cache entry.

minimum0



cache\_read\_input\_tokens: number

The number of input tokens read from the cache.

minimum0



input\_tokens: number

The number of input tokens which were used.

minimum0



output\_tokens: number

The number of output tokens which were used.

minimum0



beta\_computer\_cursor\_position\_config: object{ defer\_loading, enabled }

`cursor_position`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

beta\_computer\_cursor\_position\_input: object{  }

Get the current (x, y) pixel coordinate of the cursor.



beta\_computer\_cursor\_position\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$

input: object{  }

Get the current (x, y) pixel coordinate of the cursor.

name: "cursor\_position"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_computer\_double\_click\_config: object{ defer\_loading, enabled }

`double_click`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_computer\_double\_click\_input: object{ coordinate, text }

Double-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



coordinate: optional array of number

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



beta\_computer\_double\_click\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ coordinate, text }

Double-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



coordinate: optional array of number

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: "double\_click"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_computer\_hold\_key\_config: object{ defer\_loading, enabled }

`hold_key`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_computer\_hold\_key\_input: object{ duration, text }

Hold down a key or key-combination for a specified duration. Uses the same key
syntax as `key`.



duration: number

Duration to hold the key, in seconds.

maximum300

text: string

The key or key-combination to hold.



beta\_computer\_hold\_key\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ duration, text }

Hold down a key or key-combination for a specified duration. Uses the same key
syntax as `key`.



duration: number

Duration to hold the key, in seconds.

maximum300

text: string

The key or key-combination to hold.

name: "hold\_key"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_computer\_key\_config: object{ defer\_loading, enabled }

`key`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_computer\_key\_input: object{ text, repeat }

Press a key or key-combination on the keyboard. Use "+" to combine modifiers with
a key (e.g. "ctrl+s", "alt+Tab", "ctrl+shift+Escape"). Key names are
case-insensitive; common names like "Return", "Tab", "Escape", "Up", "Down",
"Left", "Right", "Home", "End", "Page\_Up", "Page\_Down", "Delete", "BackSpace" are
supported.

text: string

The key or key-combination to press.



repeat: optional number

Number of times to repeat the key press. Default is 1.

minimum1

maximum100



beta\_computer\_key\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ text, repeat }

Press a key or key-combination on the keyboard. Use "+" to combine modifiers with
a key (e.g. "ctrl+s", "alt+Tab", "ctrl+shift+Escape"). Key names are
case-insensitive; common names like "Return", "Tab", "Escape", "Up", "Down",
"Left", "Right", "Home", "End", "Page\_Up", "Page\_Down", "Delete", "BackSpace" are
supported.

text: string

The key or key-combination to press.



repeat: optional number

Number of times to repeat the key press. Default is 1.

minimum1

maximum100

name: "key"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_computer\_left\_click\_config: object{ defer\_loading, enabled }

`left_click`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_computer\_left\_click\_drag\_config: object{ defer\_loading, enabled }

`left_click_drag`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_computer\_left\_click\_drag\_input: object{ coordinate, start\_coordinate, text }

Click and drag the cursor from `start_coordinate` to `coordinate`.



coordinate: array of number

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2



start\_coordinate: array of number

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



beta\_computer\_left\_click\_drag\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ coordinate, start\_coordinate, text }

Click and drag the cursor from `start_coordinate` to `coordinate`.



coordinate: array of number

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2



start\_coordinate: array of number

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: "left\_click\_drag"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_computer\_left\_click\_input: object{ coordinate, text }

Click the left mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



coordinate: optional array of number

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



beta\_computer\_left\_click\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ coordinate, text }

Click the left mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



coordinate: optional array of number

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: "left\_click"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_computer\_left\_mouse\_down\_config: object{ defer\_loading, enabled }

`left_mouse_down`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

beta\_computer\_left\_mouse\_down\_input: object{  }

Press and hold the left mouse button at the current cursor position.



beta\_computer\_left\_mouse\_down\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$

input: object{  }

Press and hold the left mouse button at the current cursor position.

name: "left\_mouse\_down"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_computer\_left\_mouse\_up\_config: object{ defer\_loading, enabled }

`left_mouse_up`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

beta\_computer\_left\_mouse\_up\_input: object{  }

Release the left mouse button.



beta\_computer\_left\_mouse\_up\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$

input: object{  }

Release the left mouse button.

name: "left\_mouse\_up"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_computer\_middle\_click\_config: object{ defer\_loading, enabled }

`middle_click`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_computer\_middle\_click\_input: object{ coordinate, text }

Click the middle mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



coordinate: optional array of number

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



beta\_computer\_middle\_click\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ coordinate, text }

Click the middle mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



coordinate: optional array of number

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: "middle\_click"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_computer\_mouse\_move\_config: object{ defer\_loading, enabled }

`mouse_move`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_computer\_mouse\_move\_input: object{ coordinate }

Move the cursor to a specified (x, y) pixel coordinate. Use this ONLY to hover
without clicking; otherwise use a click action directly.



coordinate: array of number

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2



beta\_computer\_mouse\_move\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ coordinate }

Move the cursor to a specified (x, y) pixel coordinate. Use this ONLY to hover
without clicking; otherwise use a click action directly.



coordinate: array of number

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

name: "mouse\_move"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_computer\_right\_click\_config: object{ defer\_loading, enabled }

`right_click`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_computer\_right\_click\_input: object{ coordinate, text }

Click the right mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



coordinate: optional array of number

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



beta\_computer\_right\_click\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ coordinate, text }

Click the right mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



coordinate: optional array of number

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: "right\_click"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_computer\_screenshot\_config: object{ defer\_loading, enabled }

`screenshot`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

beta\_computer\_screenshot\_input: object{  }

Take a screenshot of the screen.



beta\_computer\_screenshot\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$

input: object{  }

Take a screenshot of the screen.

name: "screenshot"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_computer\_scroll\_config: object{ defer\_loading, enabled }

`scroll`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_computer\_scroll\_direction: "up" or "down" or "left" or "right"

"up"

"down"

"left"

"right"



beta\_computer\_scroll\_input: object{ scroll\_amount, scroll\_direction, coordinate, text }

Scroll the screen at the specified (x, y) pixel coordinate, or the current cursor
position if `coordinate` is omitted. Do NOT use PageUp/PageDown to scroll.

scroll\_amount: number

Number of 'clicks' of the scroll wheel.



scroll\_direction: "up" or "down" or "left" or "right"

One of the following:

"up"

"down"

"left"

"right"



coordinate: optional array of number

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



beta\_computer\_scroll\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ scroll\_amount, scroll\_direction, coordinate, text }

Scroll the screen at the specified (x, y) pixel coordinate, or the current cursor
position if `coordinate` is omitted. Do NOT use PageUp/PageDown to scroll.

scroll\_amount: number

Number of 'clicks' of the scroll wheel.



scroll\_direction: "up" or "down" or "left" or "right"

One of the following:

"up"

"down"

"left"

"right"



coordinate: optional array of number

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: "scroll"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_computer\_tool\_use\_block: [BetaComputerKeyToolUseBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaComputerHoldKeyToolUseBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaComputerTypeToolUseBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 14 more



beta\_computer\_key\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_computer\_hold\_key\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_computer\_type\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ text }

Type a string of text on the keyboard.

text: string

The text to type.

name: "type"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_computer\_cursor\_position\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$

input: object{  }

Get the current (x, y) pixel coordinate of the cursor.

name: "cursor\_position"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_computer\_mouse\_move\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ coordinate }

Move the cursor to a specified (x, y) pixel coordinate. Use this ONLY to hover
without clicking; otherwise use a click action directly.



coordinate: array of number

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

name: "mouse\_move"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_computer\_left\_mouse\_down\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$

input: object{  }

Press and hold the left mouse button at the current cursor position.

name: "left\_mouse\_down"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_computer\_left\_mouse\_up\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$

input: object{  }

Release the left mouse button.

name: "left\_mouse\_up"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_computer\_left\_click\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_computer\_left\_click\_drag\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_computer\_right\_click\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_computer\_middle\_click\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_computer\_double\_click\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_computer\_triple\_click\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_computer\_scroll\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_computer\_wait\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ duration }

Wait for a specified duration.



duration: number

Duration to wait, in seconds.

maximum300

name: "wait"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_computer\_screenshot\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$

input: object{  }

Take a screenshot of the screen.

name: "screenshot"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_computer\_zoom\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ region }

Take a screenshot of a rectangular region. Region coordinates are in the
full-screenshot space (not physical display pixels). The crop is scaled up to
fill the image budget so fine details become legible.



region: array of number

(x0, y0, x1, y1): The region to capture.

minItems4

maxItems4

name: "zoom"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_computer\_toolset\_20260801: object{ type: "computer\_toolset\_20260801", cache\_control, configs }

The computer toolset: a single `tools[]` entry (carrying no
`name`) that declares the computer tool family. The model is
served the family's tool with any members disabled via `configs`
removed from its schema. Every member is enabled by default, zoom
included. The single-tool options `display_number` and
`enable_zoom` are not fields of a toolset entry — it carries only
`type`, `configs`, and `cache_control`; zoom is controlled
via `configs.zoom.enabled`.

type: "computer\_toolset\_20260801"



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



configs: optional object{ type, cursor\_position, double\_click, 14 more }

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



beta\_computer\_toolset\_configs: object{ type, cursor\_position, double\_click, 14 more }

Per-member configuration for `computer_toolset_20260801`: one
optional field per member tool, keyed by the member name — the same
name the member's `tool_use` blocks carry. Every member is an
accepted key, and a member's defaults apply wherever its key is
absent. Unknown keys are rejected: the field set is this toolset
version's complete member set.



type: optional object{ defer\_loading, enabled }

`type`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



cursor\_position: optional object{ defer\_loading, enabled }

`cursor_position`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



double\_click: optional object{ defer\_loading, enabled }

`double_click`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



hold\_key: optional object{ defer\_loading, enabled }

`hold_key`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



key: optional object{ defer\_loading, enabled }

`key`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_click: optional object{ defer\_loading, enabled }

`left_click`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_click\_drag: optional object{ defer\_loading, enabled }

`left_click_drag`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_mouse\_down: optional object{ defer\_loading, enabled }

`left_mouse_down`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_mouse\_up: optional object{ defer\_loading, enabled }

`left_mouse_up`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



middle\_click: optional object{ defer\_loading, enabled }

`middle_click`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



mouse\_move: optional object{ defer\_loading, enabled }

`mouse_move`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



right\_click: optional object{ defer\_loading, enabled }

`right_click`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



screenshot: optional object{ defer\_loading, enabled }

`screenshot`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



scroll: optional object{ defer\_loading, enabled }

`scroll`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



triple\_click: optional object{ defer\_loading, enabled }

`triple_click`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



wait: optional object{ defer\_loading, enabled }

`wait`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



zoom: optional object{ defer\_loading, enabled }

`zoom`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_computer\_triple\_click\_config: object{ defer\_loading, enabled }

`triple_click`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_computer\_triple\_click\_input: object{ coordinate, text }

Triple-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



coordinate: optional array of number

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



beta\_computer\_triple\_click\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ coordinate, text }

Triple-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



coordinate: optional array of number

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: "triple\_click"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_computer\_type\_config: object{ defer\_loading, enabled }

`type`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_computer\_type\_input: object{ text }

Type a string of text on the keyboard.

text: string

The text to type.



beta\_computer\_type\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ text }

Type a string of text on the keyboard.

text: string

The text to type.

name: "type"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_computer\_wait\_config: object{ defer\_loading, enabled }

`wait`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_computer\_wait\_input: object{ duration }

Wait for a specified duration.



duration: number

Duration to wait, in seconds.

maximum300



beta\_computer\_wait\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ duration }

Wait for a specified duration.



duration: number

Duration to wait, in seconds.

maximum300

name: "wait"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_computer\_zoom\_config: object{ defer\_loading, enabled }

`zoom`'s config overrides.

defer\_loading: optional boolean

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



beta\_computer\_zoom\_input: object{ region }

Take a screenshot of a rectangular region. Region coordinates are in the
full-screenshot space (not physical display pixels). The crop is scaled up to
fill the image budget so fine details become legible.



region: array of number

(x0, y0, x1, y1): The region to capture.

minItems4

maxItems4



beta\_computer\_zoom\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$



input: object{ region }

Take a screenshot of a rectangular region. Region coordinates are in the
full-screenshot space (not physical display pixels). The crop is scaled up to
fill the image budget so fine details become legible.



region: array of number

(x0, y0, x1, y1): The region to capture.

minItems4

maxItems4

name: "zoom"

toolset\_name: "computer"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_container: object{ id, expires\_at, skills }

Information about the container used in the request (for the code execution tool)

id: string

Identifier for the container used in this request



expires\_at: string

The time at which the container will expire.

formatdate-time



skills: array of [BetaContainerSkill](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type, skill\_id, version }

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

beta\_container\_params: object{ id, skills }

Container parameters with skills to be loaded.

id: optional string

Container id



skills: optional array of [BetaSkillParams](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type, skill\_id, version }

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



beta\_container\_skill: object{ type, skill\_id, version }

A skill that was loaded in a container (response model).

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

beta\_container\_upload\_block: object{ type: "container\_upload", file\_id }

Response model for a file uploaded to the container.

type: "container\_upload"

file\_id: string



beta\_container\_upload\_block\_param: object{ type: "container\_upload", file\_id, cache\_control }

A content block that represents a file to be uploaded to the container
Files uploaded via this block will be available in the container's input directory.

type: "container\_upload"

file\_id: string



cache\_control: optional object{ type: "ephemeral", ttl }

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

beta\_content\_block: [BetaTextBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaThinkingBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaRedactedThinkingBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 15 more



beta\_text\_block: object{ type: "text", citations, text }



beta\_thinking\_block: object{ type: "thinking", signature, thinking }

type: "thinking"



signature: string

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

thinking: string

The text of Claude's thinking process for this block.



beta\_redacted\_thinking\_block: object{ type: "redacted\_thinking", data }

type: "redacted\_thinking"



data: string

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



beta\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_server\_tool\_use\_block: object{ type: "server\_tool\_use", id, input, 2 more }



beta\_web\_search\_tool\_result\_block: object{ type: "web\_search\_tool\_result", content, tool\_use\_id, caller }



beta\_web\_fetch\_tool\_result\_block: object{ type: "web\_fetch\_tool\_result", content, tool\_use\_id, caller }



beta\_advisor\_tool\_result\_block: object{ type: "advisor\_tool\_result", content, tool\_use\_id }⁠



beta\_code\_execution\_tool\_result\_block: object{ type: "code\_execution\_tool\_result", content, tool\_use\_id }

type: "code\_execution\_tool\_result"



content: [BetaCodeExecutionToolResultError](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCodeExecutionResultBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaEncryptedCodeExecutionResultBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_bash\_code\_execution\_tool\_result\_block: object{ type: "bash\_code\_execution\_tool\_result", content, tool\_use\_id }



beta\_text\_editor\_code\_execution\_tool\_result\_block: object{ type: "text\_editor\_code\_execution\_tool\_result", content, tool\_use\_id }



beta\_tool\_search\_tool\_result\_block: object{ type: "tool\_search\_tool\_result", content, tool\_use\_id }



beta\_mcp\_tool\_use\_block: object{ type: "mcp\_tool\_use", id, input, 2 more }⁠

type: "mcp\_tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$

input: map[unknown]

name: string

The name of the MCP tool

server\_name: string

The name of the MCP server



beta\_mcp\_tool\_result\_block: object{ type: "mcp\_tool\_result", content, is\_error, tool\_use\_id }⁠



beta\_container\_upload\_block: object{ type: "container\_upload", file\_id }

Response model for a file uploaded to the container.

type: "container\_upload"

file\_id: string



beta\_compaction\_block: object{ type: "compaction", content, encrypted\_content, 2 more }⁠

A compaction block returned when autocompact is triggered.

When content is None, it indicates the compaction failed to produce a valid
summary (e.g., malformed output from the model). Clients may round-trip
compaction blocks with null content; the server treats them as no-ops.



beta\_fallback\_block: object{ type: "fallback", from, to, trigger }⁠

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

beta\_mcp\_tool\_listing\_block: object{ type: "mcp\_tool\_listing", mcp\_server\_name, tools }⁠

The tool listing the server fetched from an MCP server while producing
this response. Send the assistant message back unchanged, this block
included, so later requests use this listing instead of asking the MCP
server again.

type: "mcp\_tool\_listing"

mcp\_server\_name: string



tools: array of [BetaMCPTool](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { input\_schema, name, description }

input\_schema: map[unknown]

name: string

description: optional string



beta\_content\_block\_param: [BetaTextBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaImageBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaRequestDocumentBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 21 more



beta\_text\_block\_param: object{ type: "text", text, cache\_control, citations }



beta\_image\_block\_param: object{ type: "image", source, cache\_control, transformations }



beta\_request\_document\_block: object{ type: "document", source, cache\_control, 3 more }



beta\_search\_result\_block\_param: object{ type: "search\_result", content, source, 3 more }



beta\_thinking\_block\_param: object{ type: "thinking", signature, thinking }

type: "thinking"



signature: string

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

thinking: string

The `thinking` text of this block as returned by the API.



beta\_redacted\_thinking\_block\_param: object{ type: "redacted\_thinking", data }

type: "redacted\_thinking"

data: string

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



beta\_tool\_use\_block\_param: object{ type: "tool\_use", id, input, 4 more }



beta\_tool\_result\_block\_param: object{ type: "tool\_result", tool\_use\_id, cache\_control, 3 more }



beta\_server\_tool\_use\_block\_param: object{ type: "server\_tool\_use", id, input, 3 more }



beta\_web\_search\_tool\_result\_block\_param: object{ type: "web\_search\_tool\_result", content, tool\_use\_id, 2 more }



beta\_web\_fetch\_tool\_result\_block\_param: object{ type: "web\_fetch\_tool\_result", content, tool\_use\_id, 2 more }



beta\_advisor\_tool\_result\_block\_param: object{ type: "advisor\_tool\_result", content, tool\_use\_id, cache\_control }⁠



beta\_code\_execution\_tool\_result\_block\_param: object{ type: "code\_execution\_tool\_result", content, tool\_use\_id, cache\_control }



beta\_bash\_code\_execution\_tool\_result\_block\_param: object{ type: "bash\_code\_execution\_tool\_result", content, tool\_use\_id, cache\_control }



beta\_text\_editor\_code\_execution\_tool\_result\_block\_param: object{ type: "text\_editor\_code\_execution\_tool\_result", content, tool\_use\_id, cache\_control }



beta\_tool\_search\_tool\_result\_block\_param: object{ type: "tool\_search\_tool\_result", content, tool\_use\_id, cache\_control }



beta\_mcp\_tool\_use\_block\_param: object{ type: "mcp\_tool\_use", id, input, 3 more }⁠



beta\_request\_mcp\_tool\_result\_block\_param: object{ type: "mcp\_tool\_result", tool\_use\_id, cache\_control, 2 more }⁠



beta\_container\_upload\_block\_param: object{ type: "container\_upload", file\_id, cache\_control }

A content block that represents a file to be uploaded to the container
Files uploaded via this block will be available in the container's input directory.

type: "container\_upload"

file\_id: string



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



beta\_compaction\_block\_param: object{ type: "compaction", cache\_control, content, 3 more }⁠

A compaction block containing summary of previous context.

Users should round-trip these blocks from responses to subsequent requests
to maintain context across compaction boundaries.

When content is None, the block represents a failed compaction. The server
treats these as no-ops. Empty string content is not allowed.



beta\_request\_tool\_addition\_block: object{ type: "tool\_addition", tool, cache\_control }⁠

Mid-conversation directive to make a tool available.

`tool` is a reference to a tool (or MCP toolset) declared in the
request's `tools`. Under the `inline-tools-2026-09-15` beta it may
instead be a reference to a tool defined earlier in `messages`, or a
`tool_definition` object that carries an inline tool definition in
`definition` (the same object a `tools` entry holds). An `mcp_toolset`
definition also requires the `mcp-client-2026-09-15` beta. The tool is
offered to the model from this point in the conversation onward.



beta\_request\_tool\_removal\_block: object{ type: "tool\_removal", tool, cache\_control }⁠

Mid-conversation directive to withdraw a tool.

`tool` references a tool (or MCP toolset) by name: one declared in the
request's `tools` or defined earlier in `messages`. It is no longer
offered to the model from this point in the conversation onward.



beta\_mcp\_tool\_listing\_block\_param: object{ type: "mcp\_tool\_listing", mcp\_server\_name, tools }⁠

The tool listing an MCP server returned while an earlier response was
produced, as that response carried it. Send the assistant message back
unchanged, this block included, and the server uses this listing for the
matching `mcp_toolset` instead of asking the MCP server again.

type: "mcp\_tool\_listing"



mcp\_server\_name: string

The name of the MCP server this listing came from, as `mcp_servers` declares it.

minLength1

maxLength255



tools: array of [BetaMCPToolParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { input\_schema, name, description }

The server's tools, exactly as the response listed them.

input\_schema: map[unknown]

The tool's input schema as the MCP server lists it, verbatim.



name: string

The tool's name as the MCP server lists it (not prefixed with the server name).

minLength1

description: optional string

The tool's description as the MCP server lists it.



beta\_fallback\_block\_param: object{ type: "fallback", from, to, trigger }⁠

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



beta\_content\_block\_source: object{ type: "content", content }

type: "content"



content: string or array of [BetaContentBlockSourceContent](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:

union\_member\_0: string



beta\_content\_block\_source\_content: array of [BetaContentBlockSourceContent](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)



beta\_text\_block\_param: object{ type: "text", text, cache\_control, citations }

type: "text"



text: string

minLength1



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: optional array of [BetaTextCitationParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_citation\_char\_location\_param: object{ type: "char\_location", cited\_text, document\_index, 3 more }

type: "char\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string

minLength1

maxLength500

end\_char\_index: number



start\_char\_index: number

minimum0



beta\_citation\_page\_location\_param: object{ type: "page\_location", cited\_text, document\_index, 3 more }

type: "page\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string

minLength1

maxLength500

end\_page\_number: number



start\_page\_number: number

minimum1



beta\_citation\_content\_block\_location\_param: object{ type: "content\_block\_location", cited\_text, document\_index, 3 more }

type: "content\_block\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0



document\_title: string

minLength1

maxLength500



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0



beta\_citation\_web\_search\_result\_location\_param: object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }

type: "web\_search\_result\_location"

cited\_text: string

encrypted\_index: string



title: string

minLength1

maxLength512



url: string

minLength1



beta\_citation\_search\_result\_location\_param: object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }

type: "search\_result\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: number

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: string



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0

title: string



beta\_image\_block\_param: object{ type: "image", source, cache\_control, transformations }

type: "image"



source: [BetaBase64ImageSource](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaURLImageSource](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaFileImageSource](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_base64\_image\_source: object{ type: "base64", data, media\_type }

type: "base64"



data: string

formatbyte



media\_type: "image/jpeg" or "image/png" or "image/gif" or "image/webp"

One of the following:

"image/jpeg"

"image/png"

"image/gif"

"image/webp"



beta\_url\_image\_source: object{ type: "url", url }

type: "url"

url: string



beta\_file\_image\_source: object{ type: "file", file\_id }

type: "file"

file\_id: string



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



transformations: optional object{ oversized\_image }

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



oversized\_image: optional "downsize" or "error"

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

"downsize"

"error"



beta\_content\_block\_source\_content: [BetaTextBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaImageBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)



beta\_text\_block\_param: object{ type: "text", text, cache\_control, citations }

type: "text"



text: string

minLength1



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: optional array of [BetaTextCitationParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_citation\_char\_location\_param: object{ type: "char\_location", cited\_text, document\_index, 3 more }

type: "char\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string

minLength1

maxLength500

end\_char\_index: number



start\_char\_index: number

minimum0



beta\_citation\_page\_location\_param: object{ type: "page\_location", cited\_text, document\_index, 3 more }

type: "page\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string

minLength1

maxLength500

end\_page\_number: number



start\_page\_number: number

minimum1



beta\_citation\_content\_block\_location\_param: object{ type: "content\_block\_location", cited\_text, document\_index, 3 more }

type: "content\_block\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0



document\_title: string

minLength1

maxLength500



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0



beta\_citation\_web\_search\_result\_location\_param: object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }

type: "web\_search\_result\_location"

cited\_text: string

encrypted\_index: string



title: string

minLength1

maxLength512



url: string

minLength1



beta\_citation\_search\_result\_location\_param: object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }

type: "search\_result\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: number

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: string



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0

title: string



beta\_image\_block\_param: object{ type: "image", source, cache\_control, transformations }

type: "image"



source: [BetaBase64ImageSource](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaURLImageSource](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaFileImageSource](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_base64\_image\_source: object{ type: "base64", data, media\_type }

type: "base64"



data: string

formatbyte



media\_type: "image/jpeg" or "image/png" or "image/gif" or "image/webp"

One of the following:

"image/jpeg"

"image/png"

"image/gif"

"image/webp"



beta\_url\_image\_source: object{ type: "url", url }

type: "url"

url: string



beta\_file\_image\_source: object{ type: "file", file\_id }

type: "file"

file\_id: string



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



transformations: optional object{ oversized\_image }

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



oversized\_image: optional "downsize" or "error"

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

"downsize"

"error"



beta\_context\_management\_config: object{ edits }



edits: optional array of [BetaClearToolUses20250919Edit](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaClearThinking20251015Edit](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCompact20260112Edit](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

List of context management edits to apply

One of the following:



beta\_clear\_tool\_uses\_20250919\_edit: object{ type: "clear\_tool\_uses\_20250919", clear\_at\_least, clear\_tool\_inputs, 3 more }



beta\_clear\_thinking\_20251015\_edit: object{ type: "clear\_thinking\_20251015", keep }⁠



beta\_compact\_20260112\_edit: object{ type: "compact\_20260112", instructions, pause\_after\_compaction, trigger }⁠

Automatically compact older context when reaching the configured trigger threshold.

type: "compact\_20260112"

instructions: optional string

Additional instructions for summarization.

pause\_after\_compaction: optional boolean

Whether to pause after compaction and return the compaction block to the user.



trigger: optional object{ type: "input\_tokens", value }

When to trigger compaction. Defaults to 150000 input tokens.

type: "input\_tokens"



value: number

minimum1



beta\_context\_management\_response: object{ applied\_edits }



applied\_edits: array of [BetaClearToolUses20250919EditResponse](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaClearThinking20251015EditResponse](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

List of context management edits that were applied.

One of the following:



beta\_clear\_tool\_uses\_20250919\_edit\_response: object{ type: "clear\_tool\_uses\_20250919", cleared\_input\_tokens, cleared\_tool\_uses }

type: "clear\_tool\_uses\_20250919"

The type of context management edit applied.



cleared\_input\_tokens: number

Number of input tokens cleared by this edit.

minimum0



cleared\_tool\_uses: number

Number of tool uses that were cleared.

minimum0



beta\_clear\_thinking\_20251015\_edit\_response: object{ type: "clear\_thinking\_20251015", cleared\_input\_tokens, cleared\_thinking\_turns }⁠

type: "clear\_thinking\_20251015"

The type of context management edit applied.



cleared\_input\_tokens: number

Number of input tokens cleared by this edit.

minimum0



cleared\_thinking\_turns: number

Number of thinking turns that were cleared.

minimum0



beta\_count\_tokens\_context\_management\_response: object{ original\_input\_tokens }

original\_input\_tokens: number

The original token count before context management was applied



beta\_diagnostics: object{ cache\_miss\_reason }

Request-level diagnostics: why the prompt cache could not fully reuse
the prefix of the request named by `diagnostics.previous_message_id`.



cache\_miss\_reason: [BetaCacheMissModelChanged](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCacheMissSystemChanged](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCacheMissToolsChanged](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 3 more

Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed.

One of the following:



beta\_cache\_miss\_model\_changed: object{ type: "model\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `model` or `speed` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: "model\_changed"

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



beta\_cache\_miss\_system\_changed: object{ type: "system\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `system` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: "system\_changed"

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



beta\_cache\_miss\_tools\_changed: object{ type: "tools\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `tools` differ from the previous request's, for example because tools were added, removed, or reordered.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: "tools\_changed"

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



beta\_cache\_miss\_messages\_changed: object{ type: "messages\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `messages` differ from the previous request's in an earlier entry, instead of only having entries appended. The `model`, `system`, and `tools` match.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: "messages\_changed"

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



beta\_cache\_miss\_previous\_message\_not\_found: object{ type: "previous\_message\_not\_found" }

A `cache_miss_reason` for when the API doesn't have a stored record of the request that `diagnostics.previous_message_id` references.

This doesn't mean that this request changed.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: "previous\_message\_not\_found"



beta\_cache\_miss\_unavailable: object{ type: "unavailable" }

A `cache_miss_reason` for when the API can't give a diagnosis. The request itself was processed normally.

This includes a request whose `model`, `system`, and `tools` match the previous request's but whose other prompt-affecting parameters, such as `thinking` or `tool_choice`, differ.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: "unavailable"



beta\_diagnostics\_param: object{ previous\_message\_id }

Request-level diagnostics. Currently carries the previous response
id for prompt-cache divergence reporting.



previous\_message\_id: optional string

The `id` (`msg_...`) from this client's previous /v1/messages response. The server compares that request's prompt fingerprint against this one and returns `diagnostics.cache_miss_reason` when the prompt-cache prefix could not be reused. Pass `null` on the first turn to opt in without a prior message to compare.

maxLength256



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_document\_block: object{ type: "document", citations, source, title }

type: "document"



citations: object{ enabled }

Citation configuration for the document

enabled: boolean



source: [BetaBase64PDFSource](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaPlainTextSource](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_base64\_pdf\_source: object{ type: "base64", data, media\_type }

type: "base64"



data: string

formatbyte

media\_type: "application/pdf"



beta\_plain\_text\_source: object{ type: "text", data, media\_type }

type: "text"

data: string

media\_type: "text/plain"

title: string

The title of the document



beta\_encrypted\_code\_execution\_result\_block: object{ type: "encrypted\_code\_execution\_result", content, encrypted\_stdout, 2 more }

Code execution result with encrypted stdout for PFC + web\_search results.

type: "encrypted\_code\_execution\_result"



content: array of [BetaCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "code\_execution\_output", file\_id }

type: "code\_execution\_output"

file\_id: string

encrypted\_stdout: string

return\_code: number

stderr: string



beta\_encrypted\_code\_execution\_result\_block\_param: object{ type: "encrypted\_code\_execution\_result", content, encrypted\_stdout, 2 more }

Code execution result with encrypted stdout for PFC + web\_search results.

type: "encrypted\_code\_execution\_result"



content: array of [BetaCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "code\_execution\_output", file\_id }

type: "code\_execution\_output"

file\_id: string

encrypted\_stdout: string

return\_code: number

stderr: string



beta\_fallback\_block: object{ type: "fallback", from, to, trigger }

Marks the point in `content` where one model's output gives way to the next.

One block appears per hop where a preceding model actually ran this turn and
declined. A turn where no preceding model ran and declined has no such
boundary and carries no block — the signal for whether a fallback model
served the response is the presence of a `fallback_message` entry in
`usage.iterations`, not this block.

The block is treated like a server-tool content block for streaming: it
arrives via the standard `content_block_start` / `content_block_stop`
pair and carries no deltas.

type: "fallback"



from: object{ model }

The model whose output ends at this point — the model that declined at this hop. When the declining hop is the requested model, its `model` echoes the top-level `model` string the caller sent (alias or canonical); when the declining hop is a fallback model, its `model` is that model's canonical id.



model: "claude-haiku-5-5" or "claude-sonnet-5-5" or "claude-fable-5-1" or 17 more or string

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



to: object{ model }

The fallback model producing the content that follows this block. Its `model` is always the canonical id.



model: "claude-haiku-5-5" or "claude-sonnet-5-5" or "claude-fable-5-1" or 17 more or string

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



trigger: object{ type: "refusal", category }

What caused the `from` model to hand over at this hop.

type: "refusal"



category: "cyber" or "bio" or "frontier\_llm" or 2 more

The policy category that triggered the `from` model's refusal at this hop. `null` when the refusal doesn't map to a named category. Same vocabulary as `stop_details.category`.

One of the following:

"cyber"

The request could enable cyber harm, such as malware or exploit development. Benign cybersecurity work can also trigger this category.

"bio"

The request could enable biological harm, such as dangerous lab methods. Beneficial life sciences work can also trigger this category.

"frontier\_llm"

The request could assist the development of competing AI models, which is restricted under [Anthropic's commercial terms](https://www.anthropic.com/legal/commercial-terms). Benign machine learning work can also trigger this category.

"reasoning\_extraction"

The request asks the model to reproduce its internal reasoning in the response text. To get reasoning in a structured form instead, use [adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking).

"general\_harms"

The request could be related to an area that was determined as harmful. Benign work might sometimes trigger this category.



beta\_fallback\_block\_param: object{ type: "fallback", from, to, trigger }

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

type: "fallback"



from: object{ model }

Identifies one hop of a fallback transition.



model: "claude-haiku-5-5" or "claude-sonnet-5-5" or "claude-fable-5-1" or 17 more or string

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



to: object{ model }

Identifies one hop of a fallback transition.



model: "claude-haiku-5-5" or "claude-sonnet-5-5" or "claude-fable-5-1" or 17 more or string

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:

trigger: optional unknown

The response block's `trigger`, echoed verbatim. Accepted and ignored by the server; any object or `null` is allowed.



beta\_fallback\_credit\_not\_applied: object{ type: "not\_applied", reason, remove\_to\_redeem }

No reprice was applied; `reason` says why.

type: "not\_applied"



reason: "body\_mismatch" or "continuation\_excluded" or "continuation\_only" or 9 more

Why the reprice was not applied.

A closed enum; additions to the redemption-check vocabulary arrive as
deliberate schema updates.

One of the following:

"body\_mismatch"

"continuation\_excluded"

"continuation\_only"

"expired"

"invalid\_target\_model"

"not\_enabled"

"reprice\_unavailable"

"temporarily\_unavailable"

"variant\_fields\_present"

"wrong\_organization"

"wrong\_platform"

"wrong\_workspace"



remove\_to\_redeem: optional array of string

Request fields to remove before retrying, so the retry can redeem this
token.

Present exactly when `reason` is `variant_fields_present` — never null,
never an empty array; absent otherwise. Fields are named only from your own request, and only after
the sealed variant hash matched. A served best-effort retry has already
been billed at normal price; nothing redeems retroactively, but a corrected
re-send inside the token's five-minute window can still redeem.



beta\_fallback\_credit\_redeemed: object{ type: "redeemed" }

The reprice was applied: the retry is billed as if the conversation
had been on the retry model all along.

type: "redeemed"



beta\_fallback\_credit\_token\_param: object{ token, mode }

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

beta\_fallback\_credit\_usage: object{ status }

Outcome of the `fallback_credit_token` presented on this request.



status: [BetaFallbackCreditRedeemed](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaFallbackCreditNotApplied](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Whether the fallback-credit reprice was applied to this response's billing.

A union discriminated on `type`. `redeemed`: the retry is billed as if
the conversation had been on the retry model all along — including when the
resulting shift is zero because there was nothing to move. `not_applied`:
no reprice was applied; the arm's `reason` says why.

One of the following:



beta\_fallback\_credit\_redeemed: object{ type: "redeemed" }

The reprice was applied: the retry is billed as if the conversation
had been on the retry model all along.

type: "redeemed"



beta\_fallback\_credit\_not\_applied: object{ type: "not\_applied", reason, remove\_to\_redeem }

No reprice was applied; `reason` says why.

type: "not\_applied"



reason: "body\_mismatch" or "continuation\_excluded" or "continuation\_only" or 9 more

Why the reprice was not applied.

A closed enum; additions to the redemption-check vocabulary arrive as
deliberate schema updates.

One of the following:

"body\_mismatch"

"continuation\_excluded"

"continuation\_only"

"expired"

"invalid\_target\_model"

"not\_enabled"

"reprice\_unavailable"

"temporarily\_unavailable"

"variant\_fields\_present"

"wrong\_organization"

"wrong\_platform"

"wrong\_workspace"



remove\_to\_redeem: optional array of string

Request fields to remove before retrying, so the retry can redeem this
token.

Present exactly when `reason` is `variant_fields_present` — never null,
never an empty array; absent otherwise. Fields are named only from your own request, and only after
the sealed variant hash matched. A served best-effort retry has already
been billed at normal price; nothing redeems retroactively, but a corrected
re-send inside the token's five-minute window can still redeem.



beta\_fallback\_info: object{ model }

Identifies one hop of a fallback transition.



model: "claude-haiku-5-5" or "claude-sonnet-5-5" or "claude-fable-5-1" or 17 more or string

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:

"claude-haiku-5-5"

Fastest model for high-volume, real-time tasks

"claude-sonnet-5-5"

Efficient model for coding and agents

"claude-fable-5-1"

Frontier intelligence for ambitious tasks across coding, scientific discovery, and enterprise workflows

"claude-opus-5-5"

Powerful intelligence for coding, knowledge work, and long-running agents

"claude-mythos-5-1"

Our most capable model for cybersecurity and biology research, available through trusted access programs

"claude-sonnet-5"

Efficient model for coding and agents

"claude-fable-5"

Next generation of intelligence for the hardest knowledge work and coding problems

"claude-mythos-5"

Most capable model for cybersecurity and biology research

"claude-opus-5"

Powerful intelligence for long-running agents and coding

"claude-opus-4-8"

Powerful intelligence for long-running agents and coding

"claude-opus-4-7"

Powerful intelligence for long-running agents and coding

"claude-opus-4-6"

Powerful intelligence for long-running agents and coding

"claude-sonnet-4-6"

Best combination of speed and intelligence

"claude-haiku-4-5"

"claude-haiku-4-5-20251001"

"claude-opus-4-5"

Powerful intelligence for long-running agents and coding

"claude-opus-4-5-20251101"

Powerful intelligence for long-running agents and coding



"claude-mythos-preview"⁠Deprecated

New class of intelligence, strongest in coding and cybersecurity

Will reach end-of-life on June 30, 2026. Please migrate to claude-mythos-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



"claude-sonnet-4-5"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



"claude-sonnet-4-5-20250929"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



beta\_fallback\_info\_param: object{ model }

Identifies one hop of a fallback transition.



model: "claude-haiku-5-5" or "claude-sonnet-5-5" or "claude-fable-5-1" or 17 more or string

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:

"claude-haiku-5-5"

Fastest model for high-volume, real-time tasks

"claude-sonnet-5-5"

Efficient model for coding and agents

"claude-fable-5-1"

Frontier intelligence for ambitious tasks across coding, scientific discovery, and enterprise workflows

"claude-opus-5-5"

Powerful intelligence for coding, knowledge work, and long-running agents

"claude-mythos-5-1"

Our most capable model for cybersecurity and biology research, available through trusted access programs

"claude-sonnet-5"

Efficient model for coding and agents

"claude-fable-5"

Next generation of intelligence for the hardest knowledge work and coding problems

"claude-mythos-5"

Most capable model for cybersecurity and biology research

"claude-opus-5"

Powerful intelligence for long-running agents and coding

"claude-opus-4-8"

Powerful intelligence for long-running agents and coding

"claude-opus-4-7"

Powerful intelligence for long-running agents and coding

"claude-opus-4-6"

Powerful intelligence for long-running agents and coding

"claude-sonnet-4-6"

Best combination of speed and intelligence

"claude-haiku-4-5"

"claude-haiku-4-5-20251001"

"claude-opus-4-5"

Powerful intelligence for long-running agents and coding

"claude-opus-4-5-20251101"

Powerful intelligence for long-running agents and coding



"claude-mythos-preview"⁠Deprecated

New class of intelligence, strongest in coding and cybersecurity

Will reach end-of-life on June 30, 2026. Please migrate to claude-mythos-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



"claude-sonnet-4-5"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



"claude-sonnet-4-5-20250929"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



beta\_fallback\_message\_iteration\_usage: object{ type: "fallback\_message", cache\_creation, cache\_creation\_input\_tokens, 4 more }

Token usage for the fallback-model attempt of a server-side fallback request.

The terminal entry of a fallback-served turn: when a fallback hop's
output is the returned message, the entry for the iteration that
completed it carries this type in place of `message`. A declined hop
and the serving hop's earlier tool-loop iterations produce `message`
entries. Whether a fallback model served the response is signalled by
the presence of this entry in `usage.iterations`.

type: "fallback\_message"

Usage for the fallback-model attempt that served the response



cache\_creation: object{ ephemeral\_1h\_input\_tokens, ephemeral\_5m\_input\_tokens }

Breakdown of cached tokens by TTL



ephemeral\_1h\_input\_tokens: number

The number of input tokens used to create the 1 hour cache entry.

minimum0



ephemeral\_5m\_input\_tokens: number

The number of input tokens used to create the 5 minute cache entry.

minimum0



cache\_creation\_input\_tokens: number

The number of input tokens used to create the cache entry.

minimum0



cache\_read\_input\_tokens: number

The number of input tokens read from the cache.

minimum0



input\_tokens: number

The number of input tokens which were used.

minimum0



model: "claude-haiku-5-5" or "claude-sonnet-5-5" or "claude-fable-5-1" or 17 more or string

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



output\_tokens: number

The number of output tokens which were used.

minimum0



beta\_fallback\_param: object{ model, max\_tokens, output\_config, 2 more }

One entry in the `fallbacks` chain on a `/v1/messages` request.

`model` is required. The override fields (`max_tokens`, `thinking`,
`output_config`, and `speed`) set the corresponding parameter for this
attempt only and are validated as if the request were made to `model`.
Any other key is rejected at parse time.



model: "claude-haiku-5-5" or "claude-sonnet-5-5" or "claude-fable-5-1" or 17 more or string

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



max\_tokens: optional number

The `max_tokens` for the fallback attempt that uses this `fallbacks` entry's `model`, in place of the request's `max_tokens`. If you leave it out or set it to `null`, the attempt uses the request's `max_tokens`.

See the [refusals and fallback guide](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback) to learn more about fallback entries.



output\_config: optional object{ effort, format, task\_budget }

Output parameters for the fallback attempt that uses this `fallbacks` entry's `model`, combined with the request's `output_config` one field at a time.

- `format`: If you leave it out, the attempt uses the request's `format`. If you set it to `null`, the attempt runs without a format.
- `effort`: If you leave it out, the attempt uses the request's `effort` when `model` supports that level with the attempt's `thinking`. If the request doesn't set `effort`, if `model` doesn't support the level, or if you set `effort` to `null`, the attempt runs at the default effort of `model`.
- `task_budget`: If you leave it out, the attempt uses the request's `task_budget` when `model` accepts a task budget of that size. If the request doesn't set `task_budget`, if `model` doesn't accept it, or if you set `task_budget` to `null`, the attempt runs without a task budget.

Set `output_config` to `null` to run the attempt without a format or a task budget, at the default effort of `model`.

These rules apply with the `server-side-fallback-2026-07-01` beta header.



speed: optional "standard" or "fast"

The inference speed mode for the fallback attempt that uses this `fallbacks` entry's `model`. If you leave it out, the attempt runs at `fast` speed only when the request sets `speed` to `fast` and your organization can use fast mode on `model`.

Otherwise, or when you set this field to `null`, the attempt runs at `standard` speed.

These rules apply with the `server-side-fallback-2026-07-01` beta header.

One of the following:

"standard"

"fast"



thinking: optional [BetaThinkingConfigEnabled](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaThinkingConfigDisabled](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaThinkingConfigBetweenTools](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaThinkingConfigAdaptive](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

The thinking configuration for the fallback attempt that uses this `fallbacks` entry's `model`. If you leave it out, the attempt uses the request's `thinking` when `model` supports that thinking `type`.

If you leave it out and the request's thinking `type` is `between_tools` but `model` doesn't support `between_tools`, the attempt uses `disabled` if `model` supports it. Otherwise, if `model` doesn't support the request's thinking `type`, if the request doesn't set `thinking`, or if you set this field to `null`, the attempt uses the thinking `type` that `model` uses when a request leaves out `thinking`. The request's `thinking.display` still applies where `model` allows it.

These rules apply with the `server-side-fallback-2026-07-01` beta header.

One of the following:



beta\_thinking\_config\_enabled: object{ type: "enabled", budget\_tokens, block\_binding, display }



beta\_thinking\_config\_disabled: object{ type: "disabled" }

type: "disabled"



beta\_thinking\_config\_between\_tools: object{ type: "between\_tools" }

type: "between\_tools"



beta\_thinking\_config\_adaptive: object{ type: "adaptive", block\_binding, display }

type: "adaptive"



block\_binding: optional object{ prefix\_mismatch\_behavior }⁠

Controls for block binding: what happens when a thinking block this request sends back fails the conversation check. `null`, absent or an empty object means every default.



prefix\_mismatch\_behavior: optional "error" or "drop\_block"

"error" (default) | "drop\_block". What happens when a thinking block in `messages` fails the conversation check (it was created in a different conversation, or the messages before it have changed since). "error" fails the request with a 400 error. "drop\_block" removes the failing blocks and the request proceeds; each removal is reported in `input_transformations`.

One of the following:

"error"

"drop\_block"



display: optional "summarized" or "omitted" or "updates"

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

"summarized"

"omitted"

"updates"⁠



beta\_fallback\_refusal\_trigger: object{ type: "refusal", category }

The `from` model declined for policy reasons.

type: "refusal"



category: "cyber" or "bio" or "frontier\_llm" or 2 more

The policy category that triggered the `from` model's refusal at this hop. `null` when the refusal doesn't map to a named category. Same vocabulary as `stop_details.category`.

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

beta\_fallbacks\_param: array of [BetaFallbackParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or "default"

Opt-in server-side retry on one or more substitute models when the requested model declines for policy reasons. Tried in order: if the first entry also declines, the second is tried, and so on. Some models don't support fallbacks; on those models, a list of fallback models returns a 400 error. See [Server-side fallback](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback). The string "default" requests the requested model's server-defined default fallback configuration. On a model that doesn't support fallbacks, the request runs on the requested model alone, so a declined request stays declined.



union\_member\_0: array of [BetaFallbackParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { model, max\_tokens, output\_config, 2 more }



model: "claude-haiku-5-5" or "claude-sonnet-5-5" or "claude-fable-5-1" or 17 more or string

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



max\_tokens: optional number

The `max_tokens` for the fallback attempt that uses this `fallbacks` entry's `model`, in place of the request's `max_tokens`. If you leave it out or set it to `null`, the attempt uses the request's `max_tokens`.

See the [refusals and fallback guide](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback) to learn more about fallback entries.



output\_config: optional object{ effort, format, task\_budget }

Output parameters for the fallback attempt that uses this `fallbacks` entry's `model`, combined with the request's `output_config` one field at a time.

- `format`: If you leave it out, the attempt uses the request's `format`. If you set it to `null`, the attempt runs without a format.
- `effort`: If you leave it out, the attempt uses the request's `effort` when `model` supports that level with the attempt's `thinking`. If the request doesn't set `effort`, if `model` doesn't support the level, or if you set `effort` to `null`, the attempt runs at the default effort of `model`.
- `task_budget`: If you leave it out, the attempt uses the request's `task_budget` when `model` accepts a task budget of that size. If the request doesn't set `task_budget`, if `model` doesn't accept it, or if you set `task_budget` to `null`, the attempt runs without a task budget.

Set `output_config` to `null` to run the attempt without a format or a task budget, at the default effort of `model`.

These rules apply with the `server-side-fallback-2026-07-01` beta header.



speed: optional "standard" or "fast"

The inference speed mode for the fallback attempt that uses this `fallbacks` entry's `model`. If you leave it out, the attempt runs at `fast` speed only when the request sets `speed` to `fast` and your organization can use fast mode on `model`.

Otherwise, or when you set this field to `null`, the attempt runs at `standard` speed.

These rules apply with the `server-side-fallback-2026-07-01` beta header.

One of the following:

"standard"

"fast"



thinking: optional [BetaThinkingConfigEnabled](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaThinkingConfigDisabled](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaThinkingConfigBetweenTools](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaThinkingConfigAdaptive](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

The thinking configuration for the fallback attempt that uses this `fallbacks` entry's `model`. If you leave it out, the attempt uses the request's `thinking` when `model` supports that thinking `type`.

If you leave it out and the request's thinking `type` is `between_tools` but `model` doesn't support `between_tools`, the attempt uses `disabled` if `model` supports it. Otherwise, if `model` doesn't support the request's thinking `type`, if the request doesn't set `thinking`, or if you set this field to `null`, the attempt uses the thinking `type` that `model` uses when a request leaves out `thinking`. The request's `thinking.display` still applies where `model` allows it.

These rules apply with the `server-side-fallback-2026-07-01` beta header.

One of the following:



beta\_thinking\_config\_enabled: object{ type: "enabled", budget\_tokens, block\_binding, display }



beta\_thinking\_config\_disabled: object{ type: "disabled" }

type: "disabled"



beta\_thinking\_config\_between\_tools: object{ type: "between\_tools" }

type: "between\_tools"



beta\_thinking\_config\_adaptive: object{ type: "adaptive", block\_binding, display }

type: "adaptive"



block\_binding: optional object{ prefix\_mismatch\_behavior }⁠

Controls for block binding: what happens when a thinking block this request sends back fails the conversation check. `null`, absent or an empty object means every default.



prefix\_mismatch\_behavior: optional "error" or "drop\_block"

"error" (default) | "drop\_block". What happens when a thinking block in `messages` fails the conversation check (it was created in a different conversation, or the messages before it have changed since). "error" fails the request with a 400 error. "drop\_block" removes the failing blocks and the request proceeds; each removal is reported in `input_transformations`.

One of the following:

"error"

"drop\_block"



display: optional "summarized" or "omitted" or "updates"

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

"summarized"

"omitted"

"updates"⁠

Default: "default"



beta\_file\_document\_source: object{ type: "file", file\_id }

type: "file"

file\_id: string



beta\_file\_image\_source: object{ type: "file", file\_id }

type: "file"

file\_id: string



beta\_image\_block\_param: object{ type: "image", source, cache\_control, transformations }

type: "image"



source: [BetaBase64ImageSource](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaURLImageSource](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaFileImageSource](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_base64\_image\_source: object{ type: "base64", data, media\_type }

type: "base64"



data: string

formatbyte



media\_type: "image/jpeg" or "image/png" or "image/gif" or "image/webp"

One of the following:

"image/jpeg"

"image/png"

"image/gif"

"image/webp"



beta\_url\_image\_source: object{ type: "url", url }

type: "url"

url: string



beta\_file\_image\_source: object{ type: "file", file\_id }

type: "file"

file\_id: string



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



transformations: optional object{ oversized\_image }

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



oversized\_image: optional "downsize" or "error"

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

"downsize"

"error"



beta\_image\_transformations\_param: object{ oversized\_image }

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



oversized\_image: optional "downsize" or "error"

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

"downsize"

"error"



beta\_input\_json\_delta: object{ type: "input\_json\_delta", partial\_json }

type: "input\_json\_delta"

partial\_json: string



beta\_input\_tokens\_clear\_at\_least: object{ type: "input\_tokens", value }

type: "input\_tokens"



value: number

minimum0



beta\_input\_tokens\_trigger: object{ type: "input\_tokens", value }

type: "input\_tokens"



value: number

minimum1



beta\_input\_transformation: [BetaThinkingDroppedInputTransformation](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaThinkingMismatchAllowedInputTransformation](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One entry of `input_transformations`: either a change the API made to the
request's input before showing it to the model, or a block that failed a
binding check and was still shown to the model unchanged. The `type` field
says which.



beta\_thinking\_dropped\_input\_transformation: object{ type: "thinking\_dropped", path, reason }

type: "thinking\_dropped"

Always `thinking_dropped` for this entry type.

path: string

Where the removed block was in your request, as `messages.{i}.content.{j}`:
`i` indexes the `messages` array you sent and `j` that message's `content`
array — the same form error messages use.



reason: "model\_binding\_mismatch" or "prefix\_binding\_mismatch" or "organization\_binding\_mismatch" or "end\_user\_binding\_mismatch"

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

"model\_binding\_mismatch"

"prefix\_binding\_mismatch"

"organization\_binding\_mismatch"

"end\_user\_binding\_mismatch"



beta\_thinking\_mismatch\_allowed\_input\_transformation: object{ type: "thinking\_mismatch\_allowed", path, reason }

type: "thinking\_mismatch\_allowed"

Always `thinking_mismatch_allowed` for this entry type.

path: string

Where the block is in your request, as `messages.{i}.content.{j}`:
`i` indexes the `messages` array you sent and `j` that message's `content`
array — the same form error messages use.



reason: "model\_binding\_mismatch" or "prefix\_binding\_mismatch" or "organization\_binding\_mismatch" or "end\_user\_binding\_mismatch"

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

"model\_binding\_mismatch"

"prefix\_binding\_mismatch"

"organization\_binding\_mismatch"

"end\_user\_binding\_mismatch"



beta\_iterations\_usage: array of [BetaMessageIterationUsage](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCompactionIterationUsage](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaAdvisorMessageIterationUsage](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaFallbackMessageIterationUsage](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Per-iteration token usage breakdown.

Each entry represents one sampling iteration, with its own input/output token counts and cache statistics, discriminated by `type`. For `message` entries (model sampling iterations, such as the turns of a server-side tool use loop), this allows you to:

- Calculate the context window size from the last `message` entry
- Understand token accumulation across server-side tool use loops

A `compaction` entry reports the token usage of the compaction operation itself — the server-side request that summarizes the context being closed — NOT the size of the context that was compacted away, and its token counts can be much smaller than that closed context (for example, a compaction that closes a ~200k-token context can report only a few thousand tokens). Do not derive the context window size from a `compaction` entry, even when it is the last entry. A `compaction` entry's tokens are not included in the top-level `usage` fields. When an input-token trigger is in effect (the default — 150,000 tokens unless configured otherwise), each `compaction` entry closes a context that had reached at least that threshold, though the context can exceed it by the final iteration's output and tool results.



beta\_message\_iteration\_usage: object{ type: "message", cache\_creation, cache\_creation\_input\_tokens, 4 more }

Token usage for a sampling iteration.



beta\_compaction\_iteration\_usage: object{ type: "compaction", cache\_creation, cache\_creation\_input\_tokens, 3 more }

Token usage for a compaction iteration.

type: "compaction"

Usage for a compaction iteration



cache\_creation: object{ ephemeral\_1h\_input\_tokens, ephemeral\_5m\_input\_tokens }

Breakdown of cached tokens by TTL



ephemeral\_1h\_input\_tokens: number

The number of input tokens used to create the 1 hour cache entry.

minimum0



ephemeral\_5m\_input\_tokens: number

The number of input tokens used to create the 5 minute cache entry.

minimum0



cache\_creation\_input\_tokens: number

The number of input tokens used to create the cache entry.

minimum0



cache\_read\_input\_tokens: number

The number of input tokens read from the cache.

minimum0



input\_tokens: number

The number of input tokens which were used.

minimum0



output\_tokens: number

The number of output tokens which were used.

minimum0



beta\_advisor\_message\_iteration\_usage: object{ type: "advisor\_message", cache\_creation, cache\_creation\_input\_tokens, 4 more }⁠

Token usage for an advisor sub-inference iteration.



beta\_fallback\_message\_iteration\_usage: object{ type: "fallback\_message", cache\_creation, cache\_creation\_input\_tokens, 4 more }⁠

Token usage for the fallback-model attempt of a server-side fallback request.

The terminal entry of a fallback-served turn: when a fallback hop's
output is the returned message, the entry for the iteration that
completed it carries this type in place of `message`. A declined hop
and the serving hop's earlier tool-loop iterations produce `message`
entries. Whether a fallback model served the response is signalled by
the presence of this entry in `usage.iterations`.



beta\_json\_output\_format: object{ type: "json\_schema", schema }

type: "json\_schema"

schema: map[unknown]

The JSON schema of the format



beta\_mcp\_tool: object{ input\_schema, name, description }

A tool as an MCP server lists it: its name on that server, its
description, and its input schema.

input\_schema: map[unknown]

name: string

description: optional string



beta\_mcp\_tool\_config: object{ defer\_loading, enabled }

Configuration for a specific tool in an MCP toolset.

defer\_loading: optional boolean

enabled: optional boolean



beta\_mcp\_tool\_default\_config: object{ defer\_loading, enabled }

Default configuration for tools in an MCP toolset.

defer\_loading: optional boolean

enabled: optional boolean



beta\_mcp\_tool\_listing\_block: object{ type: "mcp\_tool\_listing", mcp\_server\_name, tools }

The tool listing the server fetched from an MCP server while producing
this response. Send the assistant message back unchanged, this block
included, so later requests use this listing instead of asking the MCP
server again.

type: "mcp\_tool\_listing"

mcp\_server\_name: string



tools: array of [BetaMCPTool](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { input\_schema, name, description }

input\_schema: map[unknown]

name: string

description: optional string



beta\_mcp\_tool\_listing\_block\_param: object{ type: "mcp\_tool\_listing", mcp\_server\_name, tools }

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

tools: array of [BetaMCPToolParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { input\_schema, name, description }

The server's tools, exactly as the response listed them.

input\_schema: map[unknown]

The tool's input schema as the MCP server lists it, verbatim.



name: string

The tool's name as the MCP server lists it (not prefixed with the server name).

minLength1

description: optional string

The tool's description as the MCP server lists it.



beta\_mcp\_tool\_param: object{ input\_schema, name, description }

A tool as an MCP server lists it: its name on that server, its
description, and its input schema.

input\_schema: map[unknown]

The tool's input schema as the MCP server lists it, verbatim.



name: string

The tool's name as the MCP server lists it (not prefixed with the server name).

minLength1

description: optional string

The tool's description as the MCP server lists it.



beta\_mcp\_tool\_result\_block: object{ type: "mcp\_tool\_result", content, is\_error, tool\_use\_id }

type: "mcp\_tool\_result"



content: string or array of [BetaTextBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:

union\_member\_0: string



beta\_mcp\_tool\_result\_block\_content: array of [BetaTextBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "text", citations, text }

type: "text"



citations: array of [BetaTextCitation](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Citations supporting the text block.

The type of citation returned will depend on the type of document being cited. Citing a PDF results in `page_location`, plain text results in `char_location`, and content document results in `content_block_location`.

One of the following:



beta\_citation\_char\_location: object{ type: "char\_location", cited\_text, document\_index, 4 more }

type: "char\_location"

cited\_text: string



document\_index: number

minimum0

document\_title: string

end\_char\_index: number

file\_id: string



start\_char\_index: number

minimum0



beta\_citation\_page\_location: object{ type: "page\_location", cited\_text, document\_index, 4 more }

type: "page\_location"

cited\_text: string



document\_index: number

minimum0

document\_title: string

end\_page\_number: number

file\_id: string



start\_page\_number: number

minimum1



beta\_citation\_content\_block\_location: object{ type: "content\_block\_location", cited\_text, document\_index, 4 more }

type: "content\_block\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0

document\_title: string



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

file\_id: string



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0



beta\_citations\_web\_search\_result\_location: object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }

type: "web\_search\_result\_location"

cited\_text: string

encrypted\_index: string



title: string

maxLength512

url: string



beta\_citation\_search\_result\_location: object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }

type: "search\_result\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: number

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: string



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0

title: string

text: string

is\_error: boolean



tool\_use\_id: string

pattern^[a-zA-Z0-9\_-]+$



beta\_mcp\_tool\_use\_block: object{ type: "mcp\_tool\_use", id, input, 2 more }

type: "mcp\_tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$

input: map[unknown]

name: string

The name of the MCP tool

server\_name: string

The name of the MCP server



beta\_mcp\_tool\_use\_block\_param: object{ type: "mcp\_tool\_use", id, input, 3 more }

type: "mcp\_tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$

input: map[unknown]

name: string

server\_name: string

The name of the MCP server



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



beta\_mcp\_toolset: object{ type: "mcp\_toolset", mcp\_server\_name, cache\_control, 3 more }

Configuration for a group of tools from an MCP server.

Allows configuring enabled status and defer\_loading for all tools
from an MCP server, with optional per-tool overrides.

type: "mcp\_toolset"



mcp\_server\_name: string

Name of the MCP server to configure tools for

minLength1

maxLength255



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



configs: optional map[[BetaMCPToolConfig](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { defer\_loading, enabled }]

Configuration overrides for specific tools, keyed by tool name

defer\_loading: optional boolean

enabled: optional boolean



default\_config: optional object{ defer\_loading, enabled }

Default configuration applied to all tools from this server

defer\_loading: optional boolean

enabled: optional boolean



tools: optional array of [BetaMCPToolParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { input\_schema, name, description }⁠

The server's tool listing, pinned: when present, the server is not asked for its tools before sampling and exactly these entries, with `default_config` and `configs` applied, are the toolset's tools. Copy it from the `mcp_tool_listing` block of an earlier response.

input\_schema: map[unknown]

The tool's input schema as the MCP server lists it, verbatim.



name: string

The tool's name as the MCP server lists it (not prefixed with the server name).

minLength1

description: optional string

The tool's description as the MCP server lists it.



beta\_memory\_tool\_20250818: object{ type: "memory\_20250818", name, allowed\_callers, 4 more }

type: "memory\_20250818"



name: "memory"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

input\_examples: optional array of map[unknown]

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



beta\_memory\_tool\_20250818\_command: [BetaMemoryTool20250818ViewCommand](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaMemoryTool20250818CreateCommand](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaMemoryTool20250818StrReplaceCommand](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 3 more



beta\_memory\_tool\_20250818\_view\_command: object{ command, path, view\_range }

command: "view"

Command type identifier

path: string

Path to directory or file to view



view\_range: optional array of number

Optional line range for viewing specific lines

minItems2

maxItems2



beta\_memory\_tool\_20250818\_create\_command: object{ command, file\_text, path }

command: "create"

Command type identifier

file\_text: string

Content to write to the file

path: string

Path where the file should be created



beta\_memory\_tool\_20250818\_str\_replace\_command: object{ command, new\_str, old\_str, path }

command: "str\_replace"

Command type identifier

new\_str: string

Text to replace with

old\_str: string

Text to search for and replace

path: string

Path to the file where text should be replaced



beta\_memory\_tool\_20250818\_insert\_command: object{ command, insert\_line, insert\_text, path }

command: "insert"

Command type identifier



insert\_line: number

Line number where text should be inserted

minimum1

insert\_text: string

Text to insert at the specified line

path: string

Path to the file where text should be inserted



beta\_memory\_tool\_20250818\_delete\_command: object{ command, path }

command: "delete"

Command type identifier

path: string

Path to the file or directory to delete



beta\_memory\_tool\_20250818\_rename\_command: object{ command, new\_path, old\_path }

command: "rename"

Command type identifier

new\_path: string

New path for the file or directory

old\_path: string

Current path of the file or directory



beta\_memory\_tool\_20250818\_create\_command: object{ command, file\_text, path }

command: "create"

Command type identifier

file\_text: string

Content to write to the file

path: string

Path where the file should be created



beta\_memory\_tool\_20250818\_delete\_command: object{ command, path }

command: "delete"

Command type identifier

path: string

Path to the file or directory to delete



beta\_memory\_tool\_20250818\_insert\_command: object{ command, insert\_line, insert\_text, path }

command: "insert"

Command type identifier



insert\_line: number

Line number where text should be inserted

minimum1

insert\_text: string

Text to insert at the specified line

path: string

Path to the file where text should be inserted



beta\_memory\_tool\_20250818\_rename\_command: object{ command, new\_path, old\_path }

command: "rename"

Command type identifier

new\_path: string

New path for the file or directory

old\_path: string

Current path of the file or directory



beta\_memory\_tool\_20250818\_str\_replace\_command: object{ command, new\_str, old\_str, path }

command: "str\_replace"

Command type identifier

new\_str: string

Text to replace with

old\_str: string

Text to search for and replace

path: string

Path to the file where text should be replaced



beta\_memory\_tool\_20250818\_view\_command: object{ command, path, view\_range }

command: "view"

Command type identifier

path: string

Path to directory or file to view



view\_range: optional array of number

Optional line range for viewing specific lines

minItems2

maxItems2



beta\_message: object{ type: "message", id, container, 10 more }



type: "message"

Object type.

For Messages, this is always `"message"`.



id: string

Unique object identifier.

The format and length of IDs may change over time.



container: object{ id, expires\_at, skills }

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.

id: string

Identifier for the container used in this request



expires\_at: string

The time at which the container will expire.

formatdate-time



skills: array of [BetaContainerSkill](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type, skill\_id, version }

Skills loaded in the container



type: "anthropic" or "custom"

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

"anthropic"

"custom"



skill\_id: string

Skill ID

minLength1

maxLength64



version: string

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



content: array of [BetaContentBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Content generated by the model.

This is an array of content blocks, each of which has a `type` that determines its shape.

Example:

```
[{"type": "text", "text": "Hi, I'm Claude."}]
```

If the request input `messages` ended with an `assistant` turn, then the response `content` will continue directly from that last turn. You can use this to constrain the model's output.

For example, if the input `messages` were:

```
[
  {"role": "user", "content": "What's the Greek name for Sun? (A) Sol (B) Helios (C) Sun"},
  {"role": "assistant", "content": "The best answer is ("}
]
```

Then the response `content` might be:

```
[{"type": "text", "text": "B)"}]
```

One of the following:



beta\_text\_block: object{ type: "text", citations, text }



beta\_thinking\_block: object{ type: "thinking", signature, thinking }

type: "thinking"



signature: string

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

thinking: string

The text of Claude's thinking process for this block.



beta\_redacted\_thinking\_block: object{ type: "redacted\_thinking", data }

type: "redacted\_thinking"



data: string

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



beta\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_server\_tool\_use\_block: object{ type: "server\_tool\_use", id, input, 2 more }



beta\_web\_search\_tool\_result\_block: object{ type: "web\_search\_tool\_result", content, tool\_use\_id, caller }



beta\_web\_fetch\_tool\_result\_block: object{ type: "web\_fetch\_tool\_result", content, tool\_use\_id, caller }



beta\_advisor\_tool\_result\_block: object{ type: "advisor\_tool\_result", content, tool\_use\_id }⁠



beta\_code\_execution\_tool\_result\_block: object{ type: "code\_execution\_tool\_result", content, tool\_use\_id }

type: "code\_execution\_tool\_result"



content: [BetaCodeExecutionToolResultError](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCodeExecutionResultBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaEncryptedCodeExecutionResultBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_bash\_code\_execution\_tool\_result\_block: object{ type: "bash\_code\_execution\_tool\_result", content, tool\_use\_id }



beta\_text\_editor\_code\_execution\_tool\_result\_block: object{ type: "text\_editor\_code\_execution\_tool\_result", content, tool\_use\_id }



beta\_tool\_search\_tool\_result\_block: object{ type: "tool\_search\_tool\_result", content, tool\_use\_id }



beta\_mcp\_tool\_use\_block: object{ type: "mcp\_tool\_use", id, input, 2 more }⁠

type: "mcp\_tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$

input: map[unknown]

name: string

The name of the MCP tool

server\_name: string

The name of the MCP server



beta\_mcp\_tool\_result\_block: object{ type: "mcp\_tool\_result", content, is\_error, tool\_use\_id }⁠



beta\_container\_upload\_block: object{ type: "container\_upload", file\_id }

Response model for a file uploaded to the container.

type: "container\_upload"

file\_id: string



beta\_compaction\_block: object{ type: "compaction", content, encrypted\_content, 2 more }⁠

A compaction block returned when autocompact is triggered.

When content is None, it indicates the compaction failed to produce a valid
summary (e.g., malformed output from the model). Clients may round-trip
compaction blocks with null content; the server treats them as no-ops.



beta\_fallback\_block: object{ type: "fallback", from, to, trigger }⁠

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

beta\_mcp\_tool\_listing\_block: object{ type: "mcp\_tool\_listing", mcp\_server\_name, tools }⁠

The tool listing the server fetched from an MCP server while producing
this response. Send the assistant message back unchanged, this block
included, so later requests use this listing instead of asking the MCP
server again.

type: "mcp\_tool\_listing"

mcp\_server\_name: string



tools: array of [BetaMCPTool](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { input\_schema, name, description }

input\_schema: map[unknown]

name: string

description: optional string



context\_management: object{ applied\_edits }⁠

Context management response.

Information about context management strategies applied during the request.



diagnostics: object{ cache\_miss\_reason }

Request-level diagnostics. `null` when the request did not supply `diagnostics`, or when it did and no prompt-cache divergence was detected.



cache\_miss\_reason: [BetaCacheMissModelChanged](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCacheMissSystemChanged](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCacheMissToolsChanged](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 3 more

Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed.

One of the following:



model: "claude-haiku-5-5" or "claude-sonnet-5-5" or "claude-fable-5-1" or 17 more or string

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



role: "assistant"

Conversational role of the generated message.

This will always be `"assistant"`.



stop\_details: object{ type: "refusal", category, explanation, 3 more }

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.



stop\_reason: "end\_turn" or "max\_tokens" or "stop\_sequence" or 5 more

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

"end\_turn"

"max\_tokens"

"stop\_sequence"

"tool\_use"

"pause\_turn"

"compaction"

"refusal"

"model\_context\_window\_exceeded"



stop\_sequence: string

Which custom stop sequence was generated, if any.

This value will be a non-null string if one of your custom stop sequences was generated.



usage: object{ cache\_creation, cache\_creation\_input\_tokens, cache\_read\_input\_tokens, 9 more }

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



input\_transformations: optional array of [BetaInputTransformation](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)⁠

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

beta\_thinking\_dropped\_input\_transformation: object{ type: "thinking\_dropped", path, reason }

type: "thinking\_dropped"

Always `thinking_dropped` for this entry type.

path: string

Where the removed block was in your request, as `messages.{i}.content.{j}`:
`i` indexes the `messages` array you sent and `j` that message's `content`
array — the same form error messages use.



reason: "model\_binding\_mismatch" or "prefix\_binding\_mismatch" or "organization\_binding\_mismatch" or "end\_user\_binding\_mismatch"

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

"model\_binding\_mismatch"

"prefix\_binding\_mismatch"

"organization\_binding\_mismatch"

"end\_user\_binding\_mismatch"



beta\_thinking\_mismatch\_allowed\_input\_transformation: object{ type: "thinking\_mismatch\_allowed", path, reason }

type: "thinking\_mismatch\_allowed"

Always `thinking_mismatch_allowed` for this entry type.

path: string

Where the block is in your request, as `messages.{i}.content.{j}`:
`i` indexes the `messages` array you sent and `j` that message's `content`
array — the same form error messages use.



reason: "model\_binding\_mismatch" or "prefix\_binding\_mismatch" or "organization\_binding\_mismatch" or "end\_user\_binding\_mismatch"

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

"model\_binding\_mismatch"

"prefix\_binding\_mismatch"

"organization\_binding\_mismatch"

"end\_user\_binding\_mismatch"



beta\_message\_delta\_usage: object{ cache\_creation\_input\_tokens, cache\_read\_input\_tokens, fallback\_credit, 5 more }



cache\_creation\_input\_tokens: number

The cumulative number of input tokens used to create the cache entry.

minimum0



cache\_read\_input\_tokens: number

The cumulative number of input tokens read from the cache.

minimum0



fallback\_credit: object{ status }⁠

Outcome of the `fallback_credit_token` presented on this request.

Present on every response to a non-batch request that carried a
`fallback_credit_token`, in either redemption mode; absent otherwise (batch
items accept and ignore the token and carry no outcome object).



status: [BetaFallbackCreditRedeemed](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaFallbackCreditNotApplied](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Whether the fallback-credit reprice was applied to this response's billing.

A union discriminated on `type`. `redeemed`: the retry is billed as if
the conversation had been on the retry model all along — including when the
resulting shift is zero because there was nothing to move. `not_applied`:
no reprice was applied; the arm's `reason` says why.

One of the following:



beta\_fallback\_credit\_redeemed: object{ type: "redeemed" }

The reprice was applied: the retry is billed as if the conversation
had been on the retry model all along.

type: "redeemed"



beta\_fallback\_credit\_not\_applied: object{ type: "not\_applied", reason, remove\_to\_redeem }

No reprice was applied; `reason` says why.



input\_tokens: number

The cumulative number of input tokens which were used.

minimum0



iterations: array of [BetaMessageIterationUsage](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCompactionIterationUsage](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaAdvisorMessageIterationUsage](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaFallbackMessageIterationUsage](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)⁠

Per-iteration token usage breakdown.

Each entry represents one sampling iteration, with its own input/output token counts and cache statistics, discriminated by `type`. For `message` entries (model sampling iterations, such as the turns of a server-side tool use loop), this allows you to:

- Calculate the context window size from the last `message` entry
- Understand token accumulation across server-side tool use loops

A `compaction` entry reports the token usage of the compaction operation itself — the server-side request that summarizes the context being closed — NOT the size of the context that was compacted away, and its token counts can be much smaller than that closed context (for example, a compaction that closes a ~200k-token context can report only a few thousand tokens). Do not derive the context window size from a `compaction` entry, even when it is the last entry. A `compaction` entry's tokens are not included in the top-level `usage` fields. When an input-token trigger is in effect (the default — 150,000 tokens unless configured otherwise), each `compaction` entry closes a context that had reached at least that threshold, though the context can exceed it by the final iteration's output and tool results.

One of the following:

output\_tokens: number

The cumulative number of output tokens which were used.



output\_tokens\_details: object{ thinking\_tokens }

Breakdown of output tokens by category.

`output_tokens` remains the inclusive, authoritative total used for billing.
This object provides a read-only decomposition for observability — for example,
how many of the billed output tokens were spent on internal reasoning that may
have been summarized before being returned to you.



thinking\_tokens: number

Number of output tokens the model generated as internal reasoning, including
the thinking-block delimiter tokens.

Reflects the raw reasoning the model produced, not the (possibly shorter)
summarized thinking text returned in the response body. Computed by
re-tokenizing the raw reasoning text, so it may differ from the model's exact
generation count by a small number of tokens. Always ≤ `output_tokens`;
`output_tokens - thinking_tokens` approximates the non-reasoning output.

minimum0



server\_tool\_use: object{ web\_fetch\_requests, web\_search\_requests }

The number of server tool requests.



web\_fetch\_requests: number

The number of web fetch tool requests.

minimum0



web\_search\_requests: number

The number of web search tool requests.

minimum0



beta\_message\_iteration\_usage: object{ type: "message", cache\_creation, cache\_creation\_input\_tokens, 4 more }

Token usage for a sampling iteration.

type: "message"

Usage for a sampling iteration



cache\_creation: object{ ephemeral\_1h\_input\_tokens, ephemeral\_5m\_input\_tokens }

Breakdown of cached tokens by TTL



ephemeral\_1h\_input\_tokens: number

The number of input tokens used to create the 1 hour cache entry.

minimum0



ephemeral\_5m\_input\_tokens: number

The number of input tokens used to create the 5 minute cache entry.

minimum0



cache\_creation\_input\_tokens: number

The number of input tokens used to create the cache entry.

minimum0



cache\_read\_input\_tokens: number

The number of input tokens read from the cache.

minimum0



input\_tokens: number

The number of input tokens which were used.

minimum0



model: "claude-haiku-5-5" or "claude-sonnet-5-5" or "claude-fable-5-1" or 17 more or string

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



output\_tokens: number

The number of output tokens which were used.

minimum0



beta\_message\_param: object{ content, role, clear\_at, output\_config }



content: array of [BetaContentBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_text\_block\_param: object{ type: "text", text, cache\_control, citations }



beta\_image\_block\_param: object{ type: "image", source, cache\_control, transformations }



beta\_request\_document\_block: object{ type: "document", source, cache\_control, 3 more }



beta\_search\_result\_block\_param: object{ type: "search\_result", content, source, 3 more }



beta\_thinking\_block\_param: object{ type: "thinking", signature, thinking }

type: "thinking"



signature: string

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

thinking: string

The `thinking` text of this block as returned by the API.



beta\_redacted\_thinking\_block\_param: object{ type: "redacted\_thinking", data }

type: "redacted\_thinking"

data: string

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



beta\_tool\_use\_block\_param: object{ type: "tool\_use", id, input, 4 more }



beta\_tool\_result\_block\_param: object{ type: "tool\_result", tool\_use\_id, cache\_control, 3 more }



beta\_server\_tool\_use\_block\_param: object{ type: "server\_tool\_use", id, input, 3 more }



beta\_web\_search\_tool\_result\_block\_param: object{ type: "web\_search\_tool\_result", content, tool\_use\_id, 2 more }



beta\_web\_fetch\_tool\_result\_block\_param: object{ type: "web\_fetch\_tool\_result", content, tool\_use\_id, 2 more }



beta\_advisor\_tool\_result\_block\_param: object{ type: "advisor\_tool\_result", content, tool\_use\_id, cache\_control }⁠



beta\_code\_execution\_tool\_result\_block\_param: object{ type: "code\_execution\_tool\_result", content, tool\_use\_id, cache\_control }



beta\_bash\_code\_execution\_tool\_result\_block\_param: object{ type: "bash\_code\_execution\_tool\_result", content, tool\_use\_id, cache\_control }



beta\_text\_editor\_code\_execution\_tool\_result\_block\_param: object{ type: "text\_editor\_code\_execution\_tool\_result", content, tool\_use\_id, cache\_control }



beta\_tool\_search\_tool\_result\_block\_param: object{ type: "tool\_search\_tool\_result", content, tool\_use\_id, cache\_control }



beta\_mcp\_tool\_use\_block\_param: object{ type: "mcp\_tool\_use", id, input, 3 more }⁠



beta\_request\_mcp\_tool\_result\_block\_param: object{ type: "mcp\_tool\_result", tool\_use\_id, cache\_control, 2 more }⁠



beta\_container\_upload\_block\_param: object{ type: "container\_upload", file\_id, cache\_control }

A content block that represents a file to be uploaded to the container
Files uploaded via this block will be available in the container's input directory.

type: "container\_upload"

file\_id: string



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



beta\_compaction\_block\_param: object{ type: "compaction", cache\_control, content, 3 more }⁠

A compaction block containing summary of previous context.

Users should round-trip these blocks from responses to subsequent requests
to maintain context across compaction boundaries.

When content is None, the block represents a failed compaction. The server
treats these as no-ops. Empty string content is not allowed.



beta\_request\_tool\_addition\_block: object{ type: "tool\_addition", tool, cache\_control }⁠

Mid-conversation directive to make a tool available.

`tool` is a reference to a tool (or MCP toolset) declared in the
request's `tools`. Under the `inline-tools-2026-09-15` beta it may
instead be a reference to a tool defined earlier in `messages`, or a
`tool_definition` object that carries an inline tool definition in
`definition` (the same object a `tools` entry holds). An `mcp_toolset`
definition also requires the `mcp-client-2026-09-15` beta. The tool is
offered to the model from this point in the conversation onward.



beta\_request\_tool\_removal\_block: object{ type: "tool\_removal", tool, cache\_control }⁠

Mid-conversation directive to withdraw a tool.

`tool` references a tool (or MCP toolset) by name: one declared in the
request's `tools` or defined earlier in `messages`. It is no longer
offered to the model from this point in the conversation onward.



beta\_mcp\_tool\_listing\_block\_param: object{ type: "mcp\_tool\_listing", mcp\_server\_name, tools }⁠

The tool listing an MCP server returned while an earlier response was
produced, as that response carried it. Send the assistant message back
unchanged, this block included, and the server uses this listing for the
matching `mcp_toolset` instead of asking the MCP server again.

type: "mcp\_tool\_listing"



mcp\_server\_name: string

The name of the MCP server this listing came from, as `mcp_servers` declares it.

minLength1

maxLength255



tools: array of [BetaMCPToolParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { input\_schema, name, description }

The server's tools, exactly as the response listed them.

input\_schema: map[unknown]

The tool's input schema as the MCP server lists it, verbatim.



name: string

The tool's name as the MCP server lists it (not prefixed with the server name).

minLength1

description: optional string

The tool's description as the MCP server lists it.



beta\_fallback\_block\_param: object{ type: "fallback", from, to, trigger }⁠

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



role: "user" or "assistant" or "system"

One of the following:

"user"

"assistant"

"system"



clear\_at: optional "next\_user\_message" or "never"⁠

How long this system message's text stays in front of the model. `"never"` (the default) renders it on every request that includes it. `"next_user_message"` renders it only for the user turn it follows: once a later `role: "user"` message exists in `messages` the message stays in the array (send it unchanged) but is no longer shown to the model. Only permitted on `role: "system"` messages.

One of the following:

"next\_user\_message"

"never"



output\_config: optional object{ effort }⁠

Per-message output configuration on a role:"system" input message.

Fields here apply per-turn; `format` remains top-level only. An
empty `{}` is accepted on a message that carries content; a message
with neither content nor output\_config fields is rejected.



effort: optional "low" or "medium" or "high" or 2 more

How much effort the model should put into its response. Higher effort levels may result in more thorough analysis but take longer.

Valid values are `low`, `medium`, `high`, `xhigh`, or `max`.

One of the following:

"low"

"medium"

"high"

"xhigh"

"max"



beta\_message\_tokens\_count: object{ context\_management, input\_tokens }



context\_management: object{ original\_input\_tokens }⁠

Information about context management applied to the message.

original\_input\_tokens: number

The original token count before context management was applied

input\_tokens: number

The total number of tokens across the provided list of messages, system prompt, and tools.



beta\_metadata: object{ user\_id }



user\_id: optional string

An external identifier for the user who is associated with the request.

This should be a uuid, hash value, or other opaque identifier. Anthropic may use this id to help detect abuse. Do not include any identifying information such as name, email address, or phone number.

maxLength512



beta\_output\_config: object{ effort, format, task\_budget }



effort: optional "low" or "medium" or "high" or 2 more

How much effort the model should put into its response. Higher effort levels may result in more thorough analysis but take longer.

Valid values are `low`, `medium`, `high`, `xhigh`, or `max`.

One of the following:

"low"

"medium"

"high"

"xhigh"

"max"



format: optional object{ type: "json\_schema", schema }

A schema to specify Claude's output format in responses. See [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)

type: "json\_schema"

schema: map[unknown]

The JSON schema of the format



task\_budget: optional object{ type: "tokens", total, remaining }⁠

Configuration for token budget tracking across contexts.

type: "tokens"

The budget type. Currently only 'tokens' is supported.



total: number

Total token budget across all contexts in the session.

minimum1024



remaining: optional number

Remaining tokens in the budget. Use this to track usage across contexts when implementing compaction client-side. Defaults to total if not provided.

minimum0



beta\_output\_tokens\_details: object{ thinking\_tokens }



thinking\_tokens: number

Number of output tokens the model generated as internal reasoning, including
the thinking-block delimiter tokens.

Reflects the raw reasoning the model produced, not the (possibly shorter)
summarized thinking text returned in the response body. Computed by
re-tokenizing the raw reasoning text, so it may differ from the model's exact
generation count by a small number of tokens. Always ≤ `output_tokens`;
`output_tokens - thinking_tokens` approximates the non-reasoning output.

minimum0



beta\_plain\_text\_source: object{ type: "text", data, media\_type }

type: "text"

data: string

media\_type: "text/plain"



beta\_raw\_content\_block\_delta: [BetaTextDelta](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaInputJSONDelta](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCitationsDelta](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 3 more



beta\_text\_delta: object{ type: "text\_delta", text }

type: "text\_delta"

text: string



beta\_input\_json\_delta: object{ type: "input\_json\_delta", partial\_json }

type: "input\_json\_delta"

partial\_json: string



beta\_citations\_delta: object{ type: "citations\_delta", citation }



beta\_thinking\_delta: object{ type: "thinking\_delta", estimated\_tokens, thinking }

type: "thinking\_delta"

estimated\_tokens: number⁠

Per-frame increment of a coarse, running estimate of the tokens this thinking block has produced so far. Present whenever the `thinking-token-count-2026-05-13` beta is set; `null` unless `thinking.display` resolves to `"omitted"` and a count is due this frame. Sum the increments across `thinking_delta` frames on this block for a progress indicator. Each increment is a non-negative multiple of a fixed quantum and the cadence is rate-limited, so this is a deliberately lossy display hint, not a billable count; `usage.output_tokens` remains authoritative.

thinking: string

The incremental `thinking` text for this content block. Concatenate the `thinking` values of successive `thinking_delta` events to assemble the block's full `thinking` value.



beta\_signature\_delta: object{ type: "signature\_delta", signature }

type: "signature\_delta"

signature: string

The `signature` for this thinking block: an opaque value used to verify that the block was generated by Claude when it is passed back to the API. Delivered in a `signature_delta` event just before the block's `content_block_stop` event.



beta\_compaction\_content\_block\_delta: object{ type: "compaction\_delta", content, encrypted\_content }⁠

type: "compaction\_delta"

content: string

encrypted\_content: string⁠

Opaque metadata from prior compaction, to be round-tripped verbatim



beta\_raw\_content\_block\_delta\_event: object{ type: "content\_block\_delta", delta, index }

type: "content\_block\_delta"



delta: [BetaTextDelta](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaInputJSONDelta](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCitationsDelta](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 3 more

One of the following:



beta\_text\_delta: object{ type: "text\_delta", text }

type: "text\_delta"

text: string



beta\_input\_json\_delta: object{ type: "input\_json\_delta", partial\_json }

type: "input\_json\_delta"

partial\_json: string



beta\_citations\_delta: object{ type: "citations\_delta", citation }



beta\_thinking\_delta: object{ type: "thinking\_delta", estimated\_tokens, thinking }

type: "thinking\_delta"

estimated\_tokens: number⁠

Per-frame increment of a coarse, running estimate of the tokens this thinking block has produced so far. Present whenever the `thinking-token-count-2026-05-13` beta is set; `null` unless `thinking.display` resolves to `"omitted"` and a count is due this frame. Sum the increments across `thinking_delta` frames on this block for a progress indicator. Each increment is a non-negative multiple of a fixed quantum and the cadence is rate-limited, so this is a deliberately lossy display hint, not a billable count; `usage.output_tokens` remains authoritative.

thinking: string

The incremental `thinking` text for this content block. Concatenate the `thinking` values of successive `thinking_delta` events to assemble the block's full `thinking` value.



beta\_signature\_delta: object{ type: "signature\_delta", signature }

type: "signature\_delta"

signature: string

The `signature` for this thinking block: an opaque value used to verify that the block was generated by Claude when it is passed back to the API. Delivered in a `signature_delta` event just before the block's `content_block_stop` event.



beta\_compaction\_content\_block\_delta: object{ type: "compaction\_delta", content, encrypted\_content }⁠

type: "compaction\_delta"

content: string

encrypted\_content: string⁠

Opaque metadata from prior compaction, to be round-tripped verbatim

index: number



beta\_raw\_content\_block\_start\_event: object{ type: "content\_block\_start", content\_block, index }

type: "content\_block\_start"



content\_block: [BetaTextBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaThinkingBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaRedactedThinkingBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 15 more

One of the following:



beta\_text\_block: object{ type: "text", citations, text }



beta\_thinking\_block: object{ type: "thinking", signature, thinking }

type: "thinking"



signature: string

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

thinking: string

The text of Claude's thinking process for this block.



beta\_redacted\_thinking\_block: object{ type: "redacted\_thinking", data }

type: "redacted\_thinking"



data: string

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



beta\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_server\_tool\_use\_block: object{ type: "server\_tool\_use", id, input, 2 more }



beta\_web\_search\_tool\_result\_block: object{ type: "web\_search\_tool\_result", content, tool\_use\_id, caller }



beta\_web\_fetch\_tool\_result\_block: object{ type: "web\_fetch\_tool\_result", content, tool\_use\_id, caller }



beta\_advisor\_tool\_result\_block: object{ type: "advisor\_tool\_result", content, tool\_use\_id }⁠



beta\_code\_execution\_tool\_result\_block: object{ type: "code\_execution\_tool\_result", content, tool\_use\_id }

type: "code\_execution\_tool\_result"



content: [BetaCodeExecutionToolResultError](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCodeExecutionResultBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaEncryptedCodeExecutionResultBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_bash\_code\_execution\_tool\_result\_block: object{ type: "bash\_code\_execution\_tool\_result", content, tool\_use\_id }



beta\_text\_editor\_code\_execution\_tool\_result\_block: object{ type: "text\_editor\_code\_execution\_tool\_result", content, tool\_use\_id }



beta\_tool\_search\_tool\_result\_block: object{ type: "tool\_search\_tool\_result", content, tool\_use\_id }



beta\_mcp\_tool\_use\_block: object{ type: "mcp\_tool\_use", id, input, 2 more }⁠

type: "mcp\_tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$

input: map[unknown]

name: string

The name of the MCP tool

server\_name: string

The name of the MCP server



beta\_mcp\_tool\_result\_block: object{ type: "mcp\_tool\_result", content, is\_error, tool\_use\_id }⁠



beta\_container\_upload\_block: object{ type: "container\_upload", file\_id }

Response model for a file uploaded to the container.

type: "container\_upload"

file\_id: string



beta\_compaction\_block: object{ type: "compaction", content, encrypted\_content, 2 more }⁠

A compaction block returned when autocompact is triggered.

When content is None, it indicates the compaction failed to produce a valid
summary (e.g., malformed output from the model). Clients may round-trip
compaction blocks with null content; the server treats them as no-ops.



beta\_fallback\_block: object{ type: "fallback", from, to, trigger }⁠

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

beta\_mcp\_tool\_listing\_block: object{ type: "mcp\_tool\_listing", mcp\_server\_name, tools }⁠

The tool listing the server fetched from an MCP server while producing
this response. Send the assistant message back unchanged, this block
included, so later requests use this listing instead of asking the MCP
server again.

type: "mcp\_tool\_listing"

mcp\_server\_name: string



tools: array of [BetaMCPTool](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { input\_schema, name, description }

input\_schema: map[unknown]

name: string

description: optional string

index: number



beta\_raw\_content\_block\_stop\_event: object{ type: "content\_block\_stop", index }

type: "content\_block\_stop"

index: number



beta\_raw\_message\_delta\_event: object{ type: "message\_delta", context\_management, delta, 2 more }

type: "message\_delta"



context\_management: object{ applied\_edits }⁠

Information about context management strategies applied during the request



delta: object{ container, stop\_details, stop\_reason, stop\_sequence }



container: object{ id, expires\_at, skills }

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.

id: string

Identifier for the container used in this request



expires\_at: string

The time at which the container will expire.

formatdate-time



skills: array of [BetaContainerSkill](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type, skill\_id, version }

Skills loaded in the container



type: "anthropic" or "custom"

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

"anthropic"

"custom"



skill\_id: string

Skill ID

minLength1

maxLength64



version: string

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



stop\_details: object{ type: "refusal", category, explanation, 3 more }

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.



stop\_reason: "end\_turn" or "max\_tokens" or "stop\_sequence" or 5 more

One of the following:

"end\_turn"

"max\_tokens"

"stop\_sequence"

"tool\_use"

"pause\_turn"

"compaction"

"refusal"

"model\_context\_window\_exceeded"

stop\_sequence: string



usage: object{ cache\_creation\_input\_tokens, cache\_read\_input\_tokens, fallback\_credit, 5 more }

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



input\_transformations: optional array of [BetaInputTransformation](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)⁠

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

beta\_thinking\_dropped\_input\_transformation: object{ type: "thinking\_dropped", path, reason }

type: "thinking\_dropped"

Always `thinking_dropped` for this entry type.

path: string

Where the removed block was in your request, as `messages.{i}.content.{j}`:
`i` indexes the `messages` array you sent and `j` that message's `content`
array — the same form error messages use.



reason: "model\_binding\_mismatch" or "prefix\_binding\_mismatch" or "organization\_binding\_mismatch" or "end\_user\_binding\_mismatch"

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

"model\_binding\_mismatch"

"prefix\_binding\_mismatch"

"organization\_binding\_mismatch"

"end\_user\_binding\_mismatch"



beta\_thinking\_mismatch\_allowed\_input\_transformation: object{ type: "thinking\_mismatch\_allowed", path, reason }

type: "thinking\_mismatch\_allowed"

Always `thinking_mismatch_allowed` for this entry type.

path: string

Where the block is in your request, as `messages.{i}.content.{j}`:
`i` indexes the `messages` array you sent and `j` that message's `content`
array — the same form error messages use.



reason: "model\_binding\_mismatch" or "prefix\_binding\_mismatch" or "organization\_binding\_mismatch" or "end\_user\_binding\_mismatch"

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

"model\_binding\_mismatch"

"prefix\_binding\_mismatch"

"organization\_binding\_mismatch"

"end\_user\_binding\_mismatch"



beta\_raw\_message\_start\_event: object{ type: "message\_start", message }

type: "message\_start"



message: object{ type: "message", id, container, 10 more }



type: "message"

Object type.

For Messages, this is always `"message"`.



id: string

Unique object identifier.

The format and length of IDs may change over time.



container: object{ id, expires\_at, skills }

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.

id: string

Identifier for the container used in this request



expires\_at: string

The time at which the container will expire.

formatdate-time



skills: array of [BetaContainerSkill](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type, skill\_id, version }

Skills loaded in the container



type: "anthropic" or "custom"

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

"anthropic"

"custom"



skill\_id: string

Skill ID

minLength1

maxLength64



version: string

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



content: array of [BetaContentBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Content generated by the model.

This is an array of content blocks, each of which has a `type` that determines its shape.

Example:

```
[{"type": "text", "text": "Hi, I'm Claude."}]
```

If the request input `messages` ended with an `assistant` turn, then the response `content` will continue directly from that last turn. You can use this to constrain the model's output.

For example, if the input `messages` were:

```
[
  {"role": "user", "content": "What's the Greek name for Sun? (A) Sol (B) Helios (C) Sun"},
  {"role": "assistant", "content": "The best answer is ("}
]
```

Then the response `content` might be:

```
[{"type": "text", "text": "B)"}]
```

One of the following:



beta\_text\_block: object{ type: "text", citations, text }



beta\_thinking\_block: object{ type: "thinking", signature, thinking }

type: "thinking"



signature: string

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

thinking: string

The text of Claude's thinking process for this block.



beta\_redacted\_thinking\_block: object{ type: "redacted\_thinking", data }

type: "redacted\_thinking"



data: string

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



beta\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_server\_tool\_use\_block: object{ type: "server\_tool\_use", id, input, 2 more }



beta\_web\_search\_tool\_result\_block: object{ type: "web\_search\_tool\_result", content, tool\_use\_id, caller }



beta\_web\_fetch\_tool\_result\_block: object{ type: "web\_fetch\_tool\_result", content, tool\_use\_id, caller }



beta\_advisor\_tool\_result\_block: object{ type: "advisor\_tool\_result", content, tool\_use\_id }⁠



beta\_code\_execution\_tool\_result\_block: object{ type: "code\_execution\_tool\_result", content, tool\_use\_id }

type: "code\_execution\_tool\_result"



content: [BetaCodeExecutionToolResultError](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCodeExecutionResultBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaEncryptedCodeExecutionResultBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_bash\_code\_execution\_tool\_result\_block: object{ type: "bash\_code\_execution\_tool\_result", content, tool\_use\_id }



beta\_text\_editor\_code\_execution\_tool\_result\_block: object{ type: "text\_editor\_code\_execution\_tool\_result", content, tool\_use\_id }



beta\_tool\_search\_tool\_result\_block: object{ type: "tool\_search\_tool\_result", content, tool\_use\_id }



beta\_mcp\_tool\_use\_block: object{ type: "mcp\_tool\_use", id, input, 2 more }⁠

type: "mcp\_tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$

input: map[unknown]

name: string

The name of the MCP tool

server\_name: string

The name of the MCP server



beta\_mcp\_tool\_result\_block: object{ type: "mcp\_tool\_result", content, is\_error, tool\_use\_id }⁠



beta\_container\_upload\_block: object{ type: "container\_upload", file\_id }

Response model for a file uploaded to the container.

type: "container\_upload"

file\_id: string



beta\_compaction\_block: object{ type: "compaction", content, encrypted\_content, 2 more }⁠

A compaction block returned when autocompact is triggered.

When content is None, it indicates the compaction failed to produce a valid
summary (e.g., malformed output from the model). Clients may round-trip
compaction blocks with null content; the server treats them as no-ops.



beta\_fallback\_block: object{ type: "fallback", from, to, trigger }⁠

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

beta\_mcp\_tool\_listing\_block: object{ type: "mcp\_tool\_listing", mcp\_server\_name, tools }⁠

The tool listing the server fetched from an MCP server while producing
this response. Send the assistant message back unchanged, this block
included, so later requests use this listing instead of asking the MCP
server again.

type: "mcp\_tool\_listing"

mcp\_server\_name: string



tools: array of [BetaMCPTool](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { input\_schema, name, description }

input\_schema: map[unknown]

name: string

description: optional string



context\_management: object{ applied\_edits }⁠

Context management response.

Information about context management strategies applied during the request.



diagnostics: object{ cache\_miss\_reason }

Request-level diagnostics. `null` when the request did not supply `diagnostics`, or when it did and no prompt-cache divergence was detected.



cache\_miss\_reason: [BetaCacheMissModelChanged](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCacheMissSystemChanged](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCacheMissToolsChanged](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 3 more

Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed.

One of the following:



model: "claude-haiku-5-5" or "claude-sonnet-5-5" or "claude-fable-5-1" or 17 more or string

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



role: "assistant"

Conversational role of the generated message.

This will always be `"assistant"`.



stop\_details: object{ type: "refusal", category, explanation, 3 more }

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.



stop\_reason: "end\_turn" or "max\_tokens" or "stop\_sequence" or 5 more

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

"end\_turn"

"max\_tokens"

"stop\_sequence"

"tool\_use"

"pause\_turn"

"compaction"

"refusal"

"model\_context\_window\_exceeded"



stop\_sequence: string

Which custom stop sequence was generated, if any.

This value will be a non-null string if one of your custom stop sequences was generated.



usage: object{ cache\_creation, cache\_creation\_input\_tokens, cache\_read\_input\_tokens, 9 more }

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



input\_transformations: optional array of [BetaInputTransformation](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)⁠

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

beta\_thinking\_dropped\_input\_transformation: object{ type: "thinking\_dropped", path, reason }

type: "thinking\_dropped"

Always `thinking_dropped` for this entry type.

path: string

Where the removed block was in your request, as `messages.{i}.content.{j}`:
`i` indexes the `messages` array you sent and `j` that message's `content`
array — the same form error messages use.



reason: "model\_binding\_mismatch" or "prefix\_binding\_mismatch" or "organization\_binding\_mismatch" or "end\_user\_binding\_mismatch"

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

"model\_binding\_mismatch"

"prefix\_binding\_mismatch"

"organization\_binding\_mismatch"

"end\_user\_binding\_mismatch"



beta\_thinking\_mismatch\_allowed\_input\_transformation: object{ type: "thinking\_mismatch\_allowed", path, reason }

type: "thinking\_mismatch\_allowed"

Always `thinking_mismatch_allowed` for this entry type.

path: string

Where the block is in your request, as `messages.{i}.content.{j}`:
`i` indexes the `messages` array you sent and `j` that message's `content`
array — the same form error messages use.



reason: "model\_binding\_mismatch" or "prefix\_binding\_mismatch" or "organization\_binding\_mismatch" or "end\_user\_binding\_mismatch"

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

"model\_binding\_mismatch"

"prefix\_binding\_mismatch"

"organization\_binding\_mismatch"

"end\_user\_binding\_mismatch"



beta\_raw\_message\_stop\_event: object{ type: "message\_stop" }

type: "message\_stop"



beta\_raw\_message\_stream\_event: [BetaRawMessageStartEvent](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaRawMessageDeltaEvent](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaRawMessageStopEvent](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 3 more



beta\_raw\_message\_start\_event: object{ type: "message\_start", message }

type: "message\_start"



message: object{ type: "message", id, container, 10 more }



beta\_raw\_message\_delta\_event: object{ type: "message\_delta", context\_management, delta, 2 more }



beta\_raw\_message\_stop\_event: object{ type: "message\_stop" }

type: "message\_stop"



beta\_raw\_content\_block\_start\_event: object{ type: "content\_block\_start", content\_block, index }



beta\_raw\_content\_block\_delta\_event: object{ type: "content\_block\_delta", delta, index }

type: "content\_block\_delta"



delta: [BetaTextDelta](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaInputJSONDelta](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCitationsDelta](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 3 more

One of the following:

index: number



beta\_raw\_content\_block\_stop\_event: object{ type: "content\_block\_stop", index }

type: "content\_block\_stop"

index: number



beta\_redacted\_thinking\_block: object{ type: "redacted\_thinking", data }

type: "redacted\_thinking"



data: string

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



beta\_redacted\_thinking\_block\_param: object{ type: "redacted\_thinking", data }

type: "redacted\_thinking"

data: string

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



beta\_refusal\_stop\_details: object{ type: "refusal", category, explanation, 3 more }

Structured information about a refusal.

type: "refusal"



category: "cyber" or "bio" or "frontier\_llm" or 2 more

The policy category that triggered the refusal.

`null` when the refusal doesn't map to a named category.

One of the following:

"cyber"

The request could enable cyber harm, such as malware or exploit development. Benign cybersecurity work can also trigger this category.

"bio"

The request could enable biological harm, such as dangerous lab methods. Beneficial life sciences work can also trigger this category.

"frontier\_llm"

The request could assist the development of competing AI models, which is restricted under [Anthropic's commercial terms](https://www.anthropic.com/legal/commercial-terms). Benign machine learning work can also trigger this category.

"reasoning\_extraction"

The request asks the model to reproduce its internal reasoning in the response text. To get reasoning in a structured form instead, use [adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking).

"general\_harms"

The request could be related to an area that was determined as harmful. Benign work might sometimes trigger this category.



explanation: string

Human-readable explanation of the refusal.

This text is not guaranteed to be stable. `null` when no explanation is available for the category.



fallback\_credit\_token: string⁠

Opaque code that refunds the cache-miss cost when retrying this refused
request on the fallback model. Pass it as `fallback_credit_token` on the
retry request. Expires 5 minutes after the refusal.

The retry is sent either with the same request body (`system`, `messages`,
`tools`, and other render-shaping fields), or with the same body plus one
appended `assistant` message whose content is the partial text (with any
trailing whitespace stripped from the final text block) and paired
server-tool blocks from this refusal — which also authorizes that
appended turn as an assistant-prefill continuation on models that otherwise
disallow prefill. A token minted mid-server-tool-loop whose partial content
was continuable may only be redeemed the second way — if a same-body retry
is rejected with a 400 saying the token must be redeemed by continuing the
partial response, retry the second way instead. Either way: same workspace,
same platform; a mismatch is a 400. Resending a token for an already-warm
prefix is permitted but yields no additional credit.

`null` when the refused model isn't eligible for a fallback credit.



fallback\_has\_prefill\_claim: boolean⁠

Whether the accompanying `fallback_credit_token` may be redeemed with the
appended-assistant retry form. Only set when `fallback_credit_token` is
present.

`true`: retry by resending the same request body plus one appended
`assistant` message whose content is this response's `content` with any
trailing whitespace stripped from the final text block and unpaired
`tool_use` blocks omitted (the same appended-turn shape described on
`fallback_credit_token`), with the token attached. `false`: retry by
resending the original request body unchanged, with the token attached —
the appended-assistant form is not available for this refusal (no
continuable partial content, or the request uses `output_format` or a
`tool_choice` that forces tool use). One exception: when the request used
`output_format` or a forced `tool_choice` and the refusal arrived after
server tools (including MCP connector tools) had already executed, the
token may not be redeemable by either retry form; if the exact-body retry
is then rejected with a 400 saying the token must be redeemed by
continuing the partial response, discard the token and retry without it.

Advisory: if an appended-assistant retry is rejected with a 400 despite
`true`, fall back to resending the original request body with the token.

recommended\_model: string⁠

The server's suggested retry target for this refusal. Populated when a fallback attempt could not be made (the fallback model's rate limit was exhausted, or it was overloaded); names the fallback model the caller can retry directly. Null otherwise.



beta\_request\_document\_block: object{ type: "document", source, cache\_control, 3 more }

type: "document"



source: [BetaBase64PDFSource](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaPlainTextSource](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaContentBlockSource](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 2 more

One of the following:



beta\_base64\_pdf\_source: object{ type: "base64", data, media\_type }

type: "base64"



data: string

formatbyte

media\_type: "application/pdf"



beta\_plain\_text\_source: object{ type: "text", data, media\_type }

type: "text"

data: string

media\_type: "text/plain"



beta\_content\_block\_source: object{ type: "content", content }

type: "content"



content: string or array of [BetaContentBlockSourceContent](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:

union\_member\_0: string



beta\_content\_block\_source\_content: array of [BetaContentBlockSourceContent](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)



beta\_text\_block\_param: object{ type: "text", text, cache\_control, citations }



beta\_image\_block\_param: object{ type: "image", source, cache\_control, transformations }



beta\_url\_pdf\_source: object{ type: "url", url }

type: "url"

url: string



beta\_file\_document\_source: object{ type: "file", file\_id }

type: "file"

file\_id: string



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: optional object{ enabled }

enabled: optional boolean



context: optional string

minLength1



title: optional string

minLength1

maxLength500



beta\_request\_mcp\_server\_tool\_configuration: object{ allowed\_tools, enabled }

allowed\_tools: optional array of string

enabled: optional boolean



beta\_request\_mcp\_server\_url\_definition: object{ type: "url", name, url, 2 more }

type: "url"

name: string

url: string

authorization\_token: optional string



tool\_configuration: optional object{ allowed\_tools, enabled }

allowed\_tools: optional array of string

enabled: optional boolean



beta\_request\_mcp\_tool\_result\_block\_param: object{ type: "mcp\_tool\_result", tool\_use\_id, cache\_control, 2 more }

type: "mcp\_tool\_result"



tool\_use\_id: string

pattern^[a-zA-Z0-9\_-]+$



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



content: optional string or array of [BetaTextBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:

union\_member\_0: string



beta\_mcp\_tool\_result\_block\_param\_content: array of [BetaTextBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "text", text, cache\_control, citations }

type: "text"



text: string

minLength1



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: optional array of [BetaTextCitationParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_citation\_char\_location\_param: object{ type: "char\_location", cited\_text, document\_index, 3 more }

type: "char\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string

minLength1

maxLength500

end\_char\_index: number



start\_char\_index: number

minimum0



beta\_citation\_page\_location\_param: object{ type: "page\_location", cited\_text, document\_index, 3 more }

type: "page\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string

minLength1

maxLength500

end\_page\_number: number



start\_page\_number: number

minimum1



beta\_citation\_content\_block\_location\_param: object{ type: "content\_block\_location", cited\_text, document\_index, 3 more }

type: "content\_block\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0



document\_title: string

minLength1

maxLength500



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0



beta\_citation\_web\_search\_result\_location\_param: object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }

type: "web\_search\_result\_location"

cited\_text: string

encrypted\_index: string



title: string

minLength1

maxLength512



url: string

minLength1



beta\_citation\_search\_result\_location\_param: object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }

type: "search\_result\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: number

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: string



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0

title: string

is\_error: optional boolean



beta\_request\_tool\_addition\_block: object{ type: "tool\_addition", tool, cache\_control }

Mid-conversation directive to make a tool available.

`tool` is a reference to a tool (or MCP toolset) declared in the
request's `tools`. Under the `inline-tools-2026-09-15` beta it may
instead be a reference to a tool defined earlier in `messages`, or a
`tool_definition` object that carries an inline tool definition in
`definition` (the same object a `tools` entry holds). An `mcp_toolset`
definition also requires the `mcp-client-2026-09-15` beta. The tool is
offered to the model from this point in the conversation onward.

type: "tool\_addition"



tool: [BetaToolChangeToolReference](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaToolChangeMCPToolReference](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaToolChangeMCPToolsetReference](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaToolChangeToolDefinitionParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_tool\_change\_tool\_reference: object{ type: "tool\_reference", name }

Reference to a single tool, by the name the model uses to call it: a
tool declared in `tools` or defined by an earlier `tool_addition`
block. Does not accept the composed `{server}_{name}` form the server
assigns to MCP-resolved tools; use `mcp_tool_reference` or
`mcp_toolset_reference` for those.

type: "tool\_reference"



name: string

pattern^[a-zA-Z0-9\_-]{1,128}$



beta\_tool\_change\_mcp\_tool\_reference: object{ type: "mcp\_tool\_reference", name, server\_name }⁠

Reference to a single MCP tool by its server and remote name; the
same `server_name`/`name` pair `mcp_tool_use` carries.

type: "mcp\_tool\_reference"

name: string

server\_name: string



beta\_tool\_change\_mcp\_toolset\_reference: object{ type: "mcp\_toolset\_reference", server\_name }⁠

Reference to every tool in the named MCP server's toolset.

type: "mcp\_toolset\_reference"

server\_name: string



beta\_tool\_change\_tool\_definition\_param: object{ type: "tool\_definition", definition }⁠

A tool defined by value: `definition` is a `tools` entry (any kind
`tools` accepts, an MCP toolset included). An `mcp_toolset` given here
also requires the `mcp-client-2026-09-15` beta.



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



beta\_request\_tool\_removal\_block: object{ type: "tool\_removal", tool, cache\_control }

Mid-conversation directive to withdraw a tool.

`tool` references a tool (or MCP toolset) by name: one declared in the
request's `tools` or defined earlier in `messages`. It is no longer
offered to the model from this point in the conversation onward.

type: "tool\_removal"



tool: [BetaToolChangeToolReference](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaToolChangeMCPToolReference](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaToolChangeMCPToolsetReference](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_tool\_change\_tool\_reference: object{ type: "tool\_reference", name }

Reference to a single tool, by the name the model uses to call it: a
tool declared in `tools` or defined by an earlier `tool_addition`
block. Does not accept the composed `{server}_{name}` form the server
assigns to MCP-resolved tools; use `mcp_tool_reference` or
`mcp_toolset_reference` for those.

type: "tool\_reference"



name: string

pattern^[a-zA-Z0-9\_-]{1,128}$



beta\_tool\_change\_mcp\_tool\_reference: object{ type: "mcp\_tool\_reference", name, server\_name }⁠

Reference to a single MCP tool by its server and remote name; the
same `server_name`/`name` pair `mcp_tool_use` carries.

type: "mcp\_tool\_reference"

name: string

server\_name: string



beta\_tool\_change\_mcp\_toolset\_reference: object{ type: "mcp\_toolset\_reference", server\_name }⁠

Reference to every tool in the named MCP server's toolset.

type: "mcp\_toolset\_reference"

server\_name: string



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



beta\_response\_tool: object{ type: "custom", input\_schema, name, 6 more }

A custom tool definition, as sent.

type: optional "custom"



input\_schema: object{ type: "object", properties, required }

[JSON schema](https://json-schema.org/draft/2020-12) for this tool's input.

This defines the shape of the `input` that your tool accepts and that the model will produce.

type: "object"

properties: optional map[unknown]

required: optional array of string



name: string

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

minLength1

maxLength128

pattern^[a-zA-Z0-9\_-]{1,128}$



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



description: optional string

Description of what this tool does.

Tool descriptions should be as detailed as possible. The more information that the model has about what the tool is and how to use it, the better it will perform. You can use natural language descriptions to reinforce important aspects of the tool input JSON schema.

eager\_input\_streaming: optional boolean

Enable eager input streaming for this tool. When true, tool input parameters will be streamed incrementally as they are generated, and types will be inferred on-the-fly rather than buffering the full JSON output. When false, streaming is disabled for this tool even if the fine-grained-tool-streaming beta is active. When null (default), uses the default behavior based on beta headers.

input\_examples: optional array of map[unknown]

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



beta\_response\_tool\_addition\_block: object{ type: "tool\_addition", tool }

An entry of a `compaction` block's `tool_changes`: a tool the
compacted range made available, as a reference to a `tools` entry or
MCP toolset, or as the tool definition in effect at the end of the
range, by value. Send it back unchanged.

type: "tool\_addition"



tool: [BetaResponseToolChangeToolReference](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaResponseToolChangeMCPToolReference](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaResponseToolChangeMCPToolsetReference](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaToolChangeToolDefinition](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

The tool made available: a reference to a `tools` entry or MCP toolset, or a `tool_definition` carrying the definition by value.

One of the following:



beta\_response\_tool\_change\_tool\_reference: object{ type: "tool\_reference", name }

Reference to a single tool, by the name the model uses to call it, as
a `compaction` block's `tool_changes` entry reports it: a tool
declared in `tools` or defined by an earlier `tool_addition` block.
Send it back unchanged with the block.

type: "tool\_reference"

name: string



beta\_response\_tool\_change\_mcp\_tool\_reference: object{ type: "mcp\_tool\_reference", name, server\_name }

Reference to a single MCP tool, by its server and its name on that
server, as a `compaction` block's `tool_changes` entry reports it.
Send it back unchanged with the block.

type: "mcp\_tool\_reference"

name: string

server\_name: string



beta\_response\_tool\_change\_mcp\_toolset\_reference: object{ type: "mcp\_toolset\_reference", server\_name }

Reference to every tool in the named MCP server's toolset, as a
`compaction` block's `tool_changes` entry reports it. Send it back
unchanged with the block.

type: "mcp\_toolset\_reference"

server\_name: string



beta\_tool\_change\_tool\_definition: object{ type: "tool\_definition", definition }

A tool defined by value, as a `compaction` block's `tool_changes` entry
reports it: `definition` is the tool's definition as it was sent, in the
form of a `tools` entry, without `cache_control`. Send it back unchanged
with the block.



beta\_response\_tool\_change\_mcp\_tool\_reference: object{ type: "mcp\_tool\_reference", name, server\_name }

Reference to a single MCP tool, by its server and its name on that
server, as a `compaction` block's `tool_changes` entry reports it.
Send it back unchanged with the block.

type: "mcp\_tool\_reference"

name: string

server\_name: string



beta\_response\_tool\_change\_mcp\_toolset\_reference: object{ type: "mcp\_toolset\_reference", server\_name }

Reference to every tool in the named MCP server's toolset, as a
`compaction` block's `tool_changes` entry reports it. Send it back
unchanged with the block.

type: "mcp\_toolset\_reference"

server\_name: string



beta\_response\_tool\_change\_tool\_reference: object{ type: "tool\_reference", name }

Reference to a single tool, by the name the model uses to call it, as
a `compaction` block's `tool_changes` entry reports it: a tool
declared in `tools` or defined by an earlier `tool_addition` block.
Send it back unchanged with the block.

type: "tool\_reference"

name: string



beta\_response\_tool\_input\_schema: object{ type: "object", properties, required }

[JSON schema](https://json-schema.org/draft/2020-12) for this tool's input.

This defines the shape of the `input` that your tool accepts and that the model will produce.

type: "object"

properties: optional map[unknown]

required: optional array of string



beta\_response\_tool\_removal\_block: object{ type: "tool\_removal", tool }

An entry of a `compaction` block's `tool_changes`: a tool of the
request's `tools` (or an MCP tool or toolset) that the compacted range
withdrew. Send it back unchanged.

type: "tool\_removal"



tool: [BetaResponseToolChangeToolReference](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaResponseToolChangeMCPToolReference](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaResponseToolChangeMCPToolsetReference](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

A reference to the withdrawn `tools` entry, MCP tool or MCP toolset.

One of the following:



beta\_response\_tool\_change\_tool\_reference: object{ type: "tool\_reference", name }

Reference to a single tool, by the name the model uses to call it, as
a `compaction` block's `tool_changes` entry reports it: a tool
declared in `tools` or defined by an earlier `tool_addition` block.
Send it back unchanged with the block.

type: "tool\_reference"

name: string



beta\_response\_tool\_change\_mcp\_tool\_reference: object{ type: "mcp\_tool\_reference", name, server\_name }

Reference to a single MCP tool, by its server and its name on that
server, as a `compaction` block's `tool_changes` entry reports it.
Send it back unchanged with the block.

type: "mcp\_tool\_reference"

name: string

server\_name: string



beta\_response\_tool\_change\_mcp\_toolset\_reference: object{ type: "mcp\_toolset\_reference", server\_name }

Reference to every tool in the named MCP server's toolset, as a
`compaction` block's `tool_changes` entry reports it. Send it back
unchanged with the block.

type: "mcp\_toolset\_reference"

server\_name: string



beta\_response\_tool\_union: [BetaResponseTool](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaToolBash20241022](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaToolBash20250124](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 25 more



beta\_response\_tool: object{ type: "custom", input\_schema, name, 6 more }

A custom tool definition, as sent.



beta\_tool\_bash\_20241022: object{ type: "bash\_20241022", name, allowed\_callers, 4 more }⁠



beta\_tool\_bash\_20250124: object{ type: "bash\_20250124", name, allowed\_callers, 4 more }



beta\_code\_execution\_tool\_20250522: object{ type: "code\_execution\_20250522", name, allowed\_callers, 3 more }



beta\_code\_execution\_tool\_20250825: object{ type: "code\_execution\_20250825", name, allowed\_callers, 3 more }



beta\_code\_execution\_tool\_20260120: object{ type: "code\_execution\_20260120", name, allowed\_callers, 3 more }

Code execution tool with REPL state persistence (daemon mode + gVisor checkpoint).



beta\_code\_execution\_tool\_20260521: object{ type: "code\_execution\_20260521", name, allowed\_callers, 3 more }

Code execution tool with REPL state persistence.



beta\_browser\_toolset\_20260801: object{ type: "browser\_toolset\_20260801", cache\_control, configs }

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.



beta\_tool\_computer\_use\_20241022: object{ type: "computer\_20241022", display\_height\_px, display\_width\_px, 7 more }⁠



beta\_memory\_tool\_20250818: object{ type: "memory\_20250818", name, allowed\_callers, 4 more }



beta\_tool\_computer\_use\_20250124: object{ type: "computer\_20250124", display\_height\_px, display\_width\_px, 7 more }⁠



beta\_tool\_text\_editor\_20241022: object{ type: "text\_editor\_20241022", name, allowed\_callers, 4 more }⁠



beta\_tool\_computer\_use\_20251124: object{ type: "computer\_20251124", display\_height\_px, display\_width\_px, 8 more }⁠



beta\_computer\_toolset\_20260801: object{ type: "computer\_toolset\_20260801", cache\_control, configs }

The computer toolset: a single `tools[]` entry (carrying no
`name`) that declares the computer tool family. The model is
served the family's tool with any members disabled via `configs`
removed from its schema. Every member is enabled by default, zoom
included. The single-tool options `display_number` and
`enable_zoom` are not fields of a toolset entry — it carries only
`type`, `configs`, and `cache_control`; zoom is controlled
via `configs.zoom.enabled`.



beta\_tool\_text\_editor\_20250124: object{ type: "text\_editor\_20250124", name, allowed\_callers, 4 more }



beta\_tool\_text\_editor\_20250429: object{ type: "text\_editor\_20250429", name, allowed\_callers, 4 more }



beta\_tool\_text\_editor\_20250728: object{ type: "text\_editor\_20250728", name, allowed\_callers, 5 more }



beta\_web\_search\_tool\_20250305: object{ type: "web\_search\_20250305", name, allowed\_callers, 7 more }



beta\_web\_fetch\_tool\_20250910: object{ type: "web\_fetch\_20250910", name, allowed\_callers, 9 more }



beta\_web\_search\_tool\_20260209: object{ type: "web\_search\_20260209", name, allowed\_callers, 7 more }



beta\_web\_fetch\_tool\_20260209: object{ type: "web\_fetch\_20260209", name, allowed\_callers, 9 more }



beta\_web\_fetch\_tool\_20260309: object{ type: "web\_fetch\_20260309", name, allowed\_callers, 10 more }

Web fetch tool with use\_cache parameter for bypassing cached content.



beta\_web\_search\_tool\_20260318: object{ type: "web\_search\_20260318", name, allowed\_callers, 8 more }



beta\_web\_fetch\_tool\_20260318: object{ type: "web\_fetch\_20260318", name, allowed\_callers, 11 more }



beta\_advisor\_tool\_20260301: object{ type: "advisor\_20260301", model, name, 7 more }⁠



beta\_tool\_search\_tool\_bm25\_20251119: object{ type, name, allowed\_callers, 3 more }



beta\_tool\_search\_tool\_regex\_20251119: object{ type, name, allowed\_callers, 3 more }



beta\_mcp\_toolset: object{ type: "mcp\_toolset", mcp\_server\_name, cache\_control, 3 more }⁠

Configuration for a group of tools from an MCP server.

Allows configuring enabled status and defer\_loading for all tools
from an MCP server, with optional per-tool overrides.



beta\_search\_result\_block\_param: object{ type: "search\_result", content, source, 3 more }

type: "search\_result"



content: array of [BetaTextBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "text", text, cache\_control, citations }

type: "text"



text: string

minLength1



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: optional array of [BetaTextCitationParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_citation\_char\_location\_param: object{ type: "char\_location", cited\_text, document\_index, 3 more }

type: "char\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string

minLength1

maxLength500

end\_char\_index: number



start\_char\_index: number

minimum0



beta\_citation\_page\_location\_param: object{ type: "page\_location", cited\_text, document\_index, 3 more }

type: "page\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string

minLength1

maxLength500

end\_page\_number: number



start\_page\_number: number

minimum1



beta\_citation\_content\_block\_location\_param: object{ type: "content\_block\_location", cited\_text, document\_index, 3 more }

type: "content\_block\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0



document\_title: string

minLength1

maxLength500



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0



beta\_citation\_web\_search\_result\_location\_param: object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }

type: "web\_search\_result\_location"

cited\_text: string

encrypted\_index: string



title: string

minLength1

maxLength512



url: string

minLength1



beta\_citation\_search\_result\_location\_param: object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }

type: "search\_result\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: number

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: string



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0

title: string

source: string

title: string



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: optional object{ enabled }

enabled: optional boolean



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_usage: object{ web\_fetch\_requests, web\_search\_requests }



web\_fetch\_requests: number

The number of web fetch tool requests.

minimum0



web\_search\_requests: number

The number of web search tool requests.

minimum0



beta\_server\_tool\_use\_block: object{ type: "server\_tool\_use", id, input, 2 more }

type: "server\_tool\_use"



id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: map[unknown]



name: "advisor" or "web\_search" or "web\_fetch" or 5 more

One of the following:

"advisor"⁠

"web\_search"

"web\_fetch"

"code\_execution"

"bash\_code\_execution"

"text\_editor\_code\_execution"

"tool\_search\_tool\_regex"

"tool\_search\_tool\_bm25"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_use\_block\_param: object{ type: "server\_tool\_use", id, input, 3 more }

type: "server\_tool\_use"



id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: map[unknown]



name: "advisor" or "web\_search" or "web\_fetch" or 5 more

One of the following:

"advisor"⁠

"web\_search"

"web\_fetch"

"code\_execution"

"bash\_code\_execution"

"text\_editor\_code\_execution"

"tool\_search\_tool\_regex"

"tool\_search\_tool\_bm25"



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_signature\_delta: object{ type: "signature\_delta", signature }

type: "signature\_delta"

signature: string

The `signature` for this thinking block: an opaque value used to verify that the block was generated by Claude when it is passed back to the API. Delivered in a `signature_delta` event just before the block's `content_block_stop` event.



beta\_skill\_params: object{ type, skill\_id, version }

Specification for a skill to be loaded in a container (request model).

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



beta\_stop\_reason: "end\_turn" or "max\_tokens" or "stop\_sequence" or 5 more

"end\_turn"

"max\_tokens"

"stop\_sequence"

"tool\_use"

"pause\_turn"

"compaction"

"refusal"

"model\_context\_window\_exceeded"



beta\_summarize\_compaction: object{ type: "summarize", instructions }

Compact the whole conversation and return a signed `compaction` block,
alone, that a later request sends back first in `messages`, in place of
the messages it summarizes. There is no trigger and no pause flag: sending
the parameter compacts, and nothing is sampled after the block.

The summarization prompt is the server's own unless `instructions` are
given, which then replace it for this request; a value that is empty or
only whitespace counts as absent.

type: "summarize"



instructions: optional string

Replaces the server's default summarization prompt for this request. An empty or whitespace-only value counts as absent.

maxLength16384



beta\_system\_message\_output\_config: object{ effort }

Per-message output configuration on a role:"system" input message.

Fields here apply per-turn; `format` remains top-level only. An
empty `{}` is accepted on a message that carries content; a message
with neither content nor output\_config fields is rejected.



effort: optional "low" or "medium" or "high" or 2 more

How much effort the model should put into its response. Higher effort levels may result in more thorough analysis but take longer.

Valid values are `low`, `medium`, `high`, `xhigh`, or `max`.

One of the following:

"low"

"medium"

"high"

"xhigh"

"max"



beta\_text\_block: object{ type: "text", citations, text }

type: "text"



citations: array of [BetaTextCitation](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Citations supporting the text block.

The type of citation returned will depend on the type of document being cited. Citing a PDF results in `page_location`, plain text results in `char_location`, and content document results in `content_block_location`.

One of the following:



beta\_citation\_char\_location: object{ type: "char\_location", cited\_text, document\_index, 4 more }

type: "char\_location"

cited\_text: string



document\_index: number

minimum0

document\_title: string

end\_char\_index: number

file\_id: string



start\_char\_index: number

minimum0



beta\_citation\_page\_location: object{ type: "page\_location", cited\_text, document\_index, 4 more }

type: "page\_location"

cited\_text: string



document\_index: number

minimum0

document\_title: string

end\_page\_number: number

file\_id: string



start\_page\_number: number

minimum1



beta\_citation\_content\_block\_location: object{ type: "content\_block\_location", cited\_text, document\_index, 4 more }

type: "content\_block\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0

document\_title: string



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

file\_id: string



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0



beta\_citations\_web\_search\_result\_location: object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }

type: "web\_search\_result\_location"

cited\_text: string

encrypted\_index: string



title: string

maxLength512

url: string



beta\_citation\_search\_result\_location: object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }

type: "search\_result\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: number

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: string



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0

title: string

text: string



beta\_text\_block\_param: object{ type: "text", text, cache\_control, citations }

type: "text"



text: string

minLength1



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: optional array of [BetaTextCitationParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_citation\_char\_location\_param: object{ type: "char\_location", cited\_text, document\_index, 3 more }

type: "char\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string

minLength1

maxLength500

end\_char\_index: number



start\_char\_index: number

minimum0



beta\_citation\_page\_location\_param: object{ type: "page\_location", cited\_text, document\_index, 3 more }

type: "page\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string

minLength1

maxLength500

end\_page\_number: number



start\_page\_number: number

minimum1



beta\_citation\_content\_block\_location\_param: object{ type: "content\_block\_location", cited\_text, document\_index, 3 more }

type: "content\_block\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0



document\_title: string

minLength1

maxLength500



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0



beta\_citation\_web\_search\_result\_location\_param: object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }

type: "web\_search\_result\_location"

cited\_text: string

encrypted\_index: string



title: string

minLength1

maxLength512



url: string

minLength1



beta\_citation\_search\_result\_location\_param: object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }

type: "search\_result\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: number

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: string



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0

title: string



beta\_text\_citation: [BetaCitationCharLocation](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCitationPageLocation](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCitationContentBlockLocation](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 2 more



beta\_citation\_char\_location: object{ type: "char\_location", cited\_text, document\_index, 4 more }

type: "char\_location"

cited\_text: string



document\_index: number

minimum0

document\_title: string

end\_char\_index: number

file\_id: string



start\_char\_index: number

minimum0



beta\_citation\_page\_location: object{ type: "page\_location", cited\_text, document\_index, 4 more }

type: "page\_location"

cited\_text: string



document\_index: number

minimum0

document\_title: string

end\_page\_number: number

file\_id: string



start\_page\_number: number

minimum1



beta\_citation\_content\_block\_location: object{ type: "content\_block\_location", cited\_text, document\_index, 4 more }

type: "content\_block\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0

document\_title: string



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

file\_id: string



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0



beta\_citations\_web\_search\_result\_location: object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }

type: "web\_search\_result\_location"

cited\_text: string

encrypted\_index: string



title: string

maxLength512

url: string



beta\_citation\_search\_result\_location: object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }

type: "search\_result\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: number

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: string



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0

title: string



beta\_text\_citation\_param: [BetaCitationCharLocationParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCitationPageLocationParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCitationContentBlockLocationParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 2 more



beta\_citation\_char\_location\_param: object{ type: "char\_location", cited\_text, document\_index, 3 more }

type: "char\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string

minLength1

maxLength500

end\_char\_index: number



start\_char\_index: number

minimum0



beta\_citation\_page\_location\_param: object{ type: "page\_location", cited\_text, document\_index, 3 more }

type: "page\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string

minLength1

maxLength500

end\_page\_number: number



start\_page\_number: number

minimum1



beta\_citation\_content\_block\_location\_param: object{ type: "content\_block\_location", cited\_text, document\_index, 3 more }

type: "content\_block\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0



document\_title: string

minLength1

maxLength500



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0



beta\_citation\_web\_search\_result\_location\_param: object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }

type: "web\_search\_result\_location"

cited\_text: string

encrypted\_index: string



title: string

minLength1

maxLength512



url: string

minLength1



beta\_citation\_search\_result\_location\_param: object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }

type: "search\_result\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: number

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: string



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0

title: string



beta\_text\_delta: object{ type: "text\_delta", text }

type: "text\_delta"

text: string



beta\_text\_editor\_code\_execution\_create\_result\_block: object{ type: "text\_editor\_code\_execution\_create\_result", is\_file\_update }

type: "text\_editor\_code\_execution\_create\_result"

is\_file\_update: boolean



beta\_text\_editor\_code\_execution\_create\_result\_block\_param: object{ type: "text\_editor\_code\_execution\_create\_result", is\_file\_update }

type: "text\_editor\_code\_execution\_create\_result"

is\_file\_update: boolean



beta\_text\_editor\_code\_execution\_str\_replace\_result\_block: object{ type: "text\_editor\_code\_execution\_str\_replace\_result", lines, new\_lines, 3 more }

type: "text\_editor\_code\_execution\_str\_replace\_result"

lines: array of string

new\_lines: number

new\_start: number

old\_lines: number

old\_start: number



beta\_text\_editor\_code\_execution\_str\_replace\_result\_block\_param: object{ type: "text\_editor\_code\_execution\_str\_replace\_result", lines, new\_lines, 3 more }

type: "text\_editor\_code\_execution\_str\_replace\_result"

lines: optional array of string

new\_lines: optional number

new\_start: optional number

old\_lines: optional number

old\_start: optional number



beta\_text\_editor\_code\_execution\_tool\_result\_block: object{ type: "text\_editor\_code\_execution\_tool\_result", content, tool\_use\_id }

type: "text\_editor\_code\_execution\_tool\_result"



content: [BetaTextEditorCodeExecutionToolResultError](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaTextEditorCodeExecutionViewResultBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaTextEditorCodeExecutionCreateResultBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaTextEditorCodeExecutionStrReplaceResultBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_text\_editor\_code\_execution\_tool\_result\_error: object{ type: "text\_editor\_code\_execution\_tool\_result\_error", error\_code, error\_message }

type: "text\_editor\_code\_execution\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "unavailable" or "too\_many\_requests" or 2 more

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"file\_not\_found"

error\_message: string



beta\_text\_editor\_code\_execution\_view\_result\_block: object{ type: "text\_editor\_code\_execution\_view\_result", content, file\_type, 3 more }

type: "text\_editor\_code\_execution\_view\_result"

content: string



file\_type: "text" or "image" or "pdf"

One of the following:

"text"

"image"

"pdf"

num\_lines: number

start\_line: number

total\_lines: number



beta\_text\_editor\_code\_execution\_create\_result\_block: object{ type: "text\_editor\_code\_execution\_create\_result", is\_file\_update }

type: "text\_editor\_code\_execution\_create\_result"

is\_file\_update: boolean



beta\_text\_editor\_code\_execution\_str\_replace\_result\_block: object{ type: "text\_editor\_code\_execution\_str\_replace\_result", lines, new\_lines, 3 more }

type: "text\_editor\_code\_execution\_str\_replace\_result"

lines: array of string

new\_lines: number

new\_start: number

old\_lines: number

old\_start: number



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_text\_editor\_code\_execution\_tool\_result\_block\_param: object{ type: "text\_editor\_code\_execution\_tool\_result", content, tool\_use\_id, cache\_control }

type: "text\_editor\_code\_execution\_tool\_result"



content: [BetaTextEditorCodeExecutionToolResultErrorParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaTextEditorCodeExecutionViewResultBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaTextEditorCodeExecutionCreateResultBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaTextEditorCodeExecutionStrReplaceResultBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_text\_editor\_code\_execution\_tool\_result\_error\_param: object{ type: "text\_editor\_code\_execution\_tool\_result\_error", error\_code, error\_message }

type: "text\_editor\_code\_execution\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "unavailable" or "too\_many\_requests" or 2 more

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"file\_not\_found"

error\_message: optional string



beta\_text\_editor\_code\_execution\_view\_result\_block\_param: object{ type: "text\_editor\_code\_execution\_view\_result", content, file\_type, 3 more }

type: "text\_editor\_code\_execution\_view\_result"

content: string



file\_type: "text" or "image" or "pdf"

One of the following:

"text"

"image"

"pdf"

num\_lines: optional number

start\_line: optional number

total\_lines: optional number



beta\_text\_editor\_code\_execution\_create\_result\_block\_param: object{ type: "text\_editor\_code\_execution\_create\_result", is\_file\_update }

type: "text\_editor\_code\_execution\_create\_result"

is\_file\_update: boolean



beta\_text\_editor\_code\_execution\_str\_replace\_result\_block\_param: object{ type: "text\_editor\_code\_execution\_str\_replace\_result", lines, new\_lines, 3 more }

type: "text\_editor\_code\_execution\_str\_replace\_result"

lines: optional array of string

new\_lines: optional number

new\_start: optional number

old\_lines: optional number

old\_start: optional number



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



beta\_text\_editor\_code\_execution\_tool\_result\_error: object{ type: "text\_editor\_code\_execution\_tool\_result\_error", error\_code, error\_message }

type: "text\_editor\_code\_execution\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "unavailable" or "too\_many\_requests" or 2 more

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"file\_not\_found"

error\_message: string



beta\_text\_editor\_code\_execution\_tool\_result\_error\_param: object{ type: "text\_editor\_code\_execution\_tool\_result\_error", error\_code, error\_message }

type: "text\_editor\_code\_execution\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "unavailable" or "too\_many\_requests" or 2 more

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"file\_not\_found"

error\_message: optional string



beta\_text\_editor\_code\_execution\_view\_result\_block: object{ type: "text\_editor\_code\_execution\_view\_result", content, file\_type, 3 more }

type: "text\_editor\_code\_execution\_view\_result"

content: string



file\_type: "text" or "image" or "pdf"

One of the following:

"text"

"image"

"pdf"

num\_lines: number

start\_line: number

total\_lines: number



beta\_text\_editor\_code\_execution\_view\_result\_block\_param: object{ type: "text\_editor\_code\_execution\_view\_result", content, file\_type, 3 more }

type: "text\_editor\_code\_execution\_view\_result"

content: string



file\_type: "text" or "image" or "pdf"

One of the following:

"text"

"image"

"pdf"

num\_lines: optional number

start\_line: optional number

total\_lines: optional number



beta\_thinking\_block: object{ type: "thinking", signature, thinking }

type: "thinking"



signature: string

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

thinking: string

The text of Claude's thinking process for this block.



beta\_thinking\_block\_binding: object{ prefix\_mismatch\_behavior }

Controls for block binding: what happens when a thinking block this
request sends back fails the conversation check. Every field is optional;
an empty object means every default.



prefix\_mismatch\_behavior: optional "error" or "drop\_block"

"error" (default) | "drop\_block". What happens when a thinking block in `messages` fails the conversation check (it was created in a different conversation, or the messages before it have changed since). "error" fails the request with a 400 error. "drop\_block" removes the failing blocks and the request proceeds; each removal is reported in `input_transformations`.

One of the following:

"error"

"drop\_block"



beta\_thinking\_block\_param: object{ type: "thinking", signature, thinking }

type: "thinking"



signature: string

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

thinking: string

The `thinking` text of this block as returned by the API.



beta\_thinking\_config\_adaptive: object{ type: "adaptive", block\_binding, display }

type: "adaptive"



block\_binding: optional object{ prefix\_mismatch\_behavior }⁠

Controls for block binding: what happens when a thinking block this request sends back fails the conversation check. `null`, absent or an empty object means every default.



prefix\_mismatch\_behavior: optional "error" or "drop\_block"

"error" (default) | "drop\_block". What happens when a thinking block in `messages` fails the conversation check (it was created in a different conversation, or the messages before it have changed since). "error" fails the request with a 400 error. "drop\_block" removes the failing blocks and the request proceeds; each removal is reported in `input_transformations`.

One of the following:

"error"

"drop\_block"



display: optional "summarized" or "omitted" or "updates"

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

"summarized"

"omitted"

"updates"⁠



beta\_thinking\_config\_between\_tools: object{ type: "between\_tools" }

type: "between\_tools"



beta\_thinking\_config\_disabled: object{ type: "disabled" }

type: "disabled"



beta\_thinking\_config\_enabled: object{ type: "enabled", budget\_tokens, block\_binding, display }

type: "enabled"



budget\_tokens: number

Determines how many tokens Claude can use for its internal reasoning process. Larger budgets can enable more thorough analysis for complex problems, improving response quality.

Must be ≥1024 and less than `max_tokens`.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

minimum1024



block\_binding: optional object{ prefix\_mismatch\_behavior }⁠

Controls for block binding: what happens when a thinking block this request sends back fails the conversation check. `null`, absent or an empty object means every default.



prefix\_mismatch\_behavior: optional "error" or "drop\_block"

"error" (default) | "drop\_block". What happens when a thinking block in `messages` fails the conversation check (it was created in a different conversation, or the messages before it have changed since). "error" fails the request with a 400 error. "drop\_block" removes the failing blocks and the request proceeds; each removal is reported in `input_transformations`.

One of the following:

"error"

"drop\_block"



display: optional "summarized" or "omitted" or "updates"

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

"summarized"

"omitted"

"updates"⁠



beta\_thinking\_config\_param: [BetaThinkingConfigEnabled](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaThinkingConfigDisabled](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaThinkingConfigBetweenTools](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaThinkingConfigAdaptive](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Configuration for Claude's thinking.

With `{"type": "adaptive"}`, Claude decides when and how much to think. With `{"type": "enabled"}` (manual extended thinking), you set a `budget_tokens` of at least 1,024. Thinking tokens count toward your `max_tokens` limit.

Which `type` values are accepted, and what happens when you omit `thinking`, depend on the model. See [thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) for each model's behavior.



beta\_thinking\_config\_enabled: object{ type: "enabled", budget\_tokens, block\_binding, display }



beta\_thinking\_config\_disabled: object{ type: "disabled" }

type: "disabled"



beta\_thinking\_config\_between\_tools: object{ type: "between\_tools" }

type: "between\_tools"



beta\_thinking\_config\_adaptive: object{ type: "adaptive", block\_binding, display }

type: "adaptive"



block\_binding: optional object{ prefix\_mismatch\_behavior }⁠

Controls for block binding: what happens when a thinking block this request sends back fails the conversation check. `null`, absent or an empty object means every default.



prefix\_mismatch\_behavior: optional "error" or "drop\_block"

"error" (default) | "drop\_block". What happens when a thinking block in `messages` fails the conversation check (it was created in a different conversation, or the messages before it have changed since). "error" fails the request with a 400 error. "drop\_block" removes the failing blocks and the request proceeds; each removal is reported in `input_transformations`.

One of the following:

"error"

"drop\_block"



display: optional "summarized" or "omitted" or "updates"

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

"summarized"

"omitted"

"updates"⁠



beta\_thinking\_delta: object{ type: "thinking\_delta", estimated\_tokens, thinking }

type: "thinking\_delta"

estimated\_tokens: number⁠

Per-frame increment of a coarse, running estimate of the tokens this thinking block has produced so far. Present whenever the `thinking-token-count-2026-05-13` beta is set; `null` unless `thinking.display` resolves to `"omitted"` and a count is due this frame. Sum the increments across `thinking_delta` frames on this block for a progress indicator. Each increment is a non-negative multiple of a fixed quantum and the cadence is rate-limited, so this is a deliberately lossy display hint, not a billable count; `usage.output_tokens` remains authoritative.

thinking: string

The incremental `thinking` text for this content block. Concatenate the `thinking` values of successive `thinking_delta` events to assemble the block's full `thinking` value.



beta\_thinking\_dropped\_input\_transformation: object{ type: "thinking\_dropped", path, reason }

type: "thinking\_dropped"

Always `thinking_dropped` for this entry type.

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

beta\_thinking\_mismatch\_allowed\_input\_transformation: object{ type: "thinking\_mismatch\_allowed", path, reason }

type: "thinking\_mismatch\_allowed"

Always `thinking_mismatch_allowed` for this entry type.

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



beta\_thinking\_prefix\_mismatch\_behavior: "error" or "drop\_block"

What happens when a thinking block in `messages` fails the conversation
check: it was created in a different conversation, or the messages before
it have changed since. `"error"` (the default) fails the request with a
400 error. `"drop_block"` removes the failing blocks and the request
proceeds; the model no longer sees the dropped reasoning.

"error"

"drop\_block"



beta\_thinking\_turns: object{ type: "thinking\_turns", value }

type: "thinking\_turns"



value: number

minimum1



beta\_token\_task\_budget: object{ type: "tokens", total, remaining }

User-configurable total token budget across contexts.

type: "tokens"

The budget type. Currently only 'tokens' is supported.



total: number

Total token budget across all contexts in the session.

minimum1024



remaining: optional number

Remaining tokens in the budget. Use this to track usage across contexts when implementing compaction client-side. Defaults to total if not provided.

minimum0



beta\_tool: object{ type: "custom", input\_schema, name, 7 more }

type: optional "custom"



input\_schema: object{ type: "object", properties, required }

[JSON schema](https://json-schema.org/draft/2020-12) for this tool's input.

This defines the shape of the `input` that your tool accepts and that the model will produce.

type: "object"

properties: optional map[unknown]

required: optional array of string



name: string

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

minLength1

maxLength128

pattern^[a-zA-Z0-9\_-]{1,128}$



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



description: optional string

Description of what this tool does.

Tool descriptions should be as detailed as possible. The more information that the model has about what the tool is and how to use it, the better it will perform. You can use natural language descriptions to reinforce important aspects of the tool input JSON schema.

eager\_input\_streaming: optional boolean

Enable eager input streaming for this tool. When true, tool input parameters will be streamed incrementally as they are generated, and types will be inferred on-the-fly rather than buffering the full JSON output. When false, streaming is disabled for this tool even if the fine-grained-tool-streaming beta is active. When null (default), uses the default behavior based on beta headers.

input\_examples: optional array of map[unknown]

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



beta\_tool\_bash\_20241022: object{ type: "bash\_20241022", name, allowed\_callers, 4 more }

type: "bash\_20241022"



name: "bash"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

input\_examples: optional array of map[unknown]

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



beta\_tool\_bash\_20250124: object{ type: "bash\_20250124", name, allowed\_callers, 4 more }

type: "bash\_20250124"



name: "bash"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

input\_examples: optional array of map[unknown]

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



beta\_tool\_change\_mcp\_tool\_reference: object{ type: "mcp\_tool\_reference", name, server\_name }

Reference to a single MCP tool by its server and remote name; the
same `server_name`/`name` pair `mcp_tool_use` carries.

type: "mcp\_tool\_reference"

name: string

server\_name: string



beta\_tool\_change\_mcp\_toolset\_reference: object{ type: "mcp\_toolset\_reference", server\_name }

Reference to every tool in the named MCP server's toolset.

type: "mcp\_toolset\_reference"

server\_name: string



beta\_tool\_change\_tool\_definition: object{ type: "tool\_definition", definition }

A tool defined by value, as a `compaction` block's `tool_changes` entry
reports it: `definition` is the tool's definition as it was sent, in the
form of a `tools` entry, without `cache_control`. Send it back unchanged
with the block.

type: "tool\_definition"



definition: [BetaResponseTool](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaToolBash20241022](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaToolBash20250124](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 25 more

One of the following:



beta\_tool\_change\_tool\_definition\_param: object{ type: "tool\_definition", definition }

A tool defined by value: `definition` is a `tools` entry (any kind
`tools` accepts, an MCP toolset included). An `mcp_toolset` given here
also requires the `mcp-client-2026-09-15` beta.

type: "tool\_definition"



definition: [BetaTool](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaToolBash20241022](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaToolBash20250124](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 25 more

One of the following:



beta\_tool\_change\_tool\_reference: object{ type: "tool\_reference", name }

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

beta\_tool\_choice: [BetaToolChoiceAuto](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaToolChoiceAny](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaToolChoiceTool](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaToolChoiceNone](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

How the model should use the provided tools. The model can use a specific tool, any available tool, decide by itself, or not use tools at all.



beta\_tool\_choice\_auto: object{ type: "auto", disable\_parallel\_tool\_use }

The model will automatically decide whether to use tools.

type: "auto"



disable\_parallel\_tool\_use: optional boolean

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output at most one tool use.



beta\_tool\_choice\_any: object{ type: "any", disable\_parallel\_tool\_use }

The model will use any available tools.

type: "any"



disable\_parallel\_tool\_use: optional boolean

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



beta\_tool\_choice\_tool: object{ type: "tool", name, disable\_parallel\_tool\_use }

The model will use the specified tool with `tool_choice.name`.

type: "tool"

name: string

The name of the tool to use.



disable\_parallel\_tool\_use: optional boolean

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



beta\_tool\_choice\_none: object{ type: "none" }

The model will not be allowed to use tools.

type: "none"



beta\_tool\_choice\_any: object{ type: "any", disable\_parallel\_tool\_use }

The model will use any available tools.

type: "any"



disable\_parallel\_tool\_use: optional boolean

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



beta\_tool\_choice\_auto: object{ type: "auto", disable\_parallel\_tool\_use }

The model will automatically decide whether to use tools.

type: "auto"



disable\_parallel\_tool\_use: optional boolean

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output at most one tool use.



beta\_tool\_choice\_none: object{ type: "none" }

The model will not be allowed to use tools.

type: "none"



beta\_tool\_choice\_tool: object{ type: "tool", name, disable\_parallel\_tool\_use }

The model will use the specified tool with `tool_choice.name`.

type: "tool"

name: string

The name of the tool to use.



disable\_parallel\_tool\_use: optional boolean

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



beta\_tool\_computer\_use\_20241022: object{ type: "computer\_20241022", display\_height\_px, display\_width\_px, 7 more }

type: "computer\_20241022"



display\_height\_px: number

The height of the display in pixels.

minimum1



display\_width\_px: number

The width of the display in pixels.

minimum1



name: "computer"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



display\_number: optional number

The X11 display number (e.g. 0, 1) for the display.

minimum0

input\_examples: optional array of map[unknown]

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



beta\_tool\_computer\_use\_20250124: object{ type: "computer\_20250124", display\_height\_px, display\_width\_px, 7 more }

type: "computer\_20250124"



display\_height\_px: number

The height of the display in pixels.

minimum1



display\_width\_px: number

The width of the display in pixels.

minimum1



name: "computer"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



display\_number: optional number

The X11 display number (e.g. 0, 1) for the display.

minimum0

input\_examples: optional array of map[unknown]

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



beta\_tool\_computer\_use\_20251124: object{ type: "computer\_20251124", display\_height\_px, display\_width\_px, 8 more }

type: "computer\_20251124"



display\_height\_px: number

The height of the display in pixels.

minimum1



display\_width\_px: number

The width of the display in pixels.

minimum1



name: "computer"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



display\_number: optional number

The X11 display number (e.g. 0, 1) for the display.

minimum0

enable\_zoom: optional boolean

Whether to enable an action to take a zoomed-in screenshot of the screen.

input\_examples: optional array of map[unknown]

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



beta\_tool\_reference\_block: object{ type: "tool\_reference", tool\_name }

type: "tool\_reference"



tool\_name: string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



beta\_tool\_reference\_block\_param: object{ type: "tool\_reference", tool\_name, cache\_control }

Tool reference block that can be included in tool\_result content.

type: "tool\_reference"



tool\_name: string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



cache\_control: optional object{ type: "ephemeral", ttl }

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

beta\_tool\_result\_block\_param: object{ type: "tool\_result", tool\_use\_id, cache\_control, 3 more }

type: "tool\_result"



tool\_use\_id: string

pattern^[a-zA-Z0-9\_-]+$



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



content: optional array of [BetaTextBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaImageBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaSearchResultBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 3 more

One of the following:



beta\_text\_block\_param: object{ type: "text", text, cache\_control, citations }



beta\_image\_block\_param: object{ type: "image", source, cache\_control, transformations }



beta\_search\_result\_block\_param: object{ type: "search\_result", content, source, 3 more }



beta\_request\_document\_block: object{ type: "document", source, cache\_control, 3 more }



beta\_tool\_reference\_block\_param: object{ type: "tool\_reference", tool\_name, cache\_control }

Tool reference block that can be included in tool\_result content.

type: "tool\_reference"



tool\_name: string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



beta\_browser\_state\_block\_param: object{ type: "browser\_state", tabs, cache\_control, state\_changes }

The caller's browser state after a browser toolset member call —
the full inventory of open tabs, which tab is active, and any side
effects (tabs opened, download state changes) the call produced.

At most one per `tool_result`, only on a non-error result answering a
browser toolset member `tool_use`. The server renders the
model-visible text from it; the model never sees the raw fields.

is\_error: optional boolean



toolset\_name: optional string

For a toolset member tool\_result, the toolset family of the paired tool\_use.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



beta\_tool\_search\_tool\_bm25\_20251119: object{ type, name, allowed\_callers, 3 more }



type: "tool\_search\_tool\_bm25\_20251119" or "tool\_search\_tool\_bm25"

One of the following:

"tool\_search\_tool\_bm25\_20251119"

"tool\_search\_tool\_bm25"



name: "tool\_search\_tool\_bm25"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



beta\_tool\_search\_tool\_regex\_20251119: object{ type, name, allowed\_callers, 3 more }



type: "tool\_search\_tool\_regex\_20251119" or "tool\_search\_tool\_regex"

One of the following:

"tool\_search\_tool\_regex\_20251119"

"tool\_search\_tool\_regex"



name: "tool\_search\_tool\_regex"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



beta\_tool\_search\_tool\_result\_block: object{ type: "tool\_search\_tool\_result", content, tool\_use\_id }

type: "tool\_search\_tool\_result"



content: [BetaToolSearchToolResultError](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaToolSearchToolSearchResultBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_tool\_search\_tool\_result\_error: object{ type: "tool\_search\_tool\_result\_error", error\_code, error\_message }

type: "tool\_search\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "unavailable" or "too\_many\_requests" or "execution\_time\_exceeded"

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

error\_message: string



beta\_tool\_search\_tool\_search\_result\_block: object{ type: "tool\_search\_tool\_search\_result", tool\_references }

type: "tool\_search\_tool\_search\_result"



tool\_references: array of [BetaToolReferenceBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "tool\_reference", tool\_name }

type: "tool\_reference"



tool\_name: string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_tool\_search\_tool\_result\_block\_param: object{ type: "tool\_search\_tool\_result", content, tool\_use\_id, cache\_control }

type: "tool\_search\_tool\_result"



content: [BetaToolSearchToolResultErrorParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaToolSearchToolSearchResultBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_tool\_search\_tool\_result\_error\_param: object{ type: "tool\_search\_tool\_result\_error", error\_code, error\_message }

type: "tool\_search\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "unavailable" or "too\_many\_requests" or "execution\_time\_exceeded"

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

error\_message: optional string



beta\_tool\_search\_tool\_search\_result\_block\_param: object{ type: "tool\_search\_tool\_search\_result", tool\_references }



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



beta\_tool\_search\_tool\_result\_error: object{ type: "tool\_search\_tool\_result\_error", error\_code, error\_message }

type: "tool\_search\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "unavailable" or "too\_many\_requests" or "execution\_time\_exceeded"

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

error\_message: string



beta\_tool\_search\_tool\_result\_error\_param: object{ type: "tool\_search\_tool\_result\_error", error\_code, error\_message }

type: "tool\_search\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "unavailable" or "too\_many\_requests" or "execution\_time\_exceeded"

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

error\_message: optional string



beta\_tool\_search\_tool\_search\_result\_block: object{ type: "tool\_search\_tool\_search\_result", tool\_references }

type: "tool\_search\_tool\_search\_result"



tool\_references: array of [BetaToolReferenceBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "tool\_reference", tool\_name }

type: "tool\_reference"



tool\_name: string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



beta\_tool\_search\_tool\_search\_result\_block\_param: object{ type: "tool\_search\_tool\_search\_result", tool\_references }

type: "tool\_search\_tool\_search\_result"



tool\_references: array of [BetaToolReferenceBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "tool\_reference", tool\_name, cache\_control }

type: "tool\_reference"



tool\_name: string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



beta\_tool\_text\_editor\_20241022: object{ type: "text\_editor\_20241022", name, allowed\_callers, 4 more }

type: "text\_editor\_20241022"



name: "str\_replace\_editor"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

input\_examples: optional array of map[unknown]

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



beta\_tool\_text\_editor\_20250124: object{ type: "text\_editor\_20250124", name, allowed\_callers, 4 more }

type: "text\_editor\_20250124"



name: "str\_replace\_editor"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

input\_examples: optional array of map[unknown]

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



beta\_tool\_text\_editor\_20250429: object{ type: "text\_editor\_20250429", name, allowed\_callers, 4 more }

type: "text\_editor\_20250429"



name: "str\_replace\_based\_edit\_tool"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

input\_examples: optional array of map[unknown]

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



beta\_tool\_text\_editor\_20250728: object{ type: "text\_editor\_20250728", name, allowed\_callers, 5 more }

type: "text\_editor\_20250728"



name: "str\_replace\_based\_edit\_tool"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

input\_examples: optional array of map[unknown]



max\_characters: optional number

Maximum number of characters to display when viewing a file. If not specified, defaults to displaying the full file.

minimum1

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



beta\_tool\_union: [BetaTool](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaToolBash20241022](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaToolBash20250124](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 25 more



beta\_tool: object{ type: "custom", input\_schema, name, 7 more }



beta\_tool\_bash\_20241022: object{ type: "bash\_20241022", name, allowed\_callers, 4 more }⁠



beta\_tool\_bash\_20250124: object{ type: "bash\_20250124", name, allowed\_callers, 4 more }



beta\_code\_execution\_tool\_20250522: object{ type: "code\_execution\_20250522", name, allowed\_callers, 3 more }



beta\_code\_execution\_tool\_20250825: object{ type: "code\_execution\_20250825", name, allowed\_callers, 3 more }



beta\_code\_execution\_tool\_20260120: object{ type: "code\_execution\_20260120", name, allowed\_callers, 3 more }

Code execution tool with REPL state persistence (daemon mode + gVisor checkpoint).



beta\_code\_execution\_tool\_20260521: object{ type: "code\_execution\_20260521", name, allowed\_callers, 3 more }

Code execution tool with REPL state persistence.



beta\_browser\_toolset\_20260801: object{ type: "browser\_toolset\_20260801", cache\_control, configs }

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.



beta\_tool\_computer\_use\_20241022: object{ type: "computer\_20241022", display\_height\_px, display\_width\_px, 7 more }⁠



beta\_memory\_tool\_20250818: object{ type: "memory\_20250818", name, allowed\_callers, 4 more }



beta\_tool\_computer\_use\_20250124: object{ type: "computer\_20250124", display\_height\_px, display\_width\_px, 7 more }⁠



beta\_tool\_text\_editor\_20241022: object{ type: "text\_editor\_20241022", name, allowed\_callers, 4 more }⁠



beta\_tool\_computer\_use\_20251124: object{ type: "computer\_20251124", display\_height\_px, display\_width\_px, 8 more }⁠



beta\_computer\_toolset\_20260801: object{ type: "computer\_toolset\_20260801", cache\_control, configs }

The computer toolset: a single `tools[]` entry (carrying no
`name`) that declares the computer tool family. The model is
served the family's tool with any members disabled via `configs`
removed from its schema. Every member is enabled by default, zoom
included. The single-tool options `display_number` and
`enable_zoom` are not fields of a toolset entry — it carries only
`type`, `configs`, and `cache_control`; zoom is controlled
via `configs.zoom.enabled`.



beta\_tool\_text\_editor\_20250124: object{ type: "text\_editor\_20250124", name, allowed\_callers, 4 more }



beta\_tool\_text\_editor\_20250429: object{ type: "text\_editor\_20250429", name, allowed\_callers, 4 more }



beta\_tool\_text\_editor\_20250728: object{ type: "text\_editor\_20250728", name, allowed\_callers, 5 more }



beta\_web\_search\_tool\_20250305: object{ type: "web\_search\_20250305", name, allowed\_callers, 7 more }



beta\_web\_fetch\_tool\_20250910: object{ type: "web\_fetch\_20250910", name, allowed\_callers, 9 more }



beta\_web\_search\_tool\_20260209: object{ type: "web\_search\_20260209", name, allowed\_callers, 7 more }



beta\_web\_fetch\_tool\_20260209: object{ type: "web\_fetch\_20260209", name, allowed\_callers, 9 more }



beta\_web\_fetch\_tool\_20260309: object{ type: "web\_fetch\_20260309", name, allowed\_callers, 10 more }

Web fetch tool with use\_cache parameter for bypassing cached content.



beta\_web\_search\_tool\_20260318: object{ type: "web\_search\_20260318", name, allowed\_callers, 8 more }



beta\_web\_fetch\_tool\_20260318: object{ type: "web\_fetch\_20260318", name, allowed\_callers, 11 more }



beta\_advisor\_tool\_20260301: object{ type: "advisor\_20260301", model, name, 7 more }⁠



beta\_tool\_search\_tool\_bm25\_20251119: object{ type, name, allowed\_callers, 3 more }



beta\_tool\_search\_tool\_regex\_20251119: object{ type, name, allowed\_callers, 3 more }



beta\_mcp\_toolset: object{ type: "mcp\_toolset", mcp\_server\_name, cache\_control, 3 more }⁠

Configuration for a group of tools from an MCP server.

Allows configuring enabled status and defer\_loading for all tools
from an MCP server, with optional per-tool overrides.



beta\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$

input: map[unknown]



name: string

minLength1



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



toolset\_name: optional string

For a toolset member tool\_use, the toolset family.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



beta\_tool\_use\_block\_param: object{ type: "tool\_use", id, input, 4 more }

type: "tool\_use"



id: string

pattern^[a-zA-Z0-9\_-]+$

input: map[unknown]



name: string

minLength1

maxLength200



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



toolset\_name: optional string

For a toolset member tool\_use, the toolset family this member belongs to.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



beta\_tool\_use\_caller: [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_tool\_uses\_keep: object{ type: "tool\_uses", value }

type: "tool\_uses"



value: number

minimum0



beta\_tool\_uses\_trigger: object{ type: "tool\_uses", value }

type: "tool\_uses"



value: number

minimum1



beta\_toolset\_tool\_use\_block: [BetaBrowserToolUseBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaComputerToolUseBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaToolUseBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)



beta\_browser\_tool\_use\_block: [BetaBrowserNavigateToolUseBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaBrowserListTabsToolUseBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaBrowserNewTabToolUseBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 28 more

One of the following:



beta\_computer\_tool\_use\_block: [BetaComputerKeyToolUseBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaComputerHoldKeyToolUseBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaComputerTypeToolUseBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 14 more

One of the following:



beta\_tool\_use\_block: object{ type: "tool\_use", id, input, 3 more }



beta\_url\_image\_source: object{ type: "url", url }

type: "url"

url: string



beta\_url\_pdf\_source: object{ type: "url", url }

type: "url"

url: string



beta\_usage: object{ cache\_creation, cache\_creation\_input\_tokens, cache\_read\_input\_tokens, 9 more }



cache\_creation: object{ ephemeral\_1h\_input\_tokens, ephemeral\_5m\_input\_tokens }

Breakdown of cached tokens by TTL



ephemeral\_1h\_input\_tokens: number

The number of input tokens used to create the 1 hour cache entry.

minimum0



ephemeral\_5m\_input\_tokens: number

The number of input tokens used to create the 5 minute cache entry.

minimum0



cache\_creation\_input\_tokens: number

The number of input tokens used to create the cache entry.

minimum0



cache\_read\_input\_tokens: number

The number of input tokens read from the cache.

minimum0



fallback\_credit: object{ status }⁠

Outcome of the `fallback_credit_token` presented on this request.

Present on every response to a non-batch request that carried a
`fallback_credit_token`, in either redemption mode; absent otherwise (batch
items accept and ignore the token and carry no outcome object).



status: [BetaFallbackCreditRedeemed](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaFallbackCreditNotApplied](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Whether the fallback-credit reprice was applied to this response's billing.

A union discriminated on `type`. `redeemed`: the retry is billed as if
the conversation had been on the retry model all along — including when the
resulting shift is zero because there was nothing to move. `not_applied`:
no reprice was applied; the arm's `reason` says why.

One of the following:



beta\_fallback\_credit\_redeemed: object{ type: "redeemed" }

The reprice was applied: the retry is billed as if the conversation
had been on the retry model all along.

type: "redeemed"



beta\_fallback\_credit\_not\_applied: object{ type: "not\_applied", reason, remove\_to\_redeem }

No reprice was applied; `reason` says why.

inference\_geo: string

The geographic region where inference was performed for this request.



input\_tokens: number

The number of input tokens which were used.

minimum0



iterations: array of [BetaMessageIterationUsage](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaCompactionIterationUsage](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaAdvisorMessageIterationUsage](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaFallbackMessageIterationUsage](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)⁠

Per-iteration token usage breakdown.

Each entry represents one sampling iteration, with its own input/output token counts and cache statistics, discriminated by `type`. For `message` entries (model sampling iterations, such as the turns of a server-side tool use loop), this allows you to:

- Calculate the context window size from the last `message` entry
- Understand token accumulation across server-side tool use loops

A `compaction` entry reports the token usage of the compaction operation itself — the server-side request that summarizes the context being closed — NOT the size of the context that was compacted away, and its token counts can be much smaller than that closed context (for example, a compaction that closes a ~200k-token context can report only a few thousand tokens). Do not derive the context window size from a `compaction` entry, even when it is the last entry. A `compaction` entry's tokens are not included in the top-level `usage` fields. When an input-token trigger is in effect (the default — 150,000 tokens unless configured otherwise), each `compaction` entry closes a context that had reached at least that threshold, though the context can exceed it by the final iteration's output and tool results.

One of the following:



output\_tokens: number

The number of output tokens which were used.

minimum0



output\_tokens\_details: object{ thinking\_tokens }

Breakdown of output tokens by category.

`output_tokens` remains the inclusive, authoritative total used for billing.
This object provides a read-only decomposition for observability — for example,
how many of the billed output tokens were spent on internal reasoning that may
have been summarized before being returned to you.



thinking\_tokens: number

Number of output tokens the model generated as internal reasoning, including
the thinking-block delimiter tokens.

Reflects the raw reasoning the model produced, not the (possibly shorter)
summarized thinking text returned in the response body. Computed by
re-tokenizing the raw reasoning text, so it may differ from the model's exact
generation count by a small number of tokens. Always ≤ `output_tokens`;
`output_tokens - thinking_tokens` approximates the non-reasoning output.

minimum0



server\_tool\_use: object{ web\_fetch\_requests, web\_search\_requests }

The number of server tool requests.



web\_fetch\_requests: number

The number of web fetch tool requests.

minimum0



web\_search\_requests: number

The number of web search tool requests.

minimum0



service\_tier: "standard" or "priority" or "batch"

If the request used the priority, standard, or batch tier.

One of the following:

"standard"

"priority"

"batch"



speed: "standard" or "fast"

The inference speed mode used for this request.

One of the following:

"standard"

"fast"



beta\_user\_location: object{ type: "approximate", city, country, 2 more }

type: "approximate"



city: optional string

The city of the user.

minLength1

maxLength255



country: optional string

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



region: optional string

The region of the user.

minLength1

maxLength255



timezone: optional string

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



beta\_web\_fetch\_block: object{ type: "web\_fetch\_result", content, retrieved\_at, url }

type: "web\_fetch\_result"



content: object{ type: "document", citations, source, title }

type: "document"



citations: object{ enabled }

Citation configuration for the document

enabled: boolean



source: [BetaBase64PDFSource](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaPlainTextSource](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_base64\_pdf\_source: object{ type: "base64", data, media\_type }

type: "base64"



data: string

formatbyte

media\_type: "application/pdf"



beta\_plain\_text\_source: object{ type: "text", data, media\_type }

type: "text"

data: string

media\_type: "text/plain"

title: string

The title of the document

retrieved\_at: string

ISO 8601 timestamp when the content was retrieved

url: string

Fetched content URL



beta\_web\_fetch\_block\_param: object{ type: "web\_fetch\_result", content, url, retrieved\_at }

type: "web\_fetch\_result"



content: object{ type: "document", source, cache\_control, 3 more }

type: "document"



source: [BetaBase64PDFSource](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaPlainTextSource](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaContentBlockSource](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or 2 more

One of the following:



beta\_base64\_pdf\_source: object{ type: "base64", data, media\_type }

type: "base64"



data: string

formatbyte

media\_type: "application/pdf"



beta\_plain\_text\_source: object{ type: "text", data, media\_type }

type: "text"

data: string

media\_type: "text/plain"



beta\_content\_block\_source: object{ type: "content", content }

type: "content"



content: string or array of [BetaContentBlockSourceContent](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:

union\_member\_0: string



beta\_content\_block\_source\_content: array of [BetaContentBlockSourceContent](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)



beta\_text\_block\_param: object{ type: "text", text, cache\_control, citations }



beta\_image\_block\_param: object{ type: "image", source, cache\_control, transformations }



beta\_url\_pdf\_source: object{ type: "url", url }

type: "url"

url: string



beta\_file\_document\_source: object{ type: "file", file\_id }

type: "file"

file\_id: string



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: optional object{ enabled }

enabled: optional boolean



context: optional string

minLength1



title: optional string

minLength1

maxLength500

url: string

Fetched content URL

retrieved\_at: optional string

ISO 8601 timestamp when the content was retrieved



beta\_web\_fetch\_tool\_20250910: object{ type: "web\_fetch\_20250910", name, allowed\_callers, 9 more }

type: "web\_fetch\_20250910"



name: "web\_fetch"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

allowed\_domains: optional array of string

List of domains to allow fetching from

blocked\_domains: optional array of string

List of domains to block fetching from



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: optional object{ enabled }

Citations configuration for fetched documents. Citations are disabled by default.

enabled: optional boolean

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_content\_tokens: optional number

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



max\_uses: optional number

Maximum number of times the tool can be used in the API request.

minimum1

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



url\_sources: optional object{ client\_tool\_results, server\_tool\_results, user\_input }

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.



beta\_web\_fetch\_tool\_20260209: object{ type: "web\_fetch\_20260209", name, allowed\_callers, 9 more }

type: "web\_fetch\_20260209"



name: "web\_fetch"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

allowed\_domains: optional array of string

List of domains to allow fetching from

blocked\_domains: optional array of string

List of domains to block fetching from



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: optional object{ enabled }

Citations configuration for fetched documents. Citations are disabled by default.

enabled: optional boolean

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_content\_tokens: optional number

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



max\_uses: optional number

Maximum number of times the tool can be used in the API request.

minimum1

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



url\_sources: optional object{ client\_tool\_results, server\_tool\_results, user\_input }

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.



beta\_web\_fetch\_tool\_20260309: object{ type: "web\_fetch\_20260309", name, allowed\_callers, 10 more }

Web fetch tool with use\_cache parameter for bypassing cached content.

type: "web\_fetch\_20260309"



name: "web\_fetch"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

allowed\_domains: optional array of string

List of domains to allow fetching from

blocked\_domains: optional array of string

List of domains to block fetching from



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: optional object{ enabled }

Citations configuration for fetched documents. Citations are disabled by default.

enabled: optional boolean

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_content\_tokens: optional number

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



max\_uses: optional number

Maximum number of times the tool can be used in the API request.

minimum1

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



url\_sources: optional object{ client\_tool\_results, server\_tool\_results, user\_input }

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.

use\_cache: optional boolean

Whether to use cached content. Set to false to bypass the cache and fetch fresh content. Only set to false when the user explicitly requests fresh content or when fetching rapidly-changing sources.



beta\_web\_fetch\_tool\_20260318: object{ type: "web\_fetch\_20260318", name, allowed\_callers, 11 more }

type: "web\_fetch\_20260318"



name: "web\_fetch"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

allowed\_domains: optional array of string

List of domains to allow fetching from

blocked\_domains: optional array of string

List of domains to block fetching from



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: optional object{ enabled }

Citations configuration for fetched documents. Citations are disabled by default.

enabled: optional boolean

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_content\_tokens: optional number

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



max\_uses: optional number

Maximum number of times the tool can be used in the API request.

minimum1



response\_inclusion: optional "full" or "excluded"

How this tool's result blocks appear in the API response when the result was consumed by a completed code\_execution call in the same turn. 'full' returns the complete content (default). 'excluded' drops the nested server\_tool\_use and result block pair entirely. Results from direct calls, or from code\_execution calls that paused before completing, are always returned in full so they can be sent back on the next turn.

One of the following:

"full"

"excluded"

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



url\_sources: optional object{ client\_tool\_results, server\_tool\_results, user\_input }

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.

use\_cache: optional boolean

Whether to use cached content. Set to false to bypass the cache and fetch fresh content. Only set to false when the user explicitly requests fresh content or when fetching rapidly-changing sources.



beta\_web\_fetch\_tool\_result\_block: object{ type: "web\_fetch\_tool\_result", content, tool\_use\_id, caller }

type: "web\_fetch\_tool\_result"



content: [BetaWebFetchToolResultErrorBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaWebFetchBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_web\_fetch\_tool\_result\_error\_block: object{ type: "web\_fetch\_tool\_result\_error", error\_code }

type: "web\_fetch\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "url\_too\_long" or "url\_not\_allowed" or 7 more

One of the following:

"invalid\_tool\_input"

"url\_too\_long"

"url\_not\_allowed"

"url\_not\_in\_prior\_context"

"url\_not\_accessible"

"unsupported\_content\_type"

"too\_many\_requests"

"max\_uses\_exceeded"

"unavailable"

"content\_too\_large"



beta\_web\_fetch\_block: object{ type: "web\_fetch\_result", content, retrieved\_at, url }

type: "web\_fetch\_result"



content: object{ type: "document", citations, source, title }

retrieved\_at: string

ISO 8601 timestamp when the content was retrieved

url: string

Fetched content URL



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_web\_fetch\_tool\_result\_block\_param: object{ type: "web\_fetch\_tool\_result", content, tool\_use\_id, 2 more }

type: "web\_fetch\_tool\_result"



content: [BetaWebFetchToolResultErrorBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaWebFetchBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_web\_fetch\_tool\_result\_error\_block\_param: object{ type: "web\_fetch\_tool\_result\_error", error\_code }

type: "web\_fetch\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "url\_too\_long" or "url\_not\_allowed" or 7 more

One of the following:

"invalid\_tool\_input"

"url\_too\_long"

"url\_not\_allowed"

"url\_not\_in\_prior\_context"

"url\_not\_accessible"

"unsupported\_content\_type"

"too\_many\_requests"

"max\_uses\_exceeded"

"unavailable"

"content\_too\_large"



beta\_web\_fetch\_block\_param: object{ type: "web\_fetch\_result", content, url, retrieved\_at }

type: "web\_fetch\_result"



content: object{ type: "document", source, cache\_control, 3 more }

url: string

Fetched content URL

retrieved\_at: optional string

ISO 8601 timestamp when the content was retrieved



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_web\_fetch\_tool\_result\_error\_block: object{ type: "web\_fetch\_tool\_result\_error", error\_code }

type: "web\_fetch\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "url\_too\_long" or "url\_not\_allowed" or 7 more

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

beta\_web\_fetch\_tool\_result\_error\_block\_param: object{ type: "web\_fetch\_tool\_result\_error", error\_code }

type: "web\_fetch\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "url\_too\_long" or "url\_not\_allowed" or 7 more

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

beta\_web\_fetch\_tool\_result\_error\_code: "invalid\_tool\_input" or "url\_too\_long" or "url\_not\_allowed" or 7 more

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

beta\_web\_fetch\_url\_source\_all: object{ type: "all" }

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

type: "all"



beta\_web\_fetch\_url\_source\_except: object{ type: "except", tools }

The tool filter variant under which every result but the named
tools' contributes.

type: "except"



tools: array of [BetaWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "tool\_reference", name }

type: "tool\_reference"

name: string



beta\_web\_fetch\_url\_source\_none: object{ type: "none" }

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

type: "none"



beta\_web\_fetch\_url\_source\_only: object{ type: "only", tools }

The tool filter variant under which only the named tools' results
contribute.

type: "only"



tools: array of [BetaWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "tool\_reference", name }

type: "tool\_reference"

name: string



beta\_web\_fetch\_url\_source\_tool\_reference: object{ type: "tool\_reference", name }

One entry of a tool filter's `tools`: it must name a tool declared
in this request's `tools[]`.

type: "tool\_reference"

name: string



beta\_web\_fetch\_url\_sources: object{ client\_tool\_results, server\_tool\_results, user\_input }

Which sources contribute to the set of URLs web fetch may fetch.

Each key is a tagged variant: `user_input` is `all` or `none`; the
two tool filters are `all`, `none`, `only` (only the named tools'
results) or `except` (every result but the named tools'). A named tool
must be declared in this request's `tools[]`.



client\_tool\_results: optional [BetaWebFetchURLSourceAll](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaWebFetchURLSourceNone](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaWebFetchURLSourceOnly](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaWebFetchURLSourceExcept](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which client tools' results contribute fetchable URLs: "all", "none", or an only or except list of client tool names from tools[].

One of the following:



beta\_web\_fetch\_url\_source\_all: object{ type: "all" }

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

type: "all"



beta\_web\_fetch\_url\_source\_none: object{ type: "none" }

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

type: "none"



beta\_web\_fetch\_url\_source\_only: object{ type: "only", tools }

The tool filter variant under which only the named tools' results
contribute.

type: "only"



tools: array of [BetaWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "tool\_reference", name }

type: "tool\_reference"

name: string



beta\_web\_fetch\_url\_source\_except: object{ type: "except", tools }

The tool filter variant under which every result but the named
tools' contributes.

type: "except"



tools: array of [BetaWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "tool\_reference", name }

type: "tool\_reference"

name: string



server\_tool\_results: optional [BetaWebFetchURLSourceAll](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaWebFetchURLSourceNone](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaWebFetchURLSourceOnly](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaWebFetchURLSourceExcept](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Which server tools' results contribute fetchable URLs: "all", "none", or an only or except list of server tool names from tools[]; only web\_search and web\_fetch results ever contribute.

One of the following:



beta\_web\_fetch\_url\_source\_all: object{ type: "all" }

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

type: "all"



beta\_web\_fetch\_url\_source\_none: object{ type: "none" }

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

type: "none"



beta\_web\_fetch\_url\_source\_only: object{ type: "only", tools }

The tool filter variant under which only the named tools' results
contribute.

type: "only"



tools: array of [BetaWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "tool\_reference", name }

type: "tool\_reference"

name: string



beta\_web\_fetch\_url\_source\_except: object{ type: "except", tools }

The tool filter variant under which every result but the named
tools' contributes.

type: "except"



tools: array of [BetaWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "tool\_reference", name }

type: "tool\_reference"

name: string



user\_input: optional [BetaWebFetchURLSourceAll](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaWebFetchURLSourceNone](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

Whether URLs in user messages are fetchable: "all" or "none".

One of the following:



beta\_web\_fetch\_url\_source\_all: object{ type: "all" }

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

type: "all"



beta\_web\_fetch\_url\_source\_none: object{ type: "none" }

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

type: "none"



beta\_web\_search\_result\_block: object{ type: "web\_search\_result", encrypted\_content, page\_age, 2 more }

type: "web\_search\_result"

encrypted\_content: string

page\_age: string

title: string

url: string



beta\_web\_search\_result\_block\_param: object{ type: "web\_search\_result", encrypted\_content, title, 2 more }

type: "web\_search\_result"

encrypted\_content: string

title: string

url: string

page\_age: optional string



beta\_web\_search\_tool\_20250305: object{ type: "web\_search\_20250305", name, allowed\_callers, 7 more }

type: "web\_search\_20250305"



name: "web\_search"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

allowed\_domains: optional array of string

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

blocked\_domains: optional array of string

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_uses: optional number

Maximum number of times the tool can be used in the API request.

minimum1

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



user\_location: optional object{ type: "approximate", city, country, 2 more }

Parameters for the user's location. Used to provide more relevant search results.

type: "approximate"



city: optional string

The city of the user.

minLength1

maxLength255



country: optional string

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



region: optional string

The region of the user.

minLength1

maxLength255



timezone: optional string

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



beta\_web\_search\_tool\_20260209: object{ type: "web\_search\_20260209", name, allowed\_callers, 7 more }

type: "web\_search\_20260209"



name: "web\_search"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

allowed\_domains: optional array of string

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

blocked\_domains: optional array of string

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_uses: optional number

Maximum number of times the tool can be used in the API request.

minimum1

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



user\_location: optional object{ type: "approximate", city, country, 2 more }

Parameters for the user's location. Used to provide more relevant search results.

type: "approximate"



city: optional string

The city of the user.

minLength1

maxLength255



country: optional string

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



region: optional string

The region of the user.

minLength1

maxLength255



timezone: optional string

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



beta\_web\_search\_tool\_20260318: object{ type: "web\_search\_20260318", name, allowed\_callers, 8 more }

type: "web\_search\_20260318"



name: "web\_search"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional array of "direct" or "code\_execution\_20250825" or "code\_execution\_20260120" or "code\_execution\_20260521"

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

allowed\_domains: optional array of string

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

blocked\_domains: optional array of string

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_uses: optional number

Maximum number of times the tool can be used in the API request.

minimum1



response\_inclusion: optional "full" or "excluded"

How this tool's result blocks appear in the API response when the result was consumed by a completed code\_execution call in the same turn. 'full' returns the complete content (default). 'excluded' drops the nested server\_tool\_use and result block pair entirely. Results from direct calls, or from code\_execution calls that paused before completing, are always returned in full so they can be sent back on the next turn.

One of the following:

"full"

"excluded"

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



user\_location: optional object{ type: "approximate", city, country, 2 more }

Parameters for the user's location. Used to provide more relevant search results.

type: "approximate"



city: optional string

The city of the user.

minLength1

maxLength255



country: optional string

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



region: optional string

The region of the user.

minLength1

maxLength255



timezone: optional string

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



beta\_web\_search\_tool\_request\_error: object{ type: "web\_search\_tool\_result\_error", error\_code }

type: "web\_search\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "unavailable" or "max\_uses\_exceeded" or 3 more

One of the following:

"invalid\_tool\_input"

"unavailable"

"max\_uses\_exceeded"

"too\_many\_requests"

"query\_too\_long"

"request\_too\_large"



beta\_web\_search\_tool\_result\_block: object{ type: "web\_search\_tool\_result", content, tool\_use\_id, caller }

type: "web\_search\_tool\_result"



content: [BetaWebSearchToolResultError](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or array of [BetaWebSearchResultBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_web\_search\_tool\_result\_block\_content: [BetaWebSearchToolResultError](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or array of [BetaWebSearchResultBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)



beta\_web\_search\_tool\_result\_error: object{ type: "web\_search\_tool\_result\_error", error\_code }

type: "web\_search\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "unavailable" or "max\_uses\_exceeded" or 3 more

One of the following:

"invalid\_tool\_input"

"unavailable"

"max\_uses\_exceeded"

"too\_many\_requests"

"query\_too\_long"

"request\_too\_large"



union\_member\_1: array of [BetaWebSearchResultBlock](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "web\_search\_result", encrypted\_content, page\_age, 2 more }

type: "web\_search\_result"

encrypted\_content: string

page\_age: string

title: string

url: string



beta\_web\_search\_tool\_result\_block\_param: object{ type: "web\_search\_tool\_result", content, tool\_use\_id, 2 more }

type: "web\_search\_tool\_result"



content: array of [BetaWebSearchResultBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaWebSearchToolRequestError](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional object{ type: "ephemeral", ttl }

Create a cache control breakpoint at this content block.

type: "ephemeral"



ttl: optional "5m" or "1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



caller: optional [BetaDirectCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaServerToolCaller20260120](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)

One of the following:



beta\_direct\_caller: object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



beta\_server\_tool\_caller: object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_server\_tool\_caller\_20260120: object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



beta\_web\_search\_tool\_result\_block\_param\_content: array of [BetaWebSearchResultBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) or [BetaWebSearchToolRequestError](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01)



Result Block: array of [BetaWebSearchResultBlockParam](https://platform.claude.com/docs/en/api/cli/beta/messages?version=2023-06-01) { type: "web\_search\_result", encrypted\_content, title, 2 more }

type: "web\_search\_result"

encrypted\_content: string

title: string

url: string

page\_age: optional string



beta\_web\_search\_tool\_request\_error: object{ type: "web\_search\_tool\_result\_error", error\_code }

type: "web\_search\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "unavailable" or "max\_uses\_exceeded" or 3 more

One of the following:

"invalid\_tool\_input"

"unavailable"

"max\_uses\_exceeded"

"too\_many\_requests"

"query\_too\_long"

"request\_too\_large"



beta\_web\_search\_tool\_result\_error: object{ type: "web\_search\_tool\_result\_error", error\_code }

type: "web\_search\_tool\_result\_error"



error\_code: "invalid\_tool\_input" or "unavailable" or "max\_uses\_exceeded" or 3 more

One of the following:

"invalid\_tool\_input"

"unavailable"

"max\_uses\_exceeded"

"too\_many\_requests"

"query\_too\_long"

"request\_too\_large"



beta\_web\_search\_tool\_result\_error\_code: "invalid\_tool\_input" or "unavailable" or "max\_uses\_exceeded" or 3 more

"invalid\_tool\_input"

"unavailable"

"max\_uses\_exceeded"

"too\_many\_requests"

"query\_too\_long"

"request\_too\_large"

#### Messages[Batches](https://platform.claude.com/docs/en/api/cli/beta/messages/batches?version=2023-06-01)

##### [Create a Message Batch](https://platform.claude.com/docs/en/api/cli/beta/messages/batches/create?version=2023-06-01)

$ ant beta:messages:batches create

POST/v1/messages/batches

Send a batch of Message creation requests.

##### [Retrieve a Message Batch](https://platform.claude.com/docs/en/api/cli/beta/messages/batches/retrieve?version=2023-06-01)

$ ant beta:messages:batches retrieve

GET/v1/messages/batches/{message\_batch\_id}

This endpoint is idempotent and can be used to poll for Message Batch completion. To access the results of a Message Batch, make a request to the `results_url` field in the response.

##### [List Message Batches](https://platform.claude.com/docs/en/api/cli/beta/messages/batches/list?version=2023-06-01)

$ ant beta:messages:batches list

GET/v1/messages/batches

List all Message Batches within a Workspace. Most recently created batches are returned first.

##### [Cancel a Message Batch](https://platform.claude.com/docs/en/api/cli/beta/messages/batches/cancel?version=2023-06-01)

$ ant beta:messages:batches cancel

POST/v1/messages/batches/{message\_batch\_id}/cancel

Batches may be canceled any time before processing ends. Once cancellation is initiated, the batch enters a `canceling` state, at which time the system may complete any in-progress, non-interruptible requests before finalizing cancellation.

##### [Delete a Message Batch](https://platform.claude.com/docs/en/api/cli/beta/messages/batches/delete?version=2023-06-01)

$ ant beta:messages:batches delete

DELETE/v1/messages/batches/{message\_batch\_id}

##### [Retrieve Message Batch results](https://platform.claude.com/docs/en/api/cli/beta/messages/batches/results?version=2023-06-01)

$ ant beta:messages:batches results

GET/v1/messages/batches/{message\_batch\_id}/results

Streams the results of a Message Batch as a `.jsonl` file.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fcli%2Fbeta%2Fmessages+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
