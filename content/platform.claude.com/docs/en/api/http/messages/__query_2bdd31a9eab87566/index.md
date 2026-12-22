# Messages

API versionAPI version: 2023-06-01

LanguageLanguage: cURL

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/messages).

##### Endpoints

##### [Create a Message](https://platform.claude.com/docs/en/api/http/messages/create?version=2023-06-01)

POST/v1/messages

Send a structured list of input messages with text and/or image content, and the model will generate the next message in the conversation.

##### [Count tokens in a Message](https://platform.claude.com/docs/en/api/http/messages/count_tokens?version=2023-06-01)

POST/v1/messages/count\_tokens

Count the number of tokens in a Message.

##### Models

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

Base64PDFSource object{ type: "base64", data, media\_type }

type: "base64"



data: string

formatbyte

media\_type: "application/pdf"



BashCodeExecutionOutputBlock object{ type: "bash\_code\_execution\_output", file\_id }



type: "bash\_code\_execution\_output"

defaultbash\_code\_execution\_output

file\_id: string



BashCodeExecutionOutputBlockParam object{ type: "bash\_code\_execution\_output", file\_id }

type: "bash\_code\_execution\_output"

file\_id: string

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

BashCodeExecutionToolResultBlock object{ type: "bash\_code\_execution\_tool\_result", content, tool\_use\_id }



type: "bash\_code\_execution\_tool\_result"

defaultbash\_code\_execution\_tool\_result



