# Messages

API versionAPI version: 2023-06-01

LanguageLanguage: Ruby

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/ruby/messages).

##### Endpoints

##### [Create a Message](https://platform.claude.com/docs/en/api/ruby/messages/create?version=2023-06-01)

messages.create(\*\*kwargs) -> [Message](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

POST/v1/messages

Send a structured list of input messages with text and/or image content, and the model will generate the next message in the conversation.

##### [Count tokens in a Message](https://platform.claude.com/docs/en/api/ruby/messages/count_tokens?version=2023-06-01)

messages.count\_tokens(\*\*kwargs) -> [MessageTokensCount](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

POST/v1/messages/count\_tokens

Count the number of tokens in a Message.

##### Models



class Base64ImageSource { type: :base64, data, media\_type }

type: :base64



data: String

formatbyte



media\_type: :"image/jpeg" | :"image/png" | :"image/gif" | :"image/webp"

One of the following:

:"image/jpeg"

:"image/png"

:"image/gif"

:"image/webp"



class Base64PDFSource { type: :base64, data, media\_type }

type: :base64



data: String

formatbyte

media\_type: :"application/pdf"



class BashCodeExecutionOutputBlock { type: :bash\_code\_execution\_output, file\_id }

type: :bash\_code\_execution\_output

file\_id: String



class BashCodeExecutionOutputBlockParam { type: :bash\_code\_execution\_output, file\_id }

type: :bash\_code\_execution\_output

file\_id: String



class BashCodeExecutionResultBlock { type: :bash\_code\_execution\_result, content, return\_code, 2 more }

type: :bash\_code\_execution\_result



content: Array[[BashCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :bash\_code\_execution\_output, file\_id }]

type: :bash\_code\_execution\_output

file\_id: String

return\_code: Integer

stderr: String

stdout: String



class BashCodeExecutionResultBlockParam { type: :bash\_code\_execution\_result, content, return\_code, 2 more }

type: :bash\_code\_execution\_result



content: Array[[BashCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :bash\_code\_execution\_output, file\_id }]

type: :bash\_code\_execution\_output

file\_id: String

return\_code: Integer

stderr: String

stdout: String



class BashCodeExecutionToolResultBlock { type: :bash\_code\_execution\_tool\_result, content, tool\_use\_id }

type: :bash\_code\_execution\_tool\_result



content: [BashCodeExecutionToolResultError](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [BashCodeExecutionResultBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class BashCodeExecutionToolResultError { type: :bash\_code\_execution\_tool\_result\_error, error\_code }

type: :bash\_code\_execution\_tool\_result\_error



error\_code: [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:unavailable

:too\_many\_requests

:execution\_time\_exceeded

:output\_file\_too\_large



class BashCodeExecutionResultBlock { type: :bash\_code\_execution\_result, content, return\_code, 2 more }

type: :bash\_code\_execution\_result



content: Array[[BashCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :bash\_code\_execution\_output, file\_id }]

type: :bash\_code\_execution\_output

file\_id: String

return\_code: Integer

stderr: String

stdout: String



tool\_use\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class BashCodeExecutionToolResultBlockParam { type: :bash\_code\_execution\_tool\_result, content, tool\_use\_id, cache\_control }

type: :bash\_code\_execution\_tool\_result



content: [BashCodeExecutionToolResultErrorParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [BashCodeExecutionResultBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class BashCodeExecutionToolResultErrorParam { type: :bash\_code\_execution\_tool\_result\_error, error\_code }

type: :bash\_code\_execution\_tool\_result\_error



error\_code: [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:unavailable

:too\_many\_requests

:execution\_time\_exceeded

:output\_file\_too\_large



class BashCodeExecutionResultBlockParam { type: :bash\_code\_execution\_result, content, return\_code, 2 more }

type: :bash\_code\_execution\_result



content: Array[[BashCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :bash\_code\_execution\_output, file\_id }]

type: :bash\_code\_execution\_output

file\_id: String

return\_code: Integer

stderr: String

stdout: String



tool\_use\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



class BashCodeExecutionToolResultError { type: :bash\_code\_execution\_tool\_result\_error, error\_code }

type: :bash\_code\_execution\_tool\_result\_error



error\_code: [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:unavailable

:too\_many\_requests

:execution\_time\_exceeded

:output\_file\_too\_large



type BashCodeExecutionToolResultErrorCode = :invalid\_tool\_input | :unavailable | :too\_many\_requests | 2 more

One of the following:

:invalid\_tool\_input

:unavailable

:too\_many\_requests

:execution\_time\_exceeded

:output\_file\_too\_large



class BashCodeExecutionToolResultErrorParam { type: :bash\_code\_execution\_tool\_result\_error, error\_code }

type: :bash\_code\_execution\_tool\_result\_error



error\_code: [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:unavailable

:too\_many\_requests

:execution\_time\_exceeded

:output\_file\_too\_large



type BrowserClickTarget = [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [BrowserRefTarget](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget { type: :coordinate, x, y\_ }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: :coordinate



x: Integer

Pixels from the left edge of the viewport.

minimum0



y\_: Integer

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget { type: :ref, ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: :ref

ref: String

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



class BrowserCloseTabConfig { defer\_loading, enabled }

`close_tab`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserCloseTabInput { tab\_id }

Close the tab with the given tab\_id.

tab\_id: String

The tab to close.



class BrowserCloseTabToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserCloseTabInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { tab\_id }

Close the tab with the given tab\_id.

tab\_id: String

The tab to close.

name: :close\_tab

toolset\_name: :browser



class BrowserCoordinateTarget { type: :coordinate, x, y\_ }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: :coordinate



x: Integer

Pixels from the left edge of the viewport.

minimum0



y\_: Integer

Pixels from the top edge of the viewport.

minimum0



class BrowserDoubleClickConfig { defer\_loading, enabled }

`double_click`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserDoubleClickInput { target, modifiers, tab\_id }

Double left-click at a viewport coordinate or on an element by reference.



target: [BrowserClickTarget](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget { type: :coordinate, x, y\_ }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: :coordinate



x: Integer

Pixels from the left edge of the viewport.

minimum0



y\_: Integer

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget { type: :ref, ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: :ref

ref: String

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: optional String | nil

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserDoubleClickToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserDoubleClickInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { target, modifiers, tab\_id }

Double left-click at a viewport coordinate or on an element by reference.

name: :double\_click

toolset\_name: :browser



class BrowserFileUploadConfig { defer\_loading, enabled }

`file_upload`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserFileUploadInput { target, document\_ids, paths, tab\_id }

Set the value of a file-input element to one or more files. The target must be an
element reference; at least one of paths or document\_ids is required.



target: [BrowserRefTarget](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ref, ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: :ref

ref: String

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



document\_ids: optional Array[String] | nil

References to files the harness has staged, for deployments where the browser executor cannot read the caller's filesystem.

minItems1



paths: optional Array[String] | nil

File paths on the browser executor's filesystem.

minItems1

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserFileUploadToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserFileUploadInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { target, document\_ids, paths, tab\_id }

Set the value of a file-input element to one or more files. The target must be an
element reference; at least one of paths or document\_ids is required.



target: [BrowserRefTarget](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ref, ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: :ref

ref: String

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



document\_ids: optional Array[String] | nil

References to files the harness has staged, for deployments where the browser executor cannot read the caller's filesystem.

minItems1



paths: optional Array[String] | nil

File paths on the browser executor's filesystem.

minItems1

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.

name: :file\_upload

toolset\_name: :browser



class BrowserFindConfig { defer\_loading, enabled }

`find`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserFindInput { query, tab\_id }

Find elements matching a natural-language description (e.g. "search bar", "add to
cart button") and return up to 20 matches with element references.

query: String

Natural-language description of the element(s) to find.

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserFindToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserFindInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { query, tab\_id }

Find elements matching a natural-language description (e.g. "search bar", "add to
cart button") and return up to 20 matches with element references.

query: String

Natural-language description of the element(s) to find.

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.

name: :find

toolset\_name: :browser



class BrowserFormInputConfig { defer\_loading, enabled }

`form_input`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserFormInputInput { target, value, tab\_id }

Set the value of a form element (input, textarea, select, checkbox). Use a
boolean for checkboxes, an option value or text for selects.



target: [BrowserRefTarget](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ref, ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: :ref

ref: String

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



value: [BrowserFormInputValue](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

The value to set.

One of the following:

String = String

Float = Float

UnionMember2 = bool

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserFormInputToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserFormInputInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { target, value, tab\_id }

Set the value of a form element (input, textarea, select, checkbox). Use a
boolean for checkboxes, an option value or text for selects.



target: [BrowserRefTarget](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ref, ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: :ref

ref: String

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



value: [BrowserFormInputValue](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

The value to set.

One of the following:

String = String

Float = Float

UnionMember2 = bool

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.

name: :form\_input

toolset\_name: :browser



type BrowserFormInputValue = String | Float | bool

One of the following:

String = String

Float = Float

UnionMember2 = bool



class BrowserGetPageTextConfig { defer\_loading, enabled }

`get_page_text`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserGetPageTextInput { tab\_id }

Return the page's visible text content as plain text, prioritizing article
content. Suited to articles, documentation, and other text-heavy pages.

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserGetPageTextToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserGetPageTextInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { tab\_id }

Return the page's visible text content as plain text, prioritizing article
content. Suited to articles, documentation, and other text-heavy pages.

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.

name: :get\_page\_text

toolset\_name: :browser



class BrowserHoldKeyConfig { defer\_loading, enabled }

`hold_key`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserHoldKeyInput { duration, text, tab\_id }

Hold a key or key chord down for a duration, then release it. Uses the same key
names and "+" chord syntax as the key action.



duration: Float

Seconds to hold the key down (maximum 30).

minimum0

maximum30

text: String

The key or chord to hold.

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserHoldKeyToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserHoldKeyInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { duration, text, tab\_id }

Hold a key or key chord down for a duration, then release it. Uses the same key
names and "+" chord syntax as the key action.



duration: Float

Seconds to hold the key down (maximum 30).

minimum0

maximum30

text: String

The key or chord to hold.

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.

name: :hold\_key

toolset\_name: :browser



class BrowserHoverConfig { defer\_loading, enabled }

`hover`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserHoverInput { target, tab\_id }

Move the cursor to a coordinate or element without clicking.



target: [BrowserClickTarget](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget { type: :coordinate, x, y\_ }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: :coordinate



x: Integer

Pixels from the left edge of the viewport.

minimum0



y\_: Integer

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget { type: :ref, ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: :ref

ref: String

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserHoverToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserHoverInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { target, tab\_id }

Move the cursor to a coordinate or element without clicking.

name: :hover

toolset\_name: :browser



class BrowserJavascriptExecConfig { defer\_loading, enabled }

`javascript_exec`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserJavascriptExecInput { text, tab\_id }

Execute JavaScript in the page context and return the value of the last
expression. The code runs with access to the DOM, `window`, and page variables.
Write the expression you want evaluated — do NOT use `return`.

text: String

JavaScript to execute in the page context.

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserJavascriptExecToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserJavascriptExecInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { text, tab\_id }

Execute JavaScript in the page context and return the value of the last
expression. The code runs with access to the DOM, `window`, and page variables.
Write the expression you want evaluated — do NOT use `return`.

text: String

JavaScript to execute in the page context.

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.

name: :javascript\_exec

toolset\_name: :browser



class BrowserKeyConfig { defer\_loading, enabled }

`key`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserKeyInput { text, repeat, tab\_id }

Press a key or key chord. Use "+" to combine modifiers with a key (e.g. "ctrl+a",
"cmd+shift+p") and space to sequence presses (e.g. "Backspace Backspace Delete").
Common names like "Return", "Tab", "Escape", "BackSpace" are supported.

text: String

The key, chord, or space-separated sequence to press.



repeat: optional Integer | nil

Number of times to repeat. Default 1.

minimum1

maximum100

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserKeyToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserKeyInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { text, repeat, tab\_id }

Press a key or key chord. Use "+" to combine modifiers with a key (e.g. "ctrl+a",
"cmd+shift+p") and space to sequence presses (e.g. "Backspace Backspace Delete").
Common names like "Return", "Tab", "Escape", "BackSpace" are supported.

text: String

The key, chord, or space-separated sequence to press.



repeat: optional Integer | nil

Number of times to repeat. Default 1.

minimum1

maximum100

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.

name: :key

toolset\_name: :browser



class BrowserLeftClickConfig { defer\_loading, enabled }

`left_click`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserLeftClickDragConfig { defer\_loading, enabled }

`left_click_drag`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserLeftClickDragInput { from, target, tab\_id }

Press at `from`, drag to `target`, release. Both must be coordinate targets.



from: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :coordinate, x, y\_ }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: :coordinate



x: Integer

Pixels from the left edge of the viewport.

minimum0



y\_: Integer

Pixels from the top edge of the viewport.

minimum0



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :coordinate, x, y\_ }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: :coordinate



x: Integer

Pixels from the left edge of the viewport.

minimum0



y\_: Integer

Pixels from the top edge of the viewport.

minimum0

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserLeftClickDragToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserLeftClickDragInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { from, target, tab\_id }

Press at `from`, drag to `target`, release. Both must be coordinate targets.

name: :left\_click\_drag

toolset\_name: :browser



class BrowserLeftClickInput { target, modifiers, tab\_id }

Left-click at a viewport coordinate or on an element by reference.



target: [BrowserClickTarget](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget { type: :coordinate, x, y\_ }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: :coordinate



x: Integer

Pixels from the left edge of the viewport.

minimum0



y\_: Integer

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget { type: :ref, ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: :ref

ref: String

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: optional String | nil

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserLeftClickToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserLeftClickInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { target, modifiers, tab\_id }

Left-click at a viewport coordinate or on an element by reference.

name: :left\_click

toolset\_name: :browser



class BrowserLeftMouseDownConfig { defer\_loading, enabled }

`left_mouse_down`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserLeftMouseDownInput { target, tab\_id }

Press and hold the left mouse button at a viewport coordinate. Pair with
left\_mouse\_up to perform a custom drag.



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :coordinate, x, y\_ }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: :coordinate



x: Integer

Pixels from the left edge of the viewport.

minimum0



y\_: Integer

Pixels from the top edge of the viewport.

minimum0

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserLeftMouseDownToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserLeftMouseDownInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { target, tab\_id }

Press and hold the left mouse button at a viewport coordinate. Pair with
left\_mouse\_up to perform a custom drag.



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :coordinate, x, y\_ }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: :coordinate



x: Integer

Pixels from the left edge of the viewport.

minimum0



y\_: Integer

Pixels from the top edge of the viewport.

minimum0

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.

name: :left\_mouse\_down

toolset\_name: :browser



class BrowserLeftMouseUpConfig { defer\_loading, enabled }

`left_mouse_up`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserLeftMouseUpInput { target, tab\_id }

Release the left mouse button at a viewport coordinate.



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :coordinate, x, y\_ }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: :coordinate



x: Integer

Pixels from the left edge of the viewport.

minimum0



y\_: Integer

Pixels from the top edge of the viewport.

minimum0

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserLeftMouseUpToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserLeftMouseUpInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { target, tab\_id }

Release the left mouse button at a viewport coordinate.



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :coordinate, x, y\_ }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: :coordinate



x: Integer

Pixels from the left edge of the viewport.

minimum0



y\_: Integer

Pixels from the top edge of the viewport.

minimum0

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.

name: :left\_mouse\_up

toolset\_name: :browser



class BrowserListTabsConfig { defer\_loading, enabled }

`list_tabs`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

class BrowserListTabsInput

List all open tabs with each tab's tab\_id, title, and URL.



class BrowserListTabsToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: [BrowserListTabsInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

List all open tabs with each tab's tab\_id, title, and URL.

name: :list\_tabs

toolset\_name: :browser



class BrowserMiddleClickConfig { defer\_loading, enabled }

`middle_click`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserMiddleClickInput { target, modifiers, tab\_id }

Middle-click at a viewport coordinate or on an element by reference.



target: [BrowserClickTarget](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget { type: :coordinate, x, y\_ }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: :coordinate



x: Integer

Pixels from the left edge of the viewport.

minimum0



y\_: Integer

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget { type: :ref, ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: :ref

ref: String

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: optional String | nil

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserMiddleClickToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserMiddleClickInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { target, modifiers, tab\_id }

Middle-click at a viewport coordinate or on an element by reference.

name: :middle\_click

toolset\_name: :browser



class BrowserMouseMoveConfig { defer\_loading, enabled }

`mouse_move`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserMouseMoveInput { target, tab\_id }

Move the pointer to a viewport coordinate without clicking.



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :coordinate, x, y\_ }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: :coordinate



x: Integer

Pixels from the left edge of the viewport.

minimum0



y\_: Integer

Pixels from the top edge of the viewport.

minimum0

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserMouseMoveToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserMouseMoveInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { target, tab\_id }

Move the pointer to a viewport coordinate without clicking.



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :coordinate, x, y\_ }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: :coordinate



x: Integer

Pixels from the left edge of the viewport.

minimum0



y\_: Integer

Pixels from the top edge of the viewport.

minimum0

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.

name: :mouse\_move

toolset\_name: :browser



class BrowserNavigateConfig { defer\_loading, enabled }

`navigate`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserNavigateInput { url, tab\_id }

Navigate to a URL, or go back/forward/reload in history. The protocol may be
omitted (defaults to https://).

url: String

The URL to navigate to, or "back" / "forward" / "reload" for history navigation.

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserNavigateToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserNavigateInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { url, tab\_id }

Navigate to a URL, or go back/forward/reload in history. The protocol may be
omitted (defaults to https://).

url: String

The URL to navigate to, or "back" / "forward" / "reload" for history navigation.

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.

name: :navigate

toolset\_name: :browser



class BrowserNewTabConfig { defer\_loading, enabled }

`new_tab`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

class BrowserNewTabInput

Open a new empty tab and return its tab\_id.



class BrowserNewTabToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: [BrowserNewTabInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Open a new empty tab and return its tab\_id.

name: :new\_tab

toolset\_name: :browser



class BrowserReadConsoleConfig { defer\_loading, enabled }

`read_console`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserReadConsoleInput { tab\_id }

Return console output (log entries, errors, warnings) accumulated since the
driver attached to the tab and since the last read, one line per entry. An empty
result does not mean no traffic for a tab that predates attach.

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserReadConsoleToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserReadConsoleInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { tab\_id }

Return console output (log entries, errors, warnings) accumulated since the
driver attached to the tab and since the last read, one line per entry. An empty
result does not mean no traffic for a tab that predates attach.

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.

name: :read\_console

toolset\_name: :browser



class BrowserReadNetworkConfig { defer\_loading, enabled }

`read_network`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserReadNetworkInput { tab\_id }

Return the network requests (method, URL, status, MIME type, timing) recorded
since the driver attached to the tab and since the last read, one line per entry.
An empty result does not mean no traffic for a tab that predates attach.

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserReadNetworkToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserReadNetworkInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { tab\_id }

Return the network requests (method, URL, status, MIME type, timing) recorded
since the driver attached to the tab and since the last read, one line per entry.
An empty result does not mean no traffic for a tab that predates attach.

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.

name: :read\_network

toolset\_name: :browser



class BrowserReadPageConfig { defer\_loading, enabled }

`read_page`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserReadPageFilter = :all | :interactive

One of the following:

:all

:interactive



class BrowserReadPageInput { depth, filter, ref, tab\_id }

Return a structured accessibility tree of the page (or the subtree rooted at
`ref`), with element references like [ref\_7] that can be used as targets on later
actions. Output is capped at 50,000 characters — narrow with `ref` or a smaller
`depth` when exceeded.



depth: optional Integer | nil

Maximum tree depth. Default 15.

minimum1



filter: optional [BrowserReadPageFilter](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | nil

Which elements to include. Omitted: every visible element. "interactive": interactive elements only. "all": additionally includes off-viewport elements.

One of the following:

:all

:interactive

ref: optional String | nil

Element reference to read a subtree from. Omit to read from the page root.

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserReadPageToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserReadPageInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { depth, filter, ref, tab\_id }

Return a structured accessibility tree of the page (or the subtree rooted at
`ref`), with element references like [ref\_7] that can be used as targets on later
actions. Output is capped at 50,000 characters — narrow with `ref` or a smaller
`depth` when exceeded.



depth: optional Integer | nil

Maximum tree depth. Default 15.

minimum1



filter: optional [BrowserReadPageFilter](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | nil

Which elements to include. Omitted: every visible element. "interactive": interactive elements only. "all": additionally includes off-viewport elements.

One of the following:

:all

:interactive

ref: optional String | nil

Element reference to read a subtree from. Omit to read from the page root.

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.

name: :read\_page

toolset\_name: :browser



class BrowserRefTarget { type: :ref, ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: :ref

ref: String

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



class BrowserRightClickConfig { defer\_loading, enabled }

`right_click`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserRightClickInput { target, modifiers, tab\_id }

Right-click at a viewport coordinate or on an element by reference.



target: [BrowserClickTarget](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget { type: :coordinate, x, y\_ }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: :coordinate



x: Integer

Pixels from the left edge of the viewport.

minimum0



y\_: Integer

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget { type: :ref, ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: :ref

ref: String

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: optional String | nil

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserRightClickToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserRightClickInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { target, modifiers, tab\_id }

Right-click at a viewport coordinate or on an element by reference.

name: :right\_click

toolset\_name: :browser



class BrowserScreenshotConfig { defer\_loading, enabled }

`screenshot`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserScreenshotInput { tab\_id }

Capture the current browser viewport.

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserScreenshotToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserScreenshotInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { tab\_id }

Capture the current browser viewport.

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.

name: :screenshot

toolset\_name: :browser



class BrowserScrollConfig { defer\_loading, enabled }

`scroll`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserScrollDirection = :up | :down | :left | :right

One of the following:

:up

:down

:left

:right



class BrowserScrollInput { scroll\_direction, target, scroll\_amount, tab\_id }

Scroll at a viewport position. `target` must be a coordinate target.



scroll\_direction: [BrowserScrollDirection](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:up

:down

:left

:right



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :coordinate, x, y\_ }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: :coordinate



x: Integer

Pixels from the left edge of the viewport.

minimum0



y\_: Integer

Pixels from the top edge of the viewport.

minimum0



scroll\_amount: optional Integer | nil

Scroll-wheel notches (1–10). Default 3.

minimum1

maximum10

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserScrollToConfig { defer\_loading, enabled }

`scroll_to`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserScrollToInput { target, tab\_id }

Scroll an element into view.



target: [BrowserRefTarget](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ref, ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: :ref

ref: String

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserScrollToToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserScrollToInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { target, tab\_id }

Scroll an element into view.



target: [BrowserRefTarget](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ref, ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: :ref

ref: String

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.

name: :scroll\_to

toolset\_name: :browser



class BrowserScrollToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserScrollInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { scroll\_direction, target, scroll\_amount, tab\_id }

Scroll at a viewport position. `target` must be a coordinate target.



scroll\_direction: [BrowserScrollDirection](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:up

:down

:left

:right



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :coordinate, x, y\_ }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: :coordinate



x: Integer

Pixels from the left edge of the viewport.

minimum0



y\_: Integer

Pixels from the top edge of the viewport.

minimum0



scroll\_amount: optional Integer | nil

Scroll-wheel notches (1–10). Default 3.

minimum1

maximum10

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.

name: :scroll

toolset\_name: :browser



class BrowserStateBlockParam { type: :browser\_state, tabs, cache\_control, state\_changes }

The caller's browser state after a browser toolset member call —
the full inventory of open tabs, which tab is active, and any side
effects (tabs opened, download state changes) the call produced.

At most one per `tool_result`, only on a non-error result answering a
browser toolset member `tool_use`. The server renders the
model-visible text from it; the model never sees the raw fields.

type: :browser\_state



tabs: Array[[BrowserStateTabEntry](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { tab\_id, title, url, active }]

All tabs open in the browser after this call — the full inventory, not a delta. May be empty. Whenever non-empty, exactly one entry carries `active: true`.

maxItems100



tab\_id: String

The caller-assigned identifier for this tab, unique within the inventory.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



title: String

The title of the page the tab is showing. May be empty.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: String

The URL of the page the tab is showing. May be empty.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$

active: optional bool

Whether this tab is the active tab after this call. Whenever `tabs` is non-empty, exactly one entry is marked `active: true`.



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



state\_changes: optional Array[[BrowserStateChange](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)] | nil

Tabs opened and download state changes during this call. "Nothing to report" is expressed by omitting the field, never by an empty list.

minItems1

maxItems200

One of the following:



class BrowserStateChangeTabOpened { type: :tab\_opened, tab\_id }

A tab this call's execution opened that remains open at its end —
the creation delta of the `tabs` inventory, not an event log.

Carries only the `tab_id`; the tab's `title` and `url` live on its
`tabs` entry, which must include the same `tab_id`. A tab opened
during a failed call gets no deferred `tab_opened`; it simply appears
in the next result's `tabs` inventory.

type: :tab\_opened



tab\_id: String

The `tab_id` of the opened tab, present in `tabs`.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateChangeDownloadStarted { type: :download\_started, download\_id, url }

A file download that started during this call.

type: :download\_started



download\_id: String

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: String

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateChangeDownloadCompleted { type: :download\_completed, download\_id, url, 2 more }

A file download that finished during this call, reported with the
same `download_id` as its `download_started` — or without a prior
`download_started`, when the download finished during the call that
started it (at most one state change per `download_id` per result).

type: :download\_completed



download\_id: String

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: String

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



path: optional String | nil

Where the executor saved the file, on the executor's filesystem. Only included when another tool in the same environment can read the file at that path.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



size\_bytes: optional Integer | nil

The completed download's size.

minimum0



class BrowserStateChangeDownloadFailed { type: :download\_failed, download\_id, url, error }

A file download that failed — or was cancelled — during this call.

type: :download\_failed



download\_id: String

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: String

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



error: optional String | nil

The failure or cancellation detail, when known.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



type BrowserStateChange = [BrowserStateChangeTabOpened](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [BrowserStateChangeDownloadStarted](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [BrowserStateChangeDownloadCompleted](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [BrowserStateChangeDownloadFailed](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class BrowserStateChangeTabOpened { type: :tab\_opened, tab\_id }

A tab this call's execution opened that remains open at its end —
the creation delta of the `tabs` inventory, not an event log.

Carries only the `tab_id`; the tab's `title` and `url` live on its
`tabs` entry, which must include the same `tab_id`. A tab opened
during a failed call gets no deferred `tab_opened`; it simply appears
in the next result's `tabs` inventory.

type: :tab\_opened



tab\_id: String

The `tab_id` of the opened tab, present in `tabs`.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateChangeDownloadStarted { type: :download\_started, download\_id, url }

A file download that started during this call.

type: :download\_started



download\_id: String

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: String

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateChangeDownloadCompleted { type: :download\_completed, download\_id, url, 2 more }

A file download that finished during this call, reported with the
same `download_id` as its `download_started` — or without a prior
`download_started`, when the download finished during the call that
started it (at most one state change per `download_id` per result).

type: :download\_completed



download\_id: String

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: String

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



path: optional String | nil

Where the executor saved the file, on the executor's filesystem. Only included when another tool in the same environment can read the file at that path.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



size\_bytes: optional Integer | nil

The completed download's size.

minimum0



class BrowserStateChangeDownloadFailed { type: :download\_failed, download\_id, url, error }

A file download that failed — or was cancelled — during this call.

type: :download\_failed



download\_id: String

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: String

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



error: optional String | nil

The failure or cancellation detail, when known.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateChangeDownloadCompleted { type: :download\_completed, download\_id, url, 2 more }

A file download that finished during this call, reported with the
same `download_id` as its `download_started` — or without a prior
`download_started`, when the download finished during the call that
started it (at most one state change per `download_id` per result).

type: :download\_completed



download\_id: String

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: String

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



path: optional String | nil

Where the executor saved the file, on the executor's filesystem. Only included when another tool in the same environment can read the file at that path.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



size\_bytes: optional Integer | nil

The completed download's size.

minimum0



class BrowserStateChangeDownloadFailed { type: :download\_failed, download\_id, url, error }

A file download that failed — or was cancelled — during this call.

type: :download\_failed



download\_id: String

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: String

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



error: optional String | nil

The failure or cancellation detail, when known.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateChangeDownloadStarted { type: :download\_started, download\_id, url }

A file download that started during this call.

type: :download\_started



download\_id: String

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: String

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateChangeTabOpened { type: :tab\_opened, tab\_id }

A tab this call's execution opened that remains open at its end —
the creation delta of the `tabs` inventory, not an event log.

Carries only the `tab_id`; the tab's `title` and `url` live on its
`tabs` entry, which must include the same `tab_id`. A tab opened
during a failed call gets no deferred `tab_opened`; it simply appears
in the next result's `tabs` inventory.

type: :tab\_opened



tab\_id: String

The `tab_id` of the opened tab, present in `tabs`.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateTabEntry { tab\_id, title, url, active }

One open browser tab reported in a `browser_state` block's `tabs`
inventory.

`tab_id` is the caller-assigned identifier for the tab; `title` and
`url` describe the page the tab is currently showing and may be empty
strings (a blank tab legitimately has both empty). `active` marks the
tab that is active after this call; whenever `tabs` is non-empty,
exactly one entry is marked.



tab\_id: String

The caller-assigned identifier for this tab, unique within the inventory.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



title: String

The title of the page the tab is showing. May be empty.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: String

The URL of the page the tab is showing. May be empty.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$

active: optional bool

Whether this tab is the active tab after this call. Whenever `tabs` is non-empty, exactly one entry is marked `active: true`.



class BrowserSwitchTabConfig { defer\_loading, enabled }

`switch_tab`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserSwitchTabInput { tab\_id }

Make the tab with the given tab\_id the active tab — the tab that actions without
a tab\_id apply to.

tab\_id: String

The tab to switch to.



class BrowserSwitchTabToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserSwitchTabInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { tab\_id }

Make the tab with the given tab\_id the active tab — the tab that actions without
a tab\_id apply to.

tab\_id: String

The tab to switch to.

name: :switch\_tab

toolset\_name: :browser



type BrowserToolUseBlock = [BrowserNavigateToolUseBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [BrowserListTabsToolUseBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [BrowserNewTabToolUseBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | 28 more

One of the following:



class BrowserNavigateToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserListTabsToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserNewTabToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserSwitchTabToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserCloseTabToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserReadPageToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserGetPageTextToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserReadConsoleToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserReadNetworkToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserFindToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserFormInputToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserFileUploadToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserScrollToToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserScreenshotToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserZoomToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserLeftClickToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserRightClickToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserMiddleClickToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserDoubleClickToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserTripleClickToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserHoverToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserLeftClickDragToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserLeftMouseDownToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserLeftMouseUpToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserMouseMoveToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserScrollToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserTypeToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserKeyToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserHoldKeyToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserWaitToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserJavascriptExecToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class BrowserToolset20260801 { type: :browser\_toolset\_20260801, cache\_control, configs }

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.

type: :browser\_toolset\_20260801



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



configs: optional [BrowserToolsetConfigs](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type, close\_tab, double\_click, 28 more } | nil

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



class BrowserToolsetConfigs { type, close\_tab, double\_click, 28 more }

Per-member configuration for `browser_toolset_20260801`: one
optional field per member tool, keyed by the member name — the same
name the member's `tool_use` blocks carry. Every member is an
accepted key, and a member's defaults apply wherever its key is
absent. Unknown keys are rejected: the field set is this toolset
version's complete member set.



type: optional [BrowserTypeConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`type`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



close\_tab: optional [BrowserCloseTabConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`close_tab`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



double\_click: optional [BrowserDoubleClickConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`double_click`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



file\_upload: optional [BrowserFileUploadConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`file_upload`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



find: optional [BrowserFindConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`find`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



form\_input: optional [BrowserFormInputConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`form_input`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



get\_page\_text: optional [BrowserGetPageTextConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`get_page_text`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



hold\_key: optional [BrowserHoldKeyConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`hold_key`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



hover: optional [BrowserHoverConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`hover`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



javascript\_exec: optional [BrowserJavascriptExecConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`javascript_exec`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



key: optional [BrowserKeyConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`key`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_click: optional [BrowserLeftClickConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`left_click`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_click\_drag: optional [BrowserLeftClickDragConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`left_click_drag`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_mouse\_down: optional [BrowserLeftMouseDownConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`left_mouse_down`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_mouse\_up: optional [BrowserLeftMouseUpConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`left_mouse_up`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



list\_tabs: optional [BrowserListTabsConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`list_tabs`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



middle\_click: optional [BrowserMiddleClickConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`middle_click`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



mouse\_move: optional [BrowserMouseMoveConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`mouse_move`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



navigate: optional [BrowserNavigateConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`navigate`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



new\_tab: optional [BrowserNewTabConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`new_tab`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



read\_console: optional [BrowserReadConsoleConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`read_console`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



read\_network: optional [BrowserReadNetworkConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`read_network`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



read\_page: optional [BrowserReadPageConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`read_page`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



right\_click: optional [BrowserRightClickConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`right_click`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



screenshot: optional [BrowserScreenshotConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`screenshot`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



scroll: optional [BrowserScrollConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`scroll`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



scroll\_to: optional [BrowserScrollToConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`scroll_to`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



switch\_tab: optional [BrowserSwitchTabConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`switch_tab`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



triple\_click: optional [BrowserTripleClickConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`triple_click`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



wait: optional [BrowserWaitConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`wait`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



zoom: optional [BrowserZoomConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`zoom`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserTripleClickConfig { defer\_loading, enabled }

`triple_click`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserTripleClickInput { target, modifiers, tab\_id }

Triple left-click at a viewport coordinate or on an element by reference
(typically selects a line or paragraph).



target: [BrowserClickTarget](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget { type: :coordinate, x, y\_ }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: :coordinate



x: Integer

Pixels from the left edge of the viewport.

minimum0



y\_: Integer

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget { type: :ref, ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: :ref

ref: String

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: optional String | nil

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserTripleClickToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserTripleClickInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { target, modifiers, tab\_id }

Triple left-click at a viewport coordinate or on an element by reference
(typically selects a line or paragraph).

name: :triple\_click

toolset\_name: :browser



class BrowserTypeConfig { defer\_loading, enabled }

`type`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserTypeInput { text, tab\_id }

Type a literal string at the current focus.

text: String

The text to type.

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserTypeToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserTypeInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { text, tab\_id }

Type a literal string at the current focus.

text: String

The text to type.

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.

name: :type

toolset\_name: :browser



class BrowserWaitConfig { defer\_loading, enabled }

`wait`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserWaitInput { duration, tab\_id }

Pause for the given duration.



duration: Float

Seconds to wait (maximum 30).

minimum0

maximum30

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserWaitToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserWaitInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { duration, tab\_id }

Pause for the given duration.



duration: Float

Seconds to wait (maximum 30).

minimum0

maximum30

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.

name: :wait

toolset\_name: :browser



class BrowserZoomConfig { defer\_loading, enabled }

`zoom`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserZoomInput { region, tab\_id }

Return a cropped screenshot of the given viewport region, scaled up for closer
inspection — useful for small icons, buttons, or text. Coordinates are in the
same viewport-pixel space as a full screenshot.



region: Array[Integer]

[x0, y0, x1, y1] in viewport pixels.

minItems4

maxItems4

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.



class BrowserZoomToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserZoomInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { region, tab\_id }

Return a cropped screenshot of the given viewport region, scaled up for closer
inspection — useful for small icons, buttons, or text. Coordinates are in the
same viewport-pixel space as a full screenshot.



region: Array[Integer]

[x0, y0, x1, y1] in viewport pixels.

minItems4

maxItems4

tab\_id: optional String | nil

Tab to act on. Defaults to the active tab when omitted.

name: :zoom

toolset\_name: :browser



class CacheControlEphemeral { type: :ephemeral, ttl }

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



class CacheCreation { ephemeral\_1h\_input\_tokens, ephemeral\_5m\_input\_tokens }



ephemeral\_1h\_input\_tokens: Integer

The number of input tokens used to create the 1 hour cache entry.

minimum0



ephemeral\_5m\_input\_tokens: Integer

The number of input tokens used to create the 5 minute cache entry.

minimum0



class CacheMissMessagesChanged { type: :messages\_changed, cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `messages` differ from the previous request's in an earlier entry, instead of only having entries appended. The `model`, `system`, and `tools` match.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: :messages\_changed

cache\_missed\_input\_tokens: Integer

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissModelChanged { type: :model\_changed, cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `model` or `speed` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: :model\_changed

cache\_missed\_input\_tokens: Integer

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissPreviousMessageNotFound { type: :previous\_message\_not\_found }

A `cache_miss_reason` for when the API doesn't have a stored record of the request that `diagnostics.previous_message_id` references.

This doesn't mean that this request changed.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: :previous\_message\_not\_found



type CacheMissReason = [CacheMissModelChanged](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [CacheMissSystemChanged](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [CacheMissToolsChanged](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | 3 more

One of the following:



class CacheMissModelChanged { type: :model\_changed, cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `model` or `speed` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: :model\_changed

cache\_missed\_input\_tokens: Integer

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissSystemChanged { type: :system\_changed, cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `system` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: :system\_changed

cache\_missed\_input\_tokens: Integer

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissToolsChanged { type: :tools\_changed, cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `tools` differ from the previous request's, for example because tools were added, removed, or reordered.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: :tools\_changed

cache\_missed\_input\_tokens: Integer

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissMessagesChanged { type: :messages\_changed, cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `messages` differ from the previous request's in an earlier entry, instead of only having entries appended. The `model`, `system`, and `tools` match.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: :messages\_changed

cache\_missed\_input\_tokens: Integer

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissPreviousMessageNotFound { type: :previous\_message\_not\_found }

A `cache_miss_reason` for when the API doesn't have a stored record of the request that `diagnostics.previous_message_id` references.

This doesn't mean that this request changed.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: :previous\_message\_not\_found



class CacheMissUnavailable { type: :unavailable }

A `cache_miss_reason` for when the API can't give a diagnosis. The request itself was processed normally.

This includes a request whose `model`, `system`, and `tools` match the previous request's but whose other prompt-affecting parameters, such as `thinking` or `tool_choice`, differ.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: :unavailable



class CacheMissSystemChanged { type: :system\_changed, cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `system` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: :system\_changed

cache\_missed\_input\_tokens: Integer

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissToolsChanged { type: :tools\_changed, cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `tools` differ from the previous request's, for example because tools were added, removed, or reordered.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: :tools\_changed

cache\_missed\_input\_tokens: Integer

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissUnavailable { type: :unavailable }

A `cache_miss_reason` for when the API can't give a diagnosis. The request itself was processed normally.

This includes a request whose `model`, `system`, and `tools` match the previous request's but whose other prompt-affecting parameters, such as `thinking` or `tool_choice`, differ.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: :unavailable



class CitationCharLocation { type: :char\_location, cited\_text, document\_index, 4 more }

type: :char\_location

cited\_text: String



document\_index: Integer

minimum0

document\_title: String | nil

end\_char\_index: Integer

file\_id: String | nil



start\_char\_index: Integer

minimum0



class CitationCharLocationParam { type: :char\_location, cited\_text, document\_index, 3 more }

type: :char\_location

cited\_text: String



document\_index: Integer

minimum0



document\_title: String | nil

minLength1

maxLength500

end\_char\_index: Integer



start\_char\_index: Integer

minimum0



class CitationContentBlockLocation { type: :content\_block\_location, cited\_text, document\_index, 4 more }

type: :content\_block\_location



cited\_text: String

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: Integer

minimum0

document\_title: String | nil



end\_block\_index: Integer

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

file\_id: String | nil



start\_block\_index: Integer

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationContentBlockLocationParam { type: :content\_block\_location, cited\_text, document\_index, 3 more }

type: :content\_block\_location



cited\_text: String

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: Integer

minimum0



document\_title: String | nil

minLength1

maxLength500



end\_block\_index: Integer

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



start\_block\_index: Integer

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationPageLocation { type: :page\_location, cited\_text, document\_index, 4 more }

type: :page\_location

cited\_text: String



document\_index: Integer

minimum0

document\_title: String | nil

end\_page\_number: Integer

file\_id: String | nil



start\_page\_number: Integer

minimum1



class CitationPageLocationParam { type: :page\_location, cited\_text, document\_index, 3 more }

type: :page\_location

cited\_text: String



document\_index: Integer

minimum0



document\_title: String | nil

minLength1

maxLength500

end\_page\_number: Integer



start\_page\_number: Integer

minimum1



class CitationSearchResultLocationParam { type: :search\_result\_location, cited\_text, end\_block\_index, 4 more }

type: :search\_result\_location



cited\_text: String

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: Integer

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: Integer

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: String



start\_block\_index: Integer

0-based index of the first cited block in the source's `content` array.

minimum0

title: String | nil



class CitationWebSearchResultLocationParam { type: :web\_search\_result\_location, cited\_text, encrypted\_index, 2 more }

type: :web\_search\_result\_location

cited\_text: String

encrypted\_index: String



title: String | nil

minLength1

maxLength512



url: String

minLength1



class CitationsConfig { enabled }

enabled: bool



class CitationsConfigParam { enabled }

enabled: optional bool



class CitationsDelta { type: :citations\_delta, citation }

type: :citations\_delta



citation: [CitationCharLocation](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [CitationPageLocation](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [CitationContentBlockLocation](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | 2 more

One of the following:



class CitationCharLocation { type: :char\_location, cited\_text, document\_index, 4 more }

type: :char\_location

cited\_text: String



document\_index: Integer

minimum0

document\_title: String | nil

end\_char\_index: Integer

file\_id: String | nil



start\_char\_index: Integer

minimum0



class CitationPageLocation { type: :page\_location, cited\_text, document\_index, 4 more }

type: :page\_location

cited\_text: String



document\_index: Integer

minimum0

document\_title: String | nil

end\_page\_number: Integer

file\_id: String | nil



start\_page\_number: Integer

minimum1



class CitationContentBlockLocation { type: :content\_block\_location, cited\_text, document\_index, 4 more }

type: :content\_block\_location



cited\_text: String

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: Integer

minimum0

document\_title: String | nil



end\_block\_index: Integer

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

file\_id: String | nil



start\_block\_index: Integer

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationsWebSearchResultLocation { type: :web\_search\_result\_location, cited\_text, encrypted\_index, 2 more }

type: :web\_search\_result\_location

cited\_text: String

encrypted\_index: String



title: String | nil

maxLength512

url: String



class CitationsSearchResultLocation { type: :search\_result\_location, cited\_text, end\_block\_index, 4 more }

type: :search\_result\_location



cited\_text: String

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: Integer

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: Integer

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: String



start\_block\_index: Integer

0-based index of the first cited block in the source's `content` array.

minimum0

title: String | nil



class CitationsSearchResultLocation { type: :search\_result\_location, cited\_text, end\_block\_index, 4 more }

type: :search\_result\_location



cited\_text: String

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: Integer

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: Integer

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: String



start\_block\_index: Integer

0-based index of the first cited block in the source's `content` array.

minimum0

title: String | nil



class CitationsWebSearchResultLocation { type: :web\_search\_result\_location, cited\_text, encrypted\_index, 2 more }

type: :web\_search\_result\_location

cited\_text: String

encrypted\_index: String



title: String | nil

maxLength512

url: String



class CodeExecutionOutputBlock { type: :code\_execution\_output, file\_id }

type: :code\_execution\_output

file\_id: String



class CodeExecutionOutputBlockParam { type: :code\_execution\_output, file\_id }

type: :code\_execution\_output

file\_id: String



class CodeExecutionResultBlock { type: :code\_execution\_result, content, return\_code, 2 more }

type: :code\_execution\_result



content: Array[[CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :code\_execution\_output, file\_id }]

type: :code\_execution\_output

file\_id: String

return\_code: Integer

stderr: String

stdout: String



class CodeExecutionResultBlockParam { type: :code\_execution\_result, content, return\_code, 2 more }

type: :code\_execution\_result



content: Array[[CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :code\_execution\_output, file\_id }]

type: :code\_execution\_output

file\_id: String

return\_code: Integer

stderr: String

stdout: String



class CodeExecutionTool20250522 { type: :code\_execution\_20250522, name, allowed\_callers, 3 more }

type: :code\_execution\_20250522



name: :code\_execution

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional Array[:direct | :code\_execution\_20250825 | :code\_execution\_20260120 | :code\_execution\_20260521]

One of the following:

:direct

:code\_execution\_20250825

:code\_execution\_20260120

:code\_execution\_20260521



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"

defer\_loading: optional bool

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

strict: optional bool

When true, guarantees schema validation on tool names and inputs



class CodeExecutionTool20250825 { type: :code\_execution\_20250825, name, allowed\_callers, 3 more }

type: :code\_execution\_20250825



name: :code\_execution

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional Array[:direct | :code\_execution\_20250825 | :code\_execution\_20260120 | :code\_execution\_20260521]

One of the following:

:direct

:code\_execution\_20250825

:code\_execution\_20260120

:code\_execution\_20260521



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"

defer\_loading: optional bool

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

strict: optional bool

When true, guarantees schema validation on tool names and inputs



class CodeExecutionTool20260120 { type: :code\_execution\_20260120, name, allowed\_callers, 3 more }

Code execution tool with REPL state persistence (daemon mode + gVisor checkpoint).

type: :code\_execution\_20260120



name: :code\_execution

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional Array[:direct | :code\_execution\_20250825 | :code\_execution\_20260120 | :code\_execution\_20260521]

One of the following:

:direct

:code\_execution\_20250825

:code\_execution\_20260120

:code\_execution\_20260521



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"

defer\_loading: optional bool

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

strict: optional bool

When true, guarantees schema validation on tool names and inputs



class CodeExecutionTool20260521 { type: :code\_execution\_20260521, name, allowed\_callers, 3 more }

Code execution tool with REPL state persistence.

type: :code\_execution\_20260521



name: :code\_execution

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional Array[:direct | :code\_execution\_20250825 | :code\_execution\_20260120 | :code\_execution\_20260521]

One of the following:

:direct

:code\_execution\_20250825

:code\_execution\_20260120

:code\_execution\_20260521



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"

defer\_loading: optional bool

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

strict: optional bool

When true, guarantees schema validation on tool names and inputs



class CodeExecutionToolResultBlock { type: :code\_execution\_tool\_result, content, tool\_use\_id }

type: :code\_execution\_tool\_result



content: [CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class CodeExecutionToolResultError { type: :code\_execution\_tool\_result\_error, error\_code }

type: :code\_execution\_tool\_result\_error



error\_code: [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:unavailable

:too\_many\_requests

:execution\_time\_exceeded



class CodeExecutionResultBlock { type: :code\_execution\_result, content, return\_code, 2 more }

type: :code\_execution\_result



content: Array[[CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :code\_execution\_output, file\_id }]

type: :code\_execution\_output

file\_id: String

return\_code: Integer

stderr: String

stdout: String



class EncryptedCodeExecutionResultBlock { type: :encrypted\_code\_execution\_result, content, encrypted\_stdout, 2 more }

Code execution result with encrypted stdout for PFC + web\_search results.

type: :encrypted\_code\_execution\_result



content: Array[[CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :code\_execution\_output, file\_id }]

type: :code\_execution\_output

file\_id: String

encrypted\_stdout: String

return\_code: Integer

stderr: String



tool\_use\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type CodeExecutionToolResultBlockContent = [CodeExecutionToolResultError](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [CodeExecutionResultBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [EncryptedCodeExecutionResultBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class CodeExecutionToolResultError { type: :code\_execution\_tool\_result\_error, error\_code }

type: :code\_execution\_tool\_result\_error



error\_code: [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:unavailable

:too\_many\_requests

:execution\_time\_exceeded



class CodeExecutionResultBlock { type: :code\_execution\_result, content, return\_code, 2 more }

type: :code\_execution\_result



content: Array[[CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :code\_execution\_output, file\_id }]

type: :code\_execution\_output

file\_id: String

return\_code: Integer

stderr: String

stdout: String



class EncryptedCodeExecutionResultBlock { type: :encrypted\_code\_execution\_result, content, encrypted\_stdout, 2 more }

Code execution result with encrypted stdout for PFC + web\_search results.

type: :encrypted\_code\_execution\_result



content: Array[[CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :code\_execution\_output, file\_id }]

type: :code\_execution\_output

file\_id: String

encrypted\_stdout: String

return\_code: Integer

stderr: String



class CodeExecutionToolResultBlockParam { type: :code\_execution\_tool\_result, content, tool\_use\_id, cache\_control }

type: :code\_execution\_tool\_result



content: [CodeExecutionToolResultBlockParamContent](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class CodeExecutionToolResultErrorParam { type: :code\_execution\_tool\_result\_error, error\_code }

type: :code\_execution\_tool\_result\_error



error\_code: [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:unavailable

:too\_many\_requests

:execution\_time\_exceeded



class CodeExecutionResultBlockParam { type: :code\_execution\_result, content, return\_code, 2 more }

type: :code\_execution\_result



content: Array[[CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :code\_execution\_output, file\_id }]

type: :code\_execution\_output

file\_id: String

return\_code: Integer

stderr: String

stdout: String



class EncryptedCodeExecutionResultBlockParam { type: :encrypted\_code\_execution\_result, content, encrypted\_stdout, 2 more }

Code execution result with encrypted stdout for PFC + web\_search results.

type: :encrypted\_code\_execution\_result



content: Array[[CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :code\_execution\_output, file\_id }]

type: :code\_execution\_output

file\_id: String

encrypted\_stdout: String

return\_code: Integer

stderr: String



tool\_use\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



type CodeExecutionToolResultBlockParamContent = [CodeExecutionToolResultErrorParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [CodeExecutionResultBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [EncryptedCodeExecutionResultBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class CodeExecutionToolResultErrorParam { type: :code\_execution\_tool\_result\_error, error\_code }

type: :code\_execution\_tool\_result\_error



error\_code: [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:unavailable

:too\_many\_requests

:execution\_time\_exceeded



class CodeExecutionResultBlockParam { type: :code\_execution\_result, content, return\_code, 2 more }

type: :code\_execution\_result



content: Array[[CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :code\_execution\_output, file\_id }]

type: :code\_execution\_output

file\_id: String

return\_code: Integer

stderr: String

stdout: String



class EncryptedCodeExecutionResultBlockParam { type: :encrypted\_code\_execution\_result, content, encrypted\_stdout, 2 more }

Code execution result with encrypted stdout for PFC + web\_search results.

type: :encrypted\_code\_execution\_result



content: Array[[CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :code\_execution\_output, file\_id }]

type: :code\_execution\_output

file\_id: String

encrypted\_stdout: String

return\_code: Integer

stderr: String



class CodeExecutionToolResultError { type: :code\_execution\_tool\_result\_error, error\_code }

type: :code\_execution\_tool\_result\_error



error\_code: [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:unavailable

:too\_many\_requests

:execution\_time\_exceeded



type CodeExecutionToolResultErrorCode = :invalid\_tool\_input | :unavailable | :too\_many\_requests | :execution\_time\_exceeded

One of the following:

:invalid\_tool\_input

:unavailable

:too\_many\_requests

:execution\_time\_exceeded



class CodeExecutionToolResultErrorParam { type: :code\_execution\_tool\_result\_error, error\_code }

type: :code\_execution\_tool\_result\_error



error\_code: [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:unavailable

:too\_many\_requests

:execution\_time\_exceeded



class ComputerCursorPositionConfig { defer\_loading, enabled }

`cursor_position`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

class ComputerCursorPositionInput

Get the current (x, y) pixel coordinate of the cursor.



class ComputerCursorPositionToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: [ComputerCursorPositionInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Get the current (x, y) pixel coordinate of the cursor.

name: :cursor\_position

toolset\_name: :computer



class ComputerDoubleClickConfig { defer\_loading, enabled }

`double_click`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerDoubleClickInput { coordinate, text }

Double-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



coordinate: optional Array[Integer] | nil

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional String | nil

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class ComputerDoubleClickToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerDoubleClickInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { coordinate, text }

Double-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



coordinate: optional Array[Integer] | nil

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional String | nil

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: :double\_click

toolset\_name: :computer



class ComputerHoldKeyConfig { defer\_loading, enabled }

`hold_key`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerHoldKeyInput { duration, text }

Hold down a key or key-combination for a specified duration. Uses the same key
syntax as `key`.



duration: Integer

Duration to hold the key, in seconds.

maximum300

text: String

The key or key-combination to hold.



class ComputerHoldKeyToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerHoldKeyInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { duration, text }

Hold down a key or key-combination for a specified duration. Uses the same key
syntax as `key`.



duration: Integer

Duration to hold the key, in seconds.

maximum300

text: String

The key or key-combination to hold.

name: :hold\_key

toolset\_name: :computer



class ComputerKeyConfig { defer\_loading, enabled }

`key`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerKeyInput { text, repeat }

Press a key or key-combination on the keyboard. Use "+" to combine modifiers with
a key (e.g. "ctrl+s", "alt+Tab", "ctrl+shift+Escape"). Key names are
case-insensitive; common names like "Return", "Tab", "Escape", "Up", "Down",
"Left", "Right", "Home", "End", "Page\_Up", "Page\_Down", "Delete", "BackSpace" are
supported.

text: String

The key or key-combination to press.



repeat: optional Integer | nil

Number of times to repeat the key press. Default is 1.

minimum1

maximum100



class ComputerKeyToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerKeyInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { text, repeat }

Press a key or key-combination on the keyboard. Use "+" to combine modifiers with
a key (e.g. "ctrl+s", "alt+Tab", "ctrl+shift+Escape"). Key names are
case-insensitive; common names like "Return", "Tab", "Escape", "Up", "Down",
"Left", "Right", "Home", "End", "Page\_Up", "Page\_Down", "Delete", "BackSpace" are
supported.

text: String

The key or key-combination to press.



repeat: optional Integer | nil

Number of times to repeat the key press. Default is 1.

minimum1

maximum100

name: :key

toolset\_name: :computer



class ComputerLeftClickConfig { defer\_loading, enabled }

`left_click`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerLeftClickDragConfig { defer\_loading, enabled }

`left_click_drag`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerLeftClickDragInput { coordinate, start\_coordinate, text }

Click and drag the cursor from `start_coordinate` to `coordinate`.



coordinate: Array[Integer]

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2



start\_coordinate: Array[Integer]

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional String | nil

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class ComputerLeftClickDragToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerLeftClickDragInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { coordinate, start\_coordinate, text }

Click and drag the cursor from `start_coordinate` to `coordinate`.



coordinate: Array[Integer]

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2



start\_coordinate: Array[Integer]

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional String | nil

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: :left\_click\_drag

toolset\_name: :computer



class ComputerLeftClickInput { coordinate, text }

Click the left mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



coordinate: optional Array[Integer] | nil

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional String | nil

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class ComputerLeftClickToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerLeftClickInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { coordinate, text }

Click the left mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



coordinate: optional Array[Integer] | nil

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional String | nil

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: :left\_click

toolset\_name: :computer



class ComputerLeftMouseDownConfig { defer\_loading, enabled }

`left_mouse_down`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

class ComputerLeftMouseDownInput

Press and hold the left mouse button at the current cursor position.



class ComputerLeftMouseDownToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: [ComputerLeftMouseDownInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Press and hold the left mouse button at the current cursor position.

name: :left\_mouse\_down

toolset\_name: :computer



class ComputerLeftMouseUpConfig { defer\_loading, enabled }

`left_mouse_up`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

class ComputerLeftMouseUpInput

Release the left mouse button.



class ComputerLeftMouseUpToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: [ComputerLeftMouseUpInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Release the left mouse button.

name: :left\_mouse\_up

toolset\_name: :computer



class ComputerMiddleClickConfig { defer\_loading, enabled }

`middle_click`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerMiddleClickInput { coordinate, text }

Click the middle mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



coordinate: optional Array[Integer] | nil

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional String | nil

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class ComputerMiddleClickToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerMiddleClickInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { coordinate, text }

Click the middle mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



coordinate: optional Array[Integer] | nil

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional String | nil

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: :middle\_click

toolset\_name: :computer



class ComputerMouseMoveConfig { defer\_loading, enabled }

`mouse_move`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerMouseMoveInput { coordinate }

Move the cursor to a specified (x, y) pixel coordinate. Use this ONLY to hover
without clicking; otherwise use a click action directly.



coordinate: Array[Integer]

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2



class ComputerMouseMoveToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerMouseMoveInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { coordinate }

Move the cursor to a specified (x, y) pixel coordinate. Use this ONLY to hover
without clicking; otherwise use a click action directly.



coordinate: Array[Integer]

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

name: :mouse\_move

toolset\_name: :computer



class ComputerRightClickConfig { defer\_loading, enabled }

`right_click`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerRightClickInput { coordinate, text }

Click the right mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



coordinate: optional Array[Integer] | nil

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional String | nil

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class ComputerRightClickToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerRightClickInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { coordinate, text }

Click the right mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



coordinate: optional Array[Integer] | nil

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional String | nil

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: :right\_click

toolset\_name: :computer



class ComputerScreenshotConfig { defer\_loading, enabled }

`screenshot`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

class ComputerScreenshotInput

Take a screenshot of the screen.



class ComputerScreenshotToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: [ComputerScreenshotInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Take a screenshot of the screen.

name: :screenshot

toolset\_name: :computer



class ComputerScrollConfig { defer\_loading, enabled }

`scroll`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type ComputerScrollDirection = :up | :down | :left | :right

One of the following:

:up

:down

:left

:right



class ComputerScrollInput { scroll\_amount, scroll\_direction, coordinate, text }

Scroll the screen at the specified (x, y) pixel coordinate, or the current cursor
position if `coordinate` is omitted. Do NOT use PageUp/PageDown to scroll.

scroll\_amount: Integer

Number of 'clicks' of the scroll wheel.



scroll\_direction: [ComputerScrollDirection](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:up

:down

:left

:right



coordinate: optional Array[Integer] | nil

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional String | nil

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class ComputerScrollToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerScrollInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { scroll\_amount, scroll\_direction, coordinate, text }

Scroll the screen at the specified (x, y) pixel coordinate, or the current cursor
position if `coordinate` is omitted. Do NOT use PageUp/PageDown to scroll.

scroll\_amount: Integer

Number of 'clicks' of the scroll wheel.



scroll\_direction: [ComputerScrollDirection](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:up

:down

:left

:right



coordinate: optional Array[Integer] | nil

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional String | nil

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: :scroll

toolset\_name: :computer



type ComputerToolUseBlock = [ComputerKeyToolUseBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ComputerHoldKeyToolUseBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ComputerTypeToolUseBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | 14 more

One of the following:



class ComputerKeyToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class ComputerHoldKeyToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class ComputerTypeToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class ComputerCursorPositionToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class ComputerMouseMoveToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class ComputerLeftMouseDownToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class ComputerLeftMouseUpToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class ComputerLeftClickToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class ComputerLeftClickDragToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class ComputerRightClickToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class ComputerMiddleClickToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class ComputerDoubleClickToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class ComputerTripleClickToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class ComputerScrollToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class ComputerWaitToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class ComputerScreenshotToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class ComputerZoomToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class ComputerToolset20260801 { type: :computer\_toolset\_20260801, cache\_control, configs }

The computer toolset: a single `tools[]` entry (carrying no
`name`) that declares the computer tool family. The model is
served the family's tool with any members disabled via `configs`
removed from its schema. Every member is enabled by default, zoom
included. The single-tool options `display_number` and
`enable_zoom` are not fields of a toolset entry — it carries only
`type`, `configs`, and `cache_control`; zoom is controlled
via `configs.zoom.enabled`.

type: :computer\_toolset\_20260801



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



configs: optional [ComputerToolsetConfigs](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type, cursor\_position, double\_click, 14 more } | nil

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



class ComputerToolsetConfigs { type, cursor\_position, double\_click, 14 more }

Per-member configuration for `computer_toolset_20260801`: one
optional field per member tool, keyed by the member name — the same
name the member's `tool_use` blocks carry. Every member is an
accepted key, and a member's defaults apply wherever its key is
absent. Unknown keys are rejected: the field set is this toolset
version's complete member set.



type: optional [ComputerTypeConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`type`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



cursor\_position: optional [ComputerCursorPositionConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`cursor_position`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



double\_click: optional [ComputerDoubleClickConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`double_click`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



hold\_key: optional [ComputerHoldKeyConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`hold_key`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



key: optional [ComputerKeyConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`key`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_click: optional [ComputerLeftClickConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`left_click`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_click\_drag: optional [ComputerLeftClickDragConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`left_click_drag`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_mouse\_down: optional [ComputerLeftMouseDownConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`left_mouse_down`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_mouse\_up: optional [ComputerLeftMouseUpConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`left_mouse_up`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



middle\_click: optional [ComputerMiddleClickConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`middle_click`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



mouse\_move: optional [ComputerMouseMoveConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`mouse_move`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



right\_click: optional [ComputerRightClickConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`right_click`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



screenshot: optional [ComputerScreenshotConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`screenshot`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



scroll: optional [ComputerScrollConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`scroll`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



triple\_click: optional [ComputerTripleClickConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`triple_click`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



wait: optional [ComputerWaitConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`wait`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



zoom: optional [ComputerZoomConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { defer\_loading, enabled } | nil

`zoom`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerTripleClickConfig { defer\_loading, enabled }

`triple_click`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerTripleClickInput { coordinate, text }

Triple-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



coordinate: optional Array[Integer] | nil

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional String | nil

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class ComputerTripleClickToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerTripleClickInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { coordinate, text }

Triple-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



coordinate: optional Array[Integer] | nil

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: optional String | nil

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: :triple\_click

toolset\_name: :computer



class ComputerTypeConfig { defer\_loading, enabled }

`type`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerTypeInput { text }

Type a string of text on the keyboard.

text: String

The text to type.



class ComputerTypeToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerTypeInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { text }

Type a string of text on the keyboard.

text: String

The text to type.

name: :type

toolset\_name: :computer



class ComputerWaitConfig { defer\_loading, enabled }

`wait`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerWaitInput { duration }

Wait for a specified duration.



duration: Integer

Duration to wait, in seconds.

maximum300



class ComputerWaitToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerWaitInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { duration }

Wait for a specified duration.



duration: Integer

Duration to wait, in seconds.

maximum300

name: :wait

toolset\_name: :computer



class ComputerZoomConfig { defer\_loading, enabled }

`zoom`'s config overrides.

defer\_loading: optional bool | nil

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: optional bool | nil

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerZoomInput { region }

Take a screenshot of a rectangular region. Region coordinates are in the
full-screenshot space (not physical display pixels). The crop is scaled up to
fill the image budget so fine details become legible.



region: Array[Integer]

(x0, y0, x1, y1): The region to capture.

minItems4

maxItems4



class ComputerZoomToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [ToolUseCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerZoomInput](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { region }

Take a screenshot of a rectangular region. Region coordinates are in the
full-screenshot space (not physical display pixels). The crop is scaled up to
fill the image budget so fine details become legible.



region: Array[Integer]

(x0, y0, x1, y1): The region to capture.

minItems4

maxItems4

name: :zoom

toolset\_name: :computer



class Container { id, expires\_at, skills }

Information about the container used in the request (for the code execution tool)

id: String

Identifier for the container used in this request



expires\_at: Time

The time at which the container will expire.

formatdate-time



skills: Array[[ContainerSkill](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type, skill\_id, version }] | nil

Skills loaded in the container



type: :anthropic | :custom

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

:anthropic

:custom



skill\_id: String

Skill ID

minLength1

maxLength64



version: String

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



class ContainerParams { id, skills }

Container parameters with skills to be loaded.

id: optional String | nil

Container id



skills: optional Array[[SkillParams](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type, skill\_id, version }] | nil

List of skills to load in the container

maxItems20



type: :anthropic | :custom

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

:anthropic

:custom



skill\_id: String

Skill ID

minLength1

maxLength64



version: optional String

Skill version or 'latest' for most recent version

minLength1

maxLength64



class ContainerSkill { type, skill\_id, version }

A skill that was loaded in a container (response model).



type: :anthropic | :custom

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

:anthropic

:custom



skill\_id: String

Skill ID

minLength1

maxLength64



version: String

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



class ContainerUploadBlock { type: :container\_upload, file\_id }

Response model for a file uploaded to the container.

type: :container\_upload

file\_id: String



class ContainerUploadBlockParam { type: :container\_upload, file\_id, cache\_control }

A content block that represents a file to be uploaded to the container
Files uploaded via this block will be available in the container's input directory.

type: :container\_upload

file\_id: String



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



type ContentBlock = [TextBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ThinkingBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [RedactedThinkingBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | 9 more

One of the following:



class TextBlock { type: :text, citations, text }



class ThinkingBlock { type: :thinking, signature, thinking }

type: :thinking



signature: String

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

thinking: String

The text of Claude's thinking process for this block.



class RedactedThinkingBlock { type: :redacted\_thinking, data }

type: :redacted\_thinking



data: String

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



class ToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class ServerToolUseBlock { type: :server\_tool\_use, id, caller\_, 2 more }



class WebSearchToolResultBlock { type: :web\_search\_tool\_result, caller\_, content, tool\_use\_id }



class WebFetchToolResultBlock { type: :web\_fetch\_tool\_result, caller\_, content, tool\_use\_id }



class CodeExecutionToolResultBlock { type: :code\_execution\_tool\_result, content, tool\_use\_id }

type: :code\_execution\_tool\_result



content: [CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



tool\_use\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class BashCodeExecutionToolResultBlock { type: :bash\_code\_execution\_tool\_result, content, tool\_use\_id }



class TextEditorCodeExecutionToolResultBlock { type: :text\_editor\_code\_execution\_tool\_result, content, tool\_use\_id }



class ToolSearchToolResultBlock { type: :tool\_search\_tool\_result, content, tool\_use\_id }



class ContainerUploadBlock { type: :container\_upload, file\_id }

Response model for a file uploaded to the container.

type: :container\_upload

file\_id: String



type ContentBlockParam = [TextBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ImageBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [DocumentBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | 13 more

One of the following:



class TextBlockParam { type: :text, text, cache\_control, citations }



class ImageBlockParam { type: :image, source, cache\_control, transformations }



class DocumentBlockParam { type: :document, source, cache\_control, 3 more }



class SearchResultBlockParam { type: :search\_result, content, source, 3 more }



class ThinkingBlockParam { type: :thinking, signature, thinking }

type: :thinking



signature: String

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

thinking: String

The `thinking` text of this block as returned by the API.



class RedactedThinkingBlockParam { type: :redacted\_thinking, data }

type: :redacted\_thinking

data: String

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



class ToolUseBlockParam { type: :tool\_use, id, input, 4 more }



class ToolResultBlockParam { type: :tool\_result, tool\_use\_id, cache\_control, 3 more }



class ServerToolUseBlockParam { type: :server\_tool\_use, id, input, 3 more }



class WebSearchToolResultBlockParam { type: :web\_search\_tool\_result, content, tool\_use\_id, 2 more }



class WebFetchToolResultBlockParam { type: :web\_fetch\_tool\_result, content, tool\_use\_id, 2 more }



class CodeExecutionToolResultBlockParam { type: :code\_execution\_tool\_result, content, tool\_use\_id, cache\_control }

type: :code\_execution\_tool\_result



content: [CodeExecutionToolResultBlockParamContent](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



tool\_use\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



class BashCodeExecutionToolResultBlockParam { type: :bash\_code\_execution\_tool\_result, content, tool\_use\_id, cache\_control }



class TextEditorCodeExecutionToolResultBlockParam { type: :text\_editor\_code\_execution\_tool\_result, content, tool\_use\_id, cache\_control }



class ToolSearchToolResultBlockParam { type: :tool\_search\_tool\_result, content, tool\_use\_id, cache\_control }



class ContainerUploadBlockParam { type: :container\_upload, file\_id, cache\_control }

A content block that represents a file to be uploaded to the container
Files uploaded via this block will be available in the container's input directory.

type: :container\_upload

file\_id: String



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



class ContentBlockSource { type: :content, content }

type: :content



content: String | Array[[ContentBlockSourceContent](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)]

One of the following:

String = String



ContentBlockSourceContent = Array[[ContentBlockSourceContent](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)]

One of the following:



class TextBlockParam { type: :text, text, cache\_control, citations }

type: :text



text: String

minLength1



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



citations: optional Array[[TextCitationParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)] | nil

One of the following:



class CitationCharLocationParam { type: :char\_location, cited\_text, document\_index, 3 more }

type: :char\_location

cited\_text: String



document\_index: Integer

minimum0



document\_title: String | nil

minLength1

maxLength500

end\_char\_index: Integer



start\_char\_index: Integer

minimum0



class CitationPageLocationParam { type: :page\_location, cited\_text, document\_index, 3 more }

type: :page\_location

cited\_text: String



document\_index: Integer

minimum0



document\_title: String | nil

minLength1

maxLength500

end\_page\_number: Integer



start\_page\_number: Integer

minimum1



class CitationContentBlockLocationParam { type: :content\_block\_location, cited\_text, document\_index, 3 more }

type: :content\_block\_location



cited\_text: String

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: Integer

minimum0



document\_title: String | nil

minLength1

maxLength500



end\_block\_index: Integer

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



start\_block\_index: Integer

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationWebSearchResultLocationParam { type: :web\_search\_result\_location, cited\_text, encrypted\_index, 2 more }

type: :web\_search\_result\_location

cited\_text: String

encrypted\_index: String



title: String | nil

minLength1

maxLength512



url: String

minLength1



class CitationSearchResultLocationParam { type: :search\_result\_location, cited\_text, end\_block\_index, 4 more }

type: :search\_result\_location



cited\_text: String

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: Integer

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: Integer

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: String



start\_block\_index: Integer

0-based index of the first cited block in the source's `content` array.

minimum0

title: String | nil



class ImageBlockParam { type: :image, source, cache\_control, transformations }

type: :image



source: [Base64ImageSource](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [URLImageSource](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [FileImageSource](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class Base64ImageSource { type: :base64, data, media\_type }

type: :base64



data: String

formatbyte



media\_type: :"image/jpeg" | :"image/png" | :"image/gif" | :"image/webp"

One of the following:

:"image/jpeg"

:"image/png"

:"image/gif"

:"image/webp"



class URLImageSource { type: :url, url }

type: :url

url: String



class FileImageSource { type: :file, file\_id }

type: :file

file\_id: String



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



transformations: optional [ImageTransformationsParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { oversized\_image } | nil

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



oversized\_image: optional :downsize | :error

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

:downsize

:error



type ContentBlockSourceContent = [TextBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ImageBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class TextBlockParam { type: :text, text, cache\_control, citations }

type: :text



text: String

minLength1



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



citations: optional Array[[TextCitationParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)] | nil

One of the following:



class CitationCharLocationParam { type: :char\_location, cited\_text, document\_index, 3 more }

type: :char\_location

cited\_text: String



document\_index: Integer

minimum0



document\_title: String | nil

minLength1

maxLength500

end\_char\_index: Integer



start\_char\_index: Integer

minimum0



class CitationPageLocationParam { type: :page\_location, cited\_text, document\_index, 3 more }

type: :page\_location

cited\_text: String



document\_index: Integer

minimum0



document\_title: String | nil

minLength1

maxLength500

end\_page\_number: Integer



start\_page\_number: Integer

minimum1



class CitationContentBlockLocationParam { type: :content\_block\_location, cited\_text, document\_index, 3 more }

type: :content\_block\_location



cited\_text: String

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: Integer

minimum0



document\_title: String | nil

minLength1

maxLength500



end\_block\_index: Integer

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



start\_block\_index: Integer

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationWebSearchResultLocationParam { type: :web\_search\_result\_location, cited\_text, encrypted\_index, 2 more }

type: :web\_search\_result\_location

cited\_text: String

encrypted\_index: String



title: String | nil

minLength1

maxLength512



url: String

minLength1



class CitationSearchResultLocationParam { type: :search\_result\_location, cited\_text, end\_block\_index, 4 more }

type: :search\_result\_location



cited\_text: String

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: Integer

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: Integer

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: String



start\_block\_index: Integer

0-based index of the first cited block in the source's `content` array.

minimum0

title: String | nil



class ImageBlockParam { type: :image, source, cache\_control, transformations }

type: :image



source: [Base64ImageSource](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [URLImageSource](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [FileImageSource](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class Base64ImageSource { type: :base64, data, media\_type }

type: :base64



data: String

formatbyte



media\_type: :"image/jpeg" | :"image/png" | :"image/gif" | :"image/webp"

One of the following:

:"image/jpeg"

:"image/png"

:"image/gif"

:"image/webp"



class URLImageSource { type: :url, url }

type: :url

url: String



class FileImageSource { type: :file, file\_id }

type: :file

file\_id: String



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



transformations: optional [ImageTransformationsParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { oversized\_image } | nil

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



oversized\_image: optional :downsize | :error

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

:downsize

:error



class Diagnostics { cache\_miss\_reason }

Request-level diagnostics: why the prompt cache could not fully reuse
the prefix of the request named by `diagnostics.previous_message_id`.



cache\_miss\_reason: [CacheMissReason](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | nil

Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed.

One of the following:



class CacheMissModelChanged { type: :model\_changed, cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `model` or `speed` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: :model\_changed

cache\_missed\_input\_tokens: Integer

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissSystemChanged { type: :system\_changed, cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `system` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: :system\_changed

cache\_missed\_input\_tokens: Integer

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissToolsChanged { type: :tools\_changed, cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `tools` differ from the previous request's, for example because tools were added, removed, or reordered.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: :tools\_changed

cache\_missed\_input\_tokens: Integer

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissMessagesChanged { type: :messages\_changed, cache\_missed\_input\_tokens }

A `cache_miss_reason` for a request whose `messages` differ from the previous request's in an earlier entry, instead of only having entries appended. The `model`, `system`, and `tools` match.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: :messages\_changed

cache\_missed\_input\_tokens: Integer

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissPreviousMessageNotFound { type: :previous\_message\_not\_found }

A `cache_miss_reason` for when the API doesn't have a stored record of the request that `diagnostics.previous_message_id` references.

This doesn't mean that this request changed.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: :previous\_message\_not\_found



class CacheMissUnavailable { type: :unavailable }

A `cache_miss_reason` for when the API can't give a diagnosis. The request itself was processed normally.

This includes a request whose `model`, `system`, and `tools` match the previous request's but whose other prompt-affecting parameters, such as `thinking` or `tool_choice`, differ.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

type: :unavailable



class DiagnosticsParam { previous\_message\_id }

Request-level diagnostics. Currently carries the previous response
id for prompt-cache divergence reporting.



previous\_message\_id: optional String | nil

The `id` (`msg_...`) from this client's previous /v1/messages response. The server compares that request's prompt fingerprint against this one and returns `diagnostics.cache_miss_reason` when the prompt-cache prefix could not be reused. Pass `null` on the first turn to opt in without a prior message to compare.

maxLength256



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class DocumentBlock { type: :document, citations, source, title }

type: :document



citations: [CitationsConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { enabled } | nil

Citation configuration for the document

enabled: bool



source: [Base64PDFSource](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [PlainTextSource](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class Base64PDFSource { type: :base64, data, media\_type }

type: :base64



data: String

formatbyte

media\_type: :"application/pdf"



class PlainTextSource { type: :text, data, media\_type }

type: :text

data: String

media\_type: :"text/plain"

title: String | nil

The title of the document



class DocumentBlockParam { type: :document, source, cache\_control, 3 more }

type: :document



source: [Base64PDFSource](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [PlainTextSource](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ContentBlockSource](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | 2 more

One of the following:



class Base64PDFSource { type: :base64, data, media\_type }

type: :base64



data: String

formatbyte

media\_type: :"application/pdf"



class PlainTextSource { type: :text, data, media\_type }

type: :text

data: String

media\_type: :"text/plain"



class ContentBlockSource { type: :content, content }

type: :content



content: String | Array[[ContentBlockSourceContent](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)]

One of the following:

String = String



ContentBlockSourceContent = Array[[ContentBlockSourceContent](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)]

One of the following:



class TextBlockParam { type: :text, text, cache\_control, citations }



class ImageBlockParam { type: :image, source, cache\_control, transformations }



class URLPDFSource { type: :url, url }

type: :url

url: String



class FileDocumentSource { type: :file, file\_id }

type: :file

file\_id: String



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



citations: optional [CitationsConfigParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { enabled } | nil

enabled: optional bool



context: optional String | nil

minLength1



title: optional String | nil

minLength1

maxLength500



class EncryptedCodeExecutionResultBlock { type: :encrypted\_code\_execution\_result, content, encrypted\_stdout, 2 more }

Code execution result with encrypted stdout for PFC + web\_search results.

type: :encrypted\_code\_execution\_result



content: Array[[CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :code\_execution\_output, file\_id }]

type: :code\_execution\_output

file\_id: String

encrypted\_stdout: String

return\_code: Integer

stderr: String



class EncryptedCodeExecutionResultBlockParam { type: :encrypted\_code\_execution\_result, content, encrypted\_stdout, 2 more }

Code execution result with encrypted stdout for PFC + web\_search results.

type: :encrypted\_code\_execution\_result



content: Array[[CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :code\_execution\_output, file\_id }]

type: :code\_execution\_output

file\_id: String

encrypted\_stdout: String

return\_code: Integer

stderr: String



class FileDocumentSource { type: :file, file\_id }

type: :file

file\_id: String



class FileImageSource { type: :file, file\_id }

type: :file

file\_id: String



class ImageBlockParam { type: :image, source, cache\_control, transformations }

type: :image



source: [Base64ImageSource](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [URLImageSource](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [FileImageSource](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class Base64ImageSource { type: :base64, data, media\_type }

type: :base64



data: String

formatbyte



media\_type: :"image/jpeg" | :"image/png" | :"image/gif" | :"image/webp"

One of the following:

:"image/jpeg"

:"image/png"

:"image/gif"

:"image/webp"



class URLImageSource { type: :url, url }

type: :url

url: String



class FileImageSource { type: :file, file\_id }

type: :file

file\_id: String



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



transformations: optional [ImageTransformationsParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { oversized\_image } | nil

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



oversized\_image: optional :downsize | :error

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

:downsize

:error



class ImageTransformationsParam { oversized\_image }

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



oversized\_image: optional :downsize | :error

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

:downsize

:error



class InputJSONDelta { type: :input\_json\_delta, partial\_json }

type: :input\_json\_delta

partial\_json: String



class JSONOutputFormat { type: :json\_schema, schema }

type: :json\_schema

schema: Hash[Symbol, untyped]

The JSON schema of the format



class MemoryTool20250818 { type: :memory\_20250818, name, allowed\_callers, 4 more }

type: :memory\_20250818



name: :memory

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional Array[:direct | :code\_execution\_20250825 | :code\_execution\_20260120 | :code\_execution\_20260521]

One of the following:

:direct

:code\_execution\_20250825

:code\_execution\_20260120

:code\_execution\_20260521



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"

defer\_loading: optional bool

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

input\_examples: optional Array[Hash[Symbol, untyped]]

strict: optional bool

When true, guarantees schema validation on tool names and inputs



class Message { type: :message, id, container, 8 more }



type: :message

Object type.

For Messages, this is always `"message"`.



id: String

Unique object identifier.

The format and length of IDs may change over time.



container: [Container](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { id, expires\_at, skills } | nil

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.

id: String

Identifier for the container used in this request



expires\_at: Time

The time at which the container will expire.

formatdate-time



skills: Array[[ContainerSkill](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type, skill\_id, version }] | nil

Skills loaded in the container



type: :anthropic | :custom

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

:anthropic

:custom



skill\_id: String

Skill ID

minLength1

maxLength64



version: String

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



content: Array[[ContentBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)]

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

class TextBlock { type: :text, citations, text }



class ThinkingBlock { type: :thinking, signature, thinking }

type: :thinking



signature: String

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

thinking: String

The text of Claude's thinking process for this block.



class RedactedThinkingBlock { type: :redacted\_thinking, data }

type: :redacted\_thinking



data: String

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



class ToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class ServerToolUseBlock { type: :server\_tool\_use, id, caller\_, 2 more }



class WebSearchToolResultBlock { type: :web\_search\_tool\_result, caller\_, content, tool\_use\_id }



class WebFetchToolResultBlock { type: :web\_fetch\_tool\_result, caller\_, content, tool\_use\_id }



class CodeExecutionToolResultBlock { type: :code\_execution\_tool\_result, content, tool\_use\_id }

type: :code\_execution\_tool\_result



content: [CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



tool\_use\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class BashCodeExecutionToolResultBlock { type: :bash\_code\_execution\_tool\_result, content, tool\_use\_id }



class TextEditorCodeExecutionToolResultBlock { type: :text\_editor\_code\_execution\_tool\_result, content, tool\_use\_id }



class ToolSearchToolResultBlock { type: :tool\_search\_tool\_result, content, tool\_use\_id }



class ContainerUploadBlock { type: :container\_upload, file\_id }

Response model for a file uploaded to the container.

type: :container\_upload

file\_id: String



diagnostics: [Diagnostics](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { cache\_miss\_reason } | nil

Request-level diagnostics. `null` when the request did not supply `diagnostics`, or when it did and no prompt-cache divergence was detected.



cache\_miss\_reason: [CacheMissReason](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | nil

Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed.

One of the following:



model: [Model](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:

:"claude-haiku-5-5"

Fastest model for high-volume, real-time tasks

:"claude-sonnet-5-5"

Efficient model for coding and agents

:"claude-fable-5-1"

Frontier intelligence for ambitious tasks across coding, scientific discovery, and enterprise workflows

:"claude-opus-5-5"

Powerful intelligence for coding, knowledge work, and long-running agents

:"claude-mythos-5-1"

Our most capable model for cybersecurity and biology research, available through trusted access programs

:"claude-sonnet-5"

Efficient model for coding and agents

:"claude-fable-5"

Next generation of intelligence for the hardest knowledge work and coding problems

:"claude-mythos-5"

Most capable model for cybersecurity and biology research

:"claude-opus-5"

Powerful intelligence for long-running agents and coding

:"claude-opus-4-8"

Powerful intelligence for long-running agents and coding

:"claude-opus-4-7"

Powerful intelligence for long-running agents and coding

:"claude-opus-4-6"

Powerful intelligence for long-running agents and coding

:"claude-sonnet-4-6"

Best combination of speed and intelligence

:"claude-haiku-4-5"

:"claude-haiku-4-5-20251001"

:"claude-opus-4-5"

Powerful intelligence for long-running agents and coding

:"claude-opus-4-5-20251101"

Powerful intelligence for long-running agents and coding



:"claude-mythos-preview"⁠Deprecated

New class of intelligence, strongest in coding and cybersecurity

Will reach end-of-life on June 30, 2026. Please migrate to claude-mythos-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



:"claude-sonnet-4-5"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



:"claude-sonnet-4-5-20250929"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.

String = String



role: :assistant

Conversational role of the generated message.

This will always be `"assistant"`.



stop\_details: [RefusalStopDetails](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :refusal, category, explanation } | nil

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.

type: :refusal



category: :cyber | :bio | :frontier\_llm | 2 more | nil

The policy category that triggered the refusal.

`null` when the refusal doesn't map to a named category.

One of the following:

:cyber

The request could enable cyber harm, such as malware or exploit development. Benign cybersecurity work can also trigger this category.

:bio

The request could enable biological harm, such as dangerous lab methods. Beneficial life sciences work can also trigger this category.

:frontier\_llm

The request could assist the development of competing AI models, which is restricted under [Anthropic's commercial terms](https://www.anthropic.com/legal/commercial-terms). Benign machine learning work can also trigger this category.

:reasoning\_extraction

The request asks the model to reproduce its internal reasoning in the response text. To get reasoning in a structured form instead, use [adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking).

:general\_harms

The request could be related to an area that was determined as harmful. Benign work might sometimes trigger this category.



explanation: String | nil

Human-readable explanation of the refusal.

This text is not guaranteed to be stable. `null` when no explanation is available for the category.



stop\_reason: [StopReason](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | nil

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

:end\_turn

:max\_tokens

:stop\_sequence

:tool\_use

:pause\_turn

:refusal

:model\_context\_window\_exceeded



stop\_sequence: String | nil

Which custom stop sequence was generated, if any.

This value will be a non-null string if one of your custom stop sequences was generated.



usage: [Usage](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { cache\_creation, cache\_creation\_input\_tokens, cache\_read\_input\_tokens, 7 more }

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



type MessageCountTokensTool = [Tool](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ToolBash20250124](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [CodeExecutionTool20250522](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | 18 more

One of the following:



class Tool { type, input\_schema, name, 7 more }



class ToolBash20250124 { type: :bash\_20250124, name, allowed\_callers, 4 more }



class CodeExecutionTool20250522 { type: :code\_execution\_20250522, name, allowed\_callers, 3 more }



class CodeExecutionTool20250825 { type: :code\_execution\_20250825, name, allowed\_callers, 3 more }



class CodeExecutionTool20260120 { type: :code\_execution\_20260120, name, allowed\_callers, 3 more }

Code execution tool with REPL state persistence (daemon mode + gVisor checkpoint).



class CodeExecutionTool20260521 { type: :code\_execution\_20260521, name, allowed\_callers, 3 more }

Code execution tool with REPL state persistence.



class BrowserToolset20260801 { type: :browser\_toolset\_20260801, cache\_control, configs }

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.



class MemoryTool20250818 { type: :memory\_20250818, name, allowed\_callers, 4 more }



class ComputerToolset20260801 { type: :computer\_toolset\_20260801, cache\_control, configs }

The computer toolset: a single `tools[]` entry (carrying no
`name`) that declares the computer tool family. The model is
served the family's tool with any members disabled via `configs`
removed from its schema. Every member is enabled by default, zoom
included. The single-tool options `display_number` and
`enable_zoom` are not fields of a toolset entry — it carries only
`type`, `configs`, and `cache_control`; zoom is controlled
via `configs.zoom.enabled`.



class ToolTextEditor20250124 { type: :text\_editor\_20250124, name, allowed\_callers, 4 more }



class ToolTextEditor20250429 { type: :text\_editor\_20250429, name, allowed\_callers, 4 more }



class ToolTextEditor20250728 { type: :text\_editor\_20250728, name, allowed\_callers, 5 more }



class WebSearchTool20250305 { type: :web\_search\_20250305, name, allowed\_callers, 7 more }



class WebFetchTool20250910 { type: :web\_fetch\_20250910, name, allowed\_callers, 9 more }



class WebSearchTool20260209 { type: :web\_search\_20260209, name, allowed\_callers, 7 more }



class WebFetchTool20260209 { type: :web\_fetch\_20260209, name, allowed\_callers, 9 more }



class WebFetchTool20260309 { type: :web\_fetch\_20260309, name, allowed\_callers, 10 more }

Web fetch tool with use\_cache parameter for bypassing cached content.



class WebSearchTool20260318 { type: :web\_search\_20260318, name, allowed\_callers, 8 more }



class WebFetchTool20260318 { type: :web\_fetch\_20260318, name, allowed\_callers, 11 more }



class ToolSearchToolBm25\_20251119 { type, name, allowed\_callers, 3 more }



class ToolSearchToolRegex20251119 { type, name, allowed\_callers, 3 more }



type MessageCreateParamsContainer = [ContainerParams](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | String

Container identifier for reuse across requests.

One of the following:



class ContainerParams { id, skills }

Container parameters with skills to be loaded.

id: optional String | nil

Container id



skills: optional Array[[SkillParams](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type, skill\_id, version }] | nil

List of skills to load in the container

maxItems20



type: :anthropic | :custom

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

:anthropic

:custom



skill\_id: String

Skill ID

minLength1

maxLength64



version: optional String

Skill version or 'latest' for most recent version

minLength1

maxLength64

String = String



class MessageDeltaUsage { cache\_creation\_input\_tokens, cache\_read\_input\_tokens, input\_tokens, 3 more }



cache\_creation\_input\_tokens: Integer | nil

The cumulative number of input tokens used to create the cache entry.

minimum0



cache\_read\_input\_tokens: Integer | nil

The cumulative number of input tokens read from the cache.

minimum0



input\_tokens: Integer | nil

The cumulative number of input tokens which were used.

minimum0

output\_tokens: Integer

The cumulative number of output tokens which were used.



output\_tokens\_details: [OutputTokensDetails](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { thinking\_tokens } | nil

Breakdown of output tokens by category.

`output_tokens` remains the inclusive, authoritative total used for billing.
This object provides a read-only decomposition for observability — for example,
how many of the billed output tokens were spent on internal reasoning that may
have been summarized before being returned to you.



thinking\_tokens: Integer

Number of output tokens the model generated as internal reasoning, including
the thinking-block delimiter tokens.

Reflects the raw reasoning the model produced, not the (possibly shorter)
summarized thinking text returned in the response body. Computed by
re-tokenizing the raw reasoning text, so it may differ from the model's exact
generation count by a small number of tokens. Always ≤ `output_tokens`;
`output_tokens - thinking_tokens` approximates the non-reasoning output.

minimum0



server\_tool\_use: [ServerToolUsage](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { web\_fetch\_requests, web\_search\_requests } | nil

The number of server tool requests.



web\_fetch\_requests: Integer

The number of web fetch tool requests.

minimum0



web\_search\_requests: Integer

The number of web search tool requests.

minimum0



class MessageParam { content, role }



content: String | Array[[ContentBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)]

One of the following:

String = String



UnionMember1 = Array[[ContentBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)]

One of the following:



class TextBlockParam { type: :text, text, cache\_control, citations }



class ImageBlockParam { type: :image, source, cache\_control, transformations }



class DocumentBlockParam { type: :document, source, cache\_control, 3 more }



class SearchResultBlockParam { type: :search\_result, content, source, 3 more }



class ThinkingBlockParam { type: :thinking, signature, thinking }

type: :thinking



signature: String

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

thinking: String

The `thinking` text of this block as returned by the API.



class RedactedThinkingBlockParam { type: :redacted\_thinking, data }

type: :redacted\_thinking

data: String

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



class ToolUseBlockParam { type: :tool\_use, id, input, 4 more }



class ToolResultBlockParam { type: :tool\_result, tool\_use\_id, cache\_control, 3 more }



class ServerToolUseBlockParam { type: :server\_tool\_use, id, input, 3 more }



class WebSearchToolResultBlockParam { type: :web\_search\_tool\_result, content, tool\_use\_id, 2 more }



class WebFetchToolResultBlockParam { type: :web\_fetch\_tool\_result, content, tool\_use\_id, 2 more }



class CodeExecutionToolResultBlockParam { type: :code\_execution\_tool\_result, content, tool\_use\_id, cache\_control }

type: :code\_execution\_tool\_result



content: [CodeExecutionToolResultBlockParamContent](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



tool\_use\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



class BashCodeExecutionToolResultBlockParam { type: :bash\_code\_execution\_tool\_result, content, tool\_use\_id, cache\_control }



class TextEditorCodeExecutionToolResultBlockParam { type: :text\_editor\_code\_execution\_tool\_result, content, tool\_use\_id, cache\_control }



class ToolSearchToolResultBlockParam { type: :tool\_search\_tool\_result, content, tool\_use\_id, cache\_control }



class ContainerUploadBlockParam { type: :container\_upload, file\_id, cache\_control }

A content block that represents a file to be uploaded to the container
Files uploaded via this block will be available in the container's input directory.

type: :container\_upload

file\_id: String



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



role: :user | :assistant | :system

One of the following:

:user

:assistant

:system



class MessageTokensCount { input\_tokens }

input\_tokens: Integer

The total number of tokens across the provided list of messages, system prompt, and tools.



class Metadata { user\_id }



user\_id: optional String | nil

An external identifier for the user who is associated with the request.

This should be a uuid, hash value, or other opaque identifier. Anthropic may use this id to help detect abuse. Do not include any identifying information such as name, email address, or phone number.

maxLength512



type Model = :"claude-haiku-5-5" | :"claude-sonnet-5-5" | :"claude-fable-5-1" | 17 more | String

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:

:"claude-haiku-5-5"

Fastest model for high-volume, real-time tasks

:"claude-sonnet-5-5"

Efficient model for coding and agents

:"claude-fable-5-1"

Frontier intelligence for ambitious tasks across coding, scientific discovery, and enterprise workflows

:"claude-opus-5-5"

Powerful intelligence for coding, knowledge work, and long-running agents

:"claude-mythos-5-1"

Our most capable model for cybersecurity and biology research, available through trusted access programs

:"claude-sonnet-5"

Efficient model for coding and agents

:"claude-fable-5"

Next generation of intelligence for the hardest knowledge work and coding problems

:"claude-mythos-5"

Most capable model for cybersecurity and biology research

:"claude-opus-5"

Powerful intelligence for long-running agents and coding

:"claude-opus-4-8"

Powerful intelligence for long-running agents and coding

:"claude-opus-4-7"

Powerful intelligence for long-running agents and coding

:"claude-opus-4-6"

Powerful intelligence for long-running agents and coding

:"claude-sonnet-4-6"

Best combination of speed and intelligence

:"claude-haiku-4-5"

:"claude-haiku-4-5-20251001"

:"claude-opus-4-5"

Powerful intelligence for long-running agents and coding

:"claude-opus-4-5-20251101"

Powerful intelligence for long-running agents and coding



:"claude-mythos-preview"⁠Deprecated

New class of intelligence, strongest in coding and cybersecurity

Will reach end-of-life on June 30, 2026. Please migrate to claude-mythos-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



:"claude-sonnet-4-5"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



:"claude-sonnet-4-5-20250929"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.

String = String



class OutputConfig { effort, format\_ }



effort: optional :low | :medium | :high | 2 more | nil

How much effort the model should put into its response. Higher effort levels may result in more thorough analysis but take longer.

Valid values are `low`, `medium`, `high`, `xhigh`, or `max`.

One of the following:

:low

:medium

:high

:xhigh

:max



format\_: optional [JSONOutputFormat](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :json\_schema, schema } | nil

A schema to specify Claude's output format in responses. See [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)

type: :json\_schema

schema: Hash[Symbol, untyped]

The JSON schema of the format



class OutputTokensDetails { thinking\_tokens }



thinking\_tokens: Integer

Number of output tokens the model generated as internal reasoning, including
the thinking-block delimiter tokens.

Reflects the raw reasoning the model produced, not the (possibly shorter)
summarized thinking text returned in the response body. Computed by
re-tokenizing the raw reasoning text, so it may differ from the model's exact
generation count by a small number of tokens. Always ≤ `output_tokens`;
`output_tokens - thinking_tokens` approximates the non-reasoning output.

minimum0



class PlainTextSource { type: :text, data, media\_type }

type: :text

data: String

media\_type: :"text/plain"



type RawContentBlockDelta = [TextDelta](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [InputJSONDelta](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [CitationsDelta](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | 2 more

One of the following:



class TextDelta { type: :text\_delta, text }

type: :text\_delta

text: String



class InputJSONDelta { type: :input\_json\_delta, partial\_json }

type: :input\_json\_delta

partial\_json: String



class CitationsDelta { type: :citations\_delta, citation }



class ThinkingDelta { type: :thinking\_delta, thinking }

type: :thinking\_delta

thinking: String

The incremental `thinking` text for this content block. Concatenate the `thinking` values of successive `thinking_delta` events to assemble the block's full `thinking` value.



class SignatureDelta { type: :signature\_delta, signature }

type: :signature\_delta

signature: String

The `signature` for this thinking block: an opaque value used to verify that the block was generated by Claude when it is passed back to the API. Delivered in a `signature_delta` event just before the block's `content_block_stop` event.



class RawContentBlockDeltaEvent { type: :content\_block\_delta, delta, index }

type: :content\_block\_delta



delta: [RawContentBlockDelta](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class TextDelta { type: :text\_delta, text }

type: :text\_delta

text: String



class InputJSONDelta { type: :input\_json\_delta, partial\_json }

type: :input\_json\_delta

partial\_json: String



class CitationsDelta { type: :citations\_delta, citation }



class ThinkingDelta { type: :thinking\_delta, thinking }

type: :thinking\_delta

thinking: String

The incremental `thinking` text for this content block. Concatenate the `thinking` values of successive `thinking_delta` events to assemble the block's full `thinking` value.



class SignatureDelta { type: :signature\_delta, signature }

type: :signature\_delta

signature: String

The `signature` for this thinking block: an opaque value used to verify that the block was generated by Claude when it is passed back to the API. Delivered in a `signature_delta` event just before the block's `content_block_stop` event.

index: Integer



class RawContentBlockStartEvent { type: :content\_block\_start, content\_block, index }

type: :content\_block\_start



content\_block: [TextBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ThinkingBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [RedactedThinkingBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | 9 more

One of the following:



class TextBlock { type: :text, citations, text }



class ThinkingBlock { type: :thinking, signature, thinking }

type: :thinking



signature: String

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

thinking: String

The text of Claude's thinking process for this block.



class RedactedThinkingBlock { type: :redacted\_thinking, data }

type: :redacted\_thinking



data: String

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



class ToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class ServerToolUseBlock { type: :server\_tool\_use, id, caller\_, 2 more }



class WebSearchToolResultBlock { type: :web\_search\_tool\_result, caller\_, content, tool\_use\_id }



class WebFetchToolResultBlock { type: :web\_fetch\_tool\_result, caller\_, content, tool\_use\_id }



class CodeExecutionToolResultBlock { type: :code\_execution\_tool\_result, content, tool\_use\_id }

type: :code\_execution\_tool\_result



content: [CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



tool\_use\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class BashCodeExecutionToolResultBlock { type: :bash\_code\_execution\_tool\_result, content, tool\_use\_id }



class TextEditorCodeExecutionToolResultBlock { type: :text\_editor\_code\_execution\_tool\_result, content, tool\_use\_id }



class ToolSearchToolResultBlock { type: :tool\_search\_tool\_result, content, tool\_use\_id }



class ContainerUploadBlock { type: :container\_upload, file\_id }

Response model for a file uploaded to the container.

type: :container\_upload

file\_id: String

index: Integer



class RawContentBlockStopEvent { type: :content\_block\_stop, index }

type: :content\_block\_stop

index: Integer



class RawMessageDeltaEvent { type: :message\_delta, delta, usage }

type: :message\_delta



delta: Delta{ container, stop\_details, stop\_reason, stop\_sequence}



container: [Container](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { id, expires\_at, skills } | nil

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.

id: String

Identifier for the container used in this request



expires\_at: Time

The time at which the container will expire.

formatdate-time



skills: Array[[ContainerSkill](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type, skill\_id, version }] | nil

Skills loaded in the container



type: :anthropic | :custom

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

:anthropic

:custom



skill\_id: String

Skill ID

minLength1

maxLength64



version: String

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



stop\_details: [RefusalStopDetails](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :refusal, category, explanation } | nil

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.

type: :refusal



category: :cyber | :bio | :frontier\_llm | 2 more | nil

The policy category that triggered the refusal.

`null` when the refusal doesn't map to a named category.

One of the following:

:cyber

The request could enable cyber harm, such as malware or exploit development. Benign cybersecurity work can also trigger this category.

:bio

The request could enable biological harm, such as dangerous lab methods. Beneficial life sciences work can also trigger this category.

:frontier\_llm

The request could assist the development of competing AI models, which is restricted under [Anthropic's commercial terms](https://www.anthropic.com/legal/commercial-terms). Benign machine learning work can also trigger this category.

:reasoning\_extraction

The request asks the model to reproduce its internal reasoning in the response text. To get reasoning in a structured form instead, use [adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking).

:general\_harms

The request could be related to an area that was determined as harmful. Benign work might sometimes trigger this category.



explanation: String | nil

Human-readable explanation of the refusal.

This text is not guaranteed to be stable. `null` when no explanation is available for the category.



stop\_reason: [StopReason](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | nil

One of the following:

:end\_turn

:max\_tokens

:stop\_sequence

:tool\_use

:pause\_turn

:refusal

:model\_context\_window\_exceeded

stop\_sequence: String | nil



usage: [MessageDeltaUsage](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { cache\_creation\_input\_tokens, cache\_read\_input\_tokens, input\_tokens, 3 more }

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



class RawMessageStartEvent { type: :message\_start, message }

type: :message\_start



message: [Message](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :message, id, container, 8 more }



type: :message

Object type.

For Messages, this is always `"message"`.



id: String

Unique object identifier.

The format and length of IDs may change over time.



container: [Container](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { id, expires\_at, skills } | nil

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.

id: String

Identifier for the container used in this request



expires\_at: Time

The time at which the container will expire.

formatdate-time



skills: Array[[ContainerSkill](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type, skill\_id, version }] | nil

Skills loaded in the container



type: :anthropic | :custom

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

:anthropic

:custom



skill\_id: String

Skill ID

minLength1

maxLength64



version: String

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



content: Array[[ContentBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)]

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

class TextBlock { type: :text, citations, text }



class ThinkingBlock { type: :thinking, signature, thinking }

type: :thinking



signature: String

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

thinking: String

The text of Claude's thinking process for this block.



class RedactedThinkingBlock { type: :redacted\_thinking, data }

type: :redacted\_thinking



data: String

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



class ToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class ServerToolUseBlock { type: :server\_tool\_use, id, caller\_, 2 more }



class WebSearchToolResultBlock { type: :web\_search\_tool\_result, caller\_, content, tool\_use\_id }



class WebFetchToolResultBlock { type: :web\_fetch\_tool\_result, caller\_, content, tool\_use\_id }



class CodeExecutionToolResultBlock { type: :code\_execution\_tool\_result, content, tool\_use\_id }

type: :code\_execution\_tool\_result



content: [CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



tool\_use\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class BashCodeExecutionToolResultBlock { type: :bash\_code\_execution\_tool\_result, content, tool\_use\_id }



class TextEditorCodeExecutionToolResultBlock { type: :text\_editor\_code\_execution\_tool\_result, content, tool\_use\_id }



class ToolSearchToolResultBlock { type: :tool\_search\_tool\_result, content, tool\_use\_id }



class ContainerUploadBlock { type: :container\_upload, file\_id }

Response model for a file uploaded to the container.

type: :container\_upload

file\_id: String



diagnostics: [Diagnostics](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { cache\_miss\_reason } | nil

Request-level diagnostics. `null` when the request did not supply `diagnostics`, or when it did and no prompt-cache divergence was detected.



cache\_miss\_reason: [CacheMissReason](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | nil

Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed.

One of the following:



model: [Model](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:

:"claude-haiku-5-5"

Fastest model for high-volume, real-time tasks

:"claude-sonnet-5-5"

Efficient model for coding and agents

:"claude-fable-5-1"

Frontier intelligence for ambitious tasks across coding, scientific discovery, and enterprise workflows

:"claude-opus-5-5"

Powerful intelligence for coding, knowledge work, and long-running agents

:"claude-mythos-5-1"

Our most capable model for cybersecurity and biology research, available through trusted access programs

:"claude-sonnet-5"

Efficient model for coding and agents

:"claude-fable-5"

Next generation of intelligence for the hardest knowledge work and coding problems

:"claude-mythos-5"

Most capable model for cybersecurity and biology research

:"claude-opus-5"

Powerful intelligence for long-running agents and coding

:"claude-opus-4-8"

Powerful intelligence for long-running agents and coding

:"claude-opus-4-7"

Powerful intelligence for long-running agents and coding

:"claude-opus-4-6"

Powerful intelligence for long-running agents and coding

:"claude-sonnet-4-6"

Best combination of speed and intelligence

:"claude-haiku-4-5"

:"claude-haiku-4-5-20251001"

:"claude-opus-4-5"

Powerful intelligence for long-running agents and coding

:"claude-opus-4-5-20251101"

Powerful intelligence for long-running agents and coding



:"claude-mythos-preview"⁠Deprecated

New class of intelligence, strongest in coding and cybersecurity

Will reach end-of-life on June 30, 2026. Please migrate to claude-mythos-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



:"claude-sonnet-4-5"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



:"claude-sonnet-4-5-20250929"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.

String = String



role: :assistant

Conversational role of the generated message.

This will always be `"assistant"`.



stop\_details: [RefusalStopDetails](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :refusal, category, explanation } | nil

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.

type: :refusal



category: :cyber | :bio | :frontier\_llm | 2 more | nil

The policy category that triggered the refusal.

`null` when the refusal doesn't map to a named category.

One of the following:

:cyber

The request could enable cyber harm, such as malware or exploit development. Benign cybersecurity work can also trigger this category.

:bio

The request could enable biological harm, such as dangerous lab methods. Beneficial life sciences work can also trigger this category.

:frontier\_llm

The request could assist the development of competing AI models, which is restricted under [Anthropic's commercial terms](https://www.anthropic.com/legal/commercial-terms). Benign machine learning work can also trigger this category.

:reasoning\_extraction

The request asks the model to reproduce its internal reasoning in the response text. To get reasoning in a structured form instead, use [adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking).

:general\_harms

The request could be related to an area that was determined as harmful. Benign work might sometimes trigger this category.



explanation: String | nil

Human-readable explanation of the refusal.

This text is not guaranteed to be stable. `null` when no explanation is available for the category.



stop\_reason: [StopReason](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | nil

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

:end\_turn

:max\_tokens

:stop\_sequence

:tool\_use

:pause\_turn

:refusal

:model\_context\_window\_exceeded



stop\_sequence: String | nil

Which custom stop sequence was generated, if any.

This value will be a non-null string if one of your custom stop sequences was generated.



usage: [Usage](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { cache\_creation, cache\_creation\_input\_tokens, cache\_read\_input\_tokens, 7 more }

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



class RawMessageStopEvent { type: :message\_stop }

type: :message\_stop



type RawMessageStreamEvent = [RawMessageStartEvent](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [RawMessageDeltaEvent](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [RawMessageStopEvent](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | 3 more

One of the following:



class RawMessageStartEvent { type: :message\_start, message }

type: :message\_start



message: [Message](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :message, id, container, 8 more }



class RawMessageDeltaEvent { type: :message\_delta, delta, usage }



class RawMessageStopEvent { type: :message\_stop }

type: :message\_stop



class RawContentBlockStartEvent { type: :content\_block\_start, content\_block, index }



class RawContentBlockDeltaEvent { type: :content\_block\_delta, delta, index }

type: :content\_block\_delta



delta: [RawContentBlockDelta](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

index: Integer



class RawContentBlockStopEvent { type: :content\_block\_stop, index }

type: :content\_block\_stop

index: Integer



class RedactedThinkingBlock { type: :redacted\_thinking, data }

type: :redacted\_thinking



data: String

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



class RedactedThinkingBlockParam { type: :redacted\_thinking, data }

type: :redacted\_thinking

data: String

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



class RefusalStopDetails { type: :refusal, category, explanation }

Structured information about a refusal.

type: :refusal



category: :cyber | :bio | :frontier\_llm | 2 more | nil

The policy category that triggered the refusal.

`null` when the refusal doesn't map to a named category.

One of the following:

:cyber

The request could enable cyber harm, such as malware or exploit development. Benign cybersecurity work can also trigger this category.

:bio

The request could enable biological harm, such as dangerous lab methods. Beneficial life sciences work can also trigger this category.

:frontier\_llm

The request could assist the development of competing AI models, which is restricted under [Anthropic's commercial terms](https://www.anthropic.com/legal/commercial-terms). Benign machine learning work can also trigger this category.

:reasoning\_extraction

The request asks the model to reproduce its internal reasoning in the response text. To get reasoning in a structured form instead, use [adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking).

:general\_harms

The request could be related to an area that was determined as harmful. Benign work might sometimes trigger this category.



explanation: String | nil

Human-readable explanation of the refusal.

This text is not guaranteed to be stable. `null` when no explanation is available for the category.



class SearchResultBlockParam { type: :search\_result, content, source, 3 more }

type: :search\_result



content: Array[[TextBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :text, text, cache\_control, citations }]

type: :text



text: String

minLength1



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



citations: optional Array[[TextCitationParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)] | nil

One of the following:



class CitationCharLocationParam { type: :char\_location, cited\_text, document\_index, 3 more }

type: :char\_location

cited\_text: String



document\_index: Integer

minimum0



document\_title: String | nil

minLength1

maxLength500

end\_char\_index: Integer



start\_char\_index: Integer

minimum0



class CitationPageLocationParam { type: :page\_location, cited\_text, document\_index, 3 more }

type: :page\_location

cited\_text: String



document\_index: Integer

minimum0



document\_title: String | nil

minLength1

maxLength500

end\_page\_number: Integer



start\_page\_number: Integer

minimum1



class CitationContentBlockLocationParam { type: :content\_block\_location, cited\_text, document\_index, 3 more }

type: :content\_block\_location



cited\_text: String

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: Integer

minimum0



document\_title: String | nil

minLength1

maxLength500



end\_block\_index: Integer

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



start\_block\_index: Integer

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationWebSearchResultLocationParam { type: :web\_search\_result\_location, cited\_text, encrypted\_index, 2 more }

type: :web\_search\_result\_location

cited\_text: String

encrypted\_index: String



title: String | nil

minLength1

maxLength512



url: String

minLength1



class CitationSearchResultLocationParam { type: :search\_result\_location, cited\_text, end\_block\_index, 4 more }

type: :search\_result\_location



cited\_text: String

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: Integer

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: Integer

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: String



start\_block\_index: Integer

0-based index of the first cited block in the source's `content` array.

minimum0

title: String | nil

source: String

title: String



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



citations: optional [CitationsConfigParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { enabled }

enabled: optional bool



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolUsage { web\_fetch\_requests, web\_search\_requests }



web\_fetch\_requests: Integer

The number of web fetch tool requests.

minimum0



web\_search\_requests: Integer

The number of web search tool requests.

minimum0



class ServerToolUseBlock { type: :server\_tool\_use, id, caller\_, 2 more }

type: :server\_tool\_use



id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



caller\_: [DirectCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ServerToolCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: Hash[Symbol, untyped]



name: :web\_search | :web\_fetch | :code\_execution | 4 more

One of the following:

:web\_search

:web\_fetch

:code\_execution

:bash\_code\_execution

:text\_editor\_code\_execution

:tool\_search\_tool\_regex

:tool\_search\_tool\_bm25



class ServerToolUseBlockParam { type: :server\_tool\_use, id, input, 3 more }

type: :server\_tool\_use



id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: Hash[Symbol, untyped]



name: :web\_search | :web\_fetch | :code\_execution | 4 more

One of the following:

:web\_search

:web\_fetch

:code\_execution

:bash\_code\_execution

:text\_editor\_code\_execution

:tool\_search\_tool\_regex

:tool\_search\_tool\_bm25



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



caller\_: optional [DirectCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ServerToolCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class SignatureDelta { type: :signature\_delta, signature }

type: :signature\_delta

signature: String

The `signature` for this thinking block: an opaque value used to verify that the block was generated by Claude when it is passed back to the API. Delivered in a `signature_delta` event just before the block's `content_block_stop` event.



class SkillParams { type, skill\_id, version }

Specification for a skill to be loaded in a container (request model).



type: :anthropic | :custom

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

:anthropic

:custom



skill\_id: String

Skill ID

minLength1

maxLength64



version: optional String

Skill version or 'latest' for most recent version

minLength1

maxLength64



type StopReason = :end\_turn | :max\_tokens | :stop\_sequence | 4 more

One of the following:

:end\_turn

:max\_tokens

:stop\_sequence

:tool\_use

:pause\_turn

:refusal

:model\_context\_window\_exceeded



class TextBlock { type: :text, citations, text }

type: :text



citations: Array[[TextCitation](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)] | nil

Citations supporting the text block.

The type of citation returned will depend on the type of document being cited. Citing a PDF results in `page_location`, plain text results in `char_location`, and content document results in `content_block_location`.

One of the following:



class CitationCharLocation { type: :char\_location, cited\_text, document\_index, 4 more }

type: :char\_location

cited\_text: String



document\_index: Integer

minimum0

document\_title: String | nil

end\_char\_index: Integer

file\_id: String | nil



start\_char\_index: Integer

minimum0



class CitationPageLocation { type: :page\_location, cited\_text, document\_index, 4 more }

type: :page\_location

cited\_text: String



document\_index: Integer

minimum0

document\_title: String | nil

end\_page\_number: Integer

file\_id: String | nil



start\_page\_number: Integer

minimum1



class CitationContentBlockLocation { type: :content\_block\_location, cited\_text, document\_index, 4 more }

type: :content\_block\_location



cited\_text: String

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: Integer

minimum0

document\_title: String | nil



end\_block\_index: Integer

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

file\_id: String | nil



start\_block\_index: Integer

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationsWebSearchResultLocation { type: :web\_search\_result\_location, cited\_text, encrypted\_index, 2 more }

type: :web\_search\_result\_location

cited\_text: String

encrypted\_index: String



title: String | nil

maxLength512

url: String



class CitationsSearchResultLocation { type: :search\_result\_location, cited\_text, end\_block\_index, 4 more }

type: :search\_result\_location



cited\_text: String

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: Integer

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: Integer

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: String



start\_block\_index: Integer

0-based index of the first cited block in the source's `content` array.

minimum0

title: String | nil

text: String



class TextBlockParam { type: :text, text, cache\_control, citations }

type: :text



text: String

minLength1



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



citations: optional Array[[TextCitationParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)] | nil

One of the following:



class CitationCharLocationParam { type: :char\_location, cited\_text, document\_index, 3 more }

type: :char\_location

cited\_text: String



document\_index: Integer

minimum0



document\_title: String | nil

minLength1

maxLength500

end\_char\_index: Integer



start\_char\_index: Integer

minimum0



class CitationPageLocationParam { type: :page\_location, cited\_text, document\_index, 3 more }

type: :page\_location

cited\_text: String



document\_index: Integer

minimum0



document\_title: String | nil

minLength1

maxLength500

end\_page\_number: Integer



start\_page\_number: Integer

minimum1



class CitationContentBlockLocationParam { type: :content\_block\_location, cited\_text, document\_index, 3 more }

type: :content\_block\_location



cited\_text: String

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: Integer

minimum0



document\_title: String | nil

minLength1

maxLength500



end\_block\_index: Integer

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



start\_block\_index: Integer

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationWebSearchResultLocationParam { type: :web\_search\_result\_location, cited\_text, encrypted\_index, 2 more }

type: :web\_search\_result\_location

cited\_text: String

encrypted\_index: String



title: String | nil

minLength1

maxLength512



url: String

minLength1



class CitationSearchResultLocationParam { type: :search\_result\_location, cited\_text, end\_block\_index, 4 more }

type: :search\_result\_location



cited\_text: String

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: Integer

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: Integer

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: String



start\_block\_index: Integer

0-based index of the first cited block in the source's `content` array.

minimum0

title: String | nil



type TextCitation = [CitationCharLocation](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [CitationPageLocation](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [CitationContentBlockLocation](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | 2 more

One of the following:



class CitationCharLocation { type: :char\_location, cited\_text, document\_index, 4 more }

type: :char\_location

cited\_text: String



document\_index: Integer

minimum0

document\_title: String | nil

end\_char\_index: Integer

file\_id: String | nil



start\_char\_index: Integer

minimum0



class CitationPageLocation { type: :page\_location, cited\_text, document\_index, 4 more }

type: :page\_location

cited\_text: String



document\_index: Integer

minimum0

document\_title: String | nil

end\_page\_number: Integer

file\_id: String | nil



start\_page\_number: Integer

minimum1



class CitationContentBlockLocation { type: :content\_block\_location, cited\_text, document\_index, 4 more }

type: :content\_block\_location



cited\_text: String

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: Integer

minimum0

document\_title: String | nil



end\_block\_index: Integer

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

file\_id: String | nil



start\_block\_index: Integer

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationsWebSearchResultLocation { type: :web\_search\_result\_location, cited\_text, encrypted\_index, 2 more }

type: :web\_search\_result\_location

cited\_text: String

encrypted\_index: String



title: String | nil

maxLength512

url: String



class CitationsSearchResultLocation { type: :search\_result\_location, cited\_text, end\_block\_index, 4 more }

type: :search\_result\_location



cited\_text: String

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: Integer

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: Integer

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: String



start\_block\_index: Integer

0-based index of the first cited block in the source's `content` array.

minimum0

title: String | nil



type TextCitationParam = [CitationCharLocationParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [CitationPageLocationParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [CitationContentBlockLocationParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | 2 more

One of the following:



class CitationCharLocationParam { type: :char\_location, cited\_text, document\_index, 3 more }

type: :char\_location

cited\_text: String



document\_index: Integer

minimum0



document\_title: String | nil

minLength1

maxLength500

end\_char\_index: Integer



start\_char\_index: Integer

minimum0



class CitationPageLocationParam { type: :page\_location, cited\_text, document\_index, 3 more }

type: :page\_location

cited\_text: String



document\_index: Integer

minimum0



document\_title: String | nil

minLength1

maxLength500

end\_page\_number: Integer



start\_page\_number: Integer

minimum1



class CitationContentBlockLocationParam { type: :content\_block\_location, cited\_text, document\_index, 3 more }

type: :content\_block\_location



cited\_text: String

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: Integer

minimum0



document\_title: String | nil

minLength1

maxLength500



end\_block\_index: Integer

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



start\_block\_index: Integer

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationWebSearchResultLocationParam { type: :web\_search\_result\_location, cited\_text, encrypted\_index, 2 more }

type: :web\_search\_result\_location

cited\_text: String

encrypted\_index: String



title: String | nil

minLength1

maxLength512



url: String

minLength1



class CitationSearchResultLocationParam { type: :search\_result\_location, cited\_text, end\_block\_index, 4 more }

type: :search\_result\_location



cited\_text: String

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: Integer

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: Integer

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: String



start\_block\_index: Integer

0-based index of the first cited block in the source's `content` array.

minimum0

title: String | nil



class TextDelta { type: :text\_delta, text }

type: :text\_delta

text: String



class TextEditorCodeExecutionCreateResultBlock { type: :text\_editor\_code\_execution\_create\_result, is\_file\_update }

type: :text\_editor\_code\_execution\_create\_result

is\_file\_update: bool



class TextEditorCodeExecutionCreateResultBlockParam { type: :text\_editor\_code\_execution\_create\_result, is\_file\_update }

type: :text\_editor\_code\_execution\_create\_result

is\_file\_update: bool



class TextEditorCodeExecutionStrReplaceResultBlock { type: :text\_editor\_code\_execution\_str\_replace\_result, lines, new\_lines, 3 more }

type: :text\_editor\_code\_execution\_str\_replace\_result

lines: Array[String] | nil

new\_lines: Integer | nil

new\_start: Integer | nil

old\_lines: Integer | nil

old\_start: Integer | nil



class TextEditorCodeExecutionStrReplaceResultBlockParam { type: :text\_editor\_code\_execution\_str\_replace\_result, lines, new\_lines, 3 more }

type: :text\_editor\_code\_execution\_str\_replace\_result

lines: optional Array[String] | nil

new\_lines: optional Integer | nil

new\_start: optional Integer | nil

old\_lines: optional Integer | nil

old\_start: optional Integer | nil



class TextEditorCodeExecutionToolResultBlock { type: :text\_editor\_code\_execution\_tool\_result, content, tool\_use\_id }

type: :text\_editor\_code\_execution\_tool\_result



content: [TextEditorCodeExecutionToolResultError](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [TextEditorCodeExecutionViewResultBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [TextEditorCodeExecutionCreateResultBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [TextEditorCodeExecutionStrReplaceResultBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class TextEditorCodeExecutionToolResultError { type: :text\_editor\_code\_execution\_tool\_result\_error, error\_code, error\_message }

type: :text\_editor\_code\_execution\_tool\_result\_error



error\_code: [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:unavailable

:too\_many\_requests

:execution\_time\_exceeded

:file\_not\_found

error\_message: String | nil



class TextEditorCodeExecutionViewResultBlock { type: :text\_editor\_code\_execution\_view\_result, content, file\_type, 3 more }

type: :text\_editor\_code\_execution\_view\_result

content: String



file\_type: :text | :image | :pdf

One of the following:

:text

:image

:pdf

num\_lines: Integer | nil

start\_line: Integer | nil

total\_lines: Integer | nil



class TextEditorCodeExecutionCreateResultBlock { type: :text\_editor\_code\_execution\_create\_result, is\_file\_update }

type: :text\_editor\_code\_execution\_create\_result

is\_file\_update: bool



class TextEditorCodeExecutionStrReplaceResultBlock { type: :text\_editor\_code\_execution\_str\_replace\_result, lines, new\_lines, 3 more }

type: :text\_editor\_code\_execution\_str\_replace\_result

lines: Array[String] | nil

new\_lines: Integer | nil

new\_start: Integer | nil

old\_lines: Integer | nil

old\_start: Integer | nil



tool\_use\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class TextEditorCodeExecutionToolResultBlockParam { type: :text\_editor\_code\_execution\_tool\_result, content, tool\_use\_id, cache\_control }

type: :text\_editor\_code\_execution\_tool\_result



content: [TextEditorCodeExecutionToolResultErrorParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [TextEditorCodeExecutionViewResultBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [TextEditorCodeExecutionCreateResultBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [TextEditorCodeExecutionStrReplaceResultBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class TextEditorCodeExecutionToolResultErrorParam { type: :text\_editor\_code\_execution\_tool\_result\_error, error\_code, error\_message }

type: :text\_editor\_code\_execution\_tool\_result\_error



error\_code: [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:unavailable

:too\_many\_requests

:execution\_time\_exceeded

:file\_not\_found

error\_message: optional String | nil



class TextEditorCodeExecutionViewResultBlockParam { type: :text\_editor\_code\_execution\_view\_result, content, file\_type, 3 more }

type: :text\_editor\_code\_execution\_view\_result

content: String



file\_type: :text | :image | :pdf

One of the following:

:text

:image

:pdf

num\_lines: optional Integer | nil

start\_line: optional Integer | nil

total\_lines: optional Integer | nil



class TextEditorCodeExecutionCreateResultBlockParam { type: :text\_editor\_code\_execution\_create\_result, is\_file\_update }

type: :text\_editor\_code\_execution\_create\_result

is\_file\_update: bool



class TextEditorCodeExecutionStrReplaceResultBlockParam { type: :text\_editor\_code\_execution\_str\_replace\_result, lines, new\_lines, 3 more }

type: :text\_editor\_code\_execution\_str\_replace\_result

lines: optional Array[String] | nil

new\_lines: optional Integer | nil

new\_start: optional Integer | nil

old\_lines: optional Integer | nil

old\_start: optional Integer | nil



tool\_use\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



class TextEditorCodeExecutionToolResultError { type: :text\_editor\_code\_execution\_tool\_result\_error, error\_code, error\_message }

type: :text\_editor\_code\_execution\_tool\_result\_error



error\_code: [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:unavailable

:too\_many\_requests

:execution\_time\_exceeded

:file\_not\_found

error\_message: String | nil



type TextEditorCodeExecutionToolResultErrorCode = :invalid\_tool\_input | :unavailable | :too\_many\_requests | 2 more

One of the following:

:invalid\_tool\_input

:unavailable

:too\_many\_requests

:execution\_time\_exceeded

:file\_not\_found



class TextEditorCodeExecutionToolResultErrorParam { type: :text\_editor\_code\_execution\_tool\_result\_error, error\_code, error\_message }

type: :text\_editor\_code\_execution\_tool\_result\_error



error\_code: [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:unavailable

:too\_many\_requests

:execution\_time\_exceeded

:file\_not\_found

error\_message: optional String | nil



class TextEditorCodeExecutionViewResultBlock { type: :text\_editor\_code\_execution\_view\_result, content, file\_type, 3 more }

type: :text\_editor\_code\_execution\_view\_result

content: String



file\_type: :text | :image | :pdf

One of the following:

:text

:image

:pdf

num\_lines: Integer | nil

start\_line: Integer | nil

total\_lines: Integer | nil



class TextEditorCodeExecutionViewResultBlockParam { type: :text\_editor\_code\_execution\_view\_result, content, file\_type, 3 more }

type: :text\_editor\_code\_execution\_view\_result

content: String



file\_type: :text | :image | :pdf

One of the following:

:text

:image

:pdf

num\_lines: optional Integer | nil

start\_line: optional Integer | nil

total\_lines: optional Integer | nil



class ThinkingBlock { type: :thinking, signature, thinking }

type: :thinking



signature: String

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

thinking: String

The text of Claude's thinking process for this block.



class ThinkingBlockParam { type: :thinking, signature, thinking }

type: :thinking



signature: String

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

thinking: String

The `thinking` text of this block as returned by the API.



class ThinkingConfigAdaptive { type: :adaptive, display\_ }

type: :adaptive



display\_: optional :summarized | :omitted | nil

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

:summarized

:omitted



class ThinkingConfigBetweenTools { type: :between\_tools }

type: :between\_tools



class ThinkingConfigDisabled { type: :disabled }

type: :disabled



class ThinkingConfigEnabled { type: :enabled, budget\_tokens, display\_ }

type: :enabled



budget\_tokens: Integer

Determines how many tokens Claude can use for its internal reasoning process. Larger budgets can enable more thorough analysis for complex problems, improving response quality.

Must be ≥1024 and less than `max_tokens`.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

minimum1024



display\_: optional :summarized | :omitted | nil

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

:summarized

:omitted



type ThinkingConfigParam = [ThinkingConfigEnabled](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ThinkingConfigDisabled](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ThinkingConfigBetweenTools](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ThinkingConfigAdaptive](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Configuration for Claude's thinking.

With `{"type": "adaptive"}`, Claude decides when and how much to think. With `{"type": "enabled"}` (manual extended thinking), you set a `budget_tokens` of at least 1,024. Thinking tokens count toward your `max_tokens` limit.

Which `type` values are accepted, and what happens when you omit `thinking`, depend on the model. See [thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) for each model's behavior.

One of the following:



class ThinkingConfigEnabled { type: :enabled, budget\_tokens, display\_ }

type: :enabled



budget\_tokens: Integer

Determines how many tokens Claude can use for its internal reasoning process. Larger budgets can enable more thorough analysis for complex problems, improving response quality.

Must be ≥1024 and less than `max_tokens`.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

minimum1024



display\_: optional :summarized | :omitted | nil

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

:summarized

:omitted



class ThinkingConfigDisabled { type: :disabled }

type: :disabled



class ThinkingConfigBetweenTools { type: :between\_tools }

type: :between\_tools



class ThinkingConfigAdaptive { type: :adaptive, display\_ }

type: :adaptive



display\_: optional :summarized | :omitted | nil

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

:summarized

:omitted



class ThinkingDelta { type: :thinking\_delta, thinking }

type: :thinking\_delta

thinking: String

The incremental `thinking` text for this content block. Concatenate the `thinking` values of successive `thinking_delta` events to assemble the block's full `thinking` value.



class Tool { type, input\_schema, name, 7 more }

type: optional :custom | nil



input\_schema: InputSchema{ type, properties, required}

[JSON schema](https://json-schema.org/draft/2020-12) for this tool's input.

This defines the shape of the `input` that your tool accepts and that the model will produce.

type: :object

properties: optional Hash[Symbol, untyped] | nil

required: optional Array[String] | nil



name: String

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

minLength1

maxLength128

pattern^[a-zA-Z0-9\_-]{1,128}$



allowed\_callers: optional Array[:direct | :code\_execution\_20250825 | :code\_execution\_20260120 | :code\_execution\_20260521]

One of the following:

:direct

:code\_execution\_20250825

:code\_execution\_20260120

:code\_execution\_20260521



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"

defer\_loading: optional bool

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



description: optional String

Description of what this tool does.

Tool descriptions should be as detailed as possible. The more information that the model has about what the tool is and how to use it, the better it will perform. You can use natural language descriptions to reinforce important aspects of the tool input JSON schema.

eager\_input\_streaming: optional bool | nil

Enable eager input streaming for this tool. When true, tool input parameters will be streamed incrementally as they are generated, and types will be inferred on-the-fly rather than buffering the full JSON output. When false, streaming is disabled for this tool even if the fine-grained-tool-streaming beta is active. When null (default), uses the default behavior based on beta headers.

input\_examples: optional Array[Hash[Symbol, untyped]]

strict: optional bool

When true, guarantees schema validation on tool names and inputs



class ToolBash20250124 { type: :bash\_20250124, name, allowed\_callers, 4 more }

type: :bash\_20250124



name: :bash

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional Array[:direct | :code\_execution\_20250825 | :code\_execution\_20260120 | :code\_execution\_20260521]

One of the following:

:direct

:code\_execution\_20250825

:code\_execution\_20260120

:code\_execution\_20260521



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"

defer\_loading: optional bool

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

input\_examples: optional Array[Hash[Symbol, untyped]]

strict: optional bool

When true, guarantees schema validation on tool names and inputs



type ToolChoice = [ToolChoiceAuto](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ToolChoiceAny](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ToolChoiceTool](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ToolChoiceNone](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

How the model should use the provided tools. The model can use a specific tool, any available tool, decide by itself, or not use tools at all.

One of the following:



class ToolChoiceAuto { type: :auto, disable\_parallel\_tool\_use }

The model will automatically decide whether to use tools.

type: :auto



disable\_parallel\_tool\_use: optional bool

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output at most one tool use.



class ToolChoiceAny { type: :any, disable\_parallel\_tool\_use }

The model will use any available tools.

type: :any



disable\_parallel\_tool\_use: optional bool

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



class ToolChoiceTool { type: :tool, name, disable\_parallel\_tool\_use }

The model will use the specified tool with `tool_choice.name`.

type: :tool

name: String

The name of the tool to use.



disable\_parallel\_tool\_use: optional bool

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



class ToolChoiceNone { type: :none }

The model will not be allowed to use tools.

type: :none



class ToolChoiceAny { type: :any, disable\_parallel\_tool\_use }

The model will use any available tools.

type: :any



disable\_parallel\_tool\_use: optional bool

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



class ToolChoiceAuto { type: :auto, disable\_parallel\_tool\_use }

The model will automatically decide whether to use tools.

type: :auto



disable\_parallel\_tool\_use: optional bool

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output at most one tool use.



class ToolChoiceNone { type: :none }

The model will not be allowed to use tools.

type: :none



class ToolChoiceTool { type: :tool, name, disable\_parallel\_tool\_use }

The model will use the specified tool with `tool_choice.name`.

type: :tool

name: String

The name of the tool to use.



disable\_parallel\_tool\_use: optional bool

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



class ToolReferenceBlock { type: :tool\_reference, tool\_name }

type: :tool\_reference



tool\_name: String

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



class ToolReferenceBlockParam { type: :tool\_reference, tool\_name, cache\_control }

Tool reference block that can be included in tool\_result content.

type: :tool\_reference



tool\_name: String

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



class ToolResultBlockParam { type: :tool\_result, tool\_use\_id, cache\_control, 3 more }

type: :tool\_result



tool\_use\_id: String

pattern^[a-zA-Z0-9\_-]+$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



content: optional String | Array[[TextBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ImageBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [SearchResultBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | 3 more]

One of the following:

String = String



Content = Array[[TextBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ImageBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [SearchResultBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | 3 more]

One of the following:



class TextBlockParam { type: :text, text, cache\_control, citations }



class ImageBlockParam { type: :image, source, cache\_control, transformations }



class SearchResultBlockParam { type: :search\_result, content, source, 3 more }



class DocumentBlockParam { type: :document, source, cache\_control, 3 more }



class ToolReferenceBlockParam { type: :tool\_reference, tool\_name, cache\_control }

Tool reference block that can be included in tool\_result content.

type: :tool\_reference



tool\_name: String

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



class BrowserStateBlockParam { type: :browser\_state, tabs, cache\_control, state\_changes }

The caller's browser state after a browser toolset member call —
the full inventory of open tabs, which tab is active, and any side
effects (tabs opened, download state changes) the call produced.

At most one per `tool_result`, only on a non-error result answering a
browser toolset member `tool_use`. The server renders the
model-visible text from it; the model never sees the raw fields.

is\_error: optional bool



toolset\_name: optional String | nil

For a toolset member tool\_result, the toolset family of the paired tool\_use.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



class ToolSearchToolBm25\_20251119 { type, name, allowed\_callers, 3 more }



type: :tool\_search\_tool\_bm25\_20251119 | :tool\_search\_tool\_bm25

One of the following:

:tool\_search\_tool\_bm25\_20251119

:tool\_search\_tool\_bm25



name: :tool\_search\_tool\_bm25

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional Array[:direct | :code\_execution\_20250825 | :code\_execution\_20260120 | :code\_execution\_20260521]

One of the following:

:direct

:code\_execution\_20250825

:code\_execution\_20260120

:code\_execution\_20260521



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"

defer\_loading: optional bool

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

strict: optional bool

When true, guarantees schema validation on tool names and inputs



class ToolSearchToolRegex20251119 { type, name, allowed\_callers, 3 more }



type: :tool\_search\_tool\_regex\_20251119 | :tool\_search\_tool\_regex

One of the following:

:tool\_search\_tool\_regex\_20251119

:tool\_search\_tool\_regex



name: :tool\_search\_tool\_regex

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional Array[:direct | :code\_execution\_20250825 | :code\_execution\_20260120 | :code\_execution\_20260521]

One of the following:

:direct

:code\_execution\_20250825

:code\_execution\_20260120

:code\_execution\_20260521



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"

defer\_loading: optional bool

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

strict: optional bool

When true, guarantees schema validation on tool names and inputs



class ToolSearchToolResultBlock { type: :tool\_search\_tool\_result, content, tool\_use\_id }

type: :tool\_search\_tool\_result



content: [ToolSearchToolResultError](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ToolSearchToolSearchResultBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class ToolSearchToolResultError { type: :tool\_search\_tool\_result\_error, error\_code, error\_message }

type: :tool\_search\_tool\_result\_error



error\_code: [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:unavailable

:too\_many\_requests

:execution\_time\_exceeded

error\_message: String | nil



class ToolSearchToolSearchResultBlock { type: :tool\_search\_tool\_search\_result, tool\_references }

type: :tool\_search\_tool\_search\_result



tool\_references: Array[[ToolReferenceBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :tool\_reference, tool\_name }]

type: :tool\_reference



tool\_name: String

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



tool\_use\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ToolSearchToolResultBlockParam { type: :tool\_search\_tool\_result, content, tool\_use\_id, cache\_control }

type: :tool\_search\_tool\_result



content: [ToolSearchToolResultErrorParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ToolSearchToolSearchResultBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class ToolSearchToolResultErrorParam { type: :tool\_search\_tool\_result\_error, error\_code, error\_message }

type: :tool\_search\_tool\_result\_error



error\_code: [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:unavailable

:too\_many\_requests

:execution\_time\_exceeded

error\_message: optional String | nil



class ToolSearchToolSearchResultBlockParam { type: :tool\_search\_tool\_search\_result, tool\_references }



tool\_use\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



class ToolSearchToolResultError { type: :tool\_search\_tool\_result\_error, error\_code, error\_message }

type: :tool\_search\_tool\_result\_error



error\_code: [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:unavailable

:too\_many\_requests

:execution\_time\_exceeded

error\_message: String | nil



type ToolSearchToolResultErrorCode = :invalid\_tool\_input | :unavailable | :too\_many\_requests | :execution\_time\_exceeded

One of the following:

:invalid\_tool\_input

:unavailable

:too\_many\_requests

:execution\_time\_exceeded



class ToolSearchToolResultErrorParam { type: :tool\_search\_tool\_result\_error, error\_code, error\_message }

type: :tool\_search\_tool\_result\_error



error\_code: [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:unavailable

:too\_many\_requests

:execution\_time\_exceeded

error\_message: optional String | nil



class ToolSearchToolSearchResultBlock { type: :tool\_search\_tool\_search\_result, tool\_references }

type: :tool\_search\_tool\_search\_result



tool\_references: Array[[ToolReferenceBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :tool\_reference, tool\_name }]

type: :tool\_reference



tool\_name: String

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



class ToolSearchToolSearchResultBlockParam { type: :tool\_search\_tool\_search\_result, tool\_references }

type: :tool\_search\_tool\_search\_result



tool\_references: Array[[ToolReferenceBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :tool\_reference, tool\_name, cache\_control }]

type: :tool\_reference



tool\_name: String

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



class ToolTextEditor20250124 { type: :text\_editor\_20250124, name, allowed\_callers, 4 more }

type: :text\_editor\_20250124



name: :str\_replace\_editor

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional Array[:direct | :code\_execution\_20250825 | :code\_execution\_20260120 | :code\_execution\_20260521]

One of the following:

:direct

:code\_execution\_20250825

:code\_execution\_20260120

:code\_execution\_20260521



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"

defer\_loading: optional bool

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

input\_examples: optional Array[Hash[Symbol, untyped]]

strict: optional bool

When true, guarantees schema validation on tool names and inputs



class ToolTextEditor20250429 { type: :text\_editor\_20250429, name, allowed\_callers, 4 more }

type: :text\_editor\_20250429



name: :str\_replace\_based\_edit\_tool

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional Array[:direct | :code\_execution\_20250825 | :code\_execution\_20260120 | :code\_execution\_20260521]

One of the following:

:direct

:code\_execution\_20250825

:code\_execution\_20260120

:code\_execution\_20260521



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"

defer\_loading: optional bool

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

input\_examples: optional Array[Hash[Symbol, untyped]]

strict: optional bool

When true, guarantees schema validation on tool names and inputs



class ToolTextEditor20250728 { type: :text\_editor\_20250728, name, allowed\_callers, 5 more }

type: :text\_editor\_20250728



name: :str\_replace\_based\_edit\_tool

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional Array[:direct | :code\_execution\_20250825 | :code\_execution\_20260120 | :code\_execution\_20260521]

One of the following:

:direct

:code\_execution\_20250825

:code\_execution\_20260120

:code\_execution\_20260521



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"

defer\_loading: optional bool

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

input\_examples: optional Array[Hash[Symbol, untyped]]



max\_characters: optional Integer | nil

Maximum number of characters to display when viewing a file. If not specified, defaults to displaying the full file.

minimum1

strict: optional bool

When true, guarantees schema validation on tool names and inputs



type ToolUnion = [Tool](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ToolBash20250124](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [CodeExecutionTool20250522](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | 18 more

One of the following:



class Tool { type, input\_schema, name, 7 more }



class ToolBash20250124 { type: :bash\_20250124, name, allowed\_callers, 4 more }



class CodeExecutionTool20250522 { type: :code\_execution\_20250522, name, allowed\_callers, 3 more }



class CodeExecutionTool20250825 { type: :code\_execution\_20250825, name, allowed\_callers, 3 more }



class CodeExecutionTool20260120 { type: :code\_execution\_20260120, name, allowed\_callers, 3 more }

Code execution tool with REPL state persistence (daemon mode + gVisor checkpoint).



class CodeExecutionTool20260521 { type: :code\_execution\_20260521, name, allowed\_callers, 3 more }

Code execution tool with REPL state persistence.



class BrowserToolset20260801 { type: :browser\_toolset\_20260801, cache\_control, configs }

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.



class MemoryTool20250818 { type: :memory\_20250818, name, allowed\_callers, 4 more }



class ComputerToolset20260801 { type: :computer\_toolset\_20260801, cache\_control, configs }

The computer toolset: a single `tools[]` entry (carrying no
`name`) that declares the computer tool family. The model is
served the family's tool with any members disabled via `configs`
removed from its schema. Every member is enabled by default, zoom
included. The single-tool options `display_number` and
`enable_zoom` are not fields of a toolset entry — it carries only
`type`, `configs`, and `cache_control`; zoom is controlled
via `configs.zoom.enabled`.



class ToolTextEditor20250124 { type: :text\_editor\_20250124, name, allowed\_callers, 4 more }



class ToolTextEditor20250429 { type: :text\_editor\_20250429, name, allowed\_callers, 4 more }



class ToolTextEditor20250728 { type: :text\_editor\_20250728, name, allowed\_callers, 5 more }



class WebSearchTool20250305 { type: :web\_search\_20250305, name, allowed\_callers, 7 more }



class WebFetchTool20250910 { type: :web\_fetch\_20250910, name, allowed\_callers, 9 more }



class WebSearchTool20260209 { type: :web\_search\_20260209, name, allowed\_callers, 7 more }



class WebFetchTool20260209 { type: :web\_fetch\_20260209, name, allowed\_callers, 9 more }



class WebFetchTool20260309 { type: :web\_fetch\_20260309, name, allowed\_callers, 10 more }

Web fetch tool with use\_cache parameter for bypassing cached content.



class WebSearchTool20260318 { type: :web\_search\_20260318, name, allowed\_callers, 8 more }



class WebFetchTool20260318 { type: :web\_fetch\_20260318, name, allowed\_callers, 11 more }



class ToolSearchToolBm25\_20251119 { type, name, allowed\_callers, 3 more }



class ToolSearchToolRegex20251119 { type, name, allowed\_callers, 3 more }



class ToolUseBlock { type: :tool\_use, id, caller\_, 3 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$



caller\_: [DirectCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ServerToolCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: Hash[Symbol, untyped]



name: String

minLength1



toolset\_name: optional String | nil

For a toolset member tool\_use, the toolset family.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



class ToolUseBlockParam { type: :tool\_use, id, input, 4 more }

type: :tool\_use



id: String

pattern^[a-zA-Z0-9\_-]+$

input: Hash[Symbol, untyped]



name: String

minLength1

maxLength200



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



caller\_: optional [DirectCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ServerToolCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



toolset\_name: optional String | nil

For a toolset member tool\_use, the toolset family this member belongs to.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



type ToolUseCaller = [DirectCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ServerToolCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ToolsetToolUseBlock = [BrowserToolUseBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ComputerToolUseBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ToolUseBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



type BrowserToolUseBlock = [BrowserNavigateToolUseBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [BrowserListTabsToolUseBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [BrowserNewTabToolUseBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | 28 more

One of the following:



type ComputerToolUseBlock = [ComputerKeyToolUseBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ComputerHoldKeyToolUseBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ComputerTypeToolUseBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | 14 more

One of the following:



class ToolUseBlock { type: :tool\_use, id, caller\_, 3 more }



class URLImageSource { type: :url, url }

type: :url

url: String



class URLPDFSource { type: :url, url }

type: :url

url: String



class Usage { cache\_creation, cache\_creation\_input\_tokens, cache\_read\_input\_tokens, 7 more }



cache\_creation: [CacheCreation](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { ephemeral\_1h\_input\_tokens, ephemeral\_5m\_input\_tokens } | nil

Breakdown of cached tokens by TTL



ephemeral\_1h\_input\_tokens: Integer

The number of input tokens used to create the 1 hour cache entry.

minimum0



ephemeral\_5m\_input\_tokens: Integer

The number of input tokens used to create the 5 minute cache entry.

minimum0



cache\_creation\_input\_tokens: Integer | nil

The number of input tokens used to create the cache entry.

minimum0



cache\_read\_input\_tokens: Integer | nil

The number of input tokens read from the cache.

minimum0

inference\_geo: String | nil

The geographic region where inference was performed for this request.



input\_tokens: Integer

The number of input tokens which were used.

minimum0



output\_tokens: Integer

The number of output tokens which were used.

minimum0



output\_tokens\_details: [OutputTokensDetails](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { thinking\_tokens } | nil

Breakdown of output tokens by category.

`output_tokens` remains the inclusive, authoritative total used for billing.
This object provides a read-only decomposition for observability — for example,
how many of the billed output tokens were spent on internal reasoning that may
have been summarized before being returned to you.



thinking\_tokens: Integer

Number of output tokens the model generated as internal reasoning, including
the thinking-block delimiter tokens.

Reflects the raw reasoning the model produced, not the (possibly shorter)
summarized thinking text returned in the response body. Computed by
re-tokenizing the raw reasoning text, so it may differ from the model's exact
generation count by a small number of tokens. Always ≤ `output_tokens`;
`output_tokens - thinking_tokens` approximates the non-reasoning output.

minimum0



server\_tool\_use: [ServerToolUsage](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { web\_fetch\_requests, web\_search\_requests } | nil

The number of server tool requests.



web\_fetch\_requests: Integer

The number of web fetch tool requests.

minimum0



web\_search\_requests: Integer

The number of web search tool requests.

minimum0



service\_tier: :standard | :priority | :batch | nil

If the request used the priority, standard, or batch tier.

One of the following:

:standard

:priority

:batch



speed: :standard | :fast | nil

The inference speed mode used for this request.

One of the following:

:standard

:fast



class UserLocation { type: :approximate, city, country, 2 more }

type: :approximate



city: optional String | nil

The city of the user.

minLength1

maxLength255



country: optional String | nil

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



region: optional String | nil

The region of the user.

minLength1

maxLength255



timezone: optional String | nil

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



class WebFetchBlock { type: :web\_fetch\_result, content, retrieved\_at, url }

type: :web\_fetch\_result



content: [DocumentBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :document, citations, source, title }

type: :document



citations: [CitationsConfig](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { enabled } | nil

Citation configuration for the document

enabled: bool



source: [Base64PDFSource](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [PlainTextSource](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class Base64PDFSource { type: :base64, data, media\_type }

type: :base64



data: String

formatbyte

media\_type: :"application/pdf"



class PlainTextSource { type: :text, data, media\_type }

type: :text

data: String

media\_type: :"text/plain"

title: String | nil

The title of the document

retrieved\_at: String | nil

ISO 8601 timestamp when the content was retrieved

url: String

Fetched content URL



class WebFetchBlockParam { type: :web\_fetch\_result, content, url, retrieved\_at }

type: :web\_fetch\_result



content: [DocumentBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :document, source, cache\_control, 3 more }

type: :document



source: [Base64PDFSource](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [PlainTextSource](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ContentBlockSource](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | 2 more

One of the following:



class Base64PDFSource { type: :base64, data, media\_type }

type: :base64



data: String

formatbyte

media\_type: :"application/pdf"



class PlainTextSource { type: :text, data, media\_type }

type: :text

data: String

media\_type: :"text/plain"



class ContentBlockSource { type: :content, content }

type: :content



content: String | Array[[ContentBlockSourceContent](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)]

One of the following:

String = String



ContentBlockSourceContent = Array[[ContentBlockSourceContent](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)]

One of the following:



class TextBlockParam { type: :text, text, cache\_control, citations }



class ImageBlockParam { type: :image, source, cache\_control, transformations }



class URLPDFSource { type: :url, url }

type: :url

url: String



class FileDocumentSource { type: :file, file\_id }

type: :file

file\_id: String



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



citations: optional [CitationsConfigParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { enabled } | nil

enabled: optional bool



context: optional String | nil

minLength1



title: optional String | nil

minLength1

maxLength500

url: String

Fetched content URL

retrieved\_at: optional String | nil

ISO 8601 timestamp when the content was retrieved



class WebFetchTool20250910 { type: :web\_fetch\_20250910, name, allowed\_callers, 9 more }

type: :web\_fetch\_20250910



name: :web\_fetch

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional Array[:direct | :code\_execution\_20250825 | :code\_execution\_20260120 | :code\_execution\_20260521]

One of the following:

:direct

:code\_execution\_20250825

:code\_execution\_20260120

:code\_execution\_20260521

allowed\_domains: optional Array[String] | nil

List of domains to allow fetching from

blocked\_domains: optional Array[String] | nil

List of domains to block fetching from



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



citations: optional [CitationsConfigParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { enabled } | nil

Citations configuration for fetched documents. Citations are disabled by default.

enabled: optional bool

defer\_loading: optional bool

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_content\_tokens: optional Integer | nil

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



max\_uses: optional Integer | nil

Maximum number of times the tool can be used in the API request.

minimum1

strict: optional bool

When true, guarantees schema validation on tool names and inputs



url\_sources: optional [WebFetchURLSources](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { client\_tool\_results, server\_tool\_results, user\_input } | nil

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.



class WebFetchTool20260209 { type: :web\_fetch\_20260209, name, allowed\_callers, 9 more }

type: :web\_fetch\_20260209



name: :web\_fetch

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional Array[:direct | :code\_execution\_20250825 | :code\_execution\_20260120 | :code\_execution\_20260521]

One of the following:

:direct

:code\_execution\_20250825

:code\_execution\_20260120

:code\_execution\_20260521

allowed\_domains: optional Array[String] | nil

List of domains to allow fetching from

blocked\_domains: optional Array[String] | nil

List of domains to block fetching from



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



citations: optional [CitationsConfigParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { enabled } | nil

Citations configuration for fetched documents. Citations are disabled by default.

enabled: optional bool

defer\_loading: optional bool

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_content\_tokens: optional Integer | nil

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



max\_uses: optional Integer | nil

Maximum number of times the tool can be used in the API request.

minimum1

strict: optional bool

When true, guarantees schema validation on tool names and inputs



url\_sources: optional [WebFetchURLSources](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { client\_tool\_results, server\_tool\_results, user\_input } | nil

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.



class WebFetchTool20260309 { type: :web\_fetch\_20260309, name, allowed\_callers, 10 more }

Web fetch tool with use\_cache parameter for bypassing cached content.

type: :web\_fetch\_20260309



name: :web\_fetch

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional Array[:direct | :code\_execution\_20250825 | :code\_execution\_20260120 | :code\_execution\_20260521]

One of the following:

:direct

:code\_execution\_20250825

:code\_execution\_20260120

:code\_execution\_20260521

allowed\_domains: optional Array[String] | nil

List of domains to allow fetching from

blocked\_domains: optional Array[String] | nil

List of domains to block fetching from



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



citations: optional [CitationsConfigParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { enabled } | nil

Citations configuration for fetched documents. Citations are disabled by default.

enabled: optional bool

defer\_loading: optional bool

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_content\_tokens: optional Integer | nil

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



max\_uses: optional Integer | nil

Maximum number of times the tool can be used in the API request.

minimum1

strict: optional bool

When true, guarantees schema validation on tool names and inputs



url\_sources: optional [WebFetchURLSources](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { client\_tool\_results, server\_tool\_results, user\_input } | nil

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.

use\_cache: optional bool

Whether to use cached content. Set to false to bypass the cache and fetch fresh content. Only set to false when the user explicitly requests fresh content or when fetching rapidly-changing sources.



class WebFetchTool20260318 { type: :web\_fetch\_20260318, name, allowed\_callers, 11 more }

type: :web\_fetch\_20260318



name: :web\_fetch

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional Array[:direct | :code\_execution\_20250825 | :code\_execution\_20260120 | :code\_execution\_20260521]

One of the following:

:direct

:code\_execution\_20250825

:code\_execution\_20260120

:code\_execution\_20260521

allowed\_domains: optional Array[String] | nil

List of domains to allow fetching from

blocked\_domains: optional Array[String] | nil

List of domains to block fetching from



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



citations: optional [CitationsConfigParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { enabled } | nil

Citations configuration for fetched documents. Citations are disabled by default.

enabled: optional bool

defer\_loading: optional bool

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_content\_tokens: optional Integer | nil

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



max\_uses: optional Integer | nil

Maximum number of times the tool can be used in the API request.

minimum1



response\_inclusion: optional :full | :excluded

How this tool's result blocks appear in the API response when the result was consumed by a completed code\_execution call in the same turn. 'full' returns the complete content (default). 'excluded' drops the nested server\_tool\_use and result block pair entirely. Results from direct calls, or from code\_execution calls that paused before completing, are always returned in full so they can be sent back on the next turn.

One of the following:

:full

:excluded

strict: optional bool

When true, guarantees schema validation on tool names and inputs



url\_sources: optional [WebFetchURLSources](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { client\_tool\_results, server\_tool\_results, user\_input } | nil

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.

use\_cache: optional bool

Whether to use cached content. Set to false to bypass the cache and fetch fresh content. Only set to false when the user explicitly requests fresh content or when fetching rapidly-changing sources.



class WebFetchToolResultBlock { type: :web\_fetch\_tool\_result, caller\_, content, tool\_use\_id }

type: :web\_fetch\_tool\_result



caller\_: [DirectCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ServerToolCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



content: [WebFetchToolResultErrorBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [WebFetchBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class WebFetchToolResultErrorBlock { type: :web\_fetch\_tool\_result\_error, error\_code }

type: :web\_fetch\_tool\_result\_error



error\_code: [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:url\_too\_long

:url\_not\_allowed

:url\_not\_in\_prior\_context

:url\_not\_accessible

:unsupported\_content\_type

:too\_many\_requests

:max\_uses\_exceeded

:unavailable

:content\_too\_large



class WebFetchBlock { type: :web\_fetch\_result, content, retrieved\_at, url }

type: :web\_fetch\_result



content: [DocumentBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :document, citations, source, title }

retrieved\_at: String | nil

ISO 8601 timestamp when the content was retrieved

url: String

Fetched content URL



tool\_use\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class WebFetchToolResultBlockParam { type: :web\_fetch\_tool\_result, content, tool\_use\_id, 2 more }

type: :web\_fetch\_tool\_result



content: [WebFetchToolResultErrorBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [WebFetchBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class WebFetchToolResultErrorBlockParam { type: :web\_fetch\_tool\_result\_error, error\_code }

type: :web\_fetch\_tool\_result\_error



error\_code: [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:url\_too\_long

:url\_not\_allowed

:url\_not\_in\_prior\_context

:url\_not\_accessible

:unsupported\_content\_type

:too\_many\_requests

:max\_uses\_exceeded

:unavailable

:content\_too\_large



class WebFetchBlockParam { type: :web\_fetch\_result, content, url, retrieved\_at }

type: :web\_fetch\_result



content: [DocumentBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :document, source, cache\_control, 3 more }

url: String

Fetched content URL

retrieved\_at: optional String | nil

ISO 8601 timestamp when the content was retrieved



tool\_use\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



caller\_: optional [DirectCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ServerToolCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class WebFetchToolResultErrorBlock { type: :web\_fetch\_tool\_result\_error, error\_code }

type: :web\_fetch\_tool\_result\_error



error\_code: [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:url\_too\_long

:url\_not\_allowed

:url\_not\_in\_prior\_context

:url\_not\_accessible

:unsupported\_content\_type

:too\_many\_requests

:max\_uses\_exceeded

:unavailable

:content\_too\_large



class WebFetchToolResultErrorBlockParam { type: :web\_fetch\_tool\_result\_error, error\_code }

type: :web\_fetch\_tool\_result\_error



error\_code: [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:url\_too\_long

:url\_not\_allowed

:url\_not\_in\_prior\_context

:url\_not\_accessible

:unsupported\_content\_type

:too\_many\_requests

:max\_uses\_exceeded

:unavailable

:content\_too\_large



type WebFetchToolResultErrorCode = :invalid\_tool\_input | :url\_too\_long | :url\_not\_allowed | 7 more

One of the following:

:invalid\_tool\_input

:url\_too\_long

:url\_not\_allowed

:url\_not\_in\_prior\_context

:url\_not\_accessible

:unsupported\_content\_type

:too\_many\_requests

:max\_uses\_exceeded

:unavailable

:content\_too\_large



class WebFetchURLSourceAll { type: :all }

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

type: :all



class WebFetchURLSourceExcept { type: :except, tools }

The tool filter variant under which every result but the named
tools' contributes.

type: :except



tools: Array[[WebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :tool\_reference, name }]

type: :tool\_reference

name: String



class WebFetchURLSourceNone { type: :none }

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

type: :none



class WebFetchURLSourceOnly { type: :only, tools }

The tool filter variant under which only the named tools' results
contribute.

type: :only



tools: Array[[WebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :tool\_reference, name }]

type: :tool\_reference

name: String



class WebFetchURLSourceToolReference { type: :tool\_reference, name }

One entry of a tool filter's `tools`: it must name a tool declared
in this request's `tools[]`.

type: :tool\_reference

name: String



class WebFetchURLSources { client\_tool\_results, server\_tool\_results, user\_input }

Which sources contribute to the set of URLs web fetch may fetch.

Each key is a tagged variant: `user_input` is `all` or `none`; the
two tool filters are `all`, `none`, `only` (only the named tools'
results) or `except` (every result but the named tools'). A named tool
must be declared in this request's `tools[]`.



client\_tool\_results: optional [WebFetchURLSourceAll](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [WebFetchURLSourceNone](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [WebFetchURLSourceOnly](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [WebFetchURLSourceExcept](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which client tools' results contribute fetchable URLs: "all", "none", or an only or except list of client tool names from tools[].

One of the following:



class WebFetchURLSourceAll { type: :all }

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

type: :all



class WebFetchURLSourceNone { type: :none }

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

type: :none



class WebFetchURLSourceOnly { type: :only, tools }

The tool filter variant under which only the named tools' results
contribute.

type: :only



tools: Array[[WebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :tool\_reference, name }]

type: :tool\_reference

name: String



class WebFetchURLSourceExcept { type: :except, tools }

The tool filter variant under which every result but the named
tools' contributes.

type: :except



tools: Array[[WebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :tool\_reference, name }]

type: :tool\_reference

name: String



server\_tool\_results: optional [WebFetchURLSourceAll](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [WebFetchURLSourceNone](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [WebFetchURLSourceOnly](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [WebFetchURLSourceExcept](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Which server tools' results contribute fetchable URLs: "all", "none", or an only or except list of server tool names from tools[]; only web\_search and web\_fetch results ever contribute.

One of the following:



class WebFetchURLSourceAll { type: :all }

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

type: :all



class WebFetchURLSourceNone { type: :none }

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

type: :none



class WebFetchURLSourceOnly { type: :only, tools }

The tool filter variant under which only the named tools' results
contribute.

type: :only



tools: Array[[WebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :tool\_reference, name }]

type: :tool\_reference

name: String



class WebFetchURLSourceExcept { type: :except, tools }

The tool filter variant under which every result but the named
tools' contributes.

type: :except



tools: Array[[WebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :tool\_reference, name }]

type: :tool\_reference

name: String



user\_input: optional [WebFetchURLSourceAll](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [WebFetchURLSourceNone](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

Whether URLs in user messages are fetchable: "all" or "none".

One of the following:



class WebFetchURLSourceAll { type: :all }

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

type: :all



class WebFetchURLSourceNone { type: :none }

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

type: :none



class WebSearchResultBlock { type: :web\_search\_result, encrypted\_content, page\_age, 2 more }

type: :web\_search\_result

encrypted\_content: String

page\_age: String | nil

title: String

url: String



class WebSearchResultBlockParam { type: :web\_search\_result, encrypted\_content, title, 2 more }

type: :web\_search\_result

encrypted\_content: String

title: String

url: String

page\_age: optional String | nil



class WebSearchTool20250305 { type: :web\_search\_20250305, name, allowed\_callers, 7 more }

type: :web\_search\_20250305



name: :web\_search

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional Array[:direct | :code\_execution\_20250825 | :code\_execution\_20260120 | :code\_execution\_20260521]

One of the following:

:direct

:code\_execution\_20250825

:code\_execution\_20260120

:code\_execution\_20260521

allowed\_domains: optional Array[String] | nil

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

blocked\_domains: optional Array[String] | nil

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"

defer\_loading: optional bool

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_uses: optional Integer | nil

Maximum number of times the tool can be used in the API request.

minimum1

strict: optional bool

When true, guarantees schema validation on tool names and inputs



user\_location: optional [UserLocation](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :approximate, city, country, 2 more } | nil

Parameters for the user's location. Used to provide more relevant search results.

type: :approximate



city: optional String | nil

The city of the user.

minLength1

maxLength255



country: optional String | nil

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



region: optional String | nil

The region of the user.

minLength1

maxLength255



timezone: optional String | nil

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



class WebSearchTool20260209 { type: :web\_search\_20260209, name, allowed\_callers, 7 more }

type: :web\_search\_20260209



name: :web\_search

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional Array[:direct | :code\_execution\_20250825 | :code\_execution\_20260120 | :code\_execution\_20260521]

One of the following:

:direct

:code\_execution\_20250825

:code\_execution\_20260120

:code\_execution\_20260521

allowed\_domains: optional Array[String] | nil

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

blocked\_domains: optional Array[String] | nil

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"

defer\_loading: optional bool

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_uses: optional Integer | nil

Maximum number of times the tool can be used in the API request.

minimum1

strict: optional bool

When true, guarantees schema validation on tool names and inputs



user\_location: optional [UserLocation](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :approximate, city, country, 2 more } | nil

Parameters for the user's location. Used to provide more relevant search results.

type: :approximate



city: optional String | nil

The city of the user.

minLength1

maxLength255



country: optional String | nil

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



region: optional String | nil

The region of the user.

minLength1

maxLength255



timezone: optional String | nil

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



class WebSearchTool20260318 { type: :web\_search\_20260318, name, allowed\_callers, 8 more }

type: :web\_search\_20260318



name: :web\_search

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: optional Array[:direct | :code\_execution\_20250825 | :code\_execution\_20260120 | :code\_execution\_20260521]

One of the following:

:direct

:code\_execution\_20250825

:code\_execution\_20260120

:code\_execution\_20260521

allowed\_domains: optional Array[String] | nil

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

blocked\_domains: optional Array[String] | nil

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"

defer\_loading: optional bool

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_uses: optional Integer | nil

Maximum number of times the tool can be used in the API request.

minimum1



response\_inclusion: optional :full | :excluded

How this tool's result blocks appear in the API response when the result was consumed by a completed code\_execution call in the same turn. 'full' returns the complete content (default). 'excluded' drops the nested server\_tool\_use and result block pair entirely. Results from direct calls, or from code\_execution calls that paused before completing, are always returned in full so they can be sent back on the next turn.

One of the following:

:full

:excluded

strict: optional bool

When true, guarantees schema validation on tool names and inputs



user\_location: optional [UserLocation](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :approximate, city, country, 2 more } | nil

Parameters for the user's location. Used to provide more relevant search results.

type: :approximate



city: optional String | nil

The city of the user.

minLength1

maxLength255



country: optional String | nil

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



region: optional String | nil

The region of the user.

minLength1

maxLength255



timezone: optional String | nil

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



class WebSearchToolRequestError { type: :web\_search\_tool\_result\_error, error\_code }

type: :web\_search\_tool\_result\_error



error\_code: [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:unavailable

:max\_uses\_exceeded

:too\_many\_requests

:query\_too\_long

:request\_too\_large



class WebSearchToolResultBlock { type: :web\_search\_tool\_result, caller\_, content, tool\_use\_id }

type: :web\_search\_tool\_result



caller\_: [DirectCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ServerToolCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



content: [WebSearchToolResultBlockContent](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



tool\_use\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type WebSearchToolResultBlockContent = [WebSearchToolResultError](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | Array[[WebSearchResultBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)]

One of the following:



class WebSearchToolResultError { type: :web\_search\_tool\_result\_error, error\_code }

type: :web\_search\_tool\_result\_error



error\_code: [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:unavailable

:max\_uses\_exceeded

:too\_many\_requests

:query\_too\_long

:request\_too\_large



UnionMember1 = Array[[WebSearchResultBlock](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :web\_search\_result, encrypted\_content, page\_age, 2 more }]

type: :web\_search\_result

encrypted\_content: String

page\_age: String | nil

title: String

url: String



class WebSearchToolResultBlockParam { type: :web\_search\_tool\_result, content, tool\_use\_id, 2 more }

type: :web\_search\_tool\_result



content: [WebSearchToolResultBlockParamContent](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



tool\_use\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: optional [CacheControlEphemeral](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :ephemeral, ttl } | nil

Create a cache control breakpoint at this content block.

type: :ephemeral



ttl: optional :"5m" | :"1h"

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

:"5m"

:"1h"



caller\_: optional [DirectCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ServerToolCaller](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) | [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



class DirectCaller { type: :direct }

Tool invocation directly from the model.

type: :direct



class ServerToolCaller { type: :code\_execution\_20250825, tool\_id }

Tool invocation generated by a server-side tool.

type: :code\_execution\_20250825



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type: :code\_execution\_20260120, tool\_id }

type: :code\_execution\_20260120



tool\_id: String

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type WebSearchToolResultBlockParamContent = Array[[WebSearchResultBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)] | [WebSearchToolRequestError](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:



WebSearchToolResultBlockItem = Array[[WebSearchResultBlockParam](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01) { type: :web\_search\_result, encrypted\_content, title, 2 more }]

type: :web\_search\_result

encrypted\_content: String

title: String

url: String

page\_age: optional String | nil



class WebSearchToolRequestError { type: :web\_search\_tool\_result\_error, error\_code }

type: :web\_search\_tool\_result\_error



error\_code: [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:unavailable

:max\_uses\_exceeded

:too\_many\_requests

:query\_too\_long

:request\_too\_large



class WebSearchToolResultError { type: :web\_search\_tool\_result\_error, error\_code }

type: :web\_search\_tool\_result\_error



error\_code: [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/ruby/messages?version=2023-06-01)

One of the following:

:invalid\_tool\_input

:unavailable

:max\_uses\_exceeded

:too\_many\_requests

:query\_too\_long

:request\_too\_large



type WebSearchToolResultErrorCode = :invalid\_tool\_input | :unavailable | :max\_uses\_exceeded | 3 more

One of the following:

:invalid\_tool\_input

:unavailable

:max\_uses\_exceeded

:too\_many\_requests

:query\_too\_long

:request\_too\_large

#### Messages[Batches](https://platform.claude.com/docs/en/api/ruby/messages/batches?version=2023-06-01)

##### [Create a Message Batch](https://platform.claude.com/docs/en/api/ruby/messages/batches/create?version=2023-06-01)

messages.batches.create(\*\*kwargs) -> [MessageBatch](https://platform.claude.com/docs/en/api/ruby/messages/batches?version=2023-06-01)

POST/v1/messages/batches

Send a batch of Message creation requests.

##### [Retrieve a Message Batch](https://platform.claude.com/docs/en/api/ruby/messages/batches/retrieve?version=2023-06-01)

messages.batches.retrieve(message\_batch\_id, \*\*kwargs) -> [MessageBatch](https://platform.claude.com/docs/en/api/ruby/messages/batches?version=2023-06-01)

GET/v1/messages/batches/{message\_batch\_id}

This endpoint is idempotent and can be used to poll for Message Batch completion. To access the results of a Message Batch, make a request to the `results_url` field in the response.

##### [List Message Batches](https://platform.claude.com/docs/en/api/ruby/messages/batches/list?version=2023-06-01)

messages.batches.list(\*\*kwargs) -> Page<[MessageBatch](https://platform.claude.com/docs/en/api/ruby/messages/batches?version=2023-06-01)>

GET/v1/messages/batches

List all Message Batches within a Workspace. Most recently created batches are returned first.

##### [Cancel a Message Batch](https://platform.claude.com/docs/en/api/ruby/messages/batches/cancel?version=2023-06-01)

messages.batches.cancel(message\_batch\_id, \*\*kwargs) -> [MessageBatch](https://platform.claude.com/docs/en/api/ruby/messages/batches?version=2023-06-01)

POST/v1/messages/batches/{message\_batch\_id}/cancel

Batches may be canceled any time before processing ends. Once cancellation is initiated, the batch enters a `canceling` state, at which time the system may complete any in-progress, non-interruptible requests before finalizing cancellation.

##### [Delete a Message Batch](https://platform.claude.com/docs/en/api/ruby/messages/batches/delete?version=2023-06-01)

messages.batches.delete(message\_batch\_id, \*\*kwargs) -> [DeletedMessageBatch](https://platform.claude.com/docs/en/api/ruby/messages/batches?version=2023-06-01)

DELETE/v1/messages/batches/{message\_batch\_id}

##### [Retrieve Message Batch results](https://platform.claude.com/docs/en/api/ruby/messages/batches/results?version=2023-06-01)

messages.batches.results\_streaming(message\_batch\_id, \*\*kwargs) -> JsonLStream<[MessageBatchIndividualResponse](https://platform.claude.com/docs/en/api/ruby/messages/batches?version=2023-06-01)>

GET/v1/messages/batches/{message\_batch\_id}/results

Streams the results of a Message Batch as a `.jsonl` file.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fruby%2Fmessages+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