content: [BashCodeExecutionToolResultError](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [BashCodeExecutionResultBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



BashCodeExecutionToolResultError object{ type: "bash\_code\_execution\_tool\_result\_error", error\_code }



type: "bash\_code\_execution\_tool\_result\_error"

defaultbash\_code\_execution\_tool\_result\_error



error\_code: [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"output\_file\_too\_large"



BashCodeExecutionResultBlock object{ type: "bash\_code\_execution\_result", content, return\_code, 2 more }



type: "bash\_code\_execution\_result"

defaultbash\_code\_execution\_result



content: array of [BashCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "bash\_code\_execution\_output", file\_id }



type: "bash\_code\_execution\_output"

defaultbash\_code\_execution\_output

file\_id: string

return\_code: number

stderr: string

stdout: string



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



BashCodeExecutionToolResultBlockParam object{ type: "bash\_code\_execution\_tool\_result", content, tool\_use\_id, cache\_control }

type: "bash\_code\_execution\_tool\_result"



content: [BashCodeExecutionToolResultErrorParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [BashCodeExecutionResultBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



BashCodeExecutionToolResultErrorParam object{ type: "bash\_code\_execution\_tool\_result\_error", error\_code }

type: "bash\_code\_execution\_tool\_result\_error"



error\_code: [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"output\_file\_too\_large"



BashCodeExecutionResultBlockParam object{ type: "bash\_code\_execution\_result", content, return\_code, 2 more }

type: "bash\_code\_execution\_result"



content: array of [BashCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "bash\_code\_execution\_output", file\_id }

type: "bash\_code\_execution\_output"

file\_id: string

return\_code: number

stderr: string

stdout: string



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

BashCodeExecutionToolResultErrorCode = "invalid\_tool\_input" or "unavailable" or "too\_many\_requests" or 2 more

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"output\_file\_too\_large"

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

BrowserClickTarget = [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [BrowserRefTarget](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



BrowserCoordinateTarget object{ type: "coordinate", x, y }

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

BrowserRefTarget object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



BrowserCloseTabConfig object{ defer\_loading, enabled }

`close_tab`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserCloseTabInput object{ tab\_id }

Close the tab with the given tab\_id.

tab\_id: string

The tab to close.



BrowserCloseTabToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserCloseTabInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { tab\_id }

Close the tab with the given tab\_id.

tab\_id: string

The tab to close.

name: "close\_tab"

toolset\_name: "browser"



BrowserCoordinateTarget object{ type: "coordinate", x, y }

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

BrowserDoubleClickConfig object{ defer\_loading, enabled }

`double_click`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserDoubleClickInput object{ target, modifiers, tab\_id }

Double left-click at a viewport coordinate or on an element by reference.



target: [BrowserClickTarget](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



BrowserCoordinateTarget object{ type: "coordinate", x, y }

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

BrowserRefTarget object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: optional string or null

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserDoubleClickToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserDoubleClickInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { target, modifiers, tab\_id }

Double left-click at a viewport coordinate or on an element by reference.

name: "double\_click"

toolset\_name: "browser"



BrowserFileUploadConfig object{ defer\_loading, enabled }

`file_upload`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserFileUploadInput object{ target, document\_ids, paths, tab\_id }

Set the value of a file-input element to one or more files. The target must be an
element reference; at least one of paths or document\_ids is required.



target: [BrowserRefTarget](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



document\_ids: optional array of string or null

References to files the harness has staged, for deployments where the browser executor cannot read the caller's filesystem.

minItems1



paths: optional array of string or null

File paths on the browser executor's filesystem.

minItems1

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserFileUploadToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserFileUploadInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { target, document\_ids, paths, tab\_id }

Set the value of a file-input element to one or more files. The target must be an
element reference; at least one of paths or document\_ids is required.



target: [BrowserRefTarget](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



document\_ids: optional array of string or null

References to files the harness has staged, for deployments where the browser executor cannot read the caller's filesystem.

minItems1



paths: optional array of string or null

File paths on the browser executor's filesystem.

minItems1

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.

name: "file\_upload"

toolset\_name: "browser"



BrowserFindConfig object{ defer\_loading, enabled }

`find`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserFindInput object{ query, tab\_id }

Find elements matching a natural-language description (e.g. "search bar", "add to
cart button") and return up to 20 matches with element references.

query: string

Natural-language description of the element(s) to find.

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserFindToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserFindInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { query, tab\_id }

Find elements matching a natural-language description (e.g. "search bar", "add to
cart button") and return up to 20 matches with element references.

query: string

Natural-language description of the element(s) to find.

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.

name: "find"

toolset\_name: "browser"



BrowserFormInputConfig object{ defer\_loading, enabled }

`form_input`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserFormInputInput object{ target, value, tab\_id }

Set the value of a form element (input, textarea, select, checkbox). Use a
boolean for checkboxes, an option value or text for selects.



target: [BrowserRefTarget](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



value: [BrowserFormInputValue](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

The value to set.

One of the following:

string

number

boolean

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserFormInputToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserFormInputInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { target, value, tab\_id }

Set the value of a form element (input, textarea, select, checkbox). Use a
boolean for checkboxes, an option value or text for selects.



target: [BrowserRefTarget](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



value: [BrowserFormInputValue](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

The value to set.

One of the following:

string

number

boolean

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.

name: "form\_input"

toolset\_name: "browser"



BrowserFormInputValue = string or number or boolean

One of the following:

string

number

boolean



BrowserGetPageTextConfig object{ defer\_loading, enabled }

`get_page_text`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserGetPageTextInput object{ tab\_id }

Return the page's visible text content as plain text, prioritizing article
content. Suited to articles, documentation, and other text-heavy pages.

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserGetPageTextToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserGetPageTextInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { tab\_id }

Return the page's visible text content as plain text, prioritizing article
content. Suited to articles, documentation, and other text-heavy pages.

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.

name: "get\_page\_text"

toolset\_name: "browser"



BrowserHoldKeyConfig object{ defer\_loading, enabled }

`hold_key`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserHoldKeyInput object{ duration, text, tab\_id }

Hold a key or key chord down for a duration, then release it. Uses the same key
names and "+" chord syntax as the key action.



duration: number

Seconds to hold the key down (maximum 30).

minimum0

maximum30

text: string

The key or chord to hold.

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserHoldKeyToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserHoldKeyInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { duration, text, tab\_id }

Hold a key or key chord down for a duration, then release it. Uses the same key
names and "+" chord syntax as the key action.



duration: number

Seconds to hold the key down (maximum 30).

minimum0

maximum30

text: string

The key or chord to hold.

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.

name: "hold\_key"

toolset\_name: "browser"



BrowserHoverConfig object{ defer\_loading, enabled }

`hover`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserHoverInput object{ target, tab\_id }

Move the cursor to a coordinate or element without clicking.



target: [BrowserClickTarget](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



BrowserCoordinateTarget object{ type: "coordinate", x, y }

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

BrowserRefTarget object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserHoverToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserHoverInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { target, tab\_id }

Move the cursor to a coordinate or element without clicking.

name: "hover"

toolset\_name: "browser"



BrowserJavascriptExecConfig object{ defer\_loading, enabled }

`javascript_exec`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserJavascriptExecInput object{ text, tab\_id }

Execute JavaScript in the page context and return the value of the last
expression. The code runs with access to the DOM, `window`, and page variables.
Write the expression you want evaluated — do NOT use `return`.

text: string

JavaScript to execute in the page context.

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserJavascriptExecToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserJavascriptExecInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { text, tab\_id }

Execute JavaScript in the page context and return the value of the last
expression. The code runs with access to the DOM, `window`, and page variables.
Write the expression you want evaluated — do NOT use `return`.

text: string

JavaScript to execute in the page context.

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.

name: "javascript\_exec"

toolset\_name: "browser"



BrowserKeyConfig object{ defer\_loading, enabled }

`key`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserKeyInput object{ text, repeat, tab\_id }

Press a key or key chord. Use "+" to combine modifiers with a key (e.g. "ctrl+a",
"cmd+shift+p") and space to sequence presses (e.g. "Backspace Backspace Delete").
Common names like "Return", "Tab", "Escape", "BackSpace" are supported.

text: string

The key, chord, or space-separated sequence to press.



repeat: optional number or null

Number of times to repeat. Default 1.

minimum1

maximum100

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserKeyToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserKeyInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { text, repeat, tab\_id }

Press a key or key chord. Use "+" to combine modifiers with a key (e.g. "ctrl+a",
"cmd+shift+p") and space to sequence presses (e.g. "Backspace Backspace Delete").
Common names like "Return", "Tab", "Escape", "BackSpace" are supported.

text: string

The key, chord, or space-separated sequence to press.



repeat: optional number or null

Number of times to repeat. Default 1.

minimum1

maximum100

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.

name: "key"

toolset\_name: "browser"



BrowserLeftClickConfig object{ defer\_loading, enabled }

`left_click`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserLeftClickDragConfig object{ defer\_loading, enabled }

`left_click_drag`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserLeftClickDragInput object{ from, target, tab\_id }

Press at `from`, drag to `target`, release. Both must be coordinate targets.



from: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "coordinate", x, y }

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

target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "coordinate", x, y }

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

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserLeftClickDragToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserLeftClickDragInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { from, target, tab\_id }

Press at `from`, drag to `target`, release. Both must be coordinate targets.

name: "left\_click\_drag"

toolset\_name: "browser"



BrowserLeftClickInput object{ target, modifiers, tab\_id }

Left-click at a viewport coordinate or on an element by reference.



target: [BrowserClickTarget](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



BrowserCoordinateTarget object{ type: "coordinate", x, y }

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

BrowserRefTarget object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: optional string or null

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserLeftClickToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserLeftClickInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { target, modifiers, tab\_id }

Left-click at a viewport coordinate or on an element by reference.

name: "left\_click"

toolset\_name: "browser"



BrowserLeftMouseDownConfig object{ defer\_loading, enabled }

`left_mouse_down`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserLeftMouseDownInput object{ target, tab\_id }

Press and hold the left mouse button at a viewport coordinate. Pair with
left\_mouse\_up to perform a custom drag.



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "coordinate", x, y }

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

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserLeftMouseDownToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserLeftMouseDownInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { target, tab\_id }

Press and hold the left mouse button at a viewport coordinate. Pair with
left\_mouse\_up to perform a custom drag.



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "coordinate", x, y }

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

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.

name: "left\_mouse\_down"

toolset\_name: "browser"



BrowserLeftMouseUpConfig object{ defer\_loading, enabled }

`left_mouse_up`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserLeftMouseUpInput object{ target, tab\_id }

Release the left mouse button at a viewport coordinate.



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "coordinate", x, y }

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

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserLeftMouseUpToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserLeftMouseUpInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { target, tab\_id }

Release the left mouse button at a viewport coordinate.



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "coordinate", x, y }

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

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.

name: "left\_mouse\_up"

toolset\_name: "browser"



BrowserListTabsConfig object{ defer\_loading, enabled }

`list_tabs`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

BrowserListTabsInput object{  }

List all open tabs with each tab's tab\_id, title, and URL.



BrowserListTabsToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: [BrowserListTabsInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

List all open tabs with each tab's tab\_id, title, and URL.

name: "list\_tabs"

toolset\_name: "browser"



BrowserMiddleClickConfig object{ defer\_loading, enabled }

`middle_click`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserMiddleClickInput object{ target, modifiers, tab\_id }

Middle-click at a viewport coordinate or on an element by reference.



target: [BrowserClickTarget](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



BrowserCoordinateTarget object{ type: "coordinate", x, y }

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

BrowserRefTarget object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: optional string or null

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserMiddleClickToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserMiddleClickInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { target, modifiers, tab\_id }

Middle-click at a viewport coordinate or on an element by reference.

name: "middle\_click"

toolset\_name: "browser"



BrowserMouseMoveConfig object{ defer\_loading, enabled }

`mouse_move`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserMouseMoveInput object{ target, tab\_id }

Move the pointer to a viewport coordinate without clicking.



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "coordinate", x, y }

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

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserMouseMoveToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserMouseMoveInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { target, tab\_id }

Move the pointer to a viewport coordinate without clicking.



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "coordinate", x, y }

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

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.

name: "mouse\_move"

toolset\_name: "browser"



BrowserNavigateConfig object{ defer\_loading, enabled }

`navigate`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserNavigateInput object{ url, tab\_id }

Navigate to a URL, or go back/forward/reload in history. The protocol may be
omitted (defaults to https://).

url: string

The URL to navigate to, or "back" / "forward" / "reload" for history navigation.

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserNavigateToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserNavigateInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { url, tab\_id }

Navigate to a URL, or go back/forward/reload in history. The protocol may be
omitted (defaults to https://).

url: string

The URL to navigate to, or "back" / "forward" / "reload" for history navigation.

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.

name: "navigate"

toolset\_name: "browser"



BrowserNewTabConfig object{ defer\_loading, enabled }

`new_tab`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

BrowserNewTabInput object{  }

Open a new empty tab and return its tab\_id.



BrowserNewTabToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: [BrowserNewTabInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Open a new empty tab and return its tab\_id.

name: "new\_tab"

toolset\_name: "browser"



BrowserReadConsoleConfig object{ defer\_loading, enabled }

`read_console`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserReadConsoleInput object{ tab\_id }

Return console output (log entries, errors, warnings) accumulated since the
driver attached to the tab and since the last read, one line per entry. An empty
result does not mean no traffic for a tab that predates attach.

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserReadConsoleToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserReadConsoleInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { tab\_id }

Return console output (log entries, errors, warnings) accumulated since the
driver attached to the tab and since the last read, one line per entry. An empty
result does not mean no traffic for a tab that predates attach.

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.

name: "read\_console"

toolset\_name: "browser"



BrowserReadNetworkConfig object{ defer\_loading, enabled }

`read_network`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserReadNetworkInput object{ tab\_id }

Return the network requests (method, URL, status, MIME type, timing) recorded
since the driver attached to the tab and since the last read, one line per entry.
An empty result does not mean no traffic for a tab that predates attach.

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserReadNetworkToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserReadNetworkInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { tab\_id }

Return the network requests (method, URL, status, MIME type, timing) recorded
since the driver attached to the tab and since the last read, one line per entry.
An empty result does not mean no traffic for a tab that predates attach.

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.

name: "read\_network"

toolset\_name: "browser"



BrowserReadPageConfig object{ defer\_loading, enabled }

`read_page`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserReadPageFilter = "all" or "interactive"

One of the following:

"all"

"interactive"



BrowserReadPageInput object{ depth, filter, ref, tab\_id }

Return a structured accessibility tree of the page (or the subtree rooted at
`ref`), with element references like [ref\_7] that can be used as targets on later
actions. Output is capped at 50,000 characters — narrow with `ref` or a smaller
`depth` when exceeded.



depth: optional number or null

Maximum tree depth. Default 15.

minimum1



filter: optional [BrowserReadPageFilter](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or null

Which elements to include. Omitted: every visible element. "interactive": interactive elements only. "all": additionally includes off-viewport elements.

One of the following:

"all"

"interactive"

ref: optional string or null

Element reference to read a subtree from. Omit to read from the page root.

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserReadPageToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserReadPageInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { depth, filter, ref, tab\_id }

Return a structured accessibility tree of the page (or the subtree rooted at
`ref`), with element references like [ref\_7] that can be used as targets on later
actions. Output is capped at 50,000 characters — narrow with `ref` or a smaller
`depth` when exceeded.



depth: optional number or null

Maximum tree depth. Default 15.

minimum1



filter: optional [BrowserReadPageFilter](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or null

Which elements to include. Omitted: every visible element. "interactive": interactive elements only. "all": additionally includes off-viewport elements.

One of the following:

"all"

"interactive"

ref: optional string or null

Element reference to read a subtree from. Omit to read from the page root.

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.

name: "read\_page"

toolset\_name: "browser"



BrowserRefTarget object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



BrowserRightClickConfig object{ defer\_loading, enabled }

`right_click`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserRightClickInput object{ target, modifiers, tab\_id }

Right-click at a viewport coordinate or on an element by reference.



target: [BrowserClickTarget](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



BrowserCoordinateTarget object{ type: "coordinate", x, y }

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

BrowserRefTarget object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: optional string or null

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserRightClickToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserRightClickInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { target, modifiers, tab\_id }

Right-click at a viewport coordinate or on an element by reference.

name: "right\_click"

toolset\_name: "browser"



BrowserScreenshotConfig object{ defer\_loading, enabled }

`screenshot`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserScreenshotInput object{ tab\_id }

Capture the current browser viewport.

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserScreenshotToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserScreenshotInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { tab\_id }

Capture the current browser viewport.

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.

name: "screenshot"

toolset\_name: "browser"



BrowserScrollConfig object{ defer\_loading, enabled }

`scroll`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserScrollDirection = "up" or "down" or "left" or "right"

One of the following:

"up"

"down"

"left"

"right"



BrowserScrollInput object{ scroll\_direction, target, scroll\_amount, tab\_id }

Scroll at a viewport position. `target` must be a coordinate target.



scroll\_direction: [BrowserScrollDirection](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"up"

"down"

"left"

"right"



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "coordinate", x, y }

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

scroll\_amount: optional number or null

Scroll-wheel notches (1–10). Default 3.

minimum1

maximum10

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserScrollToConfig object{ defer\_loading, enabled }

`scroll_to`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserScrollToInput object{ target, tab\_id }

Scroll an element into view.



target: [BrowserRefTarget](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserScrollToToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserScrollToInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { target, tab\_id }

Scroll an element into view.



target: [BrowserRefTarget](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.

name: "scroll\_to"

toolset\_name: "browser"



BrowserScrollToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserScrollInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { scroll\_direction, target, scroll\_amount, tab\_id }

Scroll at a viewport position. `target` must be a coordinate target.



scroll\_direction: [BrowserScrollDirection](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"up"

"down"

"left"

"right"



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "coordinate", x, y }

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

scroll\_amount: optional number or null

Scroll-wheel notches (1–10). Default 3.

minimum1

maximum10

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.

name: "scroll"

toolset\_name: "browser"



BrowserStateBlockParam object{ type: "browser\_state", tabs, cache\_control, state\_changes }

The caller's browser state after a browser toolset member call —
the full inventory of open tabs, which tab is active, and any side
effects (tabs opened, download state changes) the call produced.

At most one per `tool_result`, only on a non-error result answering a
browser toolset member `tool_use`. The server renders the
model-visible text from it; the model never sees the raw fields.

type: "browser\_state"



tabs: array of [BrowserStateTabEntry](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { tab\_id, title, url, active }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

state\_changes: optional array of [BrowserStateChange](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or null

Tabs opened and download state changes during this call. "Nothing to report" is expressed by omitting the field, never by an empty list.

minItems1

maxItems200

One of the following:



BrowserStateChangeTabOpened object{ type: "tab\_opened", tab\_id }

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

BrowserStateChangeDownloadStarted object{ type: "download\_started", download\_id, url }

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

BrowserStateChangeDownloadCompleted object{ type: "download\_completed", download\_id, url, 2 more }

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

path: optional string or null

Where the executor saved the file, on the executor's filesystem. Only included when another tool in the same environment can read the file at that path.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



size\_bytes: optional number or null

The completed download's size.

minimum0



BrowserStateChangeDownloadFailed object{ type: "download\_failed", download\_id, url, error }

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

error: optional string or null

The failure or cancellation detail, when known.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



BrowserStateChange = [BrowserStateChangeTabOpened](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [BrowserStateChangeDownloadStarted](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [BrowserStateChangeDownloadCompleted](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [BrowserStateChangeDownloadFailed](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



BrowserStateChangeTabOpened object{ type: "tab\_opened", tab\_id }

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

BrowserStateChangeDownloadStarted object{ type: "download\_started", download\_id, url }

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

BrowserStateChangeDownloadCompleted object{ type: "download\_completed", download\_id, url, 2 more }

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

path: optional string or null

Where the executor saved the file, on the executor's filesystem. Only included when another tool in the same environment can read the file at that path.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



size\_bytes: optional number or null

The completed download's size.

minimum0



BrowserStateChangeDownloadFailed object{ type: "download\_failed", download\_id, url, error }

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

error: optional string or null

The failure or cancellation detail, when known.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



BrowserStateChangeDownloadCompleted object{ type: "download\_completed", download\_id, url, 2 more }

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

path: optional string or null

Where the executor saved the file, on the executor's filesystem. Only included when another tool in the same environment can read the file at that path.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



size\_bytes: optional number or null

The completed download's size.

minimum0



BrowserStateChangeDownloadFailed object{ type: "download\_failed", download\_id, url, error }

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

error: optional string or null

The failure or cancellation detail, when known.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



BrowserStateChangeDownloadStarted object{ type: "download\_started", download\_id, url }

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

BrowserStateChangeTabOpened object{ type: "tab\_opened", tab\_id }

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

BrowserStateTabEntry object{ tab\_id, title, url, active }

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

BrowserSwitchTabConfig object{ defer\_loading, enabled }

`switch_tab`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserSwitchTabInput object{ tab\_id }

Make the tab with the given tab\_id the active tab — the tab that actions without
a tab\_id apply to.

tab\_id: string

The tab to switch to.



BrowserSwitchTabToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserSwitchTabInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { tab\_id }

Make the tab with the given tab\_id the active tab — the tab that actions without
a tab\_id apply to.

tab\_id: string

The tab to switch to.

name: "switch\_tab"

toolset\_name: "browser"



BrowserToolUseBlock = [BrowserNavigateToolUseBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [BrowserListTabsToolUseBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [BrowserNewTabToolUseBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or 28 more

One of the following:



BrowserNavigateToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserListTabsToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserNewTabToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserSwitchTabToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserCloseTabToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserReadPageToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserGetPageTextToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserReadConsoleToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserReadNetworkToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserFindToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserFormInputToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserFileUploadToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserScrollToToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserScreenshotToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserZoomToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserLeftClickToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserRightClickToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserMiddleClickToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserDoubleClickToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserTripleClickToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserHoverToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserLeftClickDragToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserLeftMouseDownToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserLeftMouseUpToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserMouseMoveToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserScrollToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserTypeToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserKeyToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserHoldKeyToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserWaitToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserJavascriptExecToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



BrowserToolset20260801 object{ type: "browser\_toolset\_20260801", cache\_control, configs }

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.

type: "browser\_toolset\_20260801"



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

configs: optional [BrowserToolsetConfigs](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type, close\_tab, double\_click, 28 more } or null

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



BrowserToolsetConfigs object{ type, close\_tab, double\_click, 28 more }

Per-member configuration for `browser_toolset_20260801`: one
optional field per member tool, keyed by the member name — the same
name the member's `tool_use` blocks carry. Every member is an
accepted key, and a member's defaults apply wherever its key is
absent. Unknown keys are rejected: the field set is this toolset
version's complete member set.



type: optional [BrowserTypeConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`type`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



close\_tab: optional [BrowserCloseTabConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`close_tab`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



double\_click: optional [BrowserDoubleClickConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`double_click`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



file\_upload: optional [BrowserFileUploadConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`file_upload`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



find: optional [BrowserFindConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`find`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



form\_input: optional [BrowserFormInputConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`form_input`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



get\_page\_text: optional [BrowserGetPageTextConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`get_page_text`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



hold\_key: optional [BrowserHoldKeyConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`hold_key`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



hover: optional [BrowserHoverConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`hover`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



javascript\_exec: optional [BrowserJavascriptExecConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`javascript_exec`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



key: optional [BrowserKeyConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`key`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_click: optional [BrowserLeftClickConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`left_click`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_click\_drag: optional [BrowserLeftClickDragConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`left_click_drag`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_mouse\_down: optional [BrowserLeftMouseDownConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`left_mouse_down`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_mouse\_up: optional [BrowserLeftMouseUpConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`left_mouse_up`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



list\_tabs: optional [BrowserListTabsConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`list_tabs`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



middle\_click: optional [BrowserMiddleClickConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`middle_click`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



mouse\_move: optional [BrowserMouseMoveConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`mouse_move`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



navigate: optional [BrowserNavigateConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`navigate`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



new\_tab: optional [BrowserNewTabConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`new_tab`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



read\_console: optional [BrowserReadConsoleConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`read_console`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



read\_network: optional [BrowserReadNetworkConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`read_network`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



read\_page: optional [BrowserReadPageConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`read_page`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



right\_click: optional [BrowserRightClickConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`right_click`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



screenshot: optional [BrowserScreenshotConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`screenshot`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



scroll: optional [BrowserScrollConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`scroll`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



scroll\_to: optional [BrowserScrollToConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`scroll_to`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



switch\_tab: optional [BrowserSwitchTabConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`switch_tab`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



triple\_click: optional [BrowserTripleClickConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`triple_click`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



wait: optional [BrowserWaitConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`wait`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



zoom: optional [BrowserZoomConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`zoom`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserTripleClickConfig object{ defer\_loading, enabled }

`triple_click`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserTripleClickInput object{ target, modifiers, tab\_id }

Triple left-click at a viewport coordinate or on an element by reference
(typically selects a line or paragraph).



target: [BrowserClickTarget](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



BrowserCoordinateTarget object{ type: "coordinate", x, y }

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

BrowserRefTarget object{ type: "ref", ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: "ref"

ref: string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: optional string or null

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserTripleClickToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserTripleClickInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { target, modifiers, tab\_id }

Triple left-click at a viewport coordinate or on an element by reference
(typically selects a line or paragraph).

name: "triple\_click"

toolset\_name: "browser"



BrowserTypeConfig object{ defer\_loading, enabled }

`type`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserTypeInput object{ text, tab\_id }

Type a literal string at the current focus.

text: string

The text to type.

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserTypeToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserTypeInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { text, tab\_id }

Type a literal string at the current focus.

text: string

The text to type.

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.

name: "type"

toolset\_name: "browser"



BrowserWaitConfig object{ defer\_loading, enabled }

`wait`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserWaitInput object{ duration, tab\_id }

Pause for the given duration.



duration: number

Seconds to wait (maximum 30).

minimum0

maximum30

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserWaitToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserWaitInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { duration, tab\_id }

Pause for the given duration.



duration: number

Seconds to wait (maximum 30).

minimum0

maximum30

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.

name: "wait"

toolset\_name: "browser"



BrowserZoomConfig object{ defer\_loading, enabled }

`zoom`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



BrowserZoomInput object{ region, tab\_id }

Return a cropped screenshot of the given viewport region, scaled up for closer
inspection — useful for small icons, buttons, or text. Coordinates are in the
same viewport-pixel space as a full screenshot.



region: array of number

[x0, y0, x1, y1] in viewport pixels.

minItems4

maxItems4

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.



BrowserZoomToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserZoomInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { region, tab\_id }

Return a cropped screenshot of the given viewport region, scaled up for closer
inspection — useful for small icons, buttons, or text. Coordinates are in the
same viewport-pixel space as a full screenshot.



region: array of number

[x0, y0, x1, y1] in viewport pixels.

minItems4

maxItems4

tab\_id: optional string or null

Tab to act on. Defaults to the active tab when omitted.

name: "zoom"

toolset\_name: "browser"



CacheControlEphemeral object{ type: "ephemeral", ttl }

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

CacheCreation object{ ephemeral\_1h\_input\_tokens, ephemeral\_5m\_input\_tokens }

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

CacheMissMessagesChanged object{ type: "messages\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `messages` differ from the previous request's in an earlier entry, instead of only having entries appended. The `model`, `system`, and `tools` match.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: "messages\_changed"

defaultmessages\_changed

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.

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

CacheMissPreviousMessageNotFound object{ type: "previous\_message\_not\_found" }

A `cache_miss_reason` for when the API doesn't have a stored record of the request that `diagnostics.previous_message_id` references.

This doesn't mean that this request changed.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: "previous\_message\_not\_found"

defaultprevious\_message\_not\_found



CacheMissReason = [CacheMissModelChanged](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [CacheMissSystemChanged](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [CacheMissToolsChanged](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or 3 more

One of the following:



CacheMissModelChanged object{ type: "model\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `model` or `speed` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: "model\_changed"

defaultmodel\_changed

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



CacheMissSystemChanged object{ type: "system\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `system` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: "system\_changed"

defaultsystem\_changed

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



CacheMissToolsChanged object{ type: "tools\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `tools` differ from the previous request's, for example because tools were added, removed, or reordered.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: "tools\_changed"

defaulttools\_changed

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



CacheMissMessagesChanged object{ type: "messages\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `messages` differ from the previous request's in an earlier entry, instead of only having entries appended. The `model`, `system`, and `tools` match.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: "messages\_changed"

defaultmessages\_changed

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



CacheMissPreviousMessageNotFound object{ type: "previous\_message\_not\_found" }

A `cache_miss_reason` for when the API doesn't have a stored record of the request that `diagnostics.previous_message_id` references.

This doesn't mean that this request changed.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: "previous\_message\_not\_found"

defaultprevious\_message\_not\_found



CacheMissUnavailable object{ type: "unavailable" }

A `cache_miss_reason` for when the API can't give a diagnosis. The request itself was processed normally.

This includes a request whose `model`, `system`, and `tools` match the previous request's but whose other prompt-affecting parameters, such as `thinking` or `tool_choice`, differ.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: "unavailable"

defaultunavailable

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

CacheMissUnavailable object{ type: "unavailable" }

A `cache_miss_reason` for when the API can't give a diagnosis. The request itself was processed normally.

This includes a request whose `model`, `system`, and `tools` match the previous request's but whose other prompt-affecting parameters, such as `thinking` or `tool_choice`, differ.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: "unavailable"

defaultunavailable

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

CitationsConfig object{ enabled }



enabled: boolean

defaultfalse



CitationsConfigParam object{ enabled }

enabled: optional boolean



CitationsDelta object{ type: "citations\_delta", citation }



type: "citations\_delta"

defaultcitations\_delta



citation: [CitationCharLocation](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [CitationPageLocation](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [CitationContentBlockLocation](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or 2 more

One of the following:



CitationCharLocation object{ type: "char\_location", cited\_text, document\_index, 4 more }



type: "char\_location"

defaultchar\_location

cited\_text: string



document\_index: number

minimum0

document\_title: string or null

end\_char\_index: number

file\_id: string or null



start\_char\_index: number

minimum0



CitationPageLocation object{ type: "page\_location", cited\_text, document\_index, 4 more }



type: "page\_location"

defaultpage\_location

cited\_text: string



document\_index: number

minimum0

document\_title: string or null

end\_page\_number: number

file\_id: string or null



start\_page\_number: number

minimum1



CitationContentBlockLocation object{ type: "content\_block\_location", cited\_text, document\_index, 4 more }



type: "content\_block\_location"

defaultcontent\_block\_location



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0

document\_title: string or null



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

file\_id: string or null



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0



CitationsWebSearchResultLocation object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }



type: "web\_search\_result\_location"

defaultweb\_search\_result\_location

cited\_text: string

encrypted\_index: string



title: string or null

maxLength512

url: string



CitationsSearchResultLocation object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }



type: "search\_result\_location"

defaultsearch\_result\_location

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

title: string or null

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

CodeExecutionOutputBlock object{ type: "code\_execution\_output", file\_id }



type: "code\_execution\_output"

defaultcode\_execution\_output

file\_id: string



CodeExecutionOutputBlockParam object{ type: "code\_execution\_output", file\_id }

type: "code\_execution\_output"

file\_id: string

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

CodeExecutionTool20250522 object{ type: "code\_execution\_20250522", name, allowed\_callers, 3 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

CodeExecutionTool20250825 object{ type: "code\_execution\_20250825", name, allowed\_callers, 3 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

CodeExecutionTool20260120 object{ type: "code\_execution\_20260120", name, allowed\_callers, 3 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

CodeExecutionTool20260521 object{ type: "code\_execution\_20260521", name, allowed\_callers, 3 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

CodeExecutionToolResultBlock object{ type: "code\_execution\_tool\_result", content, tool\_use\_id }



type: "code\_execution\_tool\_result"

defaultcode\_execution\_tool\_result



content: [CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



CodeExecutionToolResultError object{ type: "code\_execution\_tool\_result\_error", error\_code }



type: "code\_execution\_tool\_result\_error"

defaultcode\_execution\_tool\_result\_error



error\_code: [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"



CodeExecutionResultBlock object{ type: "code\_execution\_result", content, return\_code, 2 more }



type: "code\_execution\_result"

defaultcode\_execution\_result



content: array of [CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "code\_execution\_output", file\_id }



type: "code\_execution\_output"

defaultcode\_execution\_output

file\_id: string

return\_code: number

stderr: string

stdout: string



EncryptedCodeExecutionResultBlock object{ type: "encrypted\_code\_execution\_result", content, encrypted\_stdout, 2 more }

Code execution result with encrypted stdout for PFC + web\_search results.



type: "encrypted\_code\_execution\_result"

defaultencrypted\_code\_execution\_result



content: array of [CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "code\_execution\_output", file\_id }



type: "code\_execution\_output"

defaultcode\_execution\_output

file\_id: string

encrypted\_stdout: string

return\_code: number

stderr: string



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CodeExecutionToolResultBlockContent = [CodeExecutionToolResultError](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [CodeExecutionResultBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [EncryptedCodeExecutionResultBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



CodeExecutionToolResultError object{ type: "code\_execution\_tool\_result\_error", error\_code }



type: "code\_execution\_tool\_result\_error"

defaultcode\_execution\_tool\_result\_error



error\_code: [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"



CodeExecutionResultBlock object{ type: "code\_execution\_result", content, return\_code, 2 more }



type: "code\_execution\_result"

defaultcode\_execution\_result



content: array of [CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "code\_execution\_output", file\_id }



type: "code\_execution\_output"

defaultcode\_execution\_output

file\_id: string

return\_code: number

stderr: string

stdout: string



EncryptedCodeExecutionResultBlock object{ type: "encrypted\_code\_execution\_result", content, encrypted\_stdout, 2 more }

Code execution result with encrypted stdout for PFC + web\_search results.



type: "encrypted\_code\_execution\_result"

defaultencrypted\_code\_execution\_result



content: array of [CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "code\_execution\_output", file\_id }



type: "code\_execution\_output"

defaultcode\_execution\_output

file\_id: string

encrypted\_stdout: string

return\_code: number

stderr: string



CodeExecutionToolResultBlockParam object{ type: "code\_execution\_tool\_result", content, tool\_use\_id, cache\_control }

type: "code\_execution\_tool\_result"



content: [CodeExecutionToolResultBlockParamContent](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



CodeExecutionToolResultErrorParam object{ type: "code\_execution\_tool\_result\_error", error\_code }

type: "code\_execution\_tool\_result\_error"



error\_code: [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"



CodeExecutionResultBlockParam object{ type: "code\_execution\_result", content, return\_code, 2 more }

type: "code\_execution\_result"



content: array of [CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "code\_execution\_output", file\_id }

type: "code\_execution\_output"

file\_id: string

return\_code: number

stderr: string

stdout: string



EncryptedCodeExecutionResultBlockParam object{ type: "encrypted\_code\_execution\_result", content, encrypted\_stdout, 2 more }

Code execution result with encrypted stdout for PFC + web\_search results.

type: "encrypted\_code\_execution\_result"



content: array of [CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "code\_execution\_output", file\_id }

type: "code\_execution\_output"

file\_id: string

encrypted\_stdout: string

return\_code: number

stderr: string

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

CodeExecutionToolResultBlockParamContent = [CodeExecutionToolResultErrorParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [CodeExecutionResultBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [EncryptedCodeExecutionResultBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



CodeExecutionToolResultErrorParam object{ type: "code\_execution\_tool\_result\_error", error\_code }

type: "code\_execution\_tool\_result\_error"



error\_code: [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"



CodeExecutionResultBlockParam object{ type: "code\_execution\_result", content, return\_code, 2 more }

type: "code\_execution\_result"



content: array of [CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "code\_execution\_output", file\_id }

type: "code\_execution\_output"

file\_id: string

return\_code: number

stderr: string

stdout: string



EncryptedCodeExecutionResultBlockParam object{ type: "encrypted\_code\_execution\_result", content, encrypted\_stdout, 2 more }

Code execution result with encrypted stdout for PFC + web\_search results.

type: "encrypted\_code\_execution\_result"



content: array of [CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "code\_execution\_output", file\_id }

type: "code\_execution\_output"

file\_id: string

encrypted\_stdout: string

return\_code: number

stderr: string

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

CodeExecutionToolResultErrorCode = "invalid\_tool\_input" or "unavailable" or "too\_many\_requests" or "execution\_time\_exceeded"

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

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

ComputerCursorPositionConfig object{ defer\_loading, enabled }

`cursor_position`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

ComputerCursorPositionInput object{  }

Get the current (x, y) pixel coordinate of the cursor.



ComputerCursorPositionToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: [ComputerCursorPositionInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Get the current (x, y) pixel coordinate of the cursor.

name: "cursor\_position"

toolset\_name: "computer"



ComputerDoubleClickConfig object{ defer\_loading, enabled }

`double_click`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ComputerDoubleClickInput object{ coordinate, text }

Double-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



coordinate: optional array of number or null

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string or null

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



ComputerDoubleClickToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerDoubleClickInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { coordinate, text }

Double-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



coordinate: optional array of number or null

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string or null

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: "double\_click"

toolset\_name: "computer"



ComputerHoldKeyConfig object{ defer\_loading, enabled }

`hold_key`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ComputerHoldKeyInput object{ duration, text }

Hold down a key or key-combination for a specified duration. Uses the same key
syntax as `key`.



duration: number

Duration to hold the key, in seconds.

maximum300

text: string

The key or key-combination to hold.



ComputerHoldKeyToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerHoldKeyInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { duration, text }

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

ComputerKeyConfig object{ defer\_loading, enabled }

`key`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ComputerKeyInput object{ text, repeat }

Press a key or key-combination on the keyboard. Use "+" to combine modifiers with
a key (e.g. "ctrl+s", "alt+Tab", "ctrl+shift+Escape"). Key names are
case-insensitive; common names like "Return", "Tab", "Escape", "Up", "Down",
"Left", "Right", "Home", "End", "Page\_Up", "Page\_Down", "Delete", "BackSpace" are
supported.

text: string

The key or key-combination to press.



repeat: optional number or null

Number of times to repeat the key press. Default is 1.

minimum1

maximum100



ComputerKeyToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerKeyInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { text, repeat }

Press a key or key-combination on the keyboard. Use "+" to combine modifiers with
a key (e.g. "ctrl+s", "alt+Tab", "ctrl+shift+Escape"). Key names are
case-insensitive; common names like "Return", "Tab", "Escape", "Up", "Down",
"Left", "Right", "Home", "End", "Page\_Up", "Page\_Down", "Delete", "BackSpace" are
supported.

text: string

The key or key-combination to press.



repeat: optional number or null

Number of times to repeat the key press. Default is 1.

minimum1

maximum100

name: "key"

toolset\_name: "computer"



ComputerLeftClickConfig object{ defer\_loading, enabled }

`left_click`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ComputerLeftClickDragConfig object{ defer\_loading, enabled }

`left_click_drag`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ComputerLeftClickDragInput object{ coordinate, start\_coordinate, text }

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

text: optional string or null

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



ComputerLeftClickDragToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerLeftClickDragInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { coordinate, start\_coordinate, text }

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

text: optional string or null

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: "left\_click\_drag"

toolset\_name: "computer"



ComputerLeftClickInput object{ coordinate, text }

Click the left mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



coordinate: optional array of number or null

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string or null

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



ComputerLeftClickToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerLeftClickInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { coordinate, text }

Click the left mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



coordinate: optional array of number or null

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string or null

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: "left\_click"

toolset\_name: "computer"



ComputerLeftMouseDownConfig object{ defer\_loading, enabled }

`left_mouse_down`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

ComputerLeftMouseDownInput object{  }

Press and hold the left mouse button at the current cursor position.



ComputerLeftMouseDownToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: [ComputerLeftMouseDownInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Press and hold the left mouse button at the current cursor position.

name: "left\_mouse\_down"

toolset\_name: "computer"



ComputerLeftMouseUpConfig object{ defer\_loading, enabled }

`left_mouse_up`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

ComputerLeftMouseUpInput object{  }

Release the left mouse button.



ComputerLeftMouseUpToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: [ComputerLeftMouseUpInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Release the left mouse button.

name: "left\_mouse\_up"

toolset\_name: "computer"



ComputerMiddleClickConfig object{ defer\_loading, enabled }

`middle_click`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ComputerMiddleClickInput object{ coordinate, text }

Click the middle mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



coordinate: optional array of number or null

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string or null

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



ComputerMiddleClickToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerMiddleClickInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { coordinate, text }

Click the middle mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



coordinate: optional array of number or null

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string or null

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: "middle\_click"

toolset\_name: "computer"



ComputerMouseMoveConfig object{ defer\_loading, enabled }

`mouse_move`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ComputerMouseMoveInput object{ coordinate }

Move the cursor to a specified (x, y) pixel coordinate. Use this ONLY to hover
without clicking; otherwise use a click action directly.



coordinate: array of number

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2



ComputerMouseMoveToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerMouseMoveInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { coordinate }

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

ComputerRightClickConfig object{ defer\_loading, enabled }

`right_click`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ComputerRightClickInput object{ coordinate, text }

Click the right mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



coordinate: optional array of number or null

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string or null

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



ComputerRightClickToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerRightClickInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { coordinate, text }

Click the right mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



coordinate: optional array of number or null

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string or null

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: "right\_click"

toolset\_name: "computer"



ComputerScreenshotConfig object{ defer\_loading, enabled }

`screenshot`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

ComputerScreenshotInput object{  }

Take a screenshot of the screen.



ComputerScreenshotToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: [ComputerScreenshotInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Take a screenshot of the screen.

name: "screenshot"

toolset\_name: "computer"



ComputerScrollConfig object{ defer\_loading, enabled }

`scroll`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ComputerScrollDirection = "up" or "down" or "left" or "right"

One of the following:

"up"

"down"

"left"

"right"



ComputerScrollInput object{ scroll\_amount, scroll\_direction, coordinate, text }

Scroll the screen at the specified (x, y) pixel coordinate, or the current cursor
position if `coordinate` is omitted. Do NOT use PageUp/PageDown to scroll.

scroll\_amount: number

Number of 'clicks' of the scroll wheel.



scroll\_direction: [ComputerScrollDirection](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"up"

"down"

"left"

"right"



coordinate: optional array of number or null

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string or null

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



ComputerScrollToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerScrollInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { scroll\_amount, scroll\_direction, coordinate, text }

Scroll the screen at the specified (x, y) pixel coordinate, or the current cursor
position if `coordinate` is omitted. Do NOT use PageUp/PageDown to scroll.

scroll\_amount: number

Number of 'clicks' of the scroll wheel.



scroll\_direction: [ComputerScrollDirection](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"up"

"down"

"left"

"right"



coordinate: optional array of number or null

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string or null

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: "scroll"

toolset\_name: "computer"



ComputerToolUseBlock = [ComputerKeyToolUseBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ComputerHoldKeyToolUseBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ComputerTypeToolUseBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or 14 more

One of the following:



ComputerKeyToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



ComputerHoldKeyToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



ComputerTypeToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



ComputerCursorPositionToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



ComputerMouseMoveToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



ComputerLeftMouseDownToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



ComputerLeftMouseUpToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



ComputerLeftClickToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



ComputerLeftClickDragToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



ComputerRightClickToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



ComputerMiddleClickToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



ComputerDoubleClickToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



ComputerTripleClickToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



ComputerScrollToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



ComputerWaitToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



ComputerScreenshotToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



ComputerZoomToolUseBlock object{ type: "tool\_use", id, caller, 3 more }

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

type: "computer\_toolset\_20260801"



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

configs: optional [ComputerToolsetConfigs](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type, cursor\_position, double\_click, 14 more } or null

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



ComputerToolsetConfigs object{ type, cursor\_position, double\_click, 14 more }

Per-member configuration for `computer_toolset_20260801`: one
optional field per member tool, keyed by the member name — the same
name the member's `tool_use` blocks carry. Every member is an
accepted key, and a member's defaults apply wherever its key is
absent. Unknown keys are rejected: the field set is this toolset
version's complete member set.



type: optional [ComputerTypeConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`type`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



cursor\_position: optional [ComputerCursorPositionConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`cursor_position`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



double\_click: optional [ComputerDoubleClickConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`double_click`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



hold\_key: optional [ComputerHoldKeyConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`hold_key`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



key: optional [ComputerKeyConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`key`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_click: optional [ComputerLeftClickConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`left_click`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_click\_drag: optional [ComputerLeftClickDragConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`left_click_drag`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_mouse\_down: optional [ComputerLeftMouseDownConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`left_mouse_down`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_mouse\_up: optional [ComputerLeftMouseUpConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`left_mouse_up`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



middle\_click: optional [ComputerMiddleClickConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`middle_click`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



mouse\_move: optional [ComputerMouseMoveConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`mouse_move`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



right\_click: optional [ComputerRightClickConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`right_click`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



screenshot: optional [ComputerScreenshotConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`screenshot`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



scroll: optional [ComputerScrollConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`scroll`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



triple\_click: optional [ComputerTripleClickConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`triple_click`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



wait: optional [ComputerWaitConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`wait`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



zoom: optional [ComputerZoomConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { defer\_loading, enabled } or null

`zoom`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ComputerTripleClickConfig object{ defer\_loading, enabled }

`triple_click`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ComputerTripleClickInput object{ coordinate, text }

Triple-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



coordinate: optional array of number or null

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string or null

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



ComputerTripleClickToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerTripleClickInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { coordinate, text }

Triple-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



coordinate: optional array of number or null

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional string or null

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: "triple\_click"

toolset\_name: "computer"



ComputerTypeConfig object{ defer\_loading, enabled }

`type`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ComputerTypeInput object{ text }

Type a string of text on the keyboard.

text: string

The text to type.



ComputerTypeToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerTypeInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { text }

Type a string of text on the keyboard.

text: string

The text to type.

name: "type"

toolset\_name: "computer"



ComputerWaitConfig object{ defer\_loading, enabled }

`wait`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ComputerWaitInput object{ duration }

Wait for a specified duration.



duration: number

Duration to wait, in seconds.

maximum300



ComputerWaitToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerWaitInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { duration }

Wait for a specified duration.



duration: number

Duration to wait, in seconds.

maximum300

name: "wait"

toolset\_name: "computer"



ComputerZoomConfig object{ defer\_loading, enabled }

`zoom`'s config overrides.

defer\_loading: optional boolean or null

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional boolean or null

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ComputerZoomInput object{ region }

Take a screenshot of a rectangular region. Region coordinates are in the
full-screenshot space (not physical display pixels). The crop is scaled up to
fill the image budget so fine details become legible.



region: array of number

(x0, y0, x1, y1): The region to capture.

minItems4

maxItems4



ComputerZoomToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerZoomInput](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { region }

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

Container object{ id, expires\_at, skills }

Information about the container used in the request (for the code execution tool)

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



ContainerSkill object{ type, skill\_id, version }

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

ContainerUploadBlock object{ type: "container\_upload", file\_id }

Response model for a file uploaded to the container.



type: "container\_upload"

defaultcontainer\_upload

file\_id: string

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

ContentBlock = [TextBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ThinkingBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [RedactedThinkingBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or 9 more

One of the following:



TextBlock object{ type: "text", citations, text }



ThinkingBlock object{ type: "thinking", signature, thinking }



type: "thinking"

defaultthinking



signature: string

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

thinking: string

The text of Claude's thinking process for this block.



RedactedThinkingBlock object{ type: "redacted\_thinking", data }



type: "redacted\_thinking"

defaultredacted\_thinking



data: string

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



ToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



ServerToolUseBlock object{ type: "server\_tool\_use", id, caller, 2 more }



WebSearchToolResultBlock object{ type: "web\_search\_tool\_result", caller, content, tool\_use\_id }



WebFetchToolResultBlock object{ type: "web\_fetch\_tool\_result", caller, content, tool\_use\_id }



CodeExecutionToolResultBlock object{ type: "code\_execution\_tool\_result", content, tool\_use\_id }



type: "code\_execution\_tool\_result"

defaultcode\_execution\_tool\_result



content: [CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



BashCodeExecutionToolResultBlock object{ type: "bash\_code\_execution\_tool\_result", content, tool\_use\_id }



TextEditorCodeExecutionToolResultBlock object{ type: "text\_editor\_code\_execution\_tool\_result", content, tool\_use\_id }



ToolSearchToolResultBlock object{ type: "tool\_search\_tool\_result", content, tool\_use\_id }



ContainerUploadBlock object{ type: "container\_upload", file\_id }

Response model for a file uploaded to the container.



type: "container\_upload"

defaultcontainer\_upload

file\_id: string



ContentBlockParam = [TextBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ImageBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [DocumentBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or 13 more

One of the following:



TextBlockParam object{ type: "text", text, cache\_control, citations }



ImageBlockParam object{ type: "image", source, cache\_control, transformations }



DocumentBlockParam object{ type: "document", source, cache\_control, 3 more }



SearchResultBlockParam object{ type: "search\_result", content, source, 3 more }



ThinkingBlockParam object{ type: "thinking", signature, thinking }

type: "thinking"



signature: string

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

thinking: string

The `thinking` text of this block as returned by the API.



RedactedThinkingBlockParam object{ type: "redacted\_thinking", data }

type: "redacted\_thinking"

data: string

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



ToolUseBlockParam object{ type: "tool\_use", id, input, 4 more }



ToolResultBlockParam object{ type: "tool\_result", tool\_use\_id, cache\_control, 3 more }



ServerToolUseBlockParam object{ type: "server\_tool\_use", id, input, 3 more }



WebSearchToolResultBlockParam object{ type: "web\_search\_tool\_result", content, tool\_use\_id, 2 more }



WebFetchToolResultBlockParam object{ type: "web\_fetch\_tool\_result", content, tool\_use\_id, 2 more }



CodeExecutionToolResultBlockParam object{ type: "code\_execution\_tool\_result", content, tool\_use\_id, cache\_control }

type: "code\_execution\_tool\_result"



content: [CodeExecutionToolResultBlockParamContent](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

BashCodeExecutionToolResultBlockParam object{ type: "bash\_code\_execution\_tool\_result", content, tool\_use\_id, cache\_control }



TextEditorCodeExecutionToolResultBlockParam object{ type: "text\_editor\_code\_execution\_tool\_result", content, tool\_use\_id, cache\_control }



ToolSearchToolResultBlockParam object{ type: "tool\_search\_tool\_result", content, tool\_use\_id, cache\_control }



ContainerUploadBlockParam object{ type: "container\_upload", file\_id, cache\_control }

A content block that represents a file to be uploaded to the container
Files uploaded via this block will be available in the container's input directory.

type: "container\_upload"

file\_id: string



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

type: "text"



text: string

minLength1



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

citations: optional array of [TextCitationParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or null

One of the following:



CitationCharLocationParam object{ type: "char\_location", cited\_text, document\_index, 3 more }

type: "char\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string or null

minLength1

maxLength500

end\_char\_index: number



start\_char\_index: number

minimum0



CitationPageLocationParam object{ type: "page\_location", cited\_text, document\_index, 3 more }

type: "page\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string or null

minLength1

maxLength500

end\_page\_number: number



start\_page\_number: number

minimum1



CitationContentBlockLocationParam object{ type: "content\_block\_location", cited\_text, document\_index, 3 more }

type: "content\_block\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0



document\_title: string or null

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

CitationWebSearchResultLocationParam object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }

type: "web\_search\_result\_location"

cited\_text: string

encrypted\_index: string



title: string or null

minLength1

maxLength512



url: string

minLength1



CitationSearchResultLocationParam object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }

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

title: string or null



ImageBlockParam object{ type: "image", source, cache\_control, transformations }

type: "image"



source: [Base64ImageSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [URLImageSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [FileImageSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



Base64ImageSource object{ type: "base64", data, media\_type }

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

URLImageSource object{ type: "url", url }

type: "url"

url: string



FileImageSource object{ type: "file", file\_id }

type: "file"

file\_id: string



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

transformations: optional [ImageTransformationsParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { oversized\_image } or null

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



oversized\_image: optional "downsize" or "error"

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

"downsize"

"error"



ContentBlockSourceContent = [TextBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ImageBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



TextBlockParam object{ type: "text", text, cache\_control, citations }

type: "text"



text: string

minLength1



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

citations: optional array of [TextCitationParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or null

One of the following:



CitationCharLocationParam object{ type: "char\_location", cited\_text, document\_index, 3 more }

type: "char\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string or null

minLength1

maxLength500

end\_char\_index: number



start\_char\_index: number

minimum0



CitationPageLocationParam object{ type: "page\_location", cited\_text, document\_index, 3 more }

type: "page\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string or null

minLength1

maxLength500

end\_page\_number: number



start\_page\_number: number

minimum1



CitationContentBlockLocationParam object{ type: "content\_block\_location", cited\_text, document\_index, 3 more }

type: "content\_block\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0



document\_title: string or null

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

CitationWebSearchResultLocationParam object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }

type: "web\_search\_result\_location"

cited\_text: string

encrypted\_index: string



title: string or null

minLength1

maxLength512



url: string

minLength1



CitationSearchResultLocationParam object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }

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

title: string or null



ImageBlockParam object{ type: "image", source, cache\_control, transformations }

type: "image"



source: [Base64ImageSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [URLImageSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [FileImageSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



Base64ImageSource object{ type: "base64", data, media\_type }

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

URLImageSource object{ type: "url", url }

type: "url"

url: string



FileImageSource object{ type: "file", file\_id }

type: "file"

file\_id: string



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

transformations: optional [ImageTransformationsParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { oversized\_image } or null

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



oversized\_image: optional "downsize" or "error"

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

"downsize"

"error"



Diagnostics object{ cache\_miss\_reason }

Request-level diagnostics: why the prompt cache could not fully reuse
the prefix of the request named by `diagnostics.previous_message_id`.



cache\_miss\_reason: [CacheMissReason](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or null

Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed.

One of the following:



CacheMissModelChanged object{ type: "model\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `model` or `speed` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: "model\_changed"

defaultmodel\_changed

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



CacheMissSystemChanged object{ type: "system\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `system` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: "system\_changed"

defaultsystem\_changed

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



CacheMissToolsChanged object{ type: "tools\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `tools` differ from the previous request's, for example because tools were added, removed, or reordered.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: "tools\_changed"

defaulttools\_changed

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



CacheMissMessagesChanged object{ type: "messages\_changed", cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `messages` differ from the previous request's in an earlier entry, instead of only having entries appended. The `model`, `system`, and `tools` match.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: "messages\_changed"

defaultmessages\_changed

cache\_missed\_input\_tokens: number

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



CacheMissPreviousMessageNotFound object{ type: "previous\_message\_not\_found" }

A `cache_miss_reason` for when the API doesn't have a stored record of the request that `diagnostics.previous_message_id` references.

This doesn't mean that this request changed.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: "previous\_message\_not\_found"

defaultprevious\_message\_not\_found



CacheMissUnavailable object{ type: "unavailable" }

A `cache_miss_reason` for when the API can't give a diagnosis. The request itself was processed normally.

This includes a request whose `model`, `system`, and `tools` match the previous request's but whose other prompt-affecting parameters, such as `thinking` or `tool_choice`, differ.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: "unavailable"

defaultunavailable



DiagnosticsParam object{ previous\_message\_id }

Request-level diagnostics. Currently carries the previous response
id for prompt-cache divergence reporting.



previous\_message\_id: optional string or null

The `id` (`msg_...`) from this client's previous /v1/messages response. The server compares that request's prompt fingerprint against this one and returns `diagnostics.cache_miss_reason` when the prompt-cache prefix could not be reused. Pass `null` on the first turn to opt in without a prior message to compare.

maxLength256



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



DocumentBlock object{ type: "document", citations, source, title }



type: "document"

defaultdocument



citations: [CitationsConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { enabled } or null

Citation configuration for the document



enabled: boolean

defaultfalse



source: [Base64PDFSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [PlainTextSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



Base64PDFSource object{ type: "base64", data, media\_type }

type: "base64"



data: string

formatbyte

media\_type: "application/pdf"



PlainTextSource object{ type: "text", data, media\_type }

type: "text"

data: string

media\_type: "text/plain"

title: string or null

The title of the document



DocumentBlockParam object{ type: "document", source, cache\_control, 3 more }

type: "document"



source: [Base64PDFSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [PlainTextSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ContentBlockSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or 2 more

One of the following:



Base64PDFSource object{ type: "base64", data, media\_type }

type: "base64"



data: string

formatbyte

media\_type: "application/pdf"



PlainTextSource object{ type: "text", data, media\_type }

type: "text"

data: string

media\_type: "text/plain"



ContentBlockSource object{ type: "content", content }

type: "content"



content: string or array of [ContentBlockSourceContent](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

string



ContentBlockSourceContent = array of [ContentBlockSourceContent](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



TextBlockParam object{ type: "text", text, cache\_control, citations }



ImageBlockParam object{ type: "image", source, cache\_control, transformations }



URLPDFSource object{ type: "url", url }

type: "url"

url: string



FileDocumentSource object{ type: "file", file\_id }

type: "file"

file\_id: string



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

citations: optional [CitationsConfigParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { enabled } or null

enabled: optional boolean



context: optional string or null

minLength1



title: optional string or null

minLength1

maxLength500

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

FileDocumentSource object{ type: "file", file\_id }

type: "file"

file\_id: string



FileImageSource object{ type: "file", file\_id }

type: "file"

file\_id: string



ImageBlockParam object{ type: "image", source, cache\_control, transformations }

type: "image"



source: [Base64ImageSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [URLImageSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [FileImageSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



Base64ImageSource object{ type: "base64", data, media\_type }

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

URLImageSource object{ type: "url", url }

type: "url"

url: string



FileImageSource object{ type: "file", file\_id }

type: "file"

file\_id: string



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

transformations: optional [ImageTransformationsParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { oversized\_image } or null

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



oversized\_image: optional "downsize" or "error"

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

"downsize"

"error"



ImageTransformationsParam object{ oversized\_image }

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



oversized\_image: optional "downsize" or "error"

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

"downsize"

"error"



InputJSONDelta object{ type: "input\_json\_delta", partial\_json }



type: "input\_json\_delta"

defaultinput\_json\_delta

partial\_json: string



JSONOutputFormat object{ type: "json\_schema", schema }

type: "json\_schema"

schema: map[unknown]

The JSON schema of the format



MemoryTool20250818 object{ type: "memory\_20250818", name, allowed\_callers, 4 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

Message object{ type: "message", id, container, 8 more }



type: "message"

Object type.

For Messages, this is always `"message"`.

defaultmessage



id: string

Unique object identifier.

The format and length of IDs may change over time.



container: [Container](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { id, expires\_at, skills } or null

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.

id: string

Identifier for the container used in this request



expires\_at: string

The time at which the container will expire.

formatdate-time



skills: array of [ContainerSkill](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type, skill\_id, version } or null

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

content: array of [ContentBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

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

TextBlock object{ type: "text", citations, text }



ThinkingBlock object{ type: "thinking", signature, thinking }



type: "thinking"

defaultthinking



signature: string

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

thinking: string

The text of Claude's thinking process for this block.



RedactedThinkingBlock object{ type: "redacted\_thinking", data }



type: "redacted\_thinking"

defaultredacted\_thinking



data: string

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



ToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



ServerToolUseBlock object{ type: "server\_tool\_use", id, caller, 2 more }



WebSearchToolResultBlock object{ type: "web\_search\_tool\_result", caller, content, tool\_use\_id }



WebFetchToolResultBlock object{ type: "web\_fetch\_tool\_result", caller, content, tool\_use\_id }



CodeExecutionToolResultBlock object{ type: "code\_execution\_tool\_result", content, tool\_use\_id }



type: "code\_execution\_tool\_result"

defaultcode\_execution\_tool\_result



content: [CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



BashCodeExecutionToolResultBlock object{ type: "bash\_code\_execution\_tool\_result", content, tool\_use\_id }



TextEditorCodeExecutionToolResultBlock object{ type: "text\_editor\_code\_execution\_tool\_result", content, tool\_use\_id }



ToolSearchToolResultBlock object{ type: "tool\_search\_tool\_result", content, tool\_use\_id }



ContainerUploadBlock object{ type: "container\_upload", file\_id }

Response model for a file uploaded to the container.



type: "container\_upload"

defaultcontainer\_upload

file\_id: string



diagnostics: [Diagnostics](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { cache\_miss\_reason } or null

Request-level diagnostics. `null` when the request did not supply `diagnostics`, or when it did and no prompt-cache divergence was detected.



cache\_miss\_reason: [CacheMissReason](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or null

Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed.

One of the following:



model: [Model](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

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

string



role: "assistant"

Conversational role of the generated message.

This will always be `"assistant"`.

defaultassistant



stop\_details: [RefusalStopDetails](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "refusal", category, explanation } or null

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.



type: "refusal"

defaultrefusal



category: "cyber" or "bio" or "frontier\_llm" or 2 more or null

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

explanation: string or null

Human-readable explanation of the refusal.

This text is not guaranteed to be stable. `null` when no explanation is available for the category.



stop\_reason: [StopReason](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or null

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

"refusal"

"model\_context\_window\_exceeded"



stop\_sequence: string or null

Which custom stop sequence was generated, if any.

This value will be a non-null string if one of your custom stop sequences was generated.



usage: [Usage](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { cache\_creation, cache\_creation\_input\_tokens, cache\_read\_input\_tokens, 7 more }

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



MessageCountTokensTool = [Tool](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ToolBash20250124](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [CodeExecutionTool20250522](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or 18 more

One of the following:



Tool object{ type, input\_schema, name, 7 more }



ToolBash20250124 object{ type: "bash\_20250124", name, allowed\_callers, 4 more }



CodeExecutionTool20250522 object{ type: "code\_execution\_20250522", name, allowed\_callers, 3 more }



CodeExecutionTool20250825 object{ type: "code\_execution\_20250825", name, allowed\_callers, 3 more }



CodeExecutionTool20260120 object{ type: "code\_execution\_20260120", name, allowed\_callers, 3 more }

Code execution tool with REPL state persistence (daemon mode + gVisor checkpoint).



CodeExecutionTool20260521 object{ type: "code\_execution\_20260521", name, allowed\_callers, 3 more }

Code execution tool with REPL state persistence.



BrowserToolset20260801 object{ type: "browser\_toolset\_20260801", cache\_control, configs }

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.



MemoryTool20250818 object{ type: "memory\_20250818", name, allowed\_callers, 4 more }



ComputerToolset20260801 object{ type: "computer\_toolset\_20260801", cache\_control, configs }

The computer toolset: a single `tools[]` entry (carrying no
`name`) that declares the computer tool family. The model is
served the family's tool with any members disabled via `configs`
removed from its schema. Every member is enabled by default, zoom
included. The single-tool options `display_number` and
`enable_zoom` are not fields of a toolset entry — it carries only
`type`, `configs`, and `cache_control`; zoom is controlled
via `configs.zoom.enabled`.



ToolTextEditor20250124 object{ type: "text\_editor\_20250124", name, allowed\_callers, 4 more }



ToolTextEditor20250429 object{ type: "text\_editor\_20250429", name, allowed\_callers, 4 more }



ToolTextEditor20250728 object{ type: "text\_editor\_20250728", name, allowed\_callers, 5 more }



WebSearchTool20250305 object{ type: "web\_search\_20250305", name, allowed\_callers, 7 more }



WebFetchTool20250910 object{ type: "web\_fetch\_20250910", name, allowed\_callers, 9 more }



WebSearchTool20260209 object{ type: "web\_search\_20260209", name, allowed\_callers, 7 more }



WebFetchTool20260209 object{ type: "web\_fetch\_20260209", name, allowed\_callers, 9 more }



WebFetchTool20260309 object{ type: "web\_fetch\_20260309", name, allowed\_callers, 10 more }

Web fetch tool with use\_cache parameter for bypassing cached content.



WebSearchTool20260318 object{ type: "web\_search\_20260318", name, allowed\_callers, 8 more }



WebFetchTool20260318 object{ type: "web\_fetch\_20260318", name, allowed\_callers, 11 more }



ToolSearchToolBm25\_20251119 object{ type, name, allowed\_callers, 3 more }



ToolSearchToolRegex20251119 object{ type, name, allowed\_callers, 3 more }



MessageCreateParamsContainer = [ContainerParams](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or string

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

MessageDeltaUsage object{ cache\_creation\_input\_tokens, cache\_read\_input\_tokens, input\_tokens, 3 more }



cache\_creation\_input\_tokens: number or null

The cumulative number of input tokens used to create the cache entry.

minimum0



cache\_read\_input\_tokens: number or null

The cumulative number of input tokens read from the cache.

minimum0



input\_tokens: number or null

The cumulative number of input tokens which were used.

minimum0

output\_tokens: number

The cumulative number of output tokens which were used.



output\_tokens\_details: [OutputTokensDetails](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { thinking\_tokens } or null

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

default0

minimum0



server\_tool\_use: [ServerToolUsage](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { web\_fetch\_requests, web\_search\_requests } or null

The number of server tool requests.



web\_fetch\_requests: number

The number of web fetch tool requests.

default0

minimum0



web\_search\_requests: number

The number of web search tool requests.

default0

minimum0



MessageParam object{ content, role }



content: string or array of [ContentBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

string



array of [ContentBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



TextBlockParam object{ type: "text", text, cache\_control, citations }



ImageBlockParam object{ type: "image", source, cache\_control, transformations }



DocumentBlockParam object{ type: "document", source, cache\_control, 3 more }



SearchResultBlockParam object{ type: "search\_result", content, source, 3 more }



ThinkingBlockParam object{ type: "thinking", signature, thinking }

type: "thinking"



signature: string

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

thinking: string

The `thinking` text of this block as returned by the API.



RedactedThinkingBlockParam object{ type: "redacted\_thinking", data }

type: "redacted\_thinking"

data: string

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



ToolUseBlockParam object{ type: "tool\_use", id, input, 4 more }



ToolResultBlockParam object{ type: "tool\_result", tool\_use\_id, cache\_control, 3 more }



ServerToolUseBlockParam object{ type: "server\_tool\_use", id, input, 3 more }



WebSearchToolResultBlockParam object{ type: "web\_search\_tool\_result", content, tool\_use\_id, 2 more }



WebFetchToolResultBlockParam object{ type: "web\_fetch\_tool\_result", content, tool\_use\_id, 2 more }



CodeExecutionToolResultBlockParam object{ type: "code\_execution\_tool\_result", content, tool\_use\_id, cache\_control }

type: "code\_execution\_tool\_result"



content: [CodeExecutionToolResultBlockParamContent](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

BashCodeExecutionToolResultBlockParam object{ type: "bash\_code\_execution\_tool\_result", content, tool\_use\_id, cache\_control }



TextEditorCodeExecutionToolResultBlockParam object{ type: "text\_editor\_code\_execution\_tool\_result", content, tool\_use\_id, cache\_control }



ToolSearchToolResultBlockParam object{ type: "tool\_search\_tool\_result", content, tool\_use\_id, cache\_control }



ContainerUploadBlockParam object{ type: "container\_upload", file\_id, cache\_control }

A content block that represents a file to be uploaded to the container
Files uploaded via this block will be available in the container's input directory.

type: "container\_upload"

file\_id: string



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

role: "user" or "assistant" or "system"

One of the following:

"user"

"assistant"

"system"



MessageTokensCount object{ input\_tokens }

input\_tokens: number

The total number of tokens across the provided list of messages, system prompt, and tools.



Metadata object{ user\_id }



user\_id: optional string or null

An external identifier for the user who is associated with the request.

This should be a uuid, hash value, or other opaque identifier. Anthropic may use this id to help detect abuse. Do not include any identifying information such as name, email address, or phone number.

maxLength512



Model = "claude-haiku-5-5" or "claude-sonnet-5-5" or "claude-fable-5-1" or 17 more or string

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

string



OutputConfig object{ effort, format }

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

OutputTokensDetails object{ thinking\_tokens }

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

PlainTextSource object{ type: "text", data, media\_type }

type: "text"

data: string

media\_type: "text/plain"



RawContentBlockDelta = [TextDelta](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [InputJSONDelta](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [CitationsDelta](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or 2 more

One of the following:



TextDelta object{ type: "text\_delta", text }



type: "text\_delta"

defaulttext\_delta

text: string



InputJSONDelta object{ type: "input\_json\_delta", partial\_json }



type: "input\_json\_delta"

defaultinput\_json\_delta

partial\_json: string



CitationsDelta object{ type: "citations\_delta", citation }



ThinkingDelta object{ type: "thinking\_delta", thinking }



type: "thinking\_delta"

defaultthinking\_delta

thinking: string

The incremental `thinking` text for this content block. Concatenate the `thinking` values of successive `thinking_delta` events to assemble the block's full `thinking` value.



SignatureDelta object{ type: "signature\_delta", signature }



type: "signature\_delta"

defaultsignature\_delta

signature: string

The `signature` for this thinking block: an opaque value used to verify that the block was generated by Claude when it is passed back to the API. Delivered in a `signature_delta` event just before the block's `content_block_stop` event.



RawContentBlockDeltaEvent object{ type: "content\_block\_delta", delta, index }



type: "content\_block\_delta"

defaultcontent\_block\_delta



delta: [RawContentBlockDelta](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



TextDelta object{ type: "text\_delta", text }



type: "text\_delta"

defaulttext\_delta

text: string



InputJSONDelta object{ type: "input\_json\_delta", partial\_json }



type: "input\_json\_delta"

defaultinput\_json\_delta

partial\_json: string



CitationsDelta object{ type: "citations\_delta", citation }



ThinkingDelta object{ type: "thinking\_delta", thinking }



type: "thinking\_delta"

defaultthinking\_delta

thinking: string

The incremental `thinking` text for this content block. Concatenate the `thinking` values of successive `thinking_delta` events to assemble the block's full `thinking` value.



SignatureDelta object{ type: "signature\_delta", signature }



type: "signature\_delta"

defaultsignature\_delta

signature: string

The `signature` for this thinking block: an opaque value used to verify that the block was generated by Claude when it is passed back to the API. Delivered in a `signature_delta` event just before the block's `content_block_stop` event.

index: number



RawContentBlockStartEvent object{ type: "content\_block\_start", content\_block, index }



type: "content\_block\_start"

defaultcontent\_block\_start



content\_block: [TextBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ThinkingBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [RedactedThinkingBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or 9 more

One of the following:



TextBlock object{ type: "text", citations, text }



ThinkingBlock object{ type: "thinking", signature, thinking }



type: "thinking"

defaultthinking



signature: string

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

thinking: string

The text of Claude's thinking process for this block.



RedactedThinkingBlock object{ type: "redacted\_thinking", data }



type: "redacted\_thinking"

defaultredacted\_thinking



data: string

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



ToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



ServerToolUseBlock object{ type: "server\_tool\_use", id, caller, 2 more }



WebSearchToolResultBlock object{ type: "web\_search\_tool\_result", caller, content, tool\_use\_id }



WebFetchToolResultBlock object{ type: "web\_fetch\_tool\_result", caller, content, tool\_use\_id }



CodeExecutionToolResultBlock object{ type: "code\_execution\_tool\_result", content, tool\_use\_id }



type: "code\_execution\_tool\_result"

defaultcode\_execution\_tool\_result



content: [CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



BashCodeExecutionToolResultBlock object{ type: "bash\_code\_execution\_tool\_result", content, tool\_use\_id }



TextEditorCodeExecutionToolResultBlock object{ type: "text\_editor\_code\_execution\_tool\_result", content, tool\_use\_id }



ToolSearchToolResultBlock object{ type: "tool\_search\_tool\_result", content, tool\_use\_id }



ContainerUploadBlock object{ type: "container\_upload", file\_id }

Response model for a file uploaded to the container.



type: "container\_upload"

defaultcontainer\_upload

file\_id: string

index: number



RawContentBlockStopEvent object{ type: "content\_block\_stop", index }



type: "content\_block\_stop"

defaultcontent\_block\_stop

index: number



RawMessageDeltaEvent object{ type: "message\_delta", delta, usage }



type: "message\_delta"

defaultmessage\_delta



delta: object{ container, stop\_details, stop\_reason, stop\_sequence }



container: [Container](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { id, expires\_at, skills } or null

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.

id: string

Identifier for the container used in this request



expires\_at: string

The time at which the container will expire.

formatdate-time



skills: array of [ContainerSkill](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type, skill\_id, version } or null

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

stop\_details: [RefusalStopDetails](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "refusal", category, explanation } or null

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.



type: "refusal"

defaultrefusal



category: "cyber" or "bio" or "frontier\_llm" or 2 more or null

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

explanation: string or null

Human-readable explanation of the refusal.

This text is not guaranteed to be stable. `null` when no explanation is available for the category.



stop\_reason: [StopReason](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or null

One of the following:

"end\_turn"

"max\_tokens"

"stop\_sequence"

"tool\_use"

"pause\_turn"

"refusal"

"model\_context\_window\_exceeded"

stop\_sequence: string or null



usage: [MessageDeltaUsage](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { cache\_creation\_input\_tokens, cache\_read\_input\_tokens, input\_tokens, 3 more }

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



RawMessageStartEvent object{ type: "message\_start", message }



type: "message\_start"

defaultmessage\_start



message: [Message](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "message", id, container, 8 more }



type: "message"

Object type.

For Messages, this is always `"message"`.

defaultmessage



id: string

Unique object identifier.

The format and length of IDs may change over time.



container: [Container](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { id, expires\_at, skills } or null

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.

id: string

Identifier for the container used in this request



expires\_at: string

The time at which the container will expire.

formatdate-time



skills: array of [ContainerSkill](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type, skill\_id, version } or null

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

content: array of [ContentBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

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

TextBlock object{ type: "text", citations, text }



ThinkingBlock object{ type: "thinking", signature, thinking }



type: "thinking"

defaultthinking



signature: string

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

thinking: string

The text of Claude's thinking process for this block.



RedactedThinkingBlock object{ type: "redacted\_thinking", data }



type: "redacted\_thinking"

defaultredacted\_thinking



data: string

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



ToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



ServerToolUseBlock object{ type: "server\_tool\_use", id, caller, 2 more }



WebSearchToolResultBlock object{ type: "web\_search\_tool\_result", caller, content, tool\_use\_id }



WebFetchToolResultBlock object{ type: "web\_fetch\_tool\_result", caller, content, tool\_use\_id }



CodeExecutionToolResultBlock object{ type: "code\_execution\_tool\_result", content, tool\_use\_id }



type: "code\_execution\_tool\_result"

defaultcode\_execution\_tool\_result



content: [CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



BashCodeExecutionToolResultBlock object{ type: "bash\_code\_execution\_tool\_result", content, tool\_use\_id }



TextEditorCodeExecutionToolResultBlock object{ type: "text\_editor\_code\_execution\_tool\_result", content, tool\_use\_id }



ToolSearchToolResultBlock object{ type: "tool\_search\_tool\_result", content, tool\_use\_id }



ContainerUploadBlock object{ type: "container\_upload", file\_id }

Response model for a file uploaded to the container.



type: "container\_upload"

defaultcontainer\_upload

file\_id: string



diagnostics: [Diagnostics](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { cache\_miss\_reason } or null

Request-level diagnostics. `null` when the request did not supply `diagnostics`, or when it did and no prompt-cache divergence was detected.



cache\_miss\_reason: [CacheMissReason](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or null

Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed.

One of the following:



model: [Model](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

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

string



role: "assistant"

Conversational role of the generated message.

This will always be `"assistant"`.

defaultassistant



stop\_details: [RefusalStopDetails](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "refusal", category, explanation } or null

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.



type: "refusal"

defaultrefusal



category: "cyber" or "bio" or "frontier\_llm" or 2 more or null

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

explanation: string or null

Human-readable explanation of the refusal.

This text is not guaranteed to be stable. `null` when no explanation is available for the category.



stop\_reason: [StopReason](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or null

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

"refusal"

"model\_context\_window\_exceeded"



stop\_sequence: string or null

Which custom stop sequence was generated, if any.

This value will be a non-null string if one of your custom stop sequences was generated.



usage: [Usage](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { cache\_creation, cache\_creation\_input\_tokens, cache\_read\_input\_tokens, 7 more }

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



RawMessageStopEvent object{ type: "message\_stop" }



type: "message\_stop"

defaultmessage\_stop



RawMessageStreamEvent = [RawMessageStartEvent](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [RawMessageDeltaEvent](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [RawMessageStopEvent](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or 3 more

One of the following:



RawMessageStartEvent object{ type: "message\_start", message }



type: "message\_start"

defaultmessage\_start



message: [Message](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "message", id, container, 8 more }



RawMessageDeltaEvent object{ type: "message\_delta", delta, usage }



RawMessageStopEvent object{ type: "message\_stop" }



type: "message\_stop"

defaultmessage\_stop



RawContentBlockStartEvent object{ type: "content\_block\_start", content\_block, index }



RawContentBlockDeltaEvent object{ type: "content\_block\_delta", delta, index }



type: "content\_block\_delta"

defaultcontent\_block\_delta



delta: [RawContentBlockDelta](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

index: number



RawContentBlockStopEvent object{ type: "content\_block\_stop", index }



type: "content\_block\_stop"

defaultcontent\_block\_stop

index: number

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

RedactedThinkingBlockParam object{ type: "redacted\_thinking", data }

type: "redacted\_thinking"

data: string

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



RefusalStopDetails object{ type: "refusal", category, explanation }

Structured information about a refusal.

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

SearchResultBlockParam object{ type: "search\_result", content, source, 3 more }

type: "search\_result"



content: array of [TextBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "text", text, cache\_control, citations }

type: "text"



text: string

minLength1



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

citations: optional array of [TextCitationParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or null

One of the following:



CitationCharLocationParam object{ type: "char\_location", cited\_text, document\_index, 3 more }

type: "char\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string or null

minLength1

maxLength500

end\_char\_index: number



start\_char\_index: number

minimum0



CitationPageLocationParam object{ type: "page\_location", cited\_text, document\_index, 3 more }

type: "page\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string or null

minLength1

maxLength500

end\_page\_number: number



start\_page\_number: number

minimum1



CitationContentBlockLocationParam object{ type: "content\_block\_location", cited\_text, document\_index, 3 more }

type: "content\_block\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0



document\_title: string or null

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

CitationWebSearchResultLocationParam object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }

type: "web\_search\_result\_location"

cited\_text: string

encrypted\_index: string



title: string or null

minLength1

maxLength512



url: string

minLength1



CitationSearchResultLocationParam object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }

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

title: string or null

source: string

title: string



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

citations: optional [CitationsConfigParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { enabled }

enabled: optional boolean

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

ServerToolUsage object{ web\_fetch\_requests, web\_search\_requests }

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

ServerToolUseBlock object{ type: "server\_tool\_use", id, caller, 2 more }



type: "server\_tool\_use"

defaultserver\_tool\_use



id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



caller: [DirectCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

default{"type":"direct"}

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: map[unknown]



name: "web\_search" or "web\_fetch" or "code\_execution" or 4 more

One of the following:

"web\_search"

"web\_fetch"

"code\_execution"

"bash\_code\_execution"

"text\_editor\_code\_execution"

"tool\_search\_tool\_regex"

"tool\_search\_tool\_bm25"



ServerToolUseBlockParam object{ type: "server\_tool\_use", id, input, 3 more }

type: "server\_tool\_use"



id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: map[unknown]



name: "web\_search" or "web\_fetch" or "code\_execution" or 4 more

One of the following:

"web\_search"

"web\_fetch"

"code\_execution"

"bash\_code\_execution"

"text\_editor\_code\_execution"

"tool\_search\_tool\_regex"

"tool\_search\_tool\_bm25"



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

caller: optional [DirectCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



SignatureDelta object{ type: "signature\_delta", signature }



type: "signature\_delta"

defaultsignature\_delta

signature: string

The `signature` for this thinking block: an opaque value used to verify that the block was generated by Claude when it is passed back to the API. Delivered in a `signature_delta` event just before the block's `content_block_stop` event.



SkillParams object{ type, skill\_id, version }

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

StopReason = "end\_turn" or "max\_tokens" or "stop\_sequence" or 4 more

One of the following:

"end\_turn"

"max\_tokens"

"stop\_sequence"

"tool\_use"

"pause\_turn"

"refusal"

"model\_context\_window\_exceeded"



TextBlock object{ type: "text", citations, text }



type: "text"

defaulttext



citations: array of [TextCitation](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or null

Citations supporting the text block.

The type of citation returned will depend on the type of document being cited. Citing a PDF results in `page_location`, plain text results in `char_location`, and content document results in `content_block_location`.

One of the following:



CitationCharLocation object{ type: "char\_location", cited\_text, document\_index, 4 more }



type: "char\_location"

defaultchar\_location

cited\_text: string



document\_index: number

minimum0

document\_title: string or null

end\_char\_index: number

file\_id: string or null



start\_char\_index: number

minimum0



CitationPageLocation object{ type: "page\_location", cited\_text, document\_index, 4 more }



type: "page\_location"

defaultpage\_location

cited\_text: string



document\_index: number

minimum0

document\_title: string or null

end\_page\_number: number

file\_id: string or null



start\_page\_number: number

minimum1



CitationContentBlockLocation object{ type: "content\_block\_location", cited\_text, document\_index, 4 more }



type: "content\_block\_location"

defaultcontent\_block\_location



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0

document\_title: string or null



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

file\_id: string or null



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0



CitationsWebSearchResultLocation object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }



type: "web\_search\_result\_location"

defaultweb\_search\_result\_location

cited\_text: string

encrypted\_index: string



title: string or null

maxLength512

url: string



CitationsSearchResultLocation object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }



type: "search\_result\_location"

defaultsearch\_result\_location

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

title: string or null

text: string



TextBlockParam object{ type: "text", text, cache\_control, citations }

type: "text"



text: string

minLength1



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

citations: optional array of [TextCitationParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or null

One of the following:



CitationCharLocationParam object{ type: "char\_location", cited\_text, document\_index, 3 more }

type: "char\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string or null

minLength1

maxLength500

end\_char\_index: number



start\_char\_index: number

minimum0



CitationPageLocationParam object{ type: "page\_location", cited\_text, document\_index, 3 more }

type: "page\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string or null

minLength1

maxLength500

end\_page\_number: number



start\_page\_number: number

minimum1



CitationContentBlockLocationParam object{ type: "content\_block\_location", cited\_text, document\_index, 3 more }

type: "content\_block\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0



document\_title: string or null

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

CitationWebSearchResultLocationParam object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }

type: "web\_search\_result\_location"

cited\_text: string

encrypted\_index: string



title: string or null

minLength1

maxLength512



url: string

minLength1



CitationSearchResultLocationParam object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }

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

title: string or null



TextCitation = [CitationCharLocation](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [CitationPageLocation](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [CitationContentBlockLocation](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or 2 more

One of the following:



CitationCharLocation object{ type: "char\_location", cited\_text, document\_index, 4 more }



type: "char\_location"

defaultchar\_location

cited\_text: string



document\_index: number

minimum0

document\_title: string or null

end\_char\_index: number

file\_id: string or null



start\_char\_index: number

minimum0



CitationPageLocation object{ type: "page\_location", cited\_text, document\_index, 4 more }



type: "page\_location"

defaultpage\_location

cited\_text: string



document\_index: number

minimum0

document\_title: string or null

end\_page\_number: number

file\_id: string or null



start\_page\_number: number

minimum1



CitationContentBlockLocation object{ type: "content\_block\_location", cited\_text, document\_index, 4 more }



type: "content\_block\_location"

defaultcontent\_block\_location



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0

document\_title: string or null



end\_block\_index: number

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

file\_id: string or null



start\_block\_index: number

0-based index of the first cited block in the source's `content` array.

minimum0



CitationsWebSearchResultLocation object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }



type: "web\_search\_result\_location"

defaultweb\_search\_result\_location

cited\_text: string

encrypted\_index: string



title: string or null

maxLength512

url: string



CitationsSearchResultLocation object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }



type: "search\_result\_location"

defaultsearch\_result\_location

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

title: string or null



TextCitationParam = [CitationCharLocationParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [CitationPageLocationParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [CitationContentBlockLocationParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or 2 more

One of the following:



CitationCharLocationParam object{ type: "char\_location", cited\_text, document\_index, 3 more }

type: "char\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string or null

minLength1

maxLength500

end\_char\_index: number



start\_char\_index: number

minimum0



CitationPageLocationParam object{ type: "page\_location", cited\_text, document\_index, 3 more }

type: "page\_location"

cited\_text: string



document\_index: number

minimum0



document\_title: string or null

minLength1

maxLength500

end\_page\_number: number



start\_page\_number: number

minimum1



CitationContentBlockLocationParam object{ type: "content\_block\_location", cited\_text, document\_index, 3 more }

type: "content\_block\_location"



cited\_text: string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: number

minimum0



document\_title: string or null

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

CitationWebSearchResultLocationParam object{ type: "web\_search\_result\_location", cited\_text, encrypted\_index, 2 more }

type: "web\_search\_result\_location"

cited\_text: string

encrypted\_index: string



title: string or null

minLength1

maxLength512



url: string

minLength1



CitationSearchResultLocationParam object{ type: "search\_result\_location", cited\_text, end\_block\_index, 4 more }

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

title: string or null



TextDelta object{ type: "text\_delta", text }



type: "text\_delta"

defaulttext\_delta

text: string



TextEditorCodeExecutionCreateResultBlock object{ type: "text\_editor\_code\_execution\_create\_result", is\_file\_update }



type: "text\_editor\_code\_execution\_create\_result"

defaulttext\_editor\_code\_execution\_create\_result

is\_file\_update: boolean



TextEditorCodeExecutionCreateResultBlockParam object{ type: "text\_editor\_code\_execution\_create\_result", is\_file\_update }

type: "text\_editor\_code\_execution\_create\_result"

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

TextEditorCodeExecutionStrReplaceResultBlockParam object{ type: "text\_editor\_code\_execution\_str\_replace\_result", lines, new\_lines, 3 more }

type: "text\_editor\_code\_execution\_str\_replace\_result"

lines: optional array of string or null

new\_lines: optional number or null

new\_start: optional number or null

old\_lines: optional number or null

old\_start: optional number or null



TextEditorCodeExecutionToolResultBlock object{ type: "text\_editor\_code\_execution\_tool\_result", content, tool\_use\_id }



type: "text\_editor\_code\_execution\_tool\_result"

defaulttext\_editor\_code\_execution\_tool\_result



content: [TextEditorCodeExecutionToolResultError](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [TextEditorCodeExecutionViewResultBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [TextEditorCodeExecutionCreateResultBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [TextEditorCodeExecutionStrReplaceResultBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



TextEditorCodeExecutionToolResultError object{ type: "text\_editor\_code\_execution\_tool\_result\_error", error\_code, error\_message }



type: "text\_editor\_code\_execution\_tool\_result\_error"

defaulttext\_editor\_code\_execution\_tool\_result\_error



error\_code: [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"file\_not\_found"

error\_message: string or null



TextEditorCodeExecutionViewResultBlock object{ type: "text\_editor\_code\_execution\_view\_result", content, file\_type, 3 more }



type: "text\_editor\_code\_execution\_view\_result"

defaulttext\_editor\_code\_execution\_view\_result

content: string



file\_type: "text" or "image" or "pdf"

One of the following:

"text"

"image"

"pdf"

num\_lines: number or null

start\_line: number or null

total\_lines: number or null



TextEditorCodeExecutionCreateResultBlock object{ type: "text\_editor\_code\_execution\_create\_result", is\_file\_update }



type: "text\_editor\_code\_execution\_create\_result"

defaulttext\_editor\_code\_execution\_create\_result

is\_file\_update: boolean



TextEditorCodeExecutionStrReplaceResultBlock object{ type: "text\_editor\_code\_execution\_str\_replace\_result", lines, new\_lines, 3 more }



type: "text\_editor\_code\_execution\_str\_replace\_result"

defaulttext\_editor\_code\_execution\_str\_replace\_result

lines: array of string or null

new\_lines: number or null

new\_start: number or null

old\_lines: number or null

old\_start: number or null



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



TextEditorCodeExecutionToolResultBlockParam object{ type: "text\_editor\_code\_execution\_tool\_result", content, tool\_use\_id, cache\_control }

type: "text\_editor\_code\_execution\_tool\_result"



content: [TextEditorCodeExecutionToolResultErrorParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [TextEditorCodeExecutionViewResultBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [TextEditorCodeExecutionCreateResultBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [TextEditorCodeExecutionStrReplaceResultBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



TextEditorCodeExecutionToolResultErrorParam object{ type: "text\_editor\_code\_execution\_tool\_result\_error", error\_code, error\_message }

type: "text\_editor\_code\_execution\_tool\_result\_error"



error\_code: [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"file\_not\_found"

error\_message: optional string or null



TextEditorCodeExecutionViewResultBlockParam object{ type: "text\_editor\_code\_execution\_view\_result", content, file\_type, 3 more }

type: "text\_editor\_code\_execution\_view\_result"

content: string



file\_type: "text" or "image" or "pdf"

One of the following:

"text"

"image"

"pdf"

num\_lines: optional number or null

start\_line: optional number or null

total\_lines: optional number or null



TextEditorCodeExecutionCreateResultBlockParam object{ type: "text\_editor\_code\_execution\_create\_result", is\_file\_update }

type: "text\_editor\_code\_execution\_create\_result"

is\_file\_update: boolean



TextEditorCodeExecutionStrReplaceResultBlockParam object{ type: "text\_editor\_code\_execution\_str\_replace\_result", lines, new\_lines, 3 more }

type: "text\_editor\_code\_execution\_str\_replace\_result"

lines: optional array of string or null

new\_lines: optional number or null

new\_start: optional number or null

old\_lines: optional number or null

old\_start: optional number or null



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

TextEditorCodeExecutionToolResultErrorCode = "invalid\_tool\_input" or "unavailable" or "too\_many\_requests" or 2 more

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"file\_not\_found"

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

ThinkingBlockParam object{ type: "thinking", signature, thinking }

type: "thinking"



signature: string

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

thinking: string

The `thinking` text of this block as returned by the API.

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

ThinkingConfigBetweenTools object{ type: "between\_tools" }

type: "between\_tools"



ThinkingConfigDisabled object{ type: "disabled" }

type: "disabled"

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

ThinkingConfigParam = [ThinkingConfigEnabled](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ThinkingConfigDisabled](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ThinkingConfigBetweenTools](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ThinkingConfigAdaptive](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Configuration for Claude's thinking.

With `{"type": "adaptive"}`, Claude decides when and how much to think. With `{"type": "enabled"}` (manual extended thinking), you set a `budget_tokens` of at least 1,024. Thinking tokens count toward your `max_tokens` limit.

Which `type` values are accepted, and what happens when you omit `thinking`, depend on the model. See [thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) for each model's behavior.

One of the following:



ThinkingConfigEnabled object{ type: "enabled", budget\_tokens, display }

type: "enabled"



budget\_tokens: number

Determines how many tokens Claude can use for its internal reasoning process. Larger budgets can enable more thorough analysis for complex problems, improving response quality.

Must be ≥1024 and less than `max_tokens`.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

minimum1024



display: optional "summarized" or "omitted" or null

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

"summarized"

"omitted"



ThinkingConfigDisabled object{ type: "disabled" }

type: "disabled"



ThinkingConfigBetweenTools object{ type: "between\_tools" }

type: "between\_tools"



ThinkingConfigAdaptive object{ type: "adaptive", display }

type: "adaptive"



display: optional "summarized" or "omitted" or null

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

"summarized"

"omitted"



ThinkingDelta object{ type: "thinking\_delta", thinking }



type: "thinking\_delta"

defaultthinking\_delta

thinking: string

The incremental `thinking` text for this content block. Concatenate the `thinking` values of successive `thinking_delta` events to assemble the block's full `thinking` value.



Tool object{ type, input\_schema, name, 7 more }

type: optional "custom" or null



input\_schema: object{ type: "object", properties, required }

[JSON schema](https://json-schema.org/draft/2020-12) for this tool's input.

This defines the shape of the `input` that your tool accepts and that the model will produce.

type: "object"

properties: optional map[unknown] or null

required: optional array of string or null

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

eager\_input\_streaming: optional boolean or null

Enable eager input streaming for this tool. When true, tool input parameters will be streamed incrementally as they are generated, and types will be inferred on-the-fly rather than buffering the full JSON output. When false, streaming is disabled for this tool even if the fine-grained-tool-streaming beta is active. When null (default), uses the default behavior based on beta headers.

input\_examples: optional array of map[unknown]

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



ToolBash20250124 object{ type: "bash\_20250124", name, allowed\_callers, 4 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

ToolChoice = [ToolChoiceAuto](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ToolChoiceAny](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ToolChoiceTool](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ToolChoiceNone](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

How the model should use the provided tools. The model can use a specific tool, any available tool, decide by itself, or not use tools at all.

One of the following:



ToolChoiceAuto object{ type: "auto", disable\_parallel\_tool\_use }

The model will automatically decide whether to use tools.

type: "auto"



disable\_parallel\_tool\_use: optional boolean

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output at most one tool use.



ToolChoiceAny object{ type: "any", disable\_parallel\_tool\_use }

The model will use any available tools.

type: "any"



disable\_parallel\_tool\_use: optional boolean

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



ToolChoiceTool object{ type: "tool", name, disable\_parallel\_tool\_use }

The model will use the specified tool with `tool_choice.name`.

type: "tool"

name: string

The name of the tool to use.



disable\_parallel\_tool\_use: optional boolean

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



ToolChoiceNone object{ type: "none" }

The model will not be allowed to use tools.

type: "none"



ToolChoiceAny object{ type: "any", disable\_parallel\_tool\_use }

The model will use any available tools.

type: "any"



disable\_parallel\_tool\_use: optional boolean

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



ToolChoiceAuto object{ type: "auto", disable\_parallel\_tool\_use }

The model will automatically decide whether to use tools.

type: "auto"



disable\_parallel\_tool\_use: optional boolean

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output at most one tool use.



ToolChoiceNone object{ type: "none" }

The model will not be allowed to use tools.

type: "none"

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

ToolReferenceBlock object{ type: "tool\_reference", tool\_name }



type: "tool\_reference"

defaulttool\_reference



tool\_name: string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$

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

ToolResultBlockParam object{ type: "tool\_result", tool\_use\_id, cache\_control, 3 more }

type: "tool\_result"



tool\_use\_id: string

pattern^[a-zA-Z0-9\_-]+$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

content: optional string or array of [TextBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ImageBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [SearchResultBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or 3 more

One of the following:

string



array of [TextBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ImageBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [SearchResultBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or 3 more

One of the following:



TextBlockParam object{ type: "text", text, cache\_control, citations }



ImageBlockParam object{ type: "image", source, cache\_control, transformations }



SearchResultBlockParam object{ type: "search\_result", content, source, 3 more }



DocumentBlockParam object{ type: "document", source, cache\_control, 3 more }



ToolReferenceBlockParam object{ type: "tool\_reference", tool\_name, cache\_control }

Tool reference block that can be included in tool\_result content.

type: "tool\_reference"



tool\_name: string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

BrowserStateBlockParam object{ type: "browser\_state", tabs, cache\_control, state\_changes }

The caller's browser state after a browser toolset member call —
the full inventory of open tabs, which tab is active, and any side
effects (tabs opened, download state changes) the call produced.

At most one per `tool_result`, only on a non-error result answering a
browser toolset member `tool_use`. The server renders the
model-visible text from it; the model never sees the raw fields.

is\_error: optional boolean



toolset\_name: optional string or null

For a toolset member tool\_result, the toolset family of the paired tool\_use.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



ToolSearchToolBm25\_20251119 object{ type, name, allowed\_callers, 3 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

ToolSearchToolRegex20251119 object{ type, name, allowed\_callers, 3 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

ToolSearchToolResultBlock object{ type: "tool\_search\_tool\_result", content, tool\_use\_id }



type: "tool\_search\_tool\_result"

defaulttool\_search\_tool\_result



content: [ToolSearchToolResultError](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ToolSearchToolSearchResultBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



ToolSearchToolResultError object{ type: "tool\_search\_tool\_result\_error", error\_code, error\_message }



type: "tool\_search\_tool\_result\_error"

defaulttool\_search\_tool\_result\_error



error\_code: [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

error\_message: string or null



ToolSearchToolSearchResultBlock object{ type: "tool\_search\_tool\_search\_result", tool\_references }



type: "tool\_search\_tool\_search\_result"

defaulttool\_search\_tool\_search\_result



tool\_references: array of [ToolReferenceBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "tool\_reference", tool\_name }



type: "tool\_reference"

defaulttool\_reference



tool\_name: string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ToolSearchToolResultBlockParam object{ type: "tool\_search\_tool\_result", content, tool\_use\_id, cache\_control }

type: "tool\_search\_tool\_result"



content: [ToolSearchToolResultErrorParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ToolSearchToolSearchResultBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



ToolSearchToolResultErrorParam object{ type: "tool\_search\_tool\_result\_error", error\_code, error\_message }

type: "tool\_search\_tool\_result\_error"



error\_code: [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

error\_message: optional string or null



ToolSearchToolSearchResultBlockParam object{ type: "tool\_search\_tool\_search\_result", tool\_references }



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

ToolSearchToolResultErrorCode = "invalid\_tool\_input" or "unavailable" or "too\_many\_requests" or "execution\_time\_exceeded"

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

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

ToolSearchToolSearchResultBlockParam object{ type: "tool\_search\_tool\_search\_result", tool\_references }

type: "tool\_search\_tool\_search\_result"



tool\_references: array of [ToolReferenceBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "tool\_reference", tool\_name, cache\_control }

type: "tool\_reference"



tool\_name: string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

ToolTextEditor20250124 object{ type: "text\_editor\_20250124", name, allowed\_callers, 4 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

ToolTextEditor20250429 object{ type: "text\_editor\_20250429", name, allowed\_callers, 4 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

ToolTextEditor20250728 object{ type: "text\_editor\_20250728", name, allowed\_callers, 5 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

max\_characters: optional number or null

Maximum number of characters to display when viewing a file. If not specified, defaults to displaying the full file.

minimum1

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



ToolUnion = [Tool](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ToolBash20250124](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [CodeExecutionTool20250522](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or 18 more

One of the following:



Tool object{ type, input\_schema, name, 7 more }



ToolBash20250124 object{ type: "bash\_20250124", name, allowed\_callers, 4 more }



CodeExecutionTool20250522 object{ type: "code\_execution\_20250522", name, allowed\_callers, 3 more }



CodeExecutionTool20250825 object{ type: "code\_execution\_20250825", name, allowed\_callers, 3 more }



CodeExecutionTool20260120 object{ type: "code\_execution\_20260120", name, allowed\_callers, 3 more }

Code execution tool with REPL state persistence (daemon mode + gVisor checkpoint).



CodeExecutionTool20260521 object{ type: "code\_execution\_20260521", name, allowed\_callers, 3 more }

Code execution tool with REPL state persistence.



BrowserToolset20260801 object{ type: "browser\_toolset\_20260801", cache\_control, configs }

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.



MemoryTool20250818 object{ type: "memory\_20250818", name, allowed\_callers, 4 more }



ComputerToolset20260801 object{ type: "computer\_toolset\_20260801", cache\_control, configs }

The computer toolset: a single `tools[]` entry (carrying no
`name`) that declares the computer tool family. The model is
served the family's tool with any members disabled via `configs`
removed from its schema. Every member is enabled by default, zoom
included. The single-tool options `display_number` and
`enable_zoom` are not fields of a toolset entry — it carries only
`type`, `configs`, and `cache_control`; zoom is controlled
via `configs.zoom.enabled`.



ToolTextEditor20250124 object{ type: "text\_editor\_20250124", name, allowed\_callers, 4 more }



ToolTextEditor20250429 object{ type: "text\_editor\_20250429", name, allowed\_callers, 4 more }



ToolTextEditor20250728 object{ type: "text\_editor\_20250728", name, allowed\_callers, 5 more }



WebSearchTool20250305 object{ type: "web\_search\_20250305", name, allowed\_callers, 7 more }



WebFetchTool20250910 object{ type: "web\_fetch\_20250910", name, allowed\_callers, 9 more }



WebSearchTool20260209 object{ type: "web\_search\_20260209", name, allowed\_callers, 7 more }



WebFetchTool20260209 object{ type: "web\_fetch\_20260209", name, allowed\_callers, 9 more }



WebFetchTool20260309 object{ type: "web\_fetch\_20260309", name, allowed\_callers, 10 more }

Web fetch tool with use\_cache parameter for bypassing cached content.



WebSearchTool20260318 object{ type: "web\_search\_20260318", name, allowed\_callers, 8 more }



WebFetchTool20260318 object{ type: "web\_fetch\_20260318", name, allowed\_callers, 11 more }



ToolSearchToolBm25\_20251119 object{ type, name, allowed\_callers, 3 more }



ToolSearchToolRegex20251119 object{ type, name, allowed\_callers, 3 more }



ToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



type: "tool\_use"

defaulttool\_use



id: string

pattern^[a-zA-Z0-9\_-]+$



caller: [DirectCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

default{"type":"direct"}

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: map[unknown]



name: string

minLength1



toolset\_name: optional string or null

For a toolset member tool\_use, the toolset family.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



ToolUseBlockParam object{ type: "tool\_use", id, input, 4 more }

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

cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

caller: optional [DirectCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



toolset\_name: optional string or null

For a toolset member tool\_use, the toolset family this member belongs to.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



ToolUseCaller = [DirectCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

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

ToolsetToolUseBlock = [BrowserToolUseBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ComputerToolUseBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ToolUseBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



BrowserToolUseBlock = [BrowserNavigateToolUseBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [BrowserListTabsToolUseBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [BrowserNewTabToolUseBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or 28 more

One of the following:



ComputerToolUseBlock = [ComputerKeyToolUseBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ComputerHoldKeyToolUseBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ComputerTypeToolUseBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or 14 more

One of the following:



ToolUseBlock object{ type: "tool\_use", id, caller, 3 more }



URLImageSource object{ type: "url", url }

type: "url"

url: string



URLPDFSource object{ type: "url", url }

type: "url"

url: string



Usage object{ cache\_creation, cache\_creation\_input\_tokens, cache\_read\_input\_tokens, 7 more }



cache\_creation: [CacheCreation](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { ephemeral\_1h\_input\_tokens, ephemeral\_5m\_input\_tokens } or null

Breakdown of cached tokens by TTL



ephemeral\_1h\_input\_tokens: number

The number of input tokens used to create the 1 hour cache entry.

default0

minimum0



ephemeral\_5m\_input\_tokens: number

The number of input tokens used to create the 5 minute cache entry.

default0

minimum0



cache\_creation\_input\_tokens: number or null

The number of input tokens used to create the cache entry.

minimum0



cache\_read\_input\_tokens: number or null

The number of input tokens read from the cache.

minimum0

inference\_geo: string or null

The geographic region where inference was performed for this request.



input\_tokens: number

The number of input tokens which were used.

minimum0



output\_tokens: number

The number of output tokens which were used.

minimum0



output\_tokens\_details: [OutputTokensDetails](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { thinking\_tokens } or null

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

default0

minimum0



server\_tool\_use: [ServerToolUsage](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { web\_fetch\_requests, web\_search\_requests } or null

The number of server tool requests.



web\_fetch\_requests: number

The number of web fetch tool requests.

default0

minimum0



web\_search\_requests: number

The number of web search tool requests.

default0

minimum0



service\_tier: "standard" or "priority" or "batch" or null

If the request used the priority, standard, or batch tier.

One of the following:

"standard"

"priority"

"batch"



speed: "standard" or "fast" or null

The inference speed mode used for this request.

One of the following:

"standard"

"fast"



UserLocation object{ type: "approximate", city, country, 2 more }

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

WebFetchBlock object{ type: "web\_fetch\_result", content, retrieved\_at, url }



type: "web\_fetch\_result"

defaultweb\_fetch\_result



content: [DocumentBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "document", citations, source, title }



type: "document"

defaultdocument



citations: [CitationsConfig](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { enabled } or null

Citation configuration for the document



enabled: boolean

defaultfalse



source: [Base64PDFSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [PlainTextSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



Base64PDFSource object{ type: "base64", data, media\_type }

type: "base64"



data: string

formatbyte

media\_type: "application/pdf"



PlainTextSource object{ type: "text", data, media\_type }

type: "text"

data: string

media\_type: "text/plain"

title: string or null

The title of the document

retrieved\_at: string or null

ISO 8601 timestamp when the content was retrieved

url: string

Fetched content URL



WebFetchBlockParam object{ type: "web\_fetch\_result", content, url, retrieved\_at }

type: "web\_fetch\_result"



content: [DocumentBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "document", source, cache\_control, 3 more }

type: "document"



source: [Base64PDFSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [PlainTextSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ContentBlockSource](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or 2 more

One of the following:



Base64PDFSource object{ type: "base64", data, media\_type }

type: "base64"



data: string

formatbyte

media\_type: "application/pdf"



PlainTextSource object{ type: "text", data, media\_type }

type: "text"

data: string

media\_type: "text/plain"



ContentBlockSource object{ type: "content", content }

type: "content"



content: string or array of [ContentBlockSourceContent](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

string



ContentBlockSourceContent = array of [ContentBlockSourceContent](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



TextBlockParam object{ type: "text", text, cache\_control, citations }



ImageBlockParam object{ type: "image", source, cache\_control, transformations }



URLPDFSource object{ type: "url", url }

type: "url"

url: string



FileDocumentSource object{ type: "file", file\_id }

type: "file"

file\_id: string



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

citations: optional [CitationsConfigParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { enabled } or null

enabled: optional boolean



context: optional string or null

minLength1



title: optional string or null

minLength1

maxLength500

url: string

Fetched content URL

retrieved\_at: optional string or null

ISO 8601 timestamp when the content was retrieved



WebFetchTool20250910 object{ type: "web\_fetch\_20250910", name, allowed\_callers, 9 more }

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

allowed\_domains: optional array of string or null

List of domains to allow fetching from

blocked\_domains: optional array of string or null

List of domains to block fetching from



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

citations: optional [CitationsConfigParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { enabled } or null

Citations configuration for fetched documents. Citations are disabled by default.

enabled: optional boolean

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_content\_tokens: optional number or null

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



max\_uses: optional number or null

Maximum number of times the tool can be used in the API request.

minimum1

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



url\_sources: optional [WebFetchURLSources](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { client\_tool\_results, server\_tool\_results, user\_input } or null

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.



WebFetchTool20260209 object{ type: "web\_fetch\_20260209", name, allowed\_callers, 9 more }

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

allowed\_domains: optional array of string or null

List of domains to allow fetching from

blocked\_domains: optional array of string or null

List of domains to block fetching from



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

citations: optional [CitationsConfigParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { enabled } or null

Citations configuration for fetched documents. Citations are disabled by default.

enabled: optional boolean

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_content\_tokens: optional number or null

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



max\_uses: optional number or null

Maximum number of times the tool can be used in the API request.

minimum1

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



url\_sources: optional [WebFetchURLSources](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { client\_tool\_results, server\_tool\_results, user\_input } or null

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.



WebFetchTool20260309 object{ type: "web\_fetch\_20260309", name, allowed\_callers, 10 more }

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

allowed\_domains: optional array of string or null

List of domains to allow fetching from

blocked\_domains: optional array of string or null

List of domains to block fetching from



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

citations: optional [CitationsConfigParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { enabled } or null

Citations configuration for fetched documents. Citations are disabled by default.

enabled: optional boolean

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_content\_tokens: optional number or null

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



max\_uses: optional number or null

Maximum number of times the tool can be used in the API request.

minimum1

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



url\_sources: optional [WebFetchURLSources](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { client\_tool\_results, server\_tool\_results, user\_input } or null

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.

use\_cache: optional boolean

Whether to use cached content. Set to false to bypass the cache and fetch fresh content. Only set to false when the user explicitly requests fresh content or when fetching rapidly-changing sources.



WebFetchTool20260318 object{ type: "web\_fetch\_20260318", name, allowed\_callers, 11 more }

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

allowed\_domains: optional array of string or null

List of domains to allow fetching from

blocked\_domains: optional array of string or null

List of domains to block fetching from



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

citations: optional [CitationsConfigParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { enabled } or null

Citations configuration for fetched documents. Citations are disabled by default.

enabled: optional boolean

defer\_loading: optional boolean

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_content\_tokens: optional number or null

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



max\_uses: optional number or null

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

url\_sources: optional [WebFetchURLSources](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { client\_tool\_results, server\_tool\_results, user\_input } or null

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.

use\_cache: optional boolean

Whether to use cached content. Set to false to bypass the cache and fetch fresh content. Only set to false when the user explicitly requests fresh content or when fetching rapidly-changing sources.



WebFetchToolResultBlock object{ type: "web\_fetch\_tool\_result", caller, content, tool\_use\_id }



type: "web\_fetch\_tool\_result"

defaultweb\_fetch\_tool\_result



caller: [DirectCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

default{"type":"direct"}

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



content: [WebFetchToolResultErrorBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [WebFetchBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



WebFetchToolResultErrorBlock object{ type: "web\_fetch\_tool\_result\_error", error\_code }



type: "web\_fetch\_tool\_result\_error"

defaultweb\_fetch\_tool\_result\_error



error\_code: [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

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

WebFetchBlock object{ type: "web\_fetch\_result", content, retrieved\_at, url }



type: "web\_fetch\_result"

defaultweb\_fetch\_result



content: [DocumentBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "document", citations, source, title }

retrieved\_at: string or null

ISO 8601 timestamp when the content was retrieved

url: string

Fetched content URL



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



WebFetchToolResultBlockParam object{ type: "web\_fetch\_tool\_result", content, tool\_use\_id, 2 more }

type: "web\_fetch\_tool\_result"



content: [WebFetchToolResultErrorBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [WebFetchBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



WebFetchToolResultErrorBlockParam object{ type: "web\_fetch\_tool\_result\_error", error\_code }

type: "web\_fetch\_tool\_result\_error"



error\_code: [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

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

WebFetchBlockParam object{ type: "web\_fetch\_result", content, url, retrieved\_at }

type: "web\_fetch\_result"



content: [DocumentBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "document", source, cache\_control, 3 more }

url: string

Fetched content URL

retrieved\_at: optional string or null

ISO 8601 timestamp when the content was retrieved



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

caller: optional [DirectCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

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

WebFetchToolResultErrorCode = "invalid\_tool\_input" or "url\_too\_long" or "url\_not\_allowed" or 7 more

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

WebFetchURLSourceAll object{ type: "all" }

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

type: "all"



WebFetchURLSourceExcept object{ type: "except", tools }

The tool filter variant under which every result but the named
tools' contributes.

type: "except"



tools: array of [WebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "tool\_reference", name }

type: "tool\_reference"

name: string



WebFetchURLSourceNone object{ type: "none" }

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

type: "none"



WebFetchURLSourceOnly object{ type: "only", tools }

The tool filter variant under which only the named tools' results
contribute.

type: "only"



tools: array of [WebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "tool\_reference", name }

type: "tool\_reference"

name: string



WebFetchURLSourceToolReference object{ type: "tool\_reference", name }

One entry of a tool filter's `tools`: it must name a tool declared
in this request's `tools[]`.

type: "tool\_reference"

name: string



WebFetchURLSources object{ client\_tool\_results, server\_tool\_results, user\_input }

Which sources contribute to the set of URLs web fetch may fetch.

Each key is a tagged variant: `user_input` is `all` or `none`; the
two tool filters are `all`, `none`, `only` (only the named tools'
results) or `except` (every result but the named tools'). A named tool
must be declared in this request's `tools[]`.



client\_tool\_results: optional [WebFetchURLSourceAll](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [WebFetchURLSourceNone](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [WebFetchURLSourceOnly](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [WebFetchURLSourceExcept](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which client tools' results contribute fetchable URLs: "all", "none", or an only or except list of client tool names from tools[].

One of the following:



WebFetchURLSourceAll object{ type: "all" }

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

type: "all"



WebFetchURLSourceNone object{ type: "none" }

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

type: "none"



WebFetchURLSourceOnly object{ type: "only", tools }

The tool filter variant under which only the named tools' results
contribute.

type: "only"



tools: array of [WebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "tool\_reference", name }

type: "tool\_reference"

name: string



WebFetchURLSourceExcept object{ type: "except", tools }

The tool filter variant under which every result but the named
tools' contributes.

type: "except"



tools: array of [WebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "tool\_reference", name }

type: "tool\_reference"

name: string



server\_tool\_results: optional [WebFetchURLSourceAll](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [WebFetchURLSourceNone](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [WebFetchURLSourceOnly](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [WebFetchURLSourceExcept](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Which server tools' results contribute fetchable URLs: "all", "none", or an only or except list of server tool names from tools[]; only web\_search and web\_fetch results ever contribute.

One of the following:



WebFetchURLSourceAll object{ type: "all" }

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

type: "all"



WebFetchURLSourceNone object{ type: "none" }

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

type: "none"



WebFetchURLSourceOnly object{ type: "only", tools }

The tool filter variant under which only the named tools' results
contribute.

type: "only"



tools: array of [WebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "tool\_reference", name }

type: "tool\_reference"

name: string



WebFetchURLSourceExcept object{ type: "except", tools }

The tool filter variant under which every result but the named
tools' contributes.

type: "except"



tools: array of [WebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "tool\_reference", name }

type: "tool\_reference"

name: string



user\_input: optional [WebFetchURLSourceAll](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [WebFetchURLSourceNone](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

Whether URLs in user messages are fetchable: "all" or "none".

One of the following:



WebFetchURLSourceAll object{ type: "all" }

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

type: "all"



WebFetchURLSourceNone object{ type: "none" }

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

type: "none"



WebSearchResultBlock object{ type: "web\_search\_result", encrypted\_content, page\_age, 2 more }



type: "web\_search\_result"

defaultweb\_search\_result

encrypted\_content: string

page\_age: string or null

title: string

url: string



WebSearchResultBlockParam object{ type: "web\_search\_result", encrypted\_content, title, 2 more }

type: "web\_search\_result"

encrypted\_content: string

title: string

url: string

page\_age: optional string or null



WebSearchTool20250305 object{ type: "web\_search\_20250305", name, allowed\_callers, 7 more }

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

allowed\_domains: optional array of string or null

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

blocked\_domains: optional array of string or null

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

max\_uses: optional number or null

Maximum number of times the tool can be used in the API request.

minimum1

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



user\_location: optional [UserLocation](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "approximate", city, country, 2 more } or null

Parameters for the user's location. Used to provide more relevant search results.

type: "approximate"



city: optional string or null

The city of the user.

minLength1

maxLength255



country: optional string or null

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



region: optional string or null

The region of the user.

minLength1

maxLength255



timezone: optional string or null

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



WebSearchTool20260209 object{ type: "web\_search\_20260209", name, allowed\_callers, 7 more }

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

allowed\_domains: optional array of string or null

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

blocked\_domains: optional array of string or null

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

max\_uses: optional number or null

Maximum number of times the tool can be used in the API request.

minimum1

strict: optional boolean

When true, guarantees schema validation on tool names and inputs



user\_location: optional [UserLocation](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "approximate", city, country, 2 more } or null

Parameters for the user's location. Used to provide more relevant search results.

type: "approximate"



city: optional string or null

The city of the user.

minLength1

maxLength255



country: optional string or null

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



region: optional string or null

The region of the user.

minLength1

maxLength255



timezone: optional string or null

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



WebSearchTool20260318 object{ type: "web\_search\_20260318", name, allowed\_callers, 8 more }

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

allowed\_domains: optional array of string or null

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

blocked\_domains: optional array of string or null

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

max\_uses: optional number or null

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

user\_location: optional [UserLocation](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "approximate", city, country, 2 more } or null

Parameters for the user's location. Used to provide more relevant search results.

type: "approximate"



city: optional string or null

The city of the user.

minLength1

maxLength255



country: optional string or null

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



region: optional string or null

The region of the user.

minLength1

maxLength255



timezone: optional string or null

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



WebSearchToolRequestError object{ type: "web\_search\_tool\_result\_error", error\_code }

type: "web\_search\_tool\_result\_error"



error\_code: [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"max\_uses\_exceeded"

"too\_many\_requests"

"query\_too\_long"

"request\_too\_large"



WebSearchToolResultBlock object{ type: "web\_search\_tool\_result", caller, content, tool\_use\_id }



type: "web\_search\_tool\_result"

defaultweb\_search\_tool\_result



caller: [DirectCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

default{"type":"direct"}

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



content: [WebSearchToolResultBlockContent](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



WebSearchToolResultBlockContent = [WebSearchToolResultError](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or array of [WebSearchResultBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



WebSearchToolResultError object{ type: "web\_search\_tool\_result\_error", error\_code }



type: "web\_search\_tool\_result\_error"

defaultweb\_search\_tool\_result\_error



error\_code: [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"max\_uses\_exceeded"

"too\_many\_requests"

"query\_too\_long"

"request\_too\_large"



array of [WebSearchResultBlock](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "web\_search\_result", encrypted\_content, page\_age, 2 more }



type: "web\_search\_result"

defaultweb\_search\_result

encrypted\_content: string

page\_age: string or null

title: string

url: string



WebSearchToolResultBlockParam object{ type: "web\_search\_tool\_result", content, tool\_use\_id, 2 more }

type: "web\_search\_tool\_result"



content: [WebSearchToolResultBlockParamContent](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



tool\_use\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "ephemeral", ttl } or null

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

caller: optional [DirectCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



DirectCaller object{ type: "direct" }

Tool invocation directly from the model.

type: "direct"



ServerToolCaller object{ type: "code\_execution\_20250825", tool\_id }

Tool invocation generated by a server-side tool.

type: "code\_execution\_20250825"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ServerToolCaller20260120 object{ type: "code\_execution\_20260120", tool\_id }

type: "code\_execution\_20260120"



tool\_id: string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



WebSearchToolResultBlockParamContent = array of [WebSearchResultBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) or [WebSearchToolRequestError](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:



WebSearchToolResultBlockItem = array of [WebSearchResultBlockParam](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "web\_search\_result", encrypted\_content, title, 2 more }

type: "web\_search\_result"

encrypted\_content: string

title: string

url: string

page\_age: optional string or null



WebSearchToolRequestError object{ type: "web\_search\_tool\_result\_error", error\_code }

type: "web\_search\_tool\_result\_error"



error\_code: [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"max\_uses\_exceeded"

"too\_many\_requests"

"query\_too\_long"

"request\_too\_large"



WebSearchToolResultError object{ type: "web\_search\_tool\_result\_error", error\_code }



type: "web\_search\_tool\_result\_error"

defaultweb\_search\_tool\_result\_error



error\_code: [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"max\_uses\_exceeded"

"too\_many\_requests"

"query\_too\_long"

"request\_too\_large"



WebSearchToolResultErrorCode = "invalid\_tool\_input" or "unavailable" or "max\_uses\_exceeded" or 3 more

One of the following:

"invalid\_tool\_input"

"unavailable"

"max\_uses\_exceeded"

"too\_many\_requests"

"query\_too\_long"

"request\_too\_large"

#### Messages[Batches](https://platform.claude.com/docs/en/api/http/messages/batches?version=2023-06-01)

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

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fmessages+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
