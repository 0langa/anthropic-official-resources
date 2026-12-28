# Messages

API versionAPI version: 2023-06-01

LanguageLanguage: Python

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/python/messages).

##### Endpoints

##### [Create a Message](https://platform.claude.com/docs/en/api/python/messages/create?version=2023-06-01)

messages.create(\*\*kwargs) -> [Message](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

POST/v1/messages

Send a structured list of input messages with text and/or image content, and the model will generate the next message in the conversation.

##### [Count tokens in a Message](https://platform.claude.com/docs/en/api/python/messages/count_tokens?version=2023-06-01)

messages.count\_tokens(\*\*kwargs) -> [MessageTokensCount](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

POST/v1/messages/count\_tokens

Count the number of tokens in a Message.

##### Models



class Base64ImageSourceParam: type: "base64"; data; media\_type

type: Literal["base64"]



data: Union[str, Base64FileInput]

formatbyte



media\_type: Literal["image/jpeg", "image/png", "image/gif", "image/webp"]

One of the following:

"image/jpeg"

"image/png"

"image/gif"

"image/webp"



class Base64PDFSource: type: "base64"; data; media\_type

type: Literal["base64"]



data: str

formatbyte

media\_type: Literal["application/pdf"]



class BashCodeExecutionOutputBlock: type: "bash\_code\_execution\_output"; file\_id



type: Literal["bash\_code\_execution\_output"]

defaultbash\_code\_execution\_output

file\_id: str



class BashCodeExecutionOutputBlockParam: type: "bash\_code\_execution\_output"; file\_id

type: Literal["bash\_code\_execution\_output"]

file\_id: str



class BashCodeExecutionResultBlock: type: "bash\_code\_execution\_result"; content; return\_code; ... # 2 more



type: Literal["bash\_code\_execution\_result"]

defaultbash\_code\_execution\_result



content: List[[BashCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]



type: Literal["bash\_code\_execution\_output"]

defaultbash\_code\_execution\_output

file\_id: str

return\_code: int

stderr: str

stdout: str



class BashCodeExecutionResultBlockParam: type: "bash\_code\_execution\_result"; content; return\_code; ... # 2 more

type: Literal["bash\_code\_execution\_result"]



content: Iterable[[BashCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

type: Literal["bash\_code\_execution\_output"]

file\_id: str

return\_code: int

stderr: str

stdout: str



class BashCodeExecutionToolResultBlock: type: "bash\_code\_execution\_tool\_result"; content; tool\_use\_id



type: Literal["bash\_code\_execution\_tool\_result"]

defaultbash\_code\_execution\_tool\_result



content: Content

One of the following:



class BashCodeExecutionToolResultError: type: "bash\_code\_execution\_tool\_result\_error"; error\_code



type: Literal["bash\_code\_execution\_tool\_result\_error"]

defaultbash\_code\_execution\_tool\_result\_error



error\_code: [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"output\_file\_too\_large"



class BashCodeExecutionResultBlock: type: "bash\_code\_execution\_result"; content; return\_code; ... # 2 more



type: Literal["bash\_code\_execution\_result"]

defaultbash\_code\_execution\_result



content: List[[BashCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]



type: Literal["bash\_code\_execution\_output"]

defaultbash\_code\_execution\_output

file\_id: str

return\_code: int

stderr: str

stdout: str



tool\_use\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class BashCodeExecutionToolResultBlockParam: type: "bash\_code\_execution\_tool\_result"; content; tool\_use\_id; cache\_control

type: Literal["bash\_code\_execution\_tool\_result"]



content: Content

One of the following:



class BashCodeExecutionToolResultErrorParam: type: "bash\_code\_execution\_tool\_result\_error"; error\_code

type: Literal["bash\_code\_execution\_tool\_result\_error"]



error\_code: [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"output\_file\_too\_large"



class BashCodeExecutionResultBlockParam: type: "bash\_code\_execution\_result"; content; return\_code; ... # 2 more

type: Literal["bash\_code\_execution\_result"]



content: Iterable[[BashCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

type: Literal["bash\_code\_execution\_output"]

file\_id: str

return\_code: int

stderr: str

stdout: str



tool\_use\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



class BashCodeExecutionToolResultError: type: "bash\_code\_execution\_tool\_result\_error"; error\_code



type: Literal["bash\_code\_execution\_tool\_result\_error"]

defaultbash\_code\_execution\_tool\_result\_error



error\_code: [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"output\_file\_too\_large"



type BashCodeExecutionToolResultErrorCode = Literal["invalid\_tool\_input", "unavailable", "too\_many\_requests", 2 more]

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"output\_file\_too\_large"



class BashCodeExecutionToolResultErrorParam: type: "bash\_code\_execution\_tool\_result\_error"; error\_code

type: Literal["bash\_code\_execution\_tool\_result\_error"]



error\_code: [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"output\_file\_too\_large"



type BrowserClickTarget = ...

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget: type: "coordinate"; x; y

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: Literal["coordinate"]



x: int

Pixels from the left edge of the viewport.

minimum0



y: int

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget: type: "ref"; ref

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: Literal["ref"]

ref: str

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



class BrowserCloseTabConfigParam: defer\_loading; enabled

`close_tab`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserCloseTabInput: tab\_id

Close the tab with the given tab\_id.

tab\_id: str

The tab to close.



class BrowserCloseTabToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserCloseTabInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Close the tab with the given tab\_id.

tab\_id: str

The tab to close.

name: Literal["close\_tab"]

toolset\_name: Literal["browser"]



class BrowserCoordinateTarget: type: "coordinate"; x; y

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: Literal["coordinate"]



x: int

Pixels from the left edge of the viewport.

minimum0



y: int

Pixels from the top edge of the viewport.

minimum0



class BrowserDoubleClickConfigParam: defer\_loading; enabled

`double_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserDoubleClickInput: target; modifiers; tab\_id

Double left-click at a viewport coordinate or on an element by reference.



target: [BrowserClickTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget: type: "coordinate"; x; y

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: Literal["coordinate"]



x: int

Pixels from the left edge of the viewport.

minimum0



y: int

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget: type: "ref"; ref

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: Literal["ref"]

ref: str

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: Optional[str]

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserDoubleClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserDoubleClickInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Double left-click at a viewport coordinate or on an element by reference.

name: Literal["double\_click"]

toolset\_name: Literal["browser"]



class BrowserFileUploadConfigParam: defer\_loading; enabled

`file_upload`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserFileUploadInput: target; document\_ids; paths; tab\_id

Set the value of a file-input element to one or more files. The target must be an
element reference; at least one of paths or document\_ids is required.



target: [BrowserRefTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: Literal["ref"]

ref: str

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



document\_ids: Optional[List[str]]

References to files the harness has staged, for deployments where the browser executor cannot read the caller's filesystem.

minItems1



paths: Optional[List[str]]

File paths on the browser executor's filesystem.

minItems1

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserFileUploadToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserFileUploadInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Set the value of a file-input element to one or more files. The target must be an
element reference; at least one of paths or document\_ids is required.



target: [BrowserRefTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: Literal["ref"]

ref: str

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



document\_ids: Optional[List[str]]

References to files the harness has staged, for deployments where the browser executor cannot read the caller's filesystem.

minItems1



paths: Optional[List[str]]

File paths on the browser executor's filesystem.

minItems1

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.

name: Literal["file\_upload"]

toolset\_name: Literal["browser"]



class BrowserFindConfigParam: defer\_loading; enabled

`find`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserFindInput: query; tab\_id

Find elements matching a natural-language description (e.g. "search bar", "add to
cart button") and return up to 20 matches with element references.

query: str

Natural-language description of the element(s) to find.

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserFindToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserFindInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Find elements matching a natural-language description (e.g. "search bar", "add to
cart button") and return up to 20 matches with element references.

query: str

Natural-language description of the element(s) to find.

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.

name: Literal["find"]

toolset\_name: Literal["browser"]



class BrowserFormInputConfigParam: defer\_loading; enabled

`form_input`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserFormInputInput: target; value; tab\_id

Set the value of a form element (input, textarea, select, checkbox). Use a
boolean for checkboxes, an option value or text for selects.



target: [BrowserRefTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: Literal["ref"]

ref: str

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



value: [BrowserFormInputValue](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

The value to set.

One of the following:

str

float

bool

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserFormInputToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserFormInputInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Set the value of a form element (input, textarea, select, checkbox). Use a
boolean for checkboxes, an option value or text for selects.



target: [BrowserRefTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: Literal["ref"]

ref: str

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



value: [BrowserFormInputValue](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

The value to set.

One of the following:

str

float

bool

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.

name: Literal["form\_input"]

toolset\_name: Literal["browser"]



type BrowserFormInputValue = Union[str, float, bool]

One of the following:

str

float

bool



class BrowserGetPageTextConfigParam: defer\_loading; enabled

`get_page_text`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserGetPageTextInput: tab\_id

Return the page's visible text content as plain text, prioritizing article
content. Suited to articles, documentation, and other text-heavy pages.

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserGetPageTextToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserGetPageTextInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Return the page's visible text content as plain text, prioritizing article
content. Suited to articles, documentation, and other text-heavy pages.

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.

name: Literal["get\_page\_text"]

toolset\_name: Literal["browser"]



class BrowserHoldKeyConfigParam: defer\_loading; enabled

`hold_key`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserHoldKeyInput: duration; text; tab\_id

Hold a key or key chord down for a duration, then release it. Uses the same key
names and "+" chord syntax as the key action.



duration: float

Seconds to hold the key down (maximum 30).

minimum0

maximum30

text: str

The key or chord to hold.

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserHoldKeyToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserHoldKeyInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Hold a key or key chord down for a duration, then release it. Uses the same key
names and "+" chord syntax as the key action.



duration: float

Seconds to hold the key down (maximum 30).

minimum0

maximum30

text: str

The key or chord to hold.

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.

name: Literal["hold\_key"]

toolset\_name: Literal["browser"]



class BrowserHoverConfigParam: defer\_loading; enabled

`hover`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserHoverInput: target; tab\_id

Move the cursor to a coordinate or element without clicking.



target: [BrowserClickTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget: type: "coordinate"; x; y

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: Literal["coordinate"]



x: int

Pixels from the left edge of the viewport.

minimum0



y: int

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget: type: "ref"; ref

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: Literal["ref"]

ref: str

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserHoverToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserHoverInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Move the cursor to a coordinate or element without clicking.



target: [BrowserClickTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget: type: "coordinate"; x; y

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: Literal["coordinate"]



x: int

Pixels from the left edge of the viewport.

minimum0



y: int

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget: type: "ref"; ref

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: Literal["ref"]

ref: str

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.

name: Literal["hover"]

toolset\_name: Literal["browser"]



class BrowserJavascriptExecConfigParam: defer\_loading; enabled

`javascript_exec`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserJavascriptExecInput: text; tab\_id

Execute JavaScript in the page context and return the value of the last
expression. The code runs with access to the DOM, `window`, and page variables.
Write the expression you want evaluated — do NOT use `return`.

text: str

JavaScript to execute in the page context.

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserJavascriptExecToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserJavascriptExecInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Execute JavaScript in the page context and return the value of the last
expression. The code runs with access to the DOM, `window`, and page variables.
Write the expression you want evaluated — do NOT use `return`.

text: str

JavaScript to execute in the page context.

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.

name: Literal["javascript\_exec"]

toolset\_name: Literal["browser"]



class BrowserKeyConfigParam: defer\_loading; enabled

`key`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserKeyInput: text; repeat; tab\_id

Press a key or key chord. Use "+" to combine modifiers with a key (e.g. "ctrl+a",
"cmd+shift+p") and space to sequence presses (e.g. "Backspace Backspace Delete").
Common names like "Return", "Tab", "Escape", "BackSpace" are supported.

text: str

The key, chord, or space-separated sequence to press.



repeat: Optional[int]

Number of times to repeat. Default 1.

minimum1

maximum100

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserKeyToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserKeyInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Press a key or key chord. Use "+" to combine modifiers with a key (e.g. "ctrl+a",
"cmd+shift+p") and space to sequence presses (e.g. "Backspace Backspace Delete").
Common names like "Return", "Tab", "Escape", "BackSpace" are supported.

text: str

The key, chord, or space-separated sequence to press.



repeat: Optional[int]

Number of times to repeat. Default 1.

minimum1

maximum100

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.

name: Literal["key"]

toolset\_name: Literal["browser"]



class BrowserLeftClickConfigParam: defer\_loading; enabled

`left_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserLeftClickDragConfigParam: defer\_loading; enabled

`left_click_drag`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserLeftClickDragInput: from\_; target; tab\_id

Press at `from`, drag to `target`, release. Both must be coordinate targets.



from\_: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: Literal["coordinate"]



x: int

Pixels from the left edge of the viewport.

minimum0



y: int

Pixels from the top edge of the viewport.

minimum0



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: Literal["coordinate"]



x: int

Pixels from the left edge of the viewport.

minimum0



y: int

Pixels from the top edge of the viewport.

minimum0

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserLeftClickDragToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserLeftClickDragInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Press at `from`, drag to `target`, release. Both must be coordinate targets.



from\_: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: Literal["coordinate"]



x: int

Pixels from the left edge of the viewport.

minimum0



y: int

Pixels from the top edge of the viewport.

minimum0



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: Literal["coordinate"]



x: int

Pixels from the left edge of the viewport.

minimum0



y: int

Pixels from the top edge of the viewport.

minimum0

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.

name: Literal["left\_click\_drag"]

toolset\_name: Literal["browser"]



class BrowserLeftClickInput: target; modifiers; tab\_id

Left-click at a viewport coordinate or on an element by reference.



target: [BrowserClickTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget: type: "coordinate"; x; y

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: Literal["coordinate"]



x: int

Pixels from the left edge of the viewport.

minimum0



y: int

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget: type: "ref"; ref

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: Literal["ref"]

ref: str

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: Optional[str]

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserLeftClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserLeftClickInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Left-click at a viewport coordinate or on an element by reference.

name: Literal["left\_click"]

toolset\_name: Literal["browser"]



class BrowserLeftMouseDownConfigParam: defer\_loading; enabled

`left_mouse_down`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserLeftMouseDownInput: target; tab\_id

Press and hold the left mouse button at a viewport coordinate. Pair with
left\_mouse\_up to perform a custom drag.



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: Literal["coordinate"]



x: int

Pixels from the left edge of the viewport.

minimum0



y: int

Pixels from the top edge of the viewport.

minimum0

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserLeftMouseDownToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserLeftMouseDownInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Press and hold the left mouse button at a viewport coordinate. Pair with
left\_mouse\_up to perform a custom drag.



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: Literal["coordinate"]



x: int

Pixels from the left edge of the viewport.

minimum0



y: int

Pixels from the top edge of the viewport.

minimum0

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.

name: Literal["left\_mouse\_down"]

toolset\_name: Literal["browser"]



class BrowserLeftMouseUpConfigParam: defer\_loading; enabled

`left_mouse_up`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserLeftMouseUpInput: target; tab\_id

Release the left mouse button at a viewport coordinate.



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: Literal["coordinate"]



x: int

Pixels from the left edge of the viewport.

minimum0



y: int

Pixels from the top edge of the viewport.

minimum0

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserLeftMouseUpToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserLeftMouseUpInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Release the left mouse button at a viewport coordinate.



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: Literal["coordinate"]



x: int

Pixels from the left edge of the viewport.

minimum0



y: int

Pixels from the top edge of the viewport.

minimum0

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.

name: Literal["left\_mouse\_up"]

toolset\_name: Literal["browser"]



class BrowserListTabsConfigParam: defer\_loading; enabled

`list_tabs`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

class BrowserListTabsInput: ...

List all open tabs with each tab's tab\_id, title, and URL.



class BrowserListTabsToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: [BrowserListTabsInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

List all open tabs with each tab's tab\_id, title, and URL.

name: Literal["list\_tabs"]

toolset\_name: Literal["browser"]



class BrowserMiddleClickConfigParam: defer\_loading; enabled

`middle_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserMiddleClickInput: target; modifiers; tab\_id

Middle-click at a viewport coordinate or on an element by reference.



target: [BrowserClickTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget: type: "coordinate"; x; y

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: Literal["coordinate"]



x: int

Pixels from the left edge of the viewport.

minimum0



y: int

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget: type: "ref"; ref

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: Literal["ref"]

ref: str

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: Optional[str]

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserMiddleClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserMiddleClickInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Middle-click at a viewport coordinate or on an element by reference.

name: Literal["middle\_click"]

toolset\_name: Literal["browser"]



class BrowserMouseMoveConfigParam: defer\_loading; enabled

`mouse_move`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserMouseMoveInput: target; tab\_id

Move the pointer to a viewport coordinate without clicking.



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: Literal["coordinate"]



x: int

Pixels from the left edge of the viewport.

minimum0



y: int

Pixels from the top edge of the viewport.

minimum0

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserMouseMoveToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserMouseMoveInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Move the pointer to a viewport coordinate without clicking.



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: Literal["coordinate"]



x: int

Pixels from the left edge of the viewport.

minimum0



y: int

Pixels from the top edge of the viewport.

minimum0

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.

name: Literal["mouse\_move"]

toolset\_name: Literal["browser"]



class BrowserNavigateConfigParam: defer\_loading; enabled

`navigate`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserNavigateInput: url; tab\_id

Navigate to a URL, or go back/forward/reload in history. The protocol may be
omitted (defaults to https://).

url: str

The URL to navigate to, or "back" / "forward" / "reload" for history navigation.

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserNavigateToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserNavigateInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Navigate to a URL, or go back/forward/reload in history. The protocol may be
omitted (defaults to https://).

url: str

The URL to navigate to, or "back" / "forward" / "reload" for history navigation.

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.

name: Literal["navigate"]

toolset\_name: Literal["browser"]



class BrowserNewTabConfigParam: defer\_loading; enabled

`new_tab`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

class BrowserNewTabInput: ...

Open a new empty tab and return its tab\_id.



class BrowserNewTabToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: [BrowserNewTabInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Open a new empty tab and return its tab\_id.

name: Literal["new\_tab"]

toolset\_name: Literal["browser"]



class BrowserReadConsoleConfigParam: defer\_loading; enabled

`read_console`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserReadConsoleInput: tab\_id

Return console output (log entries, errors, warnings) accumulated since the
driver attached to the tab and since the last read, one line per entry. An empty
result does not mean no traffic for a tab that predates attach.

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserReadConsoleToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserReadConsoleInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Return console output (log entries, errors, warnings) accumulated since the
driver attached to the tab and since the last read, one line per entry. An empty
result does not mean no traffic for a tab that predates attach.

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.

name: Literal["read\_console"]

toolset\_name: Literal["browser"]



class BrowserReadNetworkConfigParam: defer\_loading; enabled

`read_network`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserReadNetworkInput: tab\_id

Return the network requests (method, URL, status, MIME type, timing) recorded
since the driver attached to the tab and since the last read, one line per entry.
An empty result does not mean no traffic for a tab that predates attach.

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserReadNetworkToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserReadNetworkInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Return the network requests (method, URL, status, MIME type, timing) recorded
since the driver attached to the tab and since the last read, one line per entry.
An empty result does not mean no traffic for a tab that predates attach.

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.

name: Literal["read\_network"]

toolset\_name: Literal["browser"]



class BrowserReadPageConfigParam: defer\_loading; enabled

`read_page`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserReadPageFilter = Literal["all", "interactive"]

One of the following:

"all"

"interactive"



class BrowserReadPageInput: depth; filter; ref; tab\_id

Return a structured accessibility tree of the page (or the subtree rooted at
`ref`), with element references like [ref\_7] that can be used as targets on later
actions. Output is capped at 50,000 characters — narrow with `ref` or a smaller
`depth` when exceeded.



depth: Optional[int]

Maximum tree depth. Default 15.

minimum1



filter: Optional[[BrowserReadPageFilter](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Which elements to include. Omitted: every visible element. "interactive": interactive elements only. "all": additionally includes off-viewport elements.

One of the following:

"all"

"interactive"

ref: Optional[str]

Element reference to read a subtree from. Omit to read from the page root.

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserReadPageToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserReadPageInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Return a structured accessibility tree of the page (or the subtree rooted at
`ref`), with element references like [ref\_7] that can be used as targets on later
actions. Output is capped at 50,000 characters — narrow with `ref` or a smaller
`depth` when exceeded.



depth: Optional[int]

Maximum tree depth. Default 15.

minimum1



filter: Optional[[BrowserReadPageFilter](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Which elements to include. Omitted: every visible element. "interactive": interactive elements only. "all": additionally includes off-viewport elements.

One of the following:

"all"

"interactive"

ref: Optional[str]

Element reference to read a subtree from. Omit to read from the page root.

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.

name: Literal["read\_page"]

toolset\_name: Literal["browser"]



class BrowserRefTarget: type: "ref"; ref

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: Literal["ref"]

ref: str

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



class BrowserRightClickConfigParam: defer\_loading; enabled

`right_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserRightClickInput: target; modifiers; tab\_id

Right-click at a viewport coordinate or on an element by reference.



target: [BrowserClickTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget: type: "coordinate"; x; y

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: Literal["coordinate"]



x: int

Pixels from the left edge of the viewport.

minimum0



y: int

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget: type: "ref"; ref

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: Literal["ref"]

ref: str

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: Optional[str]

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserRightClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserRightClickInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Right-click at a viewport coordinate or on an element by reference.

name: Literal["right\_click"]

toolset\_name: Literal["browser"]



class BrowserScreenshotConfigParam: defer\_loading; enabled

`screenshot`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserScreenshotInput: tab\_id

Capture the current browser viewport.

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserScreenshotToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserScreenshotInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Capture the current browser viewport.

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.

name: Literal["screenshot"]

toolset\_name: Literal["browser"]



class BrowserScrollConfigParam: defer\_loading; enabled

`scroll`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserScrollDirection = Literal["up", "down", "left", "right"]

One of the following:

"up"

"down"

"left"

"right"



class BrowserScrollInput: scroll\_direction; target; scroll\_amount; tab\_id

Scroll at a viewport position. `target` must be a coordinate target.



scroll\_direction: [BrowserScrollDirection](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"up"

"down"

"left"

"right"



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: Literal["coordinate"]



x: int

Pixels from the left edge of the viewport.

minimum0



y: int

Pixels from the top edge of the viewport.

minimum0



scroll\_amount: Optional[int]

Scroll-wheel notches (1–10). Default 3.

minimum1

maximum10

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserScrollToConfigParam: defer\_loading; enabled

`scroll_to`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserScrollToInput: target; tab\_id

Scroll an element into view.



target: [BrowserRefTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: Literal["ref"]

ref: str

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserScrollToToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserScrollToInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Scroll an element into view.



target: [BrowserRefTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: Literal["ref"]

ref: str

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.

name: Literal["scroll\_to"]

toolset\_name: Literal["browser"]



class BrowserScrollToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserScrollInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Scroll at a viewport position. `target` must be a coordinate target.



scroll\_direction: [BrowserScrollDirection](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"up"

"down"

"left"

"right"



target: [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: Literal["coordinate"]



x: int

Pixels from the left edge of the viewport.

minimum0



y: int

Pixels from the top edge of the viewport.

minimum0



scroll\_amount: Optional[int]

Scroll-wheel notches (1–10). Default 3.

minimum1

maximum10

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.

name: Literal["scroll"]

toolset\_name: Literal["browser"]



class BrowserStateBlockParam: type: "browser\_state"; tabs; cache\_control; state\_changes

The caller's browser state after a browser toolset member call —
the full inventory of open tabs, which tab is active, and any side
effects (tabs opened, download state changes) the call produced.

At most one per `tool_result`, only on a non-error result answering a
browser toolset member `tool_use`. The server renders the
model-visible text from it; the model never sees the raw fields.

type: Literal["browser\_state"]



tabs: Iterable[[BrowserStateTabEntryParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

All tabs open in the browser after this call — the full inventory, not a delta. May be empty. Whenever non-empty, exactly one entry carries `active: true`.

maxItems100



tab\_id: str

The caller-assigned identifier for this tab, unique within the inventory.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



title: str

The title of the page the tab is showing. May be empty.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: str

The URL of the page the tab is showing. May be empty.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$

active: Optional[bool]

Whether this tab is the active tab after this call. Whenever `tabs` is non-empty, exactly one entry is marked `active: true`.



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



state\_changes: Optional[Iterable[[BrowserStateChangeParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]]

Tabs opened and download state changes during this call. "Nothing to report" is expressed by omitting the field, never by an empty list.

minItems1

maxItems200

One of the following:



class BrowserStateChangeTabOpenedParam: type: "tab\_opened"; tab\_id

A tab this call's execution opened that remains open at its end —
the creation delta of the `tabs` inventory, not an event log.

Carries only the `tab_id`; the tab's `title` and `url` live on its
`tabs` entry, which must include the same `tab_id`. A tab opened
during a failed call gets no deferred `tab_opened`; it simply appears
in the next result's `tabs` inventory.

type: Literal["tab\_opened"]



tab\_id: str

The `tab_id` of the opened tab, present in `tabs`.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateChangeDownloadStartedParam: type: "download\_started"; download\_id; url

A file download that started during this call.

type: Literal["download\_started"]



download\_id: str

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: str

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateChangeDownloadCompletedParam: type: "download\_completed"; download\_id; url; ... # 2 more

A file download that finished during this call, reported with the
same `download_id` as its `download_started` — or without a prior
`download_started`, when the download finished during the call that
started it (at most one state change per `download_id` per result).

type: Literal["download\_completed"]



download\_id: str

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: str

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



path: Optional[str]

Where the executor saved the file, on the executor's filesystem. Only included when another tool in the same environment can read the file at that path.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



size\_bytes: Optional[int]

The completed download's size.

minimum0



class BrowserStateChangeDownloadFailedParam: type: "download\_failed"; download\_id; url; error

A file download that failed — or was cancelled — during this call.

type: Literal["download\_failed"]



download\_id: str

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: str

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



error: Optional[str]

The failure or cancellation detail, when known.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



type BrowserStateChangeParam = ...

One of the following:



class BrowserStateChangeTabOpenedParam: type: "tab\_opened"; tab\_id

A tab this call's execution opened that remains open at its end —
the creation delta of the `tabs` inventory, not an event log.

Carries only the `tab_id`; the tab's `title` and `url` live on its
`tabs` entry, which must include the same `tab_id`. A tab opened
during a failed call gets no deferred `tab_opened`; it simply appears
in the next result's `tabs` inventory.

type: Literal["tab\_opened"]



tab\_id: str

The `tab_id` of the opened tab, present in `tabs`.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateChangeDownloadStartedParam: type: "download\_started"; download\_id; url

A file download that started during this call.

type: Literal["download\_started"]



download\_id: str

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: str

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateChangeDownloadCompletedParam: type: "download\_completed"; download\_id; url; ... # 2 more

A file download that finished during this call, reported with the
same `download_id` as its `download_started` — or without a prior
`download_started`, when the download finished during the call that
started it (at most one state change per `download_id` per result).

type: Literal["download\_completed"]



download\_id: str

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: str

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



path: Optional[str]

Where the executor saved the file, on the executor's filesystem. Only included when another tool in the same environment can read the file at that path.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



size\_bytes: Optional[int]

The completed download's size.

minimum0



class BrowserStateChangeDownloadFailedParam: type: "download\_failed"; download\_id; url; error

A file download that failed — or was cancelled — during this call.

type: Literal["download\_failed"]



download\_id: str

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: str

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



error: Optional[str]

The failure or cancellation detail, when known.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateChangeDownloadCompletedParam: type: "download\_completed"; download\_id; url; ... # 2 more

A file download that finished during this call, reported with the
same `download_id` as its `download_started` — or without a prior
`download_started`, when the download finished during the call that
started it (at most one state change per `download_id` per result).

type: Literal["download\_completed"]



download\_id: str

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: str

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



path: Optional[str]

Where the executor saved the file, on the executor's filesystem. Only included when another tool in the same environment can read the file at that path.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



size\_bytes: Optional[int]

The completed download's size.

minimum0



class BrowserStateChangeDownloadFailedParam: type: "download\_failed"; download\_id; url; error

A file download that failed — or was cancelled — during this call.

type: Literal["download\_failed"]



download\_id: str

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: str

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



error: Optional[str]

The failure or cancellation detail, when known.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateChangeDownloadStartedParam: type: "download\_started"; download\_id; url

A file download that started during this call.

type: Literal["download\_started"]



download\_id: str

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: str

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateChangeTabOpenedParam: type: "tab\_opened"; tab\_id

A tab this call's execution opened that remains open at its end —
the creation delta of the `tabs` inventory, not an event log.

Carries only the `tab_id`; the tab's `title` and `url` live on its
`tabs` entry, which must include the same `tab_id`. A tab opened
during a failed call gets no deferred `tab_opened`; it simply appears
in the next result's `tabs` inventory.

type: Literal["tab\_opened"]



tab\_id: str

The `tab_id` of the opened tab, present in `tabs`.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateTabEntryParam: tab\_id; title; url; active

One open browser tab reported in a `browser_state` block's `tabs`
inventory.

`tab_id` is the caller-assigned identifier for the tab; `title` and
`url` describe the page the tab is currently showing and may be empty
strings (a blank tab legitimately has both empty). `active` marks the
tab that is active after this call; whenever `tabs` is non-empty,
exactly one entry is marked.



tab\_id: str

The caller-assigned identifier for this tab, unique within the inventory.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



title: str

The title of the page the tab is showing. May be empty.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



url: str

The URL of the page the tab is showing. May be empty.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$

active: Optional[bool]

Whether this tab is the active tab after this call. Whenever `tabs` is non-empty, exactly one entry is marked `active: true`.



class BrowserSwitchTabConfigParam: defer\_loading; enabled

`switch_tab`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserSwitchTabInput: tab\_id

Make the tab with the given tab\_id the active tab — the tab that actions without
a tab\_id apply to.

tab\_id: str

The tab to switch to.



class BrowserSwitchTabToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserSwitchTabInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Make the tab with the given tab\_id the active tab — the tab that actions without
a tab\_id apply to.

tab\_id: str

The tab to switch to.

name: Literal["switch\_tab"]

toolset\_name: Literal["browser"]



type BrowserToolUseBlock = ...

One of the following:



class BrowserNavigateToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserListTabsToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserNewTabToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserSwitchTabToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserCloseTabToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserReadPageToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserGetPageTextToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserReadConsoleToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserReadNetworkToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserFindToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserFormInputToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserFileUploadToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserScrollToToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserScreenshotToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserZoomToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserLeftClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserRightClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserMiddleClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserDoubleClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserTripleClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserHoverToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserLeftClickDragToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserLeftMouseDownToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserLeftMouseUpToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserMouseMoveToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserScrollToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserTypeToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserKeyToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserHoldKeyToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserWaitToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserJavascriptExecToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserToolset20260801Param: type: "browser\_toolset\_20260801"; cache\_control; configs

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.

type: Literal["browser\_toolset\_20260801"]



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



configs: Optional[[BrowserToolsetConfigsParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



type: Optional[[BrowserTypeConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`type`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



close\_tab: Optional[[BrowserCloseTabConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`close_tab`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



double\_click: Optional[[BrowserDoubleClickConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`double_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



file\_upload: Optional[[BrowserFileUploadConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`file_upload`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



find: Optional[[BrowserFindConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`find`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



form\_input: Optional[[BrowserFormInputConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`form_input`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



get\_page\_text: Optional[[BrowserGetPageTextConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`get_page_text`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



hold\_key: Optional[[BrowserHoldKeyConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`hold_key`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



hover: Optional[[BrowserHoverConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`hover`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



javascript\_exec: Optional[[BrowserJavascriptExecConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`javascript_exec`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



key: Optional[[BrowserKeyConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`key`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_click: Optional[[BrowserLeftClickConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`left_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_click\_drag: Optional[[BrowserLeftClickDragConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`left_click_drag`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_mouse\_down: Optional[[BrowserLeftMouseDownConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`left_mouse_down`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_mouse\_up: Optional[[BrowserLeftMouseUpConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`left_mouse_up`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



list\_tabs: Optional[[BrowserListTabsConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`list_tabs`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



middle\_click: Optional[[BrowserMiddleClickConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`middle_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



mouse\_move: Optional[[BrowserMouseMoveConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`mouse_move`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



navigate: Optional[[BrowserNavigateConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`navigate`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



new\_tab: Optional[[BrowserNewTabConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`new_tab`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



read\_console: Optional[[BrowserReadConsoleConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`read_console`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



read\_network: Optional[[BrowserReadNetworkConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`read_network`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



read\_page: Optional[[BrowserReadPageConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`read_page`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



right\_click: Optional[[BrowserRightClickConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`right_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



screenshot: Optional[[BrowserScreenshotConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`screenshot`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



scroll: Optional[[BrowserScrollConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`scroll`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



scroll\_to: Optional[[BrowserScrollToConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`scroll_to`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



switch\_tab: Optional[[BrowserSwitchTabConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`switch_tab`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



triple\_click: Optional[[BrowserTripleClickConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`triple_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



wait: Optional[[BrowserWaitConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`wait`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



zoom: Optional[[BrowserZoomConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`zoom`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserToolsetConfigsParam: type; close\_tab; double\_click; ... # 28 more

Per-member configuration for `browser_toolset_20260801`: one
optional field per member tool, keyed by the member name — the same
name the member's `tool_use` blocks carry. Every member is an
accepted key, and a member's defaults apply wherever its key is
absent. Unknown keys are rejected: the field set is this toolset
version's complete member set.



type: Optional[[BrowserTypeConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`type`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



close\_tab: Optional[[BrowserCloseTabConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`close_tab`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



double\_click: Optional[[BrowserDoubleClickConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`double_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



file\_upload: Optional[[BrowserFileUploadConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`file_upload`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



find: Optional[[BrowserFindConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`find`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



form\_input: Optional[[BrowserFormInputConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`form_input`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



get\_page\_text: Optional[[BrowserGetPageTextConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`get_page_text`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



hold\_key: Optional[[BrowserHoldKeyConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`hold_key`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



hover: Optional[[BrowserHoverConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`hover`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



javascript\_exec: Optional[[BrowserJavascriptExecConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`javascript_exec`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



key: Optional[[BrowserKeyConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`key`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_click: Optional[[BrowserLeftClickConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`left_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_click\_drag: Optional[[BrowserLeftClickDragConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`left_click_drag`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_mouse\_down: Optional[[BrowserLeftMouseDownConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`left_mouse_down`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_mouse\_up: Optional[[BrowserLeftMouseUpConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`left_mouse_up`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



list\_tabs: Optional[[BrowserListTabsConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`list_tabs`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



middle\_click: Optional[[BrowserMiddleClickConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`middle_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



mouse\_move: Optional[[BrowserMouseMoveConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`mouse_move`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



navigate: Optional[[BrowserNavigateConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`navigate`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



new\_tab: Optional[[BrowserNewTabConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`new_tab`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



read\_console: Optional[[BrowserReadConsoleConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`read_console`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



read\_network: Optional[[BrowserReadNetworkConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`read_network`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



read\_page: Optional[[BrowserReadPageConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`read_page`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



right\_click: Optional[[BrowserRightClickConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`right_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



screenshot: Optional[[BrowserScreenshotConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`screenshot`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



scroll: Optional[[BrowserScrollConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`scroll`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



scroll\_to: Optional[[BrowserScrollToConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`scroll_to`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



switch\_tab: Optional[[BrowserSwitchTabConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`switch_tab`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



triple\_click: Optional[[BrowserTripleClickConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`triple_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



wait: Optional[[BrowserWaitConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`wait`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



zoom: Optional[[BrowserZoomConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`zoom`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserTripleClickConfigParam: defer\_loading; enabled

`triple_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserTripleClickInput: target; modifiers; tab\_id

Triple left-click at a viewport coordinate or on an element by reference
(typically selects a line or paragraph).



target: [BrowserClickTarget](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget: type: "coordinate"; x; y

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

type: Literal["coordinate"]



x: int

Pixels from the left edge of the viewport.

minimum0



y: int

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget: type: "ref"; ref

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

type: Literal["ref"]

ref: str

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

modifiers: Optional[str]

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserTripleClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserTripleClickInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Triple left-click at a viewport coordinate or on an element by reference
(typically selects a line or paragraph).

name: Literal["triple\_click"]

toolset\_name: Literal["browser"]



class BrowserTypeConfigParam: defer\_loading; enabled

`type`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserTypeInput: text; tab\_id

Type a literal string at the current focus.

text: str

The text to type.

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserTypeToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserTypeInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Type a literal string at the current focus.

text: str

The text to type.

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.

name: Literal["type"]

toolset\_name: Literal["browser"]



class BrowserWaitConfigParam: defer\_loading; enabled

`wait`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserWaitInput: duration; tab\_id

Pause for the given duration.



duration: float

Seconds to wait (maximum 30).

minimum0

maximum30

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserWaitToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserWaitInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Pause for the given duration.



duration: float

Seconds to wait (maximum 30).

minimum0

maximum30

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.

name: Literal["wait"]

toolset\_name: Literal["browser"]



class BrowserZoomConfigParam: defer\_loading; enabled

`zoom`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserZoomInput: region; tab\_id

Return a cropped screenshot of the given viewport region, scaled up for closer
inspection — useful for small icons, buttons, or text. Coordinates are in the
same viewport-pixel space as a full screenshot.



region: List[int]

[x0, y0, x1, y1] in viewport pixels.

minItems4

maxItems4

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.



class BrowserZoomToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [BrowserZoomInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Return a cropped screenshot of the given viewport region, scaled up for closer
inspection — useful for small icons, buttons, or text. Coordinates are in the
same viewport-pixel space as a full screenshot.



region: List[int]

[x0, y0, x1, y1] in viewport pixels.

minItems4

maxItems4

tab\_id: Optional[str]

Tab to act on. Defaults to the active tab when omitted.

name: Literal["zoom"]

toolset\_name: Literal["browser"]



class CacheControlEphemeralParam: type: "ephemeral"; ttl

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



class CacheCreation: ephemeral\_1h\_input\_tokens; ephemeral\_5m\_input\_tokens



ephemeral\_1h\_input\_tokens: int

The number of input tokens used to create the 1 hour cache entry.

default0

minimum0



ephemeral\_5m\_input\_tokens: int

The number of input tokens used to create the 5 minute cache entry.

default0

minimum0



class CacheMissMessagesChanged: type: "messages\_changed"; cache\_missed\_input\_tokens

A `cache_miss_reason` for a request whose `messages` differ from the previous request's in an earlier entry, instead of only having entries appended. The `model`, `system`, and `tools` match.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: Literal["messages\_changed"]

defaultmessages\_changed

cache\_missed\_input\_tokens: int

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissModelChanged: type: "model\_changed"; cache\_missed\_input\_tokens

A `cache_miss_reason` for a request whose `model` or `speed` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: Literal["model\_changed"]

defaultmodel\_changed

cache\_missed\_input\_tokens: int

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissPreviousMessageNotFound: type: "previous\_message\_not\_found"

A `cache_miss_reason` for when the API doesn't have a stored record of the request that `diagnostics.previous_message_id` references.

This doesn't mean that this request changed.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: Literal["previous\_message\_not\_found"]

defaultprevious\_message\_not\_found



type CacheMissReason = ...

One of the following:



class CacheMissModelChanged: type: "model\_changed"; cache\_missed\_input\_tokens

A `cache_miss_reason` for a request whose `model` or `speed` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: Literal["model\_changed"]

defaultmodel\_changed

cache\_missed\_input\_tokens: int

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissSystemChanged: type: "system\_changed"; cache\_missed\_input\_tokens

A `cache_miss_reason` for a request whose `system` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: Literal["system\_changed"]

defaultsystem\_changed

cache\_missed\_input\_tokens: int

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissToolsChanged: type: "tools\_changed"; cache\_missed\_input\_tokens

A `cache_miss_reason` for a request whose `tools` differ from the previous request's, for example because tools were added, removed, or reordered.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: Literal["tools\_changed"]

defaulttools\_changed

cache\_missed\_input\_tokens: int

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissMessagesChanged: type: "messages\_changed"; cache\_missed\_input\_tokens

A `cache_miss_reason` for a request whose `messages` differ from the previous request's in an earlier entry, instead of only having entries appended. The `model`, `system`, and `tools` match.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: Literal["messages\_changed"]

defaultmessages\_changed

cache\_missed\_input\_tokens: int

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissPreviousMessageNotFound: type: "previous\_message\_not\_found"

A `cache_miss_reason` for when the API doesn't have a stored record of the request that `diagnostics.previous_message_id` references.

This doesn't mean that this request changed.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: Literal["previous\_message\_not\_found"]

defaultprevious\_message\_not\_found



class CacheMissUnavailable: type: "unavailable"

A `cache_miss_reason` for when the API can't give a diagnosis. The request itself was processed normally.

This includes a request whose `model`, `system`, and `tools` match the previous request's but whose other prompt-affecting parameters, such as `thinking` or `tool_choice`, differ.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: Literal["unavailable"]

defaultunavailable



class CacheMissSystemChanged: type: "system\_changed"; cache\_missed\_input\_tokens

A `cache_miss_reason` for a request whose `system` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: Literal["system\_changed"]

defaultsystem\_changed

cache\_missed\_input\_tokens: int

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissToolsChanged: type: "tools\_changed"; cache\_missed\_input\_tokens

A `cache_miss_reason` for a request whose `tools` differ from the previous request's, for example because tools were added, removed, or reordered.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: Literal["tools\_changed"]

defaulttools\_changed

cache\_missed\_input\_tokens: int

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissUnavailable: type: "unavailable"

A `cache_miss_reason` for when the API can't give a diagnosis. The request itself was processed normally.

This includes a request whose `model`, `system`, and `tools` match the previous request's but whose other prompt-affecting parameters, such as `thinking` or `tool_choice`, differ.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: Literal["unavailable"]

defaultunavailable



class CitationCharLocation: type: "char\_location"; cited\_text; document\_index; ... # 4 more



type: Literal["char\_location"]

defaultchar\_location

cited\_text: str



document\_index: int

minimum0

document\_title: Optional[str]

end\_char\_index: int

file\_id: Optional[str]



start\_char\_index: int

minimum0



class CitationCharLocationParam: type: "char\_location"; cited\_text; document\_index; ... # 3 more

type: Literal["char\_location"]

cited\_text: str



document\_index: int

minimum0



document\_title: Optional[str]

minLength1

maxLength500

end\_char\_index: int



start\_char\_index: int

minimum0



class CitationContentBlockLocation: type: "content\_block\_location"; cited\_text; document\_index; ... # 4 more



type: Literal["content\_block\_location"]

defaultcontent\_block\_location



cited\_text: str

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: int

minimum0

document\_title: Optional[str]



end\_block\_index: int

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

file\_id: Optional[str]



start\_block\_index: int

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationContentBlockLocationParam: type: "content\_block\_location"; cited\_text; document\_index; ... # 3 more

type: Literal["content\_block\_location"]



cited\_text: str

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: int

minimum0



document\_title: Optional[str]

minLength1

maxLength500



end\_block\_index: int

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



start\_block\_index: int

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationPageLocation: type: "page\_location"; cited\_text; document\_index; ... # 4 more



type: Literal["page\_location"]

defaultpage\_location

cited\_text: str



document\_index: int

minimum0

document\_title: Optional[str]

end\_page\_number: int

file\_id: Optional[str]



start\_page\_number: int

minimum1



class CitationPageLocationParam: type: "page\_location"; cited\_text; document\_index; ... # 3 more

type: Literal["page\_location"]

cited\_text: str



document\_index: int

minimum0



document\_title: Optional[str]

minLength1

maxLength500

end\_page\_number: int



start\_page\_number: int

minimum1



class CitationSearchResultLocationParam: type: "search\_result\_location"; cited\_text; end\_block\_index; ... # 4 more

type: Literal["search\_result\_location"]



cited\_text: str

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: int

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: int

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: str



start\_block\_index: int

0-based index of the first cited block in the source's `content` array.

minimum0

title: Optional[str]



class CitationWebSearchResultLocationParam: type: "web\_search\_result\_location"; cited\_text; encrypted\_index; ... # 2 more

type: Literal["web\_search\_result\_location"]

cited\_text: str

encrypted\_index: str



title: Optional[str]

minLength1

maxLength512



url: str

minLength1



class CitationsConfig: enabled



enabled: bool

defaultfalse



class CitationsConfigParam: enabled

enabled: Optional[bool]



class CitationsDelta: type: "citations\_delta"; citation



type: Literal["citations\_delta"]

defaultcitations\_delta



citation: Citation

One of the following:



class CitationCharLocation: type: "char\_location"; cited\_text; document\_index; ... # 4 more



type: Literal["char\_location"]

defaultchar\_location

cited\_text: str



document\_index: int

minimum0

document\_title: Optional[str]

end\_char\_index: int

file\_id: Optional[str]



start\_char\_index: int

minimum0



class CitationPageLocation: type: "page\_location"; cited\_text; document\_index; ... # 4 more



type: Literal["page\_location"]

defaultpage\_location

cited\_text: str



document\_index: int

minimum0

document\_title: Optional[str]

end\_page\_number: int

file\_id: Optional[str]



start\_page\_number: int

minimum1



class CitationContentBlockLocation: type: "content\_block\_location"; cited\_text; document\_index; ... # 4 more



type: Literal["content\_block\_location"]

defaultcontent\_block\_location



cited\_text: str

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: int

minimum0

document\_title: Optional[str]



end\_block\_index: int

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

file\_id: Optional[str]



start\_block\_index: int

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationsWebSearchResultLocation: type: "web\_search\_result\_location"; cited\_text; encrypted\_index; ... # 2 more



type: Literal["web\_search\_result\_location"]

defaultweb\_search\_result\_location

cited\_text: str

encrypted\_index: str



title: Optional[str]

maxLength512

url: str



class CitationsSearchResultLocation: type: "search\_result\_location"; cited\_text; end\_block\_index; ... # 4 more



type: Literal["search\_result\_location"]

defaultsearch\_result\_location



cited\_text: str

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: int

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: int

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: str



start\_block\_index: int

0-based index of the first cited block in the source's `content` array.

minimum0

title: Optional[str]



class CitationsSearchResultLocation: type: "search\_result\_location"; cited\_text; end\_block\_index; ... # 4 more



type: Literal["search\_result\_location"]

defaultsearch\_result\_location



cited\_text: str

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: int

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: int

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: str



start\_block\_index: int

0-based index of the first cited block in the source's `content` array.

minimum0

title: Optional[str]



class CitationsWebSearchResultLocation: type: "web\_search\_result\_location"; cited\_text; encrypted\_index; ... # 2 more



type: Literal["web\_search\_result\_location"]

defaultweb\_search\_result\_location

cited\_text: str

encrypted\_index: str



title: Optional[str]

maxLength512

url: str



class CodeExecutionOutputBlock: type: "code\_execution\_output"; file\_id



type: Literal["code\_execution\_output"]

defaultcode\_execution\_output

file\_id: str



class CodeExecutionOutputBlockParam: type: "code\_execution\_output"; file\_id

type: Literal["code\_execution\_output"]

file\_id: str



class CodeExecutionResultBlock: type: "code\_execution\_result"; content; return\_code; ... # 2 more



type: Literal["code\_execution\_result"]

defaultcode\_execution\_result



content: List[[CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]



type: Literal["code\_execution\_output"]

defaultcode\_execution\_output

file\_id: str

return\_code: int

stderr: str

stdout: str



class CodeExecutionResultBlockParam: type: "code\_execution\_result"; content; return\_code; ... # 2 more

type: Literal["code\_execution\_result"]



content: Iterable[[CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

type: Literal["code\_execution\_output"]

file\_id: str

return\_code: int

stderr: str

stdout: str



class CodeExecutionTool20250522Param: type: "code\_execution\_20250522"; name; allowed\_callers; ... # 3 more

type: Literal["code\_execution\_20250522"]



name: Literal["code\_execution"]

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: Optional[List[Literal["direct", "code\_execution\_20250825", "code\_execution\_20260120", "code\_execution\_20260521"]]]

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: Optional[bool]

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

strict: Optional[bool]

When true, guarantees schema validation on tool names and inputs



class CodeExecutionTool20250825Param: type: "code\_execution\_20250825"; name; allowed\_callers; ... # 3 more

type: Literal["code\_execution\_20250825"]



name: Literal["code\_execution"]

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: Optional[List[Literal["direct", "code\_execution\_20250825", "code\_execution\_20260120", "code\_execution\_20260521"]]]

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: Optional[bool]

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

strict: Optional[bool]

When true, guarantees schema validation on tool names and inputs



class CodeExecutionTool20260120Param: type: "code\_execution\_20260120"; name; allowed\_callers; ... # 3 more

Code execution tool with REPL state persistence (daemon mode + gVisor checkpoint).

type: Literal["code\_execution\_20260120"]



name: Literal["code\_execution"]

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: Optional[List[Literal["direct", "code\_execution\_20250825", "code\_execution\_20260120", "code\_execution\_20260521"]]]

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: Optional[bool]

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

strict: Optional[bool]

When true, guarantees schema validation on tool names and inputs



class CodeExecutionTool20260521Param: type: "code\_execution\_20260521"; name; allowed\_callers; ... # 3 more

Code execution tool with REPL state persistence.

type: Literal["code\_execution\_20260521"]



name: Literal["code\_execution"]

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: Optional[List[Literal["direct", "code\_execution\_20250825", "code\_execution\_20260120", "code\_execution\_20260521"]]]

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: Optional[bool]

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

strict: Optional[bool]

When true, guarantees schema validation on tool names and inputs



class CodeExecutionToolResultBlock: type: "code\_execution\_tool\_result"; content; tool\_use\_id



type: Literal["code\_execution\_tool\_result"]

defaultcode\_execution\_tool\_result



content: [CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:



class CodeExecutionToolResultError: type: "code\_execution\_tool\_result\_error"; error\_code



type: Literal["code\_execution\_tool\_result\_error"]

defaultcode\_execution\_tool\_result\_error



error\_code: [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"



class CodeExecutionResultBlock: type: "code\_execution\_result"; content; return\_code; ... # 2 more



type: Literal["code\_execution\_result"]

defaultcode\_execution\_result



content: List[[CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]



type: Literal["code\_execution\_output"]

defaultcode\_execution\_output

file\_id: str

return\_code: int

stderr: str

stdout: str



class EncryptedCodeExecutionResultBlock: type: "encrypted\_code\_execution\_result"; content; encrypted\_stdout; ... # 2 more

Code execution result with encrypted stdout for PFC + web\_search results.



type: Literal["encrypted\_code\_execution\_result"]

defaultencrypted\_code\_execution\_result



content: List[[CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]



type: Literal["code\_execution\_output"]

defaultcode\_execution\_output

file\_id: str

encrypted\_stdout: str

return\_code: int

stderr: str



tool\_use\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type CodeExecutionToolResultBlockContent = ...

One of the following:



class CodeExecutionToolResultError: type: "code\_execution\_tool\_result\_error"; error\_code



type: Literal["code\_execution\_tool\_result\_error"]

defaultcode\_execution\_tool\_result\_error



error\_code: [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"



class CodeExecutionResultBlock: type: "code\_execution\_result"; content; return\_code; ... # 2 more



type: Literal["code\_execution\_result"]

defaultcode\_execution\_result



content: List[[CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]



type: Literal["code\_execution\_output"]

defaultcode\_execution\_output

file\_id: str

return\_code: int

stderr: str

stdout: str



class EncryptedCodeExecutionResultBlock: type: "encrypted\_code\_execution\_result"; content; encrypted\_stdout; ... # 2 more

Code execution result with encrypted stdout for PFC + web\_search results.



type: Literal["encrypted\_code\_execution\_result"]

defaultencrypted\_code\_execution\_result



content: List[[CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]



type: Literal["code\_execution\_output"]

defaultcode\_execution\_output

file\_id: str

encrypted\_stdout: str

return\_code: int

stderr: str



class CodeExecutionToolResultBlockParam: type: "code\_execution\_tool\_result"; content; tool\_use\_id; cache\_control

type: Literal["code\_execution\_tool\_result"]



content: [CodeExecutionToolResultBlockParamContentParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:



class CodeExecutionToolResultErrorParam: type: "code\_execution\_tool\_result\_error"; error\_code

type: Literal["code\_execution\_tool\_result\_error"]



error\_code: [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"



class CodeExecutionResultBlockParam: type: "code\_execution\_result"; content; return\_code; ... # 2 more

type: Literal["code\_execution\_result"]



content: Iterable[[CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

type: Literal["code\_execution\_output"]

file\_id: str

return\_code: int

stderr: str

stdout: str



class EncryptedCodeExecutionResultBlockParam: type: "encrypted\_code\_execution\_result"; content; encrypted\_stdout; ... # 2 more

Code execution result with encrypted stdout for PFC + web\_search results.

type: Literal["encrypted\_code\_execution\_result"]



content: Iterable[[CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

type: Literal["code\_execution\_output"]

file\_id: str

encrypted\_stdout: str

return\_code: int

stderr: str



tool\_use\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



type CodeExecutionToolResultBlockParamContentParam = ...

One of the following:



class CodeExecutionToolResultErrorParam: type: "code\_execution\_tool\_result\_error"; error\_code

type: Literal["code\_execution\_tool\_result\_error"]



error\_code: [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"



class CodeExecutionResultBlockParam: type: "code\_execution\_result"; content; return\_code; ... # 2 more

type: Literal["code\_execution\_result"]



content: Iterable[[CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

type: Literal["code\_execution\_output"]

file\_id: str

return\_code: int

stderr: str

stdout: str



class EncryptedCodeExecutionResultBlockParam: type: "encrypted\_code\_execution\_result"; content; encrypted\_stdout; ... # 2 more

Code execution result with encrypted stdout for PFC + web\_search results.

type: Literal["encrypted\_code\_execution\_result"]



content: Iterable[[CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

type: Literal["code\_execution\_output"]

file\_id: str

encrypted\_stdout: str

return\_code: int

stderr: str



class CodeExecutionToolResultError: type: "code\_execution\_tool\_result\_error"; error\_code



type: Literal["code\_execution\_tool\_result\_error"]

defaultcode\_execution\_tool\_result\_error



error\_code: [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"



type CodeExecutionToolResultErrorCode = Literal["invalid\_tool\_input", "unavailable", "too\_many\_requests", "execution\_time\_exceeded"]

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"



class CodeExecutionToolResultErrorParam: type: "code\_execution\_tool\_result\_error"; error\_code

type: Literal["code\_execution\_tool\_result\_error"]



error\_code: [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"



class ComputerCursorPositionConfigParam: defer\_loading; enabled

`cursor_position`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

class ComputerCursorPositionInput: ...

Get the current (x, y) pixel coordinate of the cursor.



class ComputerCursorPositionToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: [ComputerCursorPositionInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Get the current (x, y) pixel coordinate of the cursor.

name: Literal["cursor\_position"]

toolset\_name: Literal["computer"]



class ComputerDoubleClickConfigParam: defer\_loading; enabled

`double_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerDoubleClickInput: coordinate; text

Double-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



coordinate: Optional[List[int]]

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: Optional[str]

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class ComputerDoubleClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerDoubleClickInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Double-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



coordinate: Optional[List[int]]

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: Optional[str]

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: Literal["double\_click"]

toolset\_name: Literal["computer"]



class ComputerHoldKeyConfigParam: defer\_loading; enabled

`hold_key`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerHoldKeyInput: duration; text

Hold down a key or key-combination for a specified duration. Uses the same key
syntax as `key`.



duration: int

Duration to hold the key, in seconds.

maximum300

text: str

The key or key-combination to hold.



class ComputerHoldKeyToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerHoldKeyInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Hold down a key or key-combination for a specified duration. Uses the same key
syntax as `key`.



duration: int

Duration to hold the key, in seconds.

maximum300

text: str

The key or key-combination to hold.

name: Literal["hold\_key"]

toolset\_name: Literal["computer"]



class ComputerKeyConfigParam: defer\_loading; enabled

`key`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerKeyInput: text; repeat

Press a key or key-combination on the keyboard. Use "+" to combine modifiers with
a key (e.g. "ctrl+s", "alt+Tab", "ctrl+shift+Escape"). Key names are
case-insensitive; common names like "Return", "Tab", "Escape", "Up", "Down",
"Left", "Right", "Home", "End", "Page\_Up", "Page\_Down", "Delete", "BackSpace" are
supported.

text: str

The key or key-combination to press.



repeat: Optional[int]

Number of times to repeat the key press. Default is 1.

minimum1

maximum100



class ComputerKeyToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerKeyInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Press a key or key-combination on the keyboard. Use "+" to combine modifiers with
a key (e.g. "ctrl+s", "alt+Tab", "ctrl+shift+Escape"). Key names are
case-insensitive; common names like "Return", "Tab", "Escape", "Up", "Down",
"Left", "Right", "Home", "End", "Page\_Up", "Page\_Down", "Delete", "BackSpace" are
supported.

text: str

The key or key-combination to press.



repeat: Optional[int]

Number of times to repeat the key press. Default is 1.

minimum1

maximum100

name: Literal["key"]

toolset\_name: Literal["computer"]



class ComputerLeftClickConfigParam: defer\_loading; enabled

`left_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerLeftClickDragConfigParam: defer\_loading; enabled

`left_click_drag`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerLeftClickDragInput: coordinate; start\_coordinate; text

Click and drag the cursor from `start_coordinate` to `coordinate`.



coordinate: List[int]

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2



start\_coordinate: List[int]

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: Optional[str]

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class ComputerLeftClickDragToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerLeftClickDragInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Click and drag the cursor from `start_coordinate` to `coordinate`.



coordinate: List[int]

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2



start\_coordinate: List[int]

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: Optional[str]

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: Literal["left\_click\_drag"]

toolset\_name: Literal["computer"]



class ComputerLeftClickInput: coordinate; text

Click the left mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



coordinate: Optional[List[int]]

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: Optional[str]

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class ComputerLeftClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerLeftClickInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Click the left mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



coordinate: Optional[List[int]]

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: Optional[str]

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: Literal["left\_click"]

toolset\_name: Literal["computer"]



class ComputerLeftMouseDownConfigParam: defer\_loading; enabled

`left_mouse_down`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

class ComputerLeftMouseDownInput: ...

Press and hold the left mouse button at the current cursor position.



class ComputerLeftMouseDownToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: [ComputerLeftMouseDownInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Press and hold the left mouse button at the current cursor position.

name: Literal["left\_mouse\_down"]

toolset\_name: Literal["computer"]



class ComputerLeftMouseUpConfigParam: defer\_loading; enabled

`left_mouse_up`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

class ComputerLeftMouseUpInput: ...

Release the left mouse button.



class ComputerLeftMouseUpToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: [ComputerLeftMouseUpInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Release the left mouse button.

name: Literal["left\_mouse\_up"]

toolset\_name: Literal["computer"]



class ComputerMiddleClickConfigParam: defer\_loading; enabled

`middle_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerMiddleClickInput: coordinate; text

Click the middle mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



coordinate: Optional[List[int]]

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: Optional[str]

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class ComputerMiddleClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerMiddleClickInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Click the middle mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



coordinate: Optional[List[int]]

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: Optional[str]

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: Literal["middle\_click"]

toolset\_name: Literal["computer"]



class ComputerMouseMoveConfigParam: defer\_loading; enabled

`mouse_move`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerMouseMoveInput: coordinate

Move the cursor to a specified (x, y) pixel coordinate. Use this ONLY to hover
without clicking; otherwise use a click action directly.



coordinate: List[int]

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2



class ComputerMouseMoveToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerMouseMoveInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Move the cursor to a specified (x, y) pixel coordinate. Use this ONLY to hover
without clicking; otherwise use a click action directly.



coordinate: List[int]

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

name: Literal["mouse\_move"]

toolset\_name: Literal["computer"]



class ComputerRightClickConfigParam: defer\_loading; enabled

`right_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerRightClickInput: coordinate; text

Click the right mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



coordinate: Optional[List[int]]

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: Optional[str]

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class ComputerRightClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerRightClickInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Click the right mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



coordinate: Optional[List[int]]

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: Optional[str]

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: Literal["right\_click"]

toolset\_name: Literal["computer"]



class ComputerScreenshotConfigParam: defer\_loading; enabled

`screenshot`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

class ComputerScreenshotInput: ...

Take a screenshot of the screen.



class ComputerScreenshotToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: [ComputerScreenshotInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Take a screenshot of the screen.

name: Literal["screenshot"]

toolset\_name: Literal["computer"]



class ComputerScrollConfigParam: defer\_loading; enabled

`scroll`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type ComputerScrollDirection = Literal["up", "down", "left", "right"]

One of the following:

"up"

"down"

"left"

"right"



class ComputerScrollInput: scroll\_amount; scroll\_direction; coordinate; text

Scroll the screen at the specified (x, y) pixel coordinate, or the current cursor
position if `coordinate` is omitted. Do NOT use PageUp/PageDown to scroll.

scroll\_amount: int

Number of 'clicks' of the scroll wheel.



scroll\_direction: [ComputerScrollDirection](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"up"

"down"

"left"

"right"



coordinate: Optional[List[int]]

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: Optional[str]

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class ComputerScrollToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerScrollInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Scroll the screen at the specified (x, y) pixel coordinate, or the current cursor
position if `coordinate` is omitted. Do NOT use PageUp/PageDown to scroll.

scroll\_amount: int

Number of 'clicks' of the scroll wheel.



scroll\_direction: [ComputerScrollDirection](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"up"

"down"

"left"

"right"



coordinate: Optional[List[int]]

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: Optional[str]

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: Literal["scroll"]

toolset\_name: Literal["computer"]



type ComputerToolUseBlock = ...

One of the following:



class ComputerKeyToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerHoldKeyToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerTypeToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerCursorPositionToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerMouseMoveToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerLeftMouseDownToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerLeftMouseUpToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerLeftClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerLeftClickDragToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerRightClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerMiddleClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerDoubleClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerTripleClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerScrollToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerWaitToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerScreenshotToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerZoomToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerToolset20260801Param: type: "computer\_toolset\_20260801"; cache\_control; configs

The computer toolset: a single `tools[]` entry (carrying no
`name`) that declares the computer tool family. The model is
served the family's tool with any members disabled via `configs`
removed from its schema. Every member is enabled by default, zoom
included. The single-tool options `display_number` and
`enable_zoom` are not fields of a toolset entry — it carries only
`type`, `configs`, and `cache_control`; zoom is controlled
via `configs.zoom.enabled`.

type: Literal["computer\_toolset\_20260801"]



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



configs: Optional[[ComputerToolsetConfigsParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



type: Optional[[ComputerTypeConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`type`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



cursor\_position: Optional[[ComputerCursorPositionConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`cursor_position`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



double\_click: Optional[[ComputerDoubleClickConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`double_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



hold\_key: Optional[[ComputerHoldKeyConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`hold_key`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



key: Optional[[ComputerKeyConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`key`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_click: Optional[[ComputerLeftClickConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`left_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_click\_drag: Optional[[ComputerLeftClickDragConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`left_click_drag`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_mouse\_down: Optional[[ComputerLeftMouseDownConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`left_mouse_down`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_mouse\_up: Optional[[ComputerLeftMouseUpConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`left_mouse_up`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



middle\_click: Optional[[ComputerMiddleClickConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`middle_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



mouse\_move: Optional[[ComputerMouseMoveConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`mouse_move`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



right\_click: Optional[[ComputerRightClickConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`right_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



screenshot: Optional[[ComputerScreenshotConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`screenshot`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



scroll: Optional[[ComputerScrollConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`scroll`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



triple\_click: Optional[[ComputerTripleClickConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`triple_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



wait: Optional[[ComputerWaitConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`wait`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



zoom: Optional[[ComputerZoomConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`zoom`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerToolsetConfigsParam: type; cursor\_position; double\_click; ... # 14 more

Per-member configuration for `computer_toolset_20260801`: one
optional field per member tool, keyed by the member name — the same
name the member's `tool_use` blocks carry. Every member is an
accepted key, and a member's defaults apply wherever its key is
absent. Unknown keys are rejected: the field set is this toolset
version's complete member set.



type: Optional[[ComputerTypeConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`type`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



cursor\_position: Optional[[ComputerCursorPositionConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`cursor_position`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



double\_click: Optional[[ComputerDoubleClickConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`double_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



hold\_key: Optional[[ComputerHoldKeyConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`hold_key`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



key: Optional[[ComputerKeyConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`key`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_click: Optional[[ComputerLeftClickConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`left_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_click\_drag: Optional[[ComputerLeftClickDragConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`left_click_drag`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_mouse\_down: Optional[[ComputerLeftMouseDownConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`left_mouse_down`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



left\_mouse\_up: Optional[[ComputerLeftMouseUpConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`left_mouse_up`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



middle\_click: Optional[[ComputerMiddleClickConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`middle_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



mouse\_move: Optional[[ComputerMouseMoveConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`mouse_move`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



right\_click: Optional[[ComputerRightClickConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`right_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



screenshot: Optional[[ComputerScreenshotConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`screenshot`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



scroll: Optional[[ComputerScrollConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`scroll`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



triple\_click: Optional[[ComputerTripleClickConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`triple_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



wait: Optional[[ComputerWaitConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`wait`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



zoom: Optional[[ComputerZoomConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

`zoom`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerTripleClickConfigParam: defer\_loading; enabled

`triple_click`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerTripleClickInput: coordinate; text

Triple-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



coordinate: Optional[List[int]]

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: Optional[str]

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class ComputerTripleClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerTripleClickInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Triple-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



coordinate: Optional[List[int]]

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

text: Optional[str]

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

name: Literal["triple\_click"]

toolset\_name: Literal["computer"]



class ComputerTypeConfigParam: defer\_loading; enabled

`type`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerTypeInput: text

Type a string of text on the keyboard.

text: str

The text to type.



class ComputerTypeToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerTypeInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Type a string of text on the keyboard.

text: str

The text to type.

name: Literal["type"]

toolset\_name: Literal["computer"]



class ComputerWaitConfigParam: defer\_loading; enabled

`wait`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerWaitInput: duration

Wait for a specified duration.



duration: int

Duration to wait, in seconds.

maximum300



class ComputerWaitToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerWaitInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Wait for a specified duration.



duration: int

Duration to wait, in seconds.

maximum300

name: Literal["wait"]

toolset\_name: Literal["computer"]



class ComputerZoomConfigParam: defer\_loading; enabled

`zoom`'s config overrides.

defer\_loading: Optional[bool]

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

enabled: Optional[bool]

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerZoomInput: region

Take a screenshot of a rectangular region. Region coordinates are in the
full-screenshot space (not physical display pixels). The crop is scaled up to
fill the image budget so fine details become legible.



region: List[int]

(x0, y0, x1, y1): The region to capture.

minItems4

maxItems4



class ComputerZoomToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: [ToolUseCaller](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



input: [ComputerZoomInput](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Take a screenshot of a rectangular region. Region coordinates are in the
full-screenshot space (not physical display pixels). The crop is scaled up to
fill the image budget so fine details become legible.



region: List[int]

(x0, y0, x1, y1): The region to capture.

minItems4

maxItems4

name: Literal["zoom"]

toolset\_name: Literal["computer"]



class Container: id; expires\_at; skills

Information about the container used in the request (for the code execution tool)

id: str

Identifier for the container used in this request



expires\_at: datetime

The time at which the container will expire.

formatdate-time



skills: Optional[List[[ContainerSkill](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]]

Skills loaded in the container



type: Literal["anthropic", "custom"]

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

"anthropic"

"custom"



skill\_id: str

Skill ID

minLength1

maxLength64



version: str

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



class ContainerParams: id; skills

Container parameters with skills to be loaded.

id: Optional[str]

Container id



skills: Optional[Iterable[[SkillParams](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]]

List of skills to load in the container

maxItems20



type: Literal["anthropic", "custom"]

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

"anthropic"

"custom"



skill\_id: str

Skill ID

minLength1

maxLength64



version: Optional[str]

Skill version or 'latest' for most recent version

minLength1

maxLength64



class ContainerSkill: type; skill\_id; version

A skill that was loaded in a container (response model).



type: Literal["anthropic", "custom"]

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

"anthropic"

"custom"



skill\_id: str

Skill ID

minLength1

maxLength64



version: str

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



class ContainerUploadBlock: type: "container\_upload"; file\_id

Response model for a file uploaded to the container.



type: Literal["container\_upload"]

defaultcontainer\_upload

file\_id: str



class ContainerUploadBlockParam: type: "container\_upload"; file\_id; cache\_control

A content block that represents a file to be uploaded to the container
Files uploaded via this block will be available in the container's input directory.

type: Literal["container\_upload"]

file\_id: str



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



type ContentBlock = ...

One of the following:



class TextBlock: type: "text"; citations; text



class ThinkingBlock: type: "thinking"; signature; thinking



type: Literal["thinking"]

defaultthinking



signature: str

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

thinking: str

The text of Claude's thinking process for this block.



class RedactedThinkingBlock: type: "redacted\_thinking"; data



type: Literal["redacted\_thinking"]

defaultredacted\_thinking



data: str

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



class ToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ServerToolUseBlock: type: "server\_tool\_use"; id; caller; ... # 2 more



class WebSearchToolResultBlock: type: "web\_search\_tool\_result"; caller; content; tool\_use\_id



class WebFetchToolResultBlock: type: "web\_fetch\_tool\_result"; caller; content; tool\_use\_id



class CodeExecutionToolResultBlock: type: "code\_execution\_tool\_result"; content; tool\_use\_id



type: Literal["code\_execution\_tool\_result"]

defaultcode\_execution\_tool\_result



content: [CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:



tool\_use\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class BashCodeExecutionToolResultBlock: type: "bash\_code\_execution\_tool\_result"; content; tool\_use\_id



class TextEditorCodeExecutionToolResultBlock: type: "text\_editor\_code\_execution\_tool\_result"; content; tool\_use\_id



class ToolSearchToolResultBlock: type: "tool\_search\_tool\_result"; content; tool\_use\_id



class ContainerUploadBlock: type: "container\_upload"; file\_id

Response model for a file uploaded to the container.



type: Literal["container\_upload"]

defaultcontainer\_upload

file\_id: str



type ContentBlockParam = Union[[TextBlockParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01), [ImageBlockParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01), [DocumentBlockParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01), 13 more]

One of the following:



class TextBlockParam: type: "text"; text; cache\_control; citations



class ImageBlockParam: type: "image"; source; cache\_control; transformations



class DocumentBlockParam: type: "document"; source; cache\_control; ... # 3 more



class SearchResultBlockParam: type: "search\_result"; content; source; ... # 3 more



class ThinkingBlockParam: type: "thinking"; signature; thinking

type: Literal["thinking"]



signature: str

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

thinking: str

The `thinking` text of this block as returned by the API.



class RedactedThinkingBlockParam: type: "redacted\_thinking"; data

type: Literal["redacted\_thinking"]

data: str

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



class ToolUseBlockParam: type: "tool\_use"; id; input; ... # 4 more



class ToolResultBlockParam: type: "tool\_result"; tool\_use\_id; cache\_control; ... # 3 more



class ServerToolUseBlockParam: type: "server\_tool\_use"; id; input; ... # 3 more



class WebSearchToolResultBlockParam: type: "web\_search\_tool\_result"; content; tool\_use\_id; ... # 2 more



class WebFetchToolResultBlockParam: type: "web\_fetch\_tool\_result"; content; tool\_use\_id; ... # 2 more



class CodeExecutionToolResultBlockParam: type: "code\_execution\_tool\_result"; content; tool\_use\_id; cache\_control

type: Literal["code\_execution\_tool\_result"]



content: [CodeExecutionToolResultBlockParamContentParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:



tool\_use\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



class BashCodeExecutionToolResultBlockParam: type: "bash\_code\_execution\_tool\_result"; content; tool\_use\_id; cache\_control



class TextEditorCodeExecutionToolResultBlockParam: type: "text\_editor\_code\_execution\_tool\_result"; content; tool\_use\_id; cache\_control



class ToolSearchToolResultBlockParam: type: "tool\_search\_tool\_result"; content; tool\_use\_id; cache\_control



class ContainerUploadBlockParam: type: "container\_upload"; file\_id; cache\_control

A content block that represents a file to be uploaded to the container
Files uploaded via this block will be available in the container's input directory.

type: Literal["container\_upload"]

file\_id: str



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



class ContentBlockSourceParam: type: "content"; content

type: Literal["content"]



content: Union[str, Iterable[[ContentBlockSourceContentParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]]

One of the following:

str



Iterable[[ContentBlockSourceContentParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

One of the following:



class TextBlockParam: type: "text"; text; cache\_control; citations

type: Literal["text"]



text: str

minLength1



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: Optional[Iterable[[TextCitationParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]]

One of the following:



class CitationCharLocationParam: type: "char\_location"; cited\_text; document\_index; ... # 3 more

type: Literal["char\_location"]

cited\_text: str



document\_index: int

minimum0



document\_title: Optional[str]

minLength1

maxLength500

end\_char\_index: int



start\_char\_index: int

minimum0



class CitationPageLocationParam: type: "page\_location"; cited\_text; document\_index; ... # 3 more

type: Literal["page\_location"]

cited\_text: str



document\_index: int

minimum0



document\_title: Optional[str]

minLength1

maxLength500

end\_page\_number: int



start\_page\_number: int

minimum1



class CitationContentBlockLocationParam: type: "content\_block\_location"; cited\_text; document\_index; ... # 3 more

type: Literal["content\_block\_location"]



cited\_text: str

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: int

minimum0



document\_title: Optional[str]

minLength1

maxLength500



end\_block\_index: int

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



start\_block\_index: int

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationWebSearchResultLocationParam: type: "web\_search\_result\_location"; cited\_text; encrypted\_index; ... # 2 more

type: Literal["web\_search\_result\_location"]

cited\_text: str

encrypted\_index: str



title: Optional[str]

minLength1

maxLength512



url: str

minLength1



class CitationSearchResultLocationParam: type: "search\_result\_location"; cited\_text; end\_block\_index; ... # 4 more

type: Literal["search\_result\_location"]



cited\_text: str

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: int

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: int

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: str



start\_block\_index: int

0-based index of the first cited block in the source's `content` array.

minimum0

title: Optional[str]



class ImageBlockParam: type: "image"; source; cache\_control; transformations

type: Literal["image"]



source: Source

One of the following:



class Base64ImageSourceParam: type: "base64"; data; media\_type

type: Literal["base64"]



data: Union[str, Base64FileInput]

formatbyte



media\_type: Literal["image/jpeg", "image/png", "image/gif", "image/webp"]

One of the following:

"image/jpeg"

"image/png"

"image/gif"

"image/webp"



class URLImageSourceParam: type: "url"; url

type: Literal["url"]

url: str



class FileImageSourceParam: type: "file"; file\_id

type: Literal["file"]

file\_id: str



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



transformations: Optional[[ImageTransformationsParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



oversized\_image: Optional[Literal["downsize", "error"]]

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

"downsize"

"error"



type ContentBlockSourceContentParam = ...

One of the following:



class TextBlockParam: type: "text"; text; cache\_control; citations

type: Literal["text"]



text: str

minLength1



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: Optional[Iterable[[TextCitationParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]]

One of the following:



class CitationCharLocationParam: type: "char\_location"; cited\_text; document\_index; ... # 3 more

type: Literal["char\_location"]

cited\_text: str



document\_index: int

minimum0



document\_title: Optional[str]

minLength1

maxLength500

end\_char\_index: int



start\_char\_index: int

minimum0



class CitationPageLocationParam: type: "page\_location"; cited\_text; document\_index; ... # 3 more

type: Literal["page\_location"]

cited\_text: str



document\_index: int

minimum0



document\_title: Optional[str]

minLength1

maxLength500

end\_page\_number: int



start\_page\_number: int

minimum1



class CitationContentBlockLocationParam: type: "content\_block\_location"; cited\_text; document\_index; ... # 3 more

type: Literal["content\_block\_location"]



cited\_text: str

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: int

minimum0



document\_title: Optional[str]

minLength1

maxLength500



end\_block\_index: int

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



start\_block\_index: int

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationWebSearchResultLocationParam: type: "web\_search\_result\_location"; cited\_text; encrypted\_index; ... # 2 more

type: Literal["web\_search\_result\_location"]

cited\_text: str

encrypted\_index: str



title: Optional[str]

minLength1

maxLength512



url: str

minLength1



class CitationSearchResultLocationParam: type: "search\_result\_location"; cited\_text; end\_block\_index; ... # 4 more

type: Literal["search\_result\_location"]



cited\_text: str

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: int

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: int

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: str



start\_block\_index: int

0-based index of the first cited block in the source's `content` array.

minimum0

title: Optional[str]



class ImageBlockParam: type: "image"; source; cache\_control; transformations

type: Literal["image"]



source: Source

One of the following:



class Base64ImageSourceParam: type: "base64"; data; media\_type

type: Literal["base64"]



data: Union[str, Base64FileInput]

formatbyte



media\_type: Literal["image/jpeg", "image/png", "image/gif", "image/webp"]

One of the following:

"image/jpeg"

"image/png"

"image/gif"

"image/webp"



class URLImageSourceParam: type: "url"; url

type: Literal["url"]

url: str



class FileImageSourceParam: type: "file"; file\_id

type: Literal["file"]

file\_id: str



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



transformations: Optional[[ImageTransformationsParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



oversized\_image: Optional[Literal["downsize", "error"]]

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

"downsize"

"error"



class Diagnostics: cache\_miss\_reason

Request-level diagnostics: why the prompt cache could not fully reuse
the prefix of the request named by `diagnostics.previous_message_id`.



cache\_miss\_reason: Optional[[CacheMissReason](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed.

One of the following:



class CacheMissModelChanged: type: "model\_changed"; cache\_missed\_input\_tokens

A `cache_miss_reason` for a request whose `model` or `speed` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: Literal["model\_changed"]

defaultmodel\_changed

cache\_missed\_input\_tokens: int

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissSystemChanged: type: "system\_changed"; cache\_missed\_input\_tokens

A `cache_miss_reason` for a request whose `system` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: Literal["system\_changed"]

defaultsystem\_changed

cache\_missed\_input\_tokens: int

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissToolsChanged: type: "tools\_changed"; cache\_missed\_input\_tokens

A `cache_miss_reason` for a request whose `tools` differ from the previous request's, for example because tools were added, removed, or reordered.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: Literal["tools\_changed"]

defaulttools\_changed

cache\_missed\_input\_tokens: int

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissMessagesChanged: type: "messages\_changed"; cache\_missed\_input\_tokens

A `cache_miss_reason` for a request whose `messages` differ from the previous request's in an earlier entry, instead of only having entries appended. The `model`, `system`, and `tools` match.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: Literal["messages\_changed"]

defaultmessages\_changed

cache\_missed\_input\_tokens: int

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissPreviousMessageNotFound: type: "previous\_message\_not\_found"

A `cache_miss_reason` for when the API doesn't have a stored record of the request that `diagnostics.previous_message_id` references.

This doesn't mean that this request changed.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: Literal["previous\_message\_not\_found"]

defaultprevious\_message\_not\_found



class CacheMissUnavailable: type: "unavailable"

A `cache_miss_reason` for when the API can't give a diagnosis. The request itself was processed normally.

This includes a request whose `model`, `system`, and `tools` match the previous request's but whose other prompt-affecting parameters, such as `thinking` or `tool_choice`, differ.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



type: Literal["unavailable"]

defaultunavailable



class DiagnosticsParam: previous\_message\_id

Request-level diagnostics. Currently carries the previous response
id for prompt-cache divergence reporting.



previous\_message\_id: Optional[str]

The `id` (`msg_...`) from this client's previous /v1/messages response. The server compares that request's prompt fingerprint against this one and returns `diagnostics.cache_miss_reason` when the prompt-cache prefix could not be reused. Pass `null` on the first turn to opt in without a prior message to compare.

maxLength256



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class DocumentBlock: type: "document"; citations; source; title



type: Literal["document"]

defaultdocument



citations: Optional[[CitationsConfig](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Citation configuration for the document



enabled: bool

defaultfalse



source: Source

One of the following:



class Base64PDFSource: type: "base64"; data; media\_type

type: Literal["base64"]



data: str

formatbyte

media\_type: Literal["application/pdf"]



class PlainTextSource: type: "text"; data; media\_type

type: Literal["text"]

data: str

media\_type: Literal["text/plain"]

title: Optional[str]

The title of the document



class DocumentBlockParam: type: "document"; source; cache\_control; ... # 3 more

type: Literal["document"]



source: Source

One of the following:



class Base64PDFSource: type: "base64"; data; media\_type

type: Literal["base64"]



data: str

formatbyte

media\_type: Literal["application/pdf"]



class PlainTextSource: type: "text"; data; media\_type

type: Literal["text"]

data: str

media\_type: Literal["text/plain"]



class ContentBlockSourceParam: type: "content"; content

type: Literal["content"]



content: Union[str, Iterable[[ContentBlockSourceContentParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]]

One of the following:

str



Iterable[[ContentBlockSourceContentParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

One of the following:



class TextBlockParam: type: "text"; text; cache\_control; citations



class ImageBlockParam: type: "image"; source; cache\_control; transformations



class URLPDFSourceParam: type: "url"; url

type: Literal["url"]

url: str



class FileDocumentSourceParam: type: "file"; file\_id

type: Literal["file"]

file\_id: str



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: Optional[[CitationsConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

enabled: Optional[bool]



context: Optional[str]

minLength1



title: Optional[str]

minLength1

maxLength500



class EncryptedCodeExecutionResultBlock: type: "encrypted\_code\_execution\_result"; content; encrypted\_stdout; ... # 2 more

Code execution result with encrypted stdout for PFC + web\_search results.



type: Literal["encrypted\_code\_execution\_result"]

defaultencrypted\_code\_execution\_result



content: List[[CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]



type: Literal["code\_execution\_output"]

defaultcode\_execution\_output

file\_id: str

encrypted\_stdout: str

return\_code: int

stderr: str



class EncryptedCodeExecutionResultBlockParam: type: "encrypted\_code\_execution\_result"; content; encrypted\_stdout; ... # 2 more

Code execution result with encrypted stdout for PFC + web\_search results.

type: Literal["encrypted\_code\_execution\_result"]



content: Iterable[[CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

type: Literal["code\_execution\_output"]

file\_id: str

encrypted\_stdout: str

return\_code: int

stderr: str



class FileDocumentSourceParam: type: "file"; file\_id

type: Literal["file"]

file\_id: str



class FileImageSourceParam: type: "file"; file\_id

type: Literal["file"]

file\_id: str



class ImageBlockParam: type: "image"; source; cache\_control; transformations

type: Literal["image"]



source: Source

One of the following:



class Base64ImageSourceParam: type: "base64"; data; media\_type

type: Literal["base64"]



data: Union[str, Base64FileInput]

formatbyte



media\_type: Literal["image/jpeg", "image/png", "image/gif", "image/webp"]

One of the following:

"image/jpeg"

"image/png"

"image/gif"

"image/webp"



class URLImageSourceParam: type: "url"; url

type: Literal["url"]

url: str



class FileImageSourceParam: type: "file"; file\_id

type: Literal["file"]

file\_id: str



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



transformations: Optional[[ImageTransformationsParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



oversized\_image: Optional[Literal["downsize", "error"]]

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

"downsize"

"error"



class ImageTransformationsParam: oversized\_image

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



oversized\_image: Optional[Literal["downsize", "error"]]

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

"downsize"

"error"



class InputJSONDelta: type: "input\_json\_delta"; partial\_json



type: Literal["input\_json\_delta"]

defaultinput\_json\_delta

partial\_json: str



class JSONOutputFormatParam: type: "json\_schema"; schema

type: Literal["json\_schema"]

schema: Dict[str, object]

The JSON schema of the format



class MemoryTool20250818Param: type: "memory\_20250818"; name; allowed\_callers; ... # 4 more

type: Literal["memory\_20250818"]



name: Literal["memory"]

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: Optional[List[Literal["direct", "code\_execution\_20250825", "code\_execution\_20260120", "code\_execution\_20260521"]]]

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: Optional[bool]

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

input\_examples: Optional[Iterable[Dict[str, object]]]

strict: Optional[bool]

When true, guarantees schema validation on tool names and inputs



class Message: type: "message"; id; container; ... # 8 more



type: Literal["message"]

Object type.

For Messages, this is always `"message"`.

defaultmessage



id: str

Unique object identifier.

The format and length of IDs may change over time.



container: Optional[[Container](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.

id: str

Identifier for the container used in this request



expires\_at: datetime

The time at which the container will expire.

formatdate-time



skills: Optional[List[[ContainerSkill](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]]

Skills loaded in the container



type: Literal["anthropic", "custom"]

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

"anthropic"

"custom"



skill\_id: str

Skill ID

minLength1

maxLength64



version: str

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



content: List[[ContentBlock](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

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

class TextBlock: type: "text"; citations; text



class ThinkingBlock: type: "thinking"; signature; thinking



type: Literal["thinking"]

defaultthinking



signature: str

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

thinking: str

The text of Claude's thinking process for this block.



class RedactedThinkingBlock: type: "redacted\_thinking"; data



type: Literal["redacted\_thinking"]

defaultredacted\_thinking



data: str

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



class ToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ServerToolUseBlock: type: "server\_tool\_use"; id; caller; ... # 2 more



class WebSearchToolResultBlock: type: "web\_search\_tool\_result"; caller; content; tool\_use\_id



class WebFetchToolResultBlock: type: "web\_fetch\_tool\_result"; caller; content; tool\_use\_id



class CodeExecutionToolResultBlock: type: "code\_execution\_tool\_result"; content; tool\_use\_id



type: Literal["code\_execution\_tool\_result"]

defaultcode\_execution\_tool\_result



content: [CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:



tool\_use\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class BashCodeExecutionToolResultBlock: type: "bash\_code\_execution\_tool\_result"; content; tool\_use\_id



class TextEditorCodeExecutionToolResultBlock: type: "text\_editor\_code\_execution\_tool\_result"; content; tool\_use\_id



class ToolSearchToolResultBlock: type: "tool\_search\_tool\_result"; content; tool\_use\_id



class ContainerUploadBlock: type: "container\_upload"; file\_id

Response model for a file uploaded to the container.



type: Literal["container\_upload"]

defaultcontainer\_upload

file\_id: str



diagnostics: Optional[[Diagnostics](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Request-level diagnostics. `null` when the request did not supply `diagnostics`, or when it did and no prompt-cache divergence was detected.



cache\_miss\_reason: Optional[[CacheMissReason](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed.

One of the following:



model: [Model](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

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

str



role: Literal["assistant"]

Conversational role of the generated message.

This will always be `"assistant"`.

defaultassistant



stop\_details: Optional[[RefusalStopDetails](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.



type: Literal["refusal"]

defaultrefusal



category: Optional[Literal["cyber", "bio", "frontier\_llm", 2 more]]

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

explanation: Optional[str]

Human-readable explanation of the refusal.

This text is not guaranteed to be stable. `null` when no explanation is available for the category.



stop\_reason: Optional[[StopReason](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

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

stop\_sequence: Optional[str]

Which custom stop sequence was generated, if any.

This value will be a non-null string if one of your custom stop sequences was generated.



usage: [Usage](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



type MessageCountTokensToolParam = ...

One of the following:



class ToolParam: type; input\_schema; name; ... # 7 more



class ToolBash20250124Param: type: "bash\_20250124"; name; allowed\_callers; ... # 4 more



class CodeExecutionTool20250522Param: type: "code\_execution\_20250522"; name; allowed\_callers; ... # 3 more



class CodeExecutionTool20250825Param: type: "code\_execution\_20250825"; name; allowed\_callers; ... # 3 more



class CodeExecutionTool20260120Param: type: "code\_execution\_20260120"; name; allowed\_callers; ... # 3 more

Code execution tool with REPL state persistence (daemon mode + gVisor checkpoint).



class CodeExecutionTool20260521Param: type: "code\_execution\_20260521"; name; allowed\_callers; ... # 3 more

Code execution tool with REPL state persistence.



class BrowserToolset20260801Param: type: "browser\_toolset\_20260801"; cache\_control; configs

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.

type: Literal["browser\_toolset\_20260801"]



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



configs: Optional[[BrowserToolsetConfigsParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



class MemoryTool20250818Param: type: "memory\_20250818"; name; allowed\_callers; ... # 4 more



class ComputerToolset20260801Param: type: "computer\_toolset\_20260801"; cache\_control; configs

The computer toolset: a single `tools[]` entry (carrying no
`name`) that declares the computer tool family. The model is
served the family's tool with any members disabled via `configs`
removed from its schema. Every member is enabled by default, zoom
included. The single-tool options `display_number` and
`enable_zoom` are not fields of a toolset entry — it carries only
`type`, `configs`, and `cache_control`; zoom is controlled
via `configs.zoom.enabled`.

type: Literal["computer\_toolset\_20260801"]



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



configs: Optional[[ComputerToolsetConfigsParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



class ToolTextEditor20250124Param: type: "text\_editor\_20250124"; name; allowed\_callers; ... # 4 more



class ToolTextEditor20250429Param: type: "text\_editor\_20250429"; name; allowed\_callers; ... # 4 more



class ToolTextEditor20250728Param: type: "text\_editor\_20250728"; name; allowed\_callers; ... # 5 more



class WebSearchTool20250305Param: type: "web\_search\_20250305"; name; allowed\_callers; ... # 7 more



class WebFetchTool20250910Param: type: "web\_fetch\_20250910"; name; allowed\_callers; ... # 9 more



class WebSearchTool20260209Param: type: "web\_search\_20260209"; name; allowed\_callers; ... # 7 more



class WebFetchTool20260209Param: type: "web\_fetch\_20260209"; name; allowed\_callers; ... # 9 more



class WebFetchTool20260309Param: type: "web\_fetch\_20260309"; name; allowed\_callers; ... # 10 more

Web fetch tool with use\_cache parameter for bypassing cached content.



class WebSearchTool20260318Param: type: "web\_search\_20260318"; name; allowed\_callers; ... # 8 more



class WebFetchTool20260318Param: type: "web\_fetch\_20260318"; name; allowed\_callers; ... # 11 more



class ToolSearchToolBm25\_20251119Param: type; name; allowed\_callers; ... # 3 more



class ToolSearchToolRegex20251119Param: type; name; allowed\_callers; ... # 3 more



type MessageCreateParamsContainerParam = Optional[[MessageCreateParamsContainerParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Container identifier for reuse across requests.

One of the following:



class ContainerParams: id; skills

Container parameters with skills to be loaded.

id: Optional[str]

Container id



skills: Optional[Iterable[[SkillParams](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]]

List of skills to load in the container

maxItems20



type: Literal["anthropic", "custom"]

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

"anthropic"

"custom"



skill\_id: str

Skill ID

minLength1

maxLength64



version: Optional[str]

Skill version or 'latest' for most recent version

minLength1

maxLength64

str



class MessageDeltaUsage: cache\_creation\_input\_tokens; cache\_read\_input\_tokens; input\_tokens; ... # 3 more



cache\_creation\_input\_tokens: Optional[int]

The cumulative number of input tokens used to create the cache entry.

minimum0



cache\_read\_input\_tokens: Optional[int]

The cumulative number of input tokens read from the cache.

minimum0



input\_tokens: Optional[int]

The cumulative number of input tokens which were used.

minimum0

output\_tokens: int

The cumulative number of output tokens which were used.



output\_tokens\_details: Optional[[OutputTokensDetails](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Breakdown of output tokens by category.

`output_tokens` remains the inclusive, authoritative total used for billing.
This object provides a read-only decomposition for observability — for example,
how many of the billed output tokens were spent on internal reasoning that may
have been summarized before being returned to you.



thinking\_tokens: int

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

server\_tool\_use: Optional[[ServerToolUsage](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

The number of server tool requests.



web\_fetch\_requests: int

The number of web fetch tool requests.

default0

minimum0



web\_search\_requests: int

The number of web search tool requests.

default0

minimum0



class MessageParam: content; role



content: Union[str, Iterable[Union[[TextBlockParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01), [ImageBlockParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01), [DocumentBlockParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01), 14 more]]]

One of the following:

str



Iterable[Union[[TextBlockParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01), [ImageBlockParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01), [DocumentBlockParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01), 14 more]]

One of the following:



class TextBlockParam: type: "text"; text; cache\_control; citations



class ImageBlockParam: type: "image"; source; cache\_control; transformations



class DocumentBlockParam: type: "document"; source; cache\_control; ... # 3 more



class SearchResultBlockParam: type: "search\_result"; content; source; ... # 3 more



class ThinkingBlockParam: type: "thinking"; signature; thinking

type: Literal["thinking"]



signature: str

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

thinking: str

The `thinking` text of this block as returned by the API.



class RedactedThinkingBlockParam: type: "redacted\_thinking"; data

type: Literal["redacted\_thinking"]

data: str

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



class ToolUseBlockParam: type: "tool\_use"; id; input; ... # 4 more



class ToolResultBlockParam: type: "tool\_result"; tool\_use\_id; cache\_control; ... # 3 more



class ServerToolUseBlockParam: type: "server\_tool\_use"; id; input; ... # 3 more



class WebSearchToolResultBlockParam: type: "web\_search\_tool\_result"; content; tool\_use\_id; ... # 2 more



class WebFetchToolResultBlockParam: type: "web\_fetch\_tool\_result"; content; tool\_use\_id; ... # 2 more



class CodeExecutionToolResultBlockParam: type: "code\_execution\_tool\_result"; content; tool\_use\_id; cache\_control

type: Literal["code\_execution\_tool\_result"]



content: [CodeExecutionToolResultBlockParamContentParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:



tool\_use\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



class BashCodeExecutionToolResultBlockParam: type: "bash\_code\_execution\_tool\_result"; content; tool\_use\_id; cache\_control



class TextEditorCodeExecutionToolResultBlockParam: type: "text\_editor\_code\_execution\_tool\_result"; content; tool\_use\_id; cache\_control



class ToolSearchToolResultBlockParam: type: "tool\_search\_tool\_result"; content; tool\_use\_id; cache\_control



class ContainerUploadBlockParam: type: "container\_upload"; file\_id; cache\_control

A content block that represents a file to be uploaded to the container
Files uploaded via this block will be available in the container's input directory.

type: Literal["container\_upload"]

file\_id: str



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



role: Literal["user", "assistant", "system"]

One of the following:

"user"

"assistant"

"system"



class MessageTokensCount: input\_tokens

input\_tokens: int

The total number of tokens across the provided list of messages, system prompt, and tools.



class MetadataParam: user\_id



user\_id: Optional[str]

An external identifier for the user who is associated with the request.

This should be a uuid, hash value, or other opaque identifier. Anthropic may use this id to help detect abuse. Do not include any identifying information such as name, email address, or phone number.

maxLength512



type Model = Union[Literal["claude-haiku-5-5", "claude-sonnet-5-5", "claude-fable-5-1", 17 more], str]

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

str



class OutputConfigParam: effort; format



effort: Optional[Literal["low", "medium", "high", 2 more]]

How much effort the model should put into its response. Higher effort levels may result in more thorough analysis but take longer.

Valid values are `low`, `medium`, `high`, `xhigh`, or `max`.

One of the following:

"low"

"medium"

"high"

"xhigh"

"max"



format: Optional[[JSONOutputFormatParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

A schema to specify Claude's output format in responses. See [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)

type: Literal["json\_schema"]

schema: Dict[str, object]

The JSON schema of the format



class OutputTokensDetails: thinking\_tokens



thinking\_tokens: int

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

class PlainTextSource: type: "text"; data; media\_type

type: Literal["text"]

data: str

media\_type: Literal["text/plain"]



type RawContentBlockDelta = ...

One of the following:



class TextDelta: type: "text\_delta"; text



type: Literal["text\_delta"]

defaulttext\_delta

text: str



class InputJSONDelta: type: "input\_json\_delta"; partial\_json



type: Literal["input\_json\_delta"]

defaultinput\_json\_delta

partial\_json: str



class CitationsDelta: type: "citations\_delta"; citation



class ThinkingDelta: type: "thinking\_delta"; thinking



type: Literal["thinking\_delta"]

defaultthinking\_delta

thinking: str

The incremental `thinking` text for this content block. Concatenate the `thinking` values of successive `thinking_delta` events to assemble the block's full `thinking` value.



class SignatureDelta: type: "signature\_delta"; signature



type: Literal["signature\_delta"]

defaultsignature\_delta

signature: str

The `signature` for this thinking block: an opaque value used to verify that the block was generated by Claude when it is passed back to the API. Delivered in a `signature_delta` event just before the block's `content_block_stop` event.



class RawContentBlockDeltaEvent: type: "content\_block\_delta"; delta; index



type: Literal["content\_block\_delta"]

defaultcontent\_block\_delta



delta: [RawContentBlockDelta](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:



class TextDelta: type: "text\_delta"; text



type: Literal["text\_delta"]

defaulttext\_delta

text: str



class InputJSONDelta: type: "input\_json\_delta"; partial\_json



type: Literal["input\_json\_delta"]

defaultinput\_json\_delta

partial\_json: str



class CitationsDelta: type: "citations\_delta"; citation



class ThinkingDelta: type: "thinking\_delta"; thinking



type: Literal["thinking\_delta"]

defaultthinking\_delta

thinking: str

The incremental `thinking` text for this content block. Concatenate the `thinking` values of successive `thinking_delta` events to assemble the block's full `thinking` value.



class SignatureDelta: type: "signature\_delta"; signature



type: Literal["signature\_delta"]

defaultsignature\_delta

signature: str

The `signature` for this thinking block: an opaque value used to verify that the block was generated by Claude when it is passed back to the API. Delivered in a `signature_delta` event just before the block's `content_block_stop` event.

index: int



class RawContentBlockStartEvent: type: "content\_block\_start"; content\_block; index



type: Literal["content\_block\_start"]

defaultcontent\_block\_start



content\_block: ContentBlock

One of the following:



class TextBlock: type: "text"; citations; text



class ThinkingBlock: type: "thinking"; signature; thinking



type: Literal["thinking"]

defaultthinking



signature: str

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

thinking: str

The text of Claude's thinking process for this block.



class RedactedThinkingBlock: type: "redacted\_thinking"; data



type: Literal["redacted\_thinking"]

defaultredacted\_thinking



data: str

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



class ToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ServerToolUseBlock: type: "server\_tool\_use"; id; caller; ... # 2 more



class WebSearchToolResultBlock: type: "web\_search\_tool\_result"; caller; content; tool\_use\_id



class WebFetchToolResultBlock: type: "web\_fetch\_tool\_result"; caller; content; tool\_use\_id



class CodeExecutionToolResultBlock: type: "code\_execution\_tool\_result"; content; tool\_use\_id



type: Literal["code\_execution\_tool\_result"]

defaultcode\_execution\_tool\_result



content: [CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:



tool\_use\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class BashCodeExecutionToolResultBlock: type: "bash\_code\_execution\_tool\_result"; content; tool\_use\_id



class TextEditorCodeExecutionToolResultBlock: type: "text\_editor\_code\_execution\_tool\_result"; content; tool\_use\_id



class ToolSearchToolResultBlock: type: "tool\_search\_tool\_result"; content; tool\_use\_id



class ContainerUploadBlock: type: "container\_upload"; file\_id

Response model for a file uploaded to the container.



type: Literal["container\_upload"]

defaultcontainer\_upload

file\_id: str

index: int



class RawContentBlockStopEvent: type: "content\_block\_stop"; index



type: Literal["content\_block\_stop"]

defaultcontent\_block\_stop

index: int



class RawMessageDeltaEvent: type: "message\_delta"; delta; usage



type: Literal["message\_delta"]

defaultmessage\_delta



delta: Delta



container: Optional[[Container](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.

id: str

Identifier for the container used in this request



expires\_at: datetime

The time at which the container will expire.

formatdate-time



skills: Optional[List[[ContainerSkill](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]]

Skills loaded in the container



type: Literal["anthropic", "custom"]

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

"anthropic"

"custom"



skill\_id: str

Skill ID

minLength1

maxLength64



version: str

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



stop\_details: Optional[[RefusalStopDetails](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.



type: Literal["refusal"]

defaultrefusal



category: Optional[Literal["cyber", "bio", "frontier\_llm", 2 more]]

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

explanation: Optional[str]

Human-readable explanation of the refusal.

This text is not guaranteed to be stable. `null` when no explanation is available for the category.



stop\_reason: Optional[[StopReason](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

One of the following:

"end\_turn"

"max\_tokens"

"stop\_sequence"

"tool\_use"

"pause\_turn"

"refusal"

"model\_context\_window\_exceeded"

stop\_sequence: Optional[str]



usage: [MessageDeltaUsage](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



class RawMessageStartEvent: type: "message\_start"; message



type: Literal["message\_start"]

defaultmessage\_start



message: [Message](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)



type: Literal["message"]

Object type.

For Messages, this is always `"message"`.

defaultmessage



id: str

Unique object identifier.

The format and length of IDs may change over time.



container: Optional[[Container](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.

id: str

Identifier for the container used in this request



expires\_at: datetime

The time at which the container will expire.

formatdate-time



skills: Optional[List[[ContainerSkill](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]]

Skills loaded in the container



type: Literal["anthropic", "custom"]

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

"anthropic"

"custom"



skill\_id: str

Skill ID

minLength1

maxLength64



version: str

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



content: List[[ContentBlock](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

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

class TextBlock: type: "text"; citations; text



class ThinkingBlock: type: "thinking"; signature; thinking



type: Literal["thinking"]

defaultthinking



signature: str

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

thinking: str

The text of Claude's thinking process for this block.



class RedactedThinkingBlock: type: "redacted\_thinking"; data



type: Literal["redacted\_thinking"]

defaultredacted\_thinking



data: str

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



class ToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ServerToolUseBlock: type: "server\_tool\_use"; id; caller; ... # 2 more



class WebSearchToolResultBlock: type: "web\_search\_tool\_result"; caller; content; tool\_use\_id



class WebFetchToolResultBlock: type: "web\_fetch\_tool\_result"; caller; content; tool\_use\_id



class CodeExecutionToolResultBlock: type: "code\_execution\_tool\_result"; content; tool\_use\_id



type: Literal["code\_execution\_tool\_result"]

defaultcode\_execution\_tool\_result



content: [CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:



tool\_use\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class BashCodeExecutionToolResultBlock: type: "bash\_code\_execution\_tool\_result"; content; tool\_use\_id



class TextEditorCodeExecutionToolResultBlock: type: "text\_editor\_code\_execution\_tool\_result"; content; tool\_use\_id



class ToolSearchToolResultBlock: type: "tool\_search\_tool\_result"; content; tool\_use\_id



class ContainerUploadBlock: type: "container\_upload"; file\_id

Response model for a file uploaded to the container.



type: Literal["container\_upload"]

defaultcontainer\_upload

file\_id: str



diagnostics: Optional[[Diagnostics](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Request-level diagnostics. `null` when the request did not supply `diagnostics`, or when it did and no prompt-cache divergence was detected.



cache\_miss\_reason: Optional[[CacheMissReason](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed.

One of the following:



model: [Model](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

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

str



role: Literal["assistant"]

Conversational role of the generated message.

This will always be `"assistant"`.

defaultassistant



stop\_details: Optional[[RefusalStopDetails](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.



type: Literal["refusal"]

defaultrefusal



category: Optional[Literal["cyber", "bio", "frontier\_llm", 2 more]]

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

explanation: Optional[str]

Human-readable explanation of the refusal.

This text is not guaranteed to be stable. `null` when no explanation is available for the category.



stop\_reason: Optional[[StopReason](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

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

stop\_sequence: Optional[str]

Which custom stop sequence was generated, if any.

This value will be a non-null string if one of your custom stop sequences was generated.



usage: [Usage](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



class RawMessageStopEvent: type: "message\_stop"



type: Literal["message\_stop"]

defaultmessage\_stop



type RawMessageStreamEvent = ...

One of the following:



class RawMessageStartEvent: type: "message\_start"; message



type: Literal["message\_start"]

defaultmessage\_start



message: [Message](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)



class RawMessageDeltaEvent: type: "message\_delta"; delta; usage



class RawMessageStopEvent: type: "message\_stop"



type: Literal["message\_stop"]

defaultmessage\_stop



class RawContentBlockStartEvent: type: "content\_block\_start"; content\_block; index



class RawContentBlockDeltaEvent: type: "content\_block\_delta"; delta; index



type: Literal["content\_block\_delta"]

defaultcontent\_block\_delta



delta: [RawContentBlockDelta](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

index: int



class RawContentBlockStopEvent: type: "content\_block\_stop"; index



type: Literal["content\_block\_stop"]

defaultcontent\_block\_stop

index: int



class RedactedThinkingBlock: type: "redacted\_thinking"; data



type: Literal["redacted\_thinking"]

defaultredacted\_thinking



data: str

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



class RedactedThinkingBlockParam: type: "redacted\_thinking"; data

type: Literal["redacted\_thinking"]

data: str

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



class RefusalStopDetails: type: "refusal"; category; explanation

Structured information about a refusal.



type: Literal["refusal"]

defaultrefusal



category: Optional[Literal["cyber", "bio", "frontier\_llm", 2 more]]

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

explanation: Optional[str]

Human-readable explanation of the refusal.

This text is not guaranteed to be stable. `null` when no explanation is available for the category.



class SearchResultBlockParam: type: "search\_result"; content; source; ... # 3 more

type: Literal["search\_result"]



content: Iterable[[TextBlockParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

type: Literal["text"]



text: str

minLength1



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: Optional[Iterable[[TextCitationParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]]

One of the following:



class CitationCharLocationParam: type: "char\_location"; cited\_text; document\_index; ... # 3 more

type: Literal["char\_location"]

cited\_text: str



document\_index: int

minimum0



document\_title: Optional[str]

minLength1

maxLength500

end\_char\_index: int



start\_char\_index: int

minimum0



class CitationPageLocationParam: type: "page\_location"; cited\_text; document\_index; ... # 3 more

type: Literal["page\_location"]

cited\_text: str



document\_index: int

minimum0



document\_title: Optional[str]

minLength1

maxLength500

end\_page\_number: int



start\_page\_number: int

minimum1



class CitationContentBlockLocationParam: type: "content\_block\_location"; cited\_text; document\_index; ... # 3 more

type: Literal["content\_block\_location"]



cited\_text: str

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: int

minimum0



document\_title: Optional[str]

minLength1

maxLength500



end\_block\_index: int

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



start\_block\_index: int

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationWebSearchResultLocationParam: type: "web\_search\_result\_location"; cited\_text; encrypted\_index; ... # 2 more

type: Literal["web\_search\_result\_location"]

cited\_text: str

encrypted\_index: str



title: Optional[str]

minLength1

maxLength512



url: str

minLength1



class CitationSearchResultLocationParam: type: "search\_result\_location"; cited\_text; end\_block\_index; ... # 4 more

type: Literal["search\_result\_location"]



cited\_text: str

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: int

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: int

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: str



start\_block\_index: int

0-based index of the first cited block in the source's `content` array.

minimum0

title: Optional[str]

source: str

title: str



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: Optional[[CitationsConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

enabled: Optional[bool]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolUsage: web\_fetch\_requests; web\_search\_requests



web\_fetch\_requests: int

The number of web fetch tool requests.

default0

minimum0



web\_search\_requests: int

The number of web search tool requests.

default0

minimum0



class ServerToolUseBlock: type: "server\_tool\_use"; id; caller; ... # 2 more



type: Literal["server\_tool\_use"]

defaultserver\_tool\_use



id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



caller: Caller

default{"type":"direct"}

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: Dict[str, object]



name: Literal["web\_search", "web\_fetch", "code\_execution", 4 more]

One of the following:

"web\_search"

"web\_fetch"

"code\_execution"

"bash\_code\_execution"

"text\_editor\_code\_execution"

"tool\_search\_tool\_regex"

"tool\_search\_tool\_bm25"



class ServerToolUseBlockParam: type: "server\_tool\_use"; id; input; ... # 3 more

type: Literal["server\_tool\_use"]



id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: Dict[str, object]



name: Literal["web\_search", "web\_fetch", "code\_execution", 4 more]

One of the following:

"web\_search"

"web\_fetch"

"code\_execution"

"bash\_code\_execution"

"text\_editor\_code\_execution"

"tool\_search\_tool\_regex"

"tool\_search\_tool\_bm25"



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



caller: Optional[Caller]

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class SignatureDelta: type: "signature\_delta"; signature



type: Literal["signature\_delta"]

defaultsignature\_delta

signature: str

The `signature` for this thinking block: an opaque value used to verify that the block was generated by Claude when it is passed back to the API. Delivered in a `signature_delta` event just before the block's `content_block_stop` event.



class SkillParams: type; skill\_id; version

Specification for a skill to be loaded in a container (request model).



type: Literal["anthropic", "custom"]

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

"anthropic"

"custom"



skill\_id: str

Skill ID

minLength1

maxLength64



version: Optional[str]

Skill version or 'latest' for most recent version

minLength1

maxLength64



type StopReason = Literal["end\_turn", "max\_tokens", "stop\_sequence", 4 more]

One of the following:

"end\_turn"

"max\_tokens"

"stop\_sequence"

"tool\_use"

"pause\_turn"

"refusal"

"model\_context\_window\_exceeded"



class TextBlock: type: "text"; citations; text



type: Literal["text"]

defaulttext



citations: Optional[List[[TextCitation](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]]

Citations supporting the text block.

The type of citation returned will depend on the type of document being cited. Citing a PDF results in `page_location`, plain text results in `char_location`, and content document results in `content_block_location`.

One of the following:



class CitationCharLocation: type: "char\_location"; cited\_text; document\_index; ... # 4 more



type: Literal["char\_location"]

defaultchar\_location

cited\_text: str



document\_index: int

minimum0

document\_title: Optional[str]

end\_char\_index: int

file\_id: Optional[str]



start\_char\_index: int

minimum0



class CitationPageLocation: type: "page\_location"; cited\_text; document\_index; ... # 4 more



type: Literal["page\_location"]

defaultpage\_location

cited\_text: str



document\_index: int

minimum0

document\_title: Optional[str]

end\_page\_number: int

file\_id: Optional[str]



start\_page\_number: int

minimum1



class CitationContentBlockLocation: type: "content\_block\_location"; cited\_text; document\_index; ... # 4 more



type: Literal["content\_block\_location"]

defaultcontent\_block\_location



cited\_text: str

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: int

minimum0

document\_title: Optional[str]



end\_block\_index: int

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

file\_id: Optional[str]



start\_block\_index: int

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationsWebSearchResultLocation: type: "web\_search\_result\_location"; cited\_text; encrypted\_index; ... # 2 more



type: Literal["web\_search\_result\_location"]

defaultweb\_search\_result\_location

cited\_text: str

encrypted\_index: str



title: Optional[str]

maxLength512

url: str



class CitationsSearchResultLocation: type: "search\_result\_location"; cited\_text; end\_block\_index; ... # 4 more



type: Literal["search\_result\_location"]

defaultsearch\_result\_location



cited\_text: str

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: int

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: int

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: str



start\_block\_index: int

0-based index of the first cited block in the source's `content` array.

minimum0

title: Optional[str]

text: str



class TextBlockParam: type: "text"; text; cache\_control; citations

type: Literal["text"]



text: str

minLength1



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: Optional[Iterable[[TextCitationParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]]

One of the following:



class CitationCharLocationParam: type: "char\_location"; cited\_text; document\_index; ... # 3 more

type: Literal["char\_location"]

cited\_text: str



document\_index: int

minimum0



document\_title: Optional[str]

minLength1

maxLength500

end\_char\_index: int



start\_char\_index: int

minimum0



class CitationPageLocationParam: type: "page\_location"; cited\_text; document\_index; ... # 3 more

type: Literal["page\_location"]

cited\_text: str



document\_index: int

minimum0



document\_title: Optional[str]

minLength1

maxLength500

end\_page\_number: int



start\_page\_number: int

minimum1



class CitationContentBlockLocationParam: type: "content\_block\_location"; cited\_text; document\_index; ... # 3 more

type: Literal["content\_block\_location"]



cited\_text: str

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: int

minimum0



document\_title: Optional[str]

minLength1

maxLength500



end\_block\_index: int

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



start\_block\_index: int

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationWebSearchResultLocationParam: type: "web\_search\_result\_location"; cited\_text; encrypted\_index; ... # 2 more

type: Literal["web\_search\_result\_location"]

cited\_text: str

encrypted\_index: str



title: Optional[str]

minLength1

maxLength512



url: str

minLength1



class CitationSearchResultLocationParam: type: "search\_result\_location"; cited\_text; end\_block\_index; ... # 4 more

type: Literal["search\_result\_location"]



cited\_text: str

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: int

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: int

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: str



start\_block\_index: int

0-based index of the first cited block in the source's `content` array.

minimum0

title: Optional[str]



type TextCitation = ...

One of the following:



class CitationCharLocation: type: "char\_location"; cited\_text; document\_index; ... # 4 more



type: Literal["char\_location"]

defaultchar\_location

cited\_text: str



document\_index: int

minimum0

document\_title: Optional[str]

end\_char\_index: int

file\_id: Optional[str]



start\_char\_index: int

minimum0



class CitationPageLocation: type: "page\_location"; cited\_text; document\_index; ... # 4 more



type: Literal["page\_location"]

defaultpage\_location

cited\_text: str



document\_index: int

minimum0

document\_title: Optional[str]

end\_page\_number: int

file\_id: Optional[str]



start\_page\_number: int

minimum1



class CitationContentBlockLocation: type: "content\_block\_location"; cited\_text; document\_index; ... # 4 more



type: Literal["content\_block\_location"]

defaultcontent\_block\_location



cited\_text: str

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: int

minimum0

document\_title: Optional[str]



end\_block\_index: int

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

file\_id: Optional[str]



start\_block\_index: int

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationsWebSearchResultLocation: type: "web\_search\_result\_location"; cited\_text; encrypted\_index; ... # 2 more



type: Literal["web\_search\_result\_location"]

defaultweb\_search\_result\_location

cited\_text: str

encrypted\_index: str



title: Optional[str]

maxLength512

url: str



class CitationsSearchResultLocation: type: "search\_result\_location"; cited\_text; end\_block\_index; ... # 4 more



type: Literal["search\_result\_location"]

defaultsearch\_result\_location



cited\_text: str

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: int

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: int

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: str



start\_block\_index: int

0-based index of the first cited block in the source's `content` array.

minimum0

title: Optional[str]



type TextCitationParam = ...

One of the following:



class CitationCharLocationParam: type: "char\_location"; cited\_text; document\_index; ... # 3 more

type: Literal["char\_location"]

cited\_text: str



document\_index: int

minimum0



document\_title: Optional[str]

minLength1

maxLength500

end\_char\_index: int



start\_char\_index: int

minimum0



class CitationPageLocationParam: type: "page\_location"; cited\_text; document\_index; ... # 3 more

type: Literal["page\_location"]

cited\_text: str



document\_index: int

minimum0



document\_title: Optional[str]

minLength1

maxLength500

end\_page\_number: int



start\_page\_number: int

minimum1



class CitationContentBlockLocationParam: type: "content\_block\_location"; cited\_text; document\_index; ... # 3 more

type: Literal["content\_block\_location"]



cited\_text: str

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



document\_index: int

minimum0



document\_title: Optional[str]

minLength1

maxLength500



end\_block\_index: int

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



start\_block\_index: int

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationWebSearchResultLocationParam: type: "web\_search\_result\_location"; cited\_text; encrypted\_index; ... # 2 more

type: Literal["web\_search\_result\_location"]

cited\_text: str

encrypted\_index: str



title: Optional[str]

minLength1

maxLength512



url: str

minLength1



class CitationSearchResultLocationParam: type: "search\_result\_location"; cited\_text; end\_block\_index; ... # 4 more

type: Literal["search\_result\_location"]



cited\_text: str

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



end\_block\_index: int

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



search\_result\_index: int

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

source: str



start\_block\_index: int

0-based index of the first cited block in the source's `content` array.

minimum0

title: Optional[str]



class TextDelta: type: "text\_delta"; text



type: Literal["text\_delta"]

defaulttext\_delta

text: str



class TextEditorCodeExecutionCreateResultBlock: type: "text\_editor\_code\_execution\_create\_result"; is\_file\_update



type: Literal["text\_editor\_code\_execution\_create\_result"]

defaulttext\_editor\_code\_execution\_create\_result

is\_file\_update: bool



class TextEditorCodeExecutionCreateResultBlockParam: type: "text\_editor\_code\_execution\_create\_result"; is\_file\_update

type: Literal["text\_editor\_code\_execution\_create\_result"]

is\_file\_update: bool



class TextEditorCodeExecutionStrReplaceResultBlock: type: "text\_editor\_code\_execution\_str\_replace\_result"; lines; new\_lines; ... # 3 more



type: Literal["text\_editor\_code\_execution\_str\_replace\_result"]

defaulttext\_editor\_code\_execution\_str\_replace\_result

lines: Optional[List[str]]

new\_lines: Optional[int]

new\_start: Optional[int]

old\_lines: Optional[int]

old\_start: Optional[int]



class TextEditorCodeExecutionStrReplaceResultBlockParam: type: "text\_editor\_code\_execution\_str\_replace\_result"; lines; new\_lines; ... # 3 more

type: Literal["text\_editor\_code\_execution\_str\_replace\_result"]

lines: Optional[Sequence[str]]

new\_lines: Optional[int]

new\_start: Optional[int]

old\_lines: Optional[int]

old\_start: Optional[int]



class TextEditorCodeExecutionToolResultBlock: type: "text\_editor\_code\_execution\_tool\_result"; content; tool\_use\_id



type: Literal["text\_editor\_code\_execution\_tool\_result"]

defaulttext\_editor\_code\_execution\_tool\_result



content: Content

One of the following:



class TextEditorCodeExecutionToolResultError: type: "text\_editor\_code\_execution\_tool\_result\_error"; error\_code; error\_message



type: Literal["text\_editor\_code\_execution\_tool\_result\_error"]

defaulttext\_editor\_code\_execution\_tool\_result\_error



error\_code: [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"file\_not\_found"

error\_message: Optional[str]



class TextEditorCodeExecutionViewResultBlock: type: "text\_editor\_code\_execution\_view\_result"; content; file\_type; ... # 3 more



type: Literal["text\_editor\_code\_execution\_view\_result"]

defaulttext\_editor\_code\_execution\_view\_result

content: str



file\_type: Literal["text", "image", "pdf"]

One of the following:

"text"

"image"

"pdf"

num\_lines: Optional[int]

start\_line: Optional[int]

total\_lines: Optional[int]



class TextEditorCodeExecutionCreateResultBlock: type: "text\_editor\_code\_execution\_create\_result"; is\_file\_update



type: Literal["text\_editor\_code\_execution\_create\_result"]

defaulttext\_editor\_code\_execution\_create\_result

is\_file\_update: bool



class TextEditorCodeExecutionStrReplaceResultBlock: type: "text\_editor\_code\_execution\_str\_replace\_result"; lines; new\_lines; ... # 3 more



type: Literal["text\_editor\_code\_execution\_str\_replace\_result"]

defaulttext\_editor\_code\_execution\_str\_replace\_result

lines: Optional[List[str]]

new\_lines: Optional[int]

new\_start: Optional[int]

old\_lines: Optional[int]

old\_start: Optional[int]



tool\_use\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class TextEditorCodeExecutionToolResultBlockParam: type: "text\_editor\_code\_execution\_tool\_result"; content; tool\_use\_id; cache\_control

type: Literal["text\_editor\_code\_execution\_tool\_result"]



content: Content

One of the following:



class TextEditorCodeExecutionToolResultErrorParam: type: "text\_editor\_code\_execution\_tool\_result\_error"; error\_code; error\_message

type: Literal["text\_editor\_code\_execution\_tool\_result\_error"]



error\_code: [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"file\_not\_found"

error\_message: Optional[str]



class TextEditorCodeExecutionViewResultBlockParam: type: "text\_editor\_code\_execution\_view\_result"; content; file\_type; ... # 3 more

type: Literal["text\_editor\_code\_execution\_view\_result"]

content: str



file\_type: Literal["text", "image", "pdf"]

One of the following:

"text"

"image"

"pdf"

num\_lines: Optional[int]

start\_line: Optional[int]

total\_lines: Optional[int]



class TextEditorCodeExecutionCreateResultBlockParam: type: "text\_editor\_code\_execution\_create\_result"; is\_file\_update

type: Literal["text\_editor\_code\_execution\_create\_result"]

is\_file\_update: bool



class TextEditorCodeExecutionStrReplaceResultBlockParam: type: "text\_editor\_code\_execution\_str\_replace\_result"; lines; new\_lines; ... # 3 more

type: Literal["text\_editor\_code\_execution\_str\_replace\_result"]

lines: Optional[Sequence[str]]

new\_lines: Optional[int]

new\_start: Optional[int]

old\_lines: Optional[int]

old\_start: Optional[int]



tool\_use\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



class TextEditorCodeExecutionToolResultError: type: "text\_editor\_code\_execution\_tool\_result\_error"; error\_code; error\_message



type: Literal["text\_editor\_code\_execution\_tool\_result\_error"]

defaulttext\_editor\_code\_execution\_tool\_result\_error



error\_code: [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"file\_not\_found"

error\_message: Optional[str]



type TextEditorCodeExecutionToolResultErrorCode = Literal["invalid\_tool\_input", "unavailable", "too\_many\_requests", 2 more]

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"file\_not\_found"



class TextEditorCodeExecutionToolResultErrorParam: type: "text\_editor\_code\_execution\_tool\_result\_error"; error\_code; error\_message

type: Literal["text\_editor\_code\_execution\_tool\_result\_error"]



error\_code: [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"file\_not\_found"

error\_message: Optional[str]



class TextEditorCodeExecutionViewResultBlock: type: "text\_editor\_code\_execution\_view\_result"; content; file\_type; ... # 3 more



type: Literal["text\_editor\_code\_execution\_view\_result"]

defaulttext\_editor\_code\_execution\_view\_result

content: str



file\_type: Literal["text", "image", "pdf"]

One of the following:

"text"

"image"

"pdf"

num\_lines: Optional[int]

start\_line: Optional[int]

total\_lines: Optional[int]



class TextEditorCodeExecutionViewResultBlockParam: type: "text\_editor\_code\_execution\_view\_result"; content; file\_type; ... # 3 more

type: Literal["text\_editor\_code\_execution\_view\_result"]

content: str



file\_type: Literal["text", "image", "pdf"]

One of the following:

"text"

"image"

"pdf"

num\_lines: Optional[int]

start\_line: Optional[int]

total\_lines: Optional[int]



class ThinkingBlock: type: "thinking"; signature; thinking



type: Literal["thinking"]

defaultthinking



signature: str

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

thinking: str

The text of Claude's thinking process for this block.



class ThinkingBlockParam: type: "thinking"; signature; thinking

type: Literal["thinking"]



signature: str

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

thinking: str

The `thinking` text of this block as returned by the API.



class ThinkingConfigAdaptiveParam: type: "adaptive"; display

type: Literal["adaptive"]



display: Optional[Literal["summarized", "omitted"]]

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

"summarized"

"omitted"



class ThinkingConfigBetweenToolsParam: type: "between\_tools"

type: Literal["between\_tools"]



class ThinkingConfigDisabledParam: type: "disabled"

type: Literal["disabled"]



class ThinkingConfigEnabledParam: type: "enabled"; budget\_tokens; display

type: Literal["enabled"]



budget\_tokens: int

Determines how many tokens Claude can use for its internal reasoning process. Larger budgets can enable more thorough analysis for complex problems, improving response quality.

Must be ≥1024 and less than `max_tokens`.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

minimum1024



display: Optional[Literal["summarized", "omitted"]]

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

"summarized"

"omitted"



type ThinkingConfigParam = ...

Configuration for Claude's thinking.

With `{"type": "adaptive"}`, Claude decides when and how much to think. With `{"type": "enabled"}` (manual extended thinking), you set a `budget_tokens` of at least 1,024. Thinking tokens count toward your `max_tokens` limit.

Which `type` values are accepted, and what happens when you omit `thinking`, depend on the model. See [thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) for each model's behavior.

One of the following:



class ThinkingConfigEnabledParam: type: "enabled"; budget\_tokens; display

type: Literal["enabled"]



budget\_tokens: int

Determines how many tokens Claude can use for its internal reasoning process. Larger budgets can enable more thorough analysis for complex problems, improving response quality.

Must be ≥1024 and less than `max_tokens`.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

minimum1024



display: Optional[Literal["summarized", "omitted"]]

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

"summarized"

"omitted"



class ThinkingConfigDisabledParam: type: "disabled"

type: Literal["disabled"]



class ThinkingConfigBetweenToolsParam: type: "between\_tools"

type: Literal["between\_tools"]



class ThinkingConfigAdaptiveParam: type: "adaptive"; display

type: Literal["adaptive"]



display: Optional[Literal["summarized", "omitted"]]

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

"summarized"

"omitted"



class ThinkingDelta: type: "thinking\_delta"; thinking



type: Literal["thinking\_delta"]

defaultthinking\_delta

thinking: str

The incremental `thinking` text for this content block. Concatenate the `thinking` values of successive `thinking_delta` events to assemble the block's full `thinking` value.



class ToolParam: type; input\_schema; name; ... # 7 more

type: Optional[Literal["custom"]]



input\_schema: InputSchema

[JSON schema](https://json-schema.org/draft/2020-12) for this tool's input.

This defines the shape of the `input` that your tool accepts and that the model will produce.

type: Literal["object"]

properties: Optional[Dict[str, object]]

required: Optional[Sequence[str]]



name: str

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

minLength1

maxLength128

pattern^[a-zA-Z0-9\_-]{1,128}$



allowed\_callers: Optional[List[Literal["direct", "code\_execution\_20250825", "code\_execution\_20260120", "code\_execution\_20260521"]]]

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: Optional[bool]

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



description: Optional[str]

Description of what this tool does.

Tool descriptions should be as detailed as possible. The more information that the model has about what the tool is and how to use it, the better it will perform. You can use natural language descriptions to reinforce important aspects of the tool input JSON schema.

eager\_input\_streaming: Optional[bool]

Enable eager input streaming for this tool. When true, tool input parameters will be streamed incrementally as they are generated, and types will be inferred on-the-fly rather than buffering the full JSON output. When false, streaming is disabled for this tool even if the fine-grained-tool-streaming beta is active. When null (default), uses the default behavior based on beta headers.

input\_examples: Optional[Iterable[Dict[str, object]]]

strict: Optional[bool]

When true, guarantees schema validation on tool names and inputs



class ToolBash20250124Param: type: "bash\_20250124"; name; allowed\_callers; ... # 4 more

type: Literal["bash\_20250124"]



name: Literal["bash"]

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: Optional[List[Literal["direct", "code\_execution\_20250825", "code\_execution\_20260120", "code\_execution\_20260521"]]]

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: Optional[bool]

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

input\_examples: Optional[Iterable[Dict[str, object]]]

strict: Optional[bool]

When true, guarantees schema validation on tool names and inputs



type ToolChoiceParam = ...

How the model should use the provided tools. The model can use a specific tool, any available tool, decide by itself, or not use tools at all.

One of the following:



class ToolChoiceAutoParam: type: "auto"; disable\_parallel\_tool\_use

The model will automatically decide whether to use tools.

type: Literal["auto"]



disable\_parallel\_tool\_use: Optional[bool]

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output at most one tool use.



class ToolChoiceAnyParam: type: "any"; disable\_parallel\_tool\_use

The model will use any available tools.

type: Literal["any"]



disable\_parallel\_tool\_use: Optional[bool]

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



class ToolChoiceToolParam: type: "tool"; name; disable\_parallel\_tool\_use

The model will use the specified tool with `tool_choice.name`.

type: Literal["tool"]

name: str

The name of the tool to use.



disable\_parallel\_tool\_use: Optional[bool]

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



class ToolChoiceNoneParam: type: "none"

The model will not be allowed to use tools.

type: Literal["none"]



class ToolChoiceAnyParam: type: "any"; disable\_parallel\_tool\_use

The model will use any available tools.

type: Literal["any"]



disable\_parallel\_tool\_use: Optional[bool]

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



class ToolChoiceAutoParam: type: "auto"; disable\_parallel\_tool\_use

The model will automatically decide whether to use tools.

type: Literal["auto"]



disable\_parallel\_tool\_use: Optional[bool]

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output at most one tool use.



class ToolChoiceNoneParam: type: "none"

The model will not be allowed to use tools.

type: Literal["none"]



class ToolChoiceToolParam: type: "tool"; name; disable\_parallel\_tool\_use

The model will use the specified tool with `tool_choice.name`.

type: Literal["tool"]

name: str

The name of the tool to use.



disable\_parallel\_tool\_use: Optional[bool]

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



class ToolReferenceBlock: type: "tool\_reference"; tool\_name



type: Literal["tool\_reference"]

defaulttool\_reference



tool\_name: str

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



class ToolReferenceBlockParam: type: "tool\_reference"; tool\_name; cache\_control

Tool reference block that can be included in tool\_result content.

type: Literal["tool\_reference"]



tool\_name: str

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



class ToolResultBlockParam: type: "tool\_result"; tool\_use\_id; cache\_control; ... # 3 more

type: Literal["tool\_result"]



tool\_use\_id: str

pattern^[a-zA-Z0-9\_-]+$



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



content: Optional[Union[str, Iterable[Content]]]

One of the following:

str



Iterable[Content]

One of the following:



class TextBlockParam: type: "text"; text; cache\_control; citations



class ImageBlockParam: type: "image"; source; cache\_control; transformations



class SearchResultBlockParam: type: "search\_result"; content; source; ... # 3 more



class DocumentBlockParam: type: "document"; source; cache\_control; ... # 3 more



class ToolReferenceBlockParam: type: "tool\_reference"; tool\_name; cache\_control

Tool reference block that can be included in tool\_result content.

type: Literal["tool\_reference"]



tool\_name: str

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



class BrowserStateBlockParam: type: "browser\_state"; tabs; cache\_control; state\_changes

The caller's browser state after a browser toolset member call —
the full inventory of open tabs, which tab is active, and any side
effects (tabs opened, download state changes) the call produced.

At most one per `tool_result`, only on a non-error result answering a
browser toolset member `tool_use`. The server renders the
model-visible text from it; the model never sees the raw fields.

is\_error: Optional[bool]



toolset\_name: Optional[str]

For a toolset member tool\_result, the toolset family of the paired tool\_use.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



class ToolSearchToolBm25\_20251119Param: type; name; allowed\_callers; ... # 3 more



type: Literal["tool\_search\_tool\_bm25\_20251119", "tool\_search\_tool\_bm25"]

One of the following:

"tool\_search\_tool\_bm25\_20251119"

"tool\_search\_tool\_bm25"



name: Literal["tool\_search\_tool\_bm25"]

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: Optional[List[Literal["direct", "code\_execution\_20250825", "code\_execution\_20260120", "code\_execution\_20260521"]]]

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: Optional[bool]

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

strict: Optional[bool]

When true, guarantees schema validation on tool names and inputs



class ToolSearchToolRegex20251119Param: type; name; allowed\_callers; ... # 3 more



type: Literal["tool\_search\_tool\_regex\_20251119", "tool\_search\_tool\_regex"]

One of the following:

"tool\_search\_tool\_regex\_20251119"

"tool\_search\_tool\_regex"



name: Literal["tool\_search\_tool\_regex"]

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: Optional[List[Literal["direct", "code\_execution\_20250825", "code\_execution\_20260120", "code\_execution\_20260521"]]]

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: Optional[bool]

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

strict: Optional[bool]

When true, guarantees schema validation on tool names and inputs



class ToolSearchToolResultBlock: type: "tool\_search\_tool\_result"; content; tool\_use\_id



type: Literal["tool\_search\_tool\_result"]

defaulttool\_search\_tool\_result



content: Content

One of the following:



class ToolSearchToolResultError: type: "tool\_search\_tool\_result\_error"; error\_code; error\_message



type: Literal["tool\_search\_tool\_result\_error"]

defaulttool\_search\_tool\_result\_error



error\_code: [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

error\_message: Optional[str]



class ToolSearchToolSearchResultBlock: type: "tool\_search\_tool\_search\_result"; tool\_references



type: Literal["tool\_search\_tool\_search\_result"]

defaulttool\_search\_tool\_search\_result



tool\_references: List[[ToolReferenceBlock](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]



type: Literal["tool\_reference"]

defaulttool\_reference



tool\_name: str

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



tool\_use\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ToolSearchToolResultBlockParam: type: "tool\_search\_tool\_result"; content; tool\_use\_id; cache\_control

type: Literal["tool\_search\_tool\_result"]



content: Content

One of the following:



class ToolSearchToolResultErrorParam: type: "tool\_search\_tool\_result\_error"; error\_code; error\_message

type: Literal["tool\_search\_tool\_result\_error"]



error\_code: [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

error\_message: Optional[str]



class ToolSearchToolSearchResultBlockParam: type: "tool\_search\_tool\_search\_result"; tool\_references

type: Literal["tool\_search\_tool\_search\_result"]



tool\_references: Iterable[[ToolReferenceBlockParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

type: Literal["tool\_reference"]



tool\_name: str

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



tool\_use\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



class ToolSearchToolResultError: type: "tool\_search\_tool\_result\_error"; error\_code; error\_message



type: Literal["tool\_search\_tool\_result\_error"]

defaulttool\_search\_tool\_result\_error



error\_code: [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

error\_message: Optional[str]



type ToolSearchToolResultErrorCode = Literal["invalid\_tool\_input", "unavailable", "too\_many\_requests", "execution\_time\_exceeded"]

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"



class ToolSearchToolResultErrorParam: type: "tool\_search\_tool\_result\_error"; error\_code; error\_message

type: Literal["tool\_search\_tool\_result\_error"]



error\_code: [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

error\_message: Optional[str]



class ToolSearchToolSearchResultBlock: type: "tool\_search\_tool\_search\_result"; tool\_references



type: Literal["tool\_search\_tool\_search\_result"]

defaulttool\_search\_tool\_search\_result



tool\_references: List[[ToolReferenceBlock](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]



type: Literal["tool\_reference"]

defaulttool\_reference



tool\_name: str

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



class ToolSearchToolSearchResultBlockParam: type: "tool\_search\_tool\_search\_result"; tool\_references

type: Literal["tool\_search\_tool\_search\_result"]



tool\_references: Iterable[[ToolReferenceBlockParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

type: Literal["tool\_reference"]



tool\_name: str

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



class ToolTextEditor20250124Param: type: "text\_editor\_20250124"; name; allowed\_callers; ... # 4 more

type: Literal["text\_editor\_20250124"]



name: Literal["str\_replace\_editor"]

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: Optional[List[Literal["direct", "code\_execution\_20250825", "code\_execution\_20260120", "code\_execution\_20260521"]]]

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: Optional[bool]

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

input\_examples: Optional[Iterable[Dict[str, object]]]

strict: Optional[bool]

When true, guarantees schema validation on tool names and inputs



class ToolTextEditor20250429Param: type: "text\_editor\_20250429"; name; allowed\_callers; ... # 4 more

type: Literal["text\_editor\_20250429"]



name: Literal["str\_replace\_based\_edit\_tool"]

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: Optional[List[Literal["direct", "code\_execution\_20250825", "code\_execution\_20260120", "code\_execution\_20260521"]]]

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: Optional[bool]

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

input\_examples: Optional[Iterable[Dict[str, object]]]

strict: Optional[bool]

When true, guarantees schema validation on tool names and inputs



class ToolTextEditor20250728Param: type: "text\_editor\_20250728"; name; allowed\_callers; ... # 5 more

type: Literal["text\_editor\_20250728"]



name: Literal["str\_replace\_based\_edit\_tool"]

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: Optional[List[Literal["direct", "code\_execution\_20250825", "code\_execution\_20260120", "code\_execution\_20260521"]]]

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: Optional[bool]

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

input\_examples: Optional[Iterable[Dict[str, object]]]



max\_characters: Optional[int]

Maximum number of characters to display when viewing a file. If not specified, defaults to displaying the full file.

minimum1

strict: Optional[bool]

When true, guarantees schema validation on tool names and inputs



type ToolUnionParam = ...

One of the following:



class ToolParam: type; input\_schema; name; ... # 7 more



class ToolBash20250124Param: type: "bash\_20250124"; name; allowed\_callers; ... # 4 more



class CodeExecutionTool20250522Param: type: "code\_execution\_20250522"; name; allowed\_callers; ... # 3 more



class CodeExecutionTool20250825Param: type: "code\_execution\_20250825"; name; allowed\_callers; ... # 3 more



class CodeExecutionTool20260120Param: type: "code\_execution\_20260120"; name; allowed\_callers; ... # 3 more

Code execution tool with REPL state persistence (daemon mode + gVisor checkpoint).



class CodeExecutionTool20260521Param: type: "code\_execution\_20260521"; name; allowed\_callers; ... # 3 more

Code execution tool with REPL state persistence.



class BrowserToolset20260801Param: type: "browser\_toolset\_20260801"; cache\_control; configs

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.

type: Literal["browser\_toolset\_20260801"]



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



configs: Optional[[BrowserToolsetConfigsParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



class MemoryTool20250818Param: type: "memory\_20250818"; name; allowed\_callers; ... # 4 more



class ComputerToolset20260801Param: type: "computer\_toolset\_20260801"; cache\_control; configs

The computer toolset: a single `tools[]` entry (carrying no
`name`) that declares the computer tool family. The model is
served the family's tool with any members disabled via `configs`
removed from its schema. Every member is enabled by default, zoom
included. The single-tool options `display_number` and
`enable_zoom` are not fields of a toolset entry — it carries only
`type`, `configs`, and `cache_control`; zoom is controlled
via `configs.zoom.enabled`.

type: Literal["computer\_toolset\_20260801"]



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



configs: Optional[[ComputerToolsetConfigsParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



class ToolTextEditor20250124Param: type: "text\_editor\_20250124"; name; allowed\_callers; ... # 4 more



class ToolTextEditor20250429Param: type: "text\_editor\_20250429"; name; allowed\_callers; ... # 4 more



class ToolTextEditor20250728Param: type: "text\_editor\_20250728"; name; allowed\_callers; ... # 5 more



class WebSearchTool20250305Param: type: "web\_search\_20250305"; name; allowed\_callers; ... # 7 more



class WebFetchTool20250910Param: type: "web\_fetch\_20250910"; name; allowed\_callers; ... # 9 more



class WebSearchTool20260209Param: type: "web\_search\_20260209"; name; allowed\_callers; ... # 7 more



class WebFetchTool20260209Param: type: "web\_fetch\_20260209"; name; allowed\_callers; ... # 9 more



class WebFetchTool20260309Param: type: "web\_fetch\_20260309"; name; allowed\_callers; ... # 10 more

Web fetch tool with use\_cache parameter for bypassing cached content.



class WebSearchTool20260318Param: type: "web\_search\_20260318"; name; allowed\_callers; ... # 8 more



class WebFetchTool20260318Param: type: "web\_fetch\_20260318"; name; allowed\_callers; ... # 11 more



class ToolSearchToolBm25\_20251119Param: type; name; allowed\_callers; ... # 3 more



class ToolSearchToolRegex20251119Param: type; name; allowed\_callers; ... # 3 more



class ToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: Caller

default{"type":"direct"}

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: Dict[str, object]



name: str

minLength1



toolset\_name: Optional[str]

For a toolset member tool\_use, the toolset family.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



class ToolUseBlockParam: type: "tool\_use"; id; input; ... # 4 more

type: Literal["tool\_use"]



id: str

pattern^[a-zA-Z0-9\_-]+$

input: Dict[str, object]



name: str

minLength1

maxLength200



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



caller: Optional[Caller]

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



toolset\_name: Optional[str]

For a toolset member tool\_use, the toolset family this member belongs to.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



type ToolUseCaller = ...

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ToolsetToolUseBlock = ...

One of the following:



type BrowserToolUseBlock = ...

One of the following:



class BrowserNavigateToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserListTabsToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserNewTabToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserSwitchTabToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserCloseTabToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserReadPageToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserGetPageTextToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserReadConsoleToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserReadNetworkToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserFindToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserFormInputToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserFileUploadToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserScrollToToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserScreenshotToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserZoomToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserLeftClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserRightClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserMiddleClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserDoubleClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserTripleClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserHoverToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserLeftClickDragToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserLeftMouseDownToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserLeftMouseUpToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserMouseMoveToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserScrollToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserTypeToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserKeyToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserHoldKeyToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserWaitToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class BrowserJavascriptExecToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type ComputerToolUseBlock = ...

One of the following:



class ComputerKeyToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerHoldKeyToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerTypeToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerCursorPositionToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerMouseMoveToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerLeftMouseDownToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerLeftMouseUpToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerLeftClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerLeftClickDragToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerRightClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerMiddleClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerDoubleClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerTripleClickToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerScrollToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerWaitToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerScreenshotToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ComputerZoomToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



class ToolUseBlock: type: "tool\_use"; id; caller; ... # 3 more



type: Literal["tool\_use"]

defaulttool\_use



id: str

pattern^[a-zA-Z0-9\_-]+$



caller: Caller

default{"type":"direct"}

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

input: Dict[str, object]



name: str

minLength1



toolset\_name: Optional[str]

For a toolset member tool\_use, the toolset family.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



class URLImageSourceParam: type: "url"; url

type: Literal["url"]

url: str



class URLPDFSourceParam: type: "url"; url

type: Literal["url"]

url: str



class Usage: cache\_creation; cache\_creation\_input\_tokens; cache\_read\_input\_tokens; ... # 7 more



cache\_creation: Optional[[CacheCreation](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Breakdown of cached tokens by TTL



ephemeral\_1h\_input\_tokens: int

The number of input tokens used to create the 1 hour cache entry.

default0

minimum0



ephemeral\_5m\_input\_tokens: int

The number of input tokens used to create the 5 minute cache entry.

default0

minimum0



cache\_creation\_input\_tokens: Optional[int]

The number of input tokens used to create the cache entry.

minimum0



cache\_read\_input\_tokens: Optional[int]

The number of input tokens read from the cache.

minimum0

inference\_geo: Optional[str]

The geographic region where inference was performed for this request.



input\_tokens: int

The number of input tokens which were used.

minimum0



output\_tokens: int

The number of output tokens which were used.

minimum0



output\_tokens\_details: Optional[[OutputTokensDetails](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Breakdown of output tokens by category.

`output_tokens` remains the inclusive, authoritative total used for billing.
This object provides a read-only decomposition for observability — for example,
how many of the billed output tokens were spent on internal reasoning that may
have been summarized before being returned to you.



thinking\_tokens: int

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

server\_tool\_use: Optional[[ServerToolUsage](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

The number of server tool requests.



web\_fetch\_requests: int

The number of web fetch tool requests.

default0

minimum0



web\_search\_requests: int

The number of web search tool requests.

default0

minimum0



service\_tier: Optional[Literal["standard", "priority", "batch"]]

If the request used the priority, standard, or batch tier.

One of the following:

"standard"

"priority"

"batch"



speed: Optional[Literal["standard", "fast"]]

The inference speed mode used for this request.

One of the following:

"standard"

"fast"



class UserLocationParam: type: "approximate"; city; country; ... # 2 more

type: Literal["approximate"]



city: Optional[str]

The city of the user.

minLength1

maxLength255



country: Optional[str]

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



region: Optional[str]

The region of the user.

minLength1

maxLength255



timezone: Optional[str]

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



class WebFetchBlock: type: "web\_fetch\_result"; content; retrieved\_at; url



type: Literal["web\_fetch\_result"]

defaultweb\_fetch\_result



content: [DocumentBlock](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)



type: Literal["document"]

defaultdocument



citations: Optional[[CitationsConfig](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Citation configuration for the document



enabled: bool

defaultfalse



source: Source

One of the following:



class Base64PDFSource: type: "base64"; data; media\_type

type: Literal["base64"]



data: str

formatbyte

media\_type: Literal["application/pdf"]



class PlainTextSource: type: "text"; data; media\_type

type: Literal["text"]

data: str

media\_type: Literal["text/plain"]

title: Optional[str]

The title of the document

retrieved\_at: Optional[str]

ISO 8601 timestamp when the content was retrieved

url: str

Fetched content URL



class WebFetchBlockParam: type: "web\_fetch\_result"; content; url; retrieved\_at

type: Literal["web\_fetch\_result"]



content: [DocumentBlockParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

type: Literal["document"]



source: Source

One of the following:



class Base64PDFSource: type: "base64"; data; media\_type

type: Literal["base64"]



data: str

formatbyte

media\_type: Literal["application/pdf"]



class PlainTextSource: type: "text"; data; media\_type

type: Literal["text"]

data: str

media\_type: Literal["text/plain"]



class ContentBlockSourceParam: type: "content"; content

type: Literal["content"]



content: Union[str, Iterable[[ContentBlockSourceContentParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]]

One of the following:

str



Iterable[[ContentBlockSourceContentParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

One of the following:



class TextBlockParam: type: "text"; text; cache\_control; citations



class ImageBlockParam: type: "image"; source; cache\_control; transformations



class URLPDFSourceParam: type: "url"; url

type: Literal["url"]

url: str



class FileDocumentSourceParam: type: "file"; file\_id

type: Literal["file"]

file\_id: str



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: Optional[[CitationsConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

enabled: Optional[bool]



context: Optional[str]

minLength1



title: Optional[str]

minLength1

maxLength500

url: str

Fetched content URL

retrieved\_at: Optional[str]

ISO 8601 timestamp when the content was retrieved



class WebFetchTool20250910Param: type: "web\_fetch\_20250910"; name; allowed\_callers; ... # 9 more

type: Literal["web\_fetch\_20250910"]



name: Literal["web\_fetch"]

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: Optional[List[Literal["direct", "code\_execution\_20250825", "code\_execution\_20260120", "code\_execution\_20260521"]]]

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

allowed\_domains: Optional[Sequence[str]]

List of domains to allow fetching from

blocked\_domains: Optional[Sequence[str]]

List of domains to block fetching from



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: Optional[[CitationsConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Citations configuration for fetched documents. Citations are disabled by default.

enabled: Optional[bool]

defer\_loading: Optional[bool]

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_content\_tokens: Optional[int]

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



max\_uses: Optional[int]

Maximum number of times the tool can be used in the API request.

minimum1

strict: Optional[bool]

When true, guarantees schema validation on tool names and inputs



url\_sources: Optional[[WebFetchURLSourcesParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.



class WebFetchTool20260209Param: type: "web\_fetch\_20260209"; name; allowed\_callers; ... # 9 more

type: Literal["web\_fetch\_20260209"]



name: Literal["web\_fetch"]

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: Optional[List[Literal["direct", "code\_execution\_20250825", "code\_execution\_20260120", "code\_execution\_20260521"]]]

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

allowed\_domains: Optional[Sequence[str]]

List of domains to allow fetching from

blocked\_domains: Optional[Sequence[str]]

List of domains to block fetching from



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: Optional[[CitationsConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Citations configuration for fetched documents. Citations are disabled by default.

enabled: Optional[bool]

defer\_loading: Optional[bool]

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_content\_tokens: Optional[int]

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



max\_uses: Optional[int]

Maximum number of times the tool can be used in the API request.

minimum1

strict: Optional[bool]

When true, guarantees schema validation on tool names and inputs



url\_sources: Optional[[WebFetchURLSourcesParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.



class WebFetchTool20260309Param: type: "web\_fetch\_20260309"; name; allowed\_callers; ... # 10 more

Web fetch tool with use\_cache parameter for bypassing cached content.

type: Literal["web\_fetch\_20260309"]



name: Literal["web\_fetch"]

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: Optional[List[Literal["direct", "code\_execution\_20250825", "code\_execution\_20260120", "code\_execution\_20260521"]]]

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

allowed\_domains: Optional[Sequence[str]]

List of domains to allow fetching from

blocked\_domains: Optional[Sequence[str]]

List of domains to block fetching from



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: Optional[[CitationsConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Citations configuration for fetched documents. Citations are disabled by default.

enabled: Optional[bool]

defer\_loading: Optional[bool]

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_content\_tokens: Optional[int]

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



max\_uses: Optional[int]

Maximum number of times the tool can be used in the API request.

minimum1

strict: Optional[bool]

When true, guarantees schema validation on tool names and inputs



url\_sources: Optional[[WebFetchURLSourcesParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.

use\_cache: Optional[bool]

Whether to use cached content. Set to false to bypass the cache and fetch fresh content. Only set to false when the user explicitly requests fresh content or when fetching rapidly-changing sources.



class WebFetchTool20260318Param: type: "web\_fetch\_20260318"; name; allowed\_callers; ... # 11 more

type: Literal["web\_fetch\_20260318"]



name: Literal["web\_fetch"]

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: Optional[List[Literal["direct", "code\_execution\_20250825", "code\_execution\_20260120", "code\_execution\_20260521"]]]

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

allowed\_domains: Optional[Sequence[str]]

List of domains to allow fetching from

blocked\_domains: Optional[Sequence[str]]

List of domains to block fetching from



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



citations: Optional[[CitationsConfigParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Citations configuration for fetched documents. Citations are disabled by default.

enabled: Optional[bool]

defer\_loading: Optional[bool]

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_content\_tokens: Optional[int]

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



max\_uses: Optional[int]

Maximum number of times the tool can be used in the API request.

minimum1



response\_inclusion: Optional[Literal["full", "excluded"]]

How this tool's result blocks appear in the API response when the result was consumed by a completed code\_execution call in the same turn. 'full' returns the complete content (default). 'excluded' drops the nested server\_tool\_use and result block pair entirely. Results from direct calls, or from code\_execution calls that paused before completing, are always returned in full so they can be sent back on the next turn.

One of the following:

"full"

"excluded"

strict: Optional[bool]

When true, guarantees schema validation on tool names and inputs



url\_sources: Optional[[WebFetchURLSourcesParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.

use\_cache: Optional[bool]

Whether to use cached content. Set to false to bypass the cache and fetch fresh content. Only set to false when the user explicitly requests fresh content or when fetching rapidly-changing sources.



class WebFetchToolResultBlock: type: "web\_fetch\_tool\_result"; caller; content; tool\_use\_id



type: Literal["web\_fetch\_tool\_result"]

defaultweb\_fetch\_tool\_result



caller: Caller

default{"type":"direct"}

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



content: Content

One of the following:



class WebFetchToolResultErrorBlock: type: "web\_fetch\_tool\_result\_error"; error\_code



type: Literal["web\_fetch\_tool\_result\_error"]

defaultweb\_fetch\_tool\_result\_error



error\_code: [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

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

class WebFetchBlock: type: "web\_fetch\_result"; content; retrieved\_at; url



type: Literal["web\_fetch\_result"]

defaultweb\_fetch\_result



content: [DocumentBlock](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

retrieved\_at: Optional[str]

ISO 8601 timestamp when the content was retrieved

url: str

Fetched content URL



tool\_use\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class WebFetchToolResultBlockParam: type: "web\_fetch\_tool\_result"; content; tool\_use\_id; ... # 2 more

type: Literal["web\_fetch\_tool\_result"]



content: Content

One of the following:



class WebFetchToolResultErrorBlockParam: type: "web\_fetch\_tool\_result\_error"; error\_code

type: Literal["web\_fetch\_tool\_result\_error"]



error\_code: [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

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

class WebFetchBlockParam: type: "web\_fetch\_result"; content; url; retrieved\_at

type: Literal["web\_fetch\_result"]



content: [DocumentBlockParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

url: str

Fetched content URL

retrieved\_at: Optional[str]

ISO 8601 timestamp when the content was retrieved



tool\_use\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



caller: Optional[Caller]

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class WebFetchToolResultErrorBlock: type: "web\_fetch\_tool\_result\_error"; error\_code



type: Literal["web\_fetch\_tool\_result\_error"]

defaultweb\_fetch\_tool\_result\_error



error\_code: [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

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

class WebFetchToolResultErrorBlockParam: type: "web\_fetch\_tool\_result\_error"; error\_code

type: Literal["web\_fetch\_tool\_result\_error"]



error\_code: [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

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

type WebFetchToolResultErrorCode = Literal["invalid\_tool\_input", "url\_too\_long", "url\_not\_allowed", 7 more]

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

class WebFetchURLSourceAllParam: type: "all"

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

type: Literal["all"]



class WebFetchURLSourceExceptParam: type: "except"; tools

The tool filter variant under which every result but the named
tools' contributes.

type: Literal["except"]



tools: Iterable[[WebFetchURLSourceToolReferenceParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

type: Literal["tool\_reference"]

name: str



class WebFetchURLSourceNoneParam: type: "none"

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

type: Literal["none"]



class WebFetchURLSourceOnlyParam: type: "only"; tools

The tool filter variant under which only the named tools' results
contribute.

type: Literal["only"]



tools: Iterable[[WebFetchURLSourceToolReferenceParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

type: Literal["tool\_reference"]

name: str



class WebFetchURLSourceToolReferenceParam: type: "tool\_reference"; name

One entry of a tool filter's `tools`: it must name a tool declared
in this request's `tools[]`.

type: Literal["tool\_reference"]

name: str



class WebFetchURLSourcesParam: client\_tool\_results; server\_tool\_results; user\_input

Which sources contribute to the set of URLs web fetch may fetch.

Each key is a tagged variant: `user_input` is `all` or `none`; the
two tool filters are `all`, `none`, `only` (only the named tools'
results) or `except` (every result but the named tools'). A named tool
must be declared in this request's `tools[]`.



client\_tool\_results: Optional[ClientToolResults]

Which client tools' results contribute fetchable URLs: "all", "none", or an only or except list of client tool names from tools[].

One of the following:



class WebFetchURLSourceAllParam: type: "all"

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

type: Literal["all"]



class WebFetchURLSourceNoneParam: type: "none"

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

type: Literal["none"]



class WebFetchURLSourceOnlyParam: type: "only"; tools

The tool filter variant under which only the named tools' results
contribute.

type: Literal["only"]



tools: Iterable[[WebFetchURLSourceToolReferenceParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

type: Literal["tool\_reference"]

name: str



class WebFetchURLSourceExceptParam: type: "except"; tools

The tool filter variant under which every result but the named
tools' contributes.

type: Literal["except"]



tools: Iterable[[WebFetchURLSourceToolReferenceParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

type: Literal["tool\_reference"]

name: str



server\_tool\_results: Optional[ServerToolResults]

Which server tools' results contribute fetchable URLs: "all", "none", or an only or except list of server tool names from tools[]; only web\_search and web\_fetch results ever contribute.

One of the following:



class WebFetchURLSourceAllParam: type: "all"

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

type: Literal["all"]



class WebFetchURLSourceNoneParam: type: "none"

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

type: Literal["none"]



class WebFetchURLSourceOnlyParam: type: "only"; tools

The tool filter variant under which only the named tools' results
contribute.

type: Literal["only"]



tools: Iterable[[WebFetchURLSourceToolReferenceParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

type: Literal["tool\_reference"]

name: str



class WebFetchURLSourceExceptParam: type: "except"; tools

The tool filter variant under which every result but the named
tools' contributes.

type: Literal["except"]



tools: Iterable[[WebFetchURLSourceToolReferenceParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

type: Literal["tool\_reference"]

name: str



user\_input: Optional[UserInput]

Whether URLs in user messages are fetchable: "all" or "none".

One of the following:



class WebFetchURLSourceAllParam: type: "all"

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

type: Literal["all"]



class WebFetchURLSourceNoneParam: type: "none"

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

type: Literal["none"]



class WebSearchResultBlock: type: "web\_search\_result"; encrypted\_content; page\_age; ... # 2 more



type: Literal["web\_search\_result"]

defaultweb\_search\_result

encrypted\_content: str

page\_age: Optional[str]

title: str

url: str



class WebSearchResultBlockParam: type: "web\_search\_result"; encrypted\_content; title; ... # 2 more

type: Literal["web\_search\_result"]

encrypted\_content: str

title: str

url: str

page\_age: Optional[str]



class WebSearchTool20250305Param: type: "web\_search\_20250305"; name; allowed\_callers; ... # 7 more

type: Literal["web\_search\_20250305"]



name: Literal["web\_search"]

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: Optional[List[Literal["direct", "code\_execution\_20250825", "code\_execution\_20260120", "code\_execution\_20260521"]]]

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

allowed\_domains: Optional[Sequence[str]]

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

blocked\_domains: Optional[Sequence[str]]

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: Optional[bool]

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_uses: Optional[int]

Maximum number of times the tool can be used in the API request.

minimum1

strict: Optional[bool]

When true, guarantees schema validation on tool names and inputs



user\_location: Optional[[UserLocationParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Parameters for the user's location. Used to provide more relevant search results.

type: Literal["approximate"]



city: Optional[str]

The city of the user.

minLength1

maxLength255



country: Optional[str]

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



region: Optional[str]

The region of the user.

minLength1

maxLength255



timezone: Optional[str]

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



class WebSearchTool20260209Param: type: "web\_search\_20260209"; name; allowed\_callers; ... # 7 more

type: Literal["web\_search\_20260209"]



name: Literal["web\_search"]

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: Optional[List[Literal["direct", "code\_execution\_20250825", "code\_execution\_20260120", "code\_execution\_20260521"]]]

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

allowed\_domains: Optional[Sequence[str]]

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

blocked\_domains: Optional[Sequence[str]]

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: Optional[bool]

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_uses: Optional[int]

Maximum number of times the tool can be used in the API request.

minimum1

strict: Optional[bool]

When true, guarantees schema validation on tool names and inputs



user\_location: Optional[[UserLocationParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Parameters for the user's location. Used to provide more relevant search results.

type: Literal["approximate"]



city: Optional[str]

The city of the user.

minLength1

maxLength255



country: Optional[str]

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



region: Optional[str]

The region of the user.

minLength1

maxLength255



timezone: Optional[str]

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



class WebSearchTool20260318Param: type: "web\_search\_20260318"; name; allowed\_callers; ... # 8 more

type: Literal["web\_search\_20260318"]



name: Literal["web\_search"]

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



allowed\_callers: Optional[List[Literal["direct", "code\_execution\_20250825", "code\_execution\_20260120", "code\_execution\_20260521"]]]

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

allowed\_domains: Optional[Sequence[str]]

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

blocked\_domains: Optional[Sequence[str]]

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"

defer\_loading: Optional[bool]

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



max\_uses: Optional[int]

Maximum number of times the tool can be used in the API request.

minimum1



response\_inclusion: Optional[Literal["full", "excluded"]]

How this tool's result blocks appear in the API response when the result was consumed by a completed code\_execution call in the same turn. 'full' returns the complete content (default). 'excluded' drops the nested server\_tool\_use and result block pair entirely. Results from direct calls, or from code\_execution calls that paused before completing, are always returned in full so they can be sent back on the next turn.

One of the following:

"full"

"excluded"

strict: Optional[bool]

When true, guarantees schema validation on tool names and inputs



user\_location: Optional[[UserLocationParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Parameters for the user's location. Used to provide more relevant search results.

type: Literal["approximate"]



city: Optional[str]

The city of the user.

minLength1

maxLength255



country: Optional[str]

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



region: Optional[str]

The region of the user.

minLength1

maxLength255



timezone: Optional[str]

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



class WebSearchToolRequestErrorParam: type: "web\_search\_tool\_result\_error"; error\_code

type: Literal["web\_search\_tool\_result\_error"]



error\_code: [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"max\_uses\_exceeded"

"too\_many\_requests"

"query\_too\_long"

"request\_too\_large"



class WebSearchToolResultBlock: type: "web\_search\_tool\_result"; caller; content; tool\_use\_id



type: Literal["web\_search\_tool\_result"]

defaultweb\_search\_tool\_result



caller: Caller

default{"type":"direct"}

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



content: [WebSearchToolResultBlockContent](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:



tool\_use\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type WebSearchToolResultBlockContent = ...

One of the following:



class WebSearchToolResultError: type: "web\_search\_tool\_result\_error"; error\_code



type: Literal["web\_search\_tool\_result\_error"]

defaultweb\_search\_tool\_result\_error



error\_code: [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"max\_uses\_exceeded"

"too\_many\_requests"

"query\_too\_long"

"request\_too\_large"



List[[WebSearchResultBlock](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]



type: Literal["web\_search\_result"]

defaultweb\_search\_result

encrypted\_content: str

page\_age: Optional[str]

title: str

url: str



class WebSearchToolResultBlockParam: type: "web\_search\_tool\_result"; content; tool\_use\_id; ... # 2 more

type: Literal["web\_search\_tool\_result"]



content: [WebSearchToolResultBlockParamContentParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:



tool\_use\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



cache\_control: Optional[[CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

Create a cache control breakpoint at this content block.

type: Literal["ephemeral"]



ttl: Optional[Literal["5m", "1h"]]

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

"5m"

"1h"



caller: Optional[Caller]

One of the following:



class DirectCaller: type: "direct"

Tool invocation directly from the model.

type: Literal["direct"]



class ServerToolCaller: type: "code\_execution\_20250825"; tool\_id

Tool invocation generated by a server-side tool.

type: Literal["code\_execution\_20250825"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120: type: "code\_execution\_20260120"; tool\_id

type: Literal["code\_execution\_20260120"]



tool\_id: str

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type WebSearchToolResultBlockParamContentParam = ...

One of the following:



Iterable[[WebSearchResultBlockParam](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)]

type: Literal["web\_search\_result"]

encrypted\_content: str

title: str

url: str

page\_age: Optional[str]



class WebSearchToolRequestErrorParam: type: "web\_search\_tool\_result\_error"; error\_code

type: Literal["web\_search\_tool\_result\_error"]



error\_code: [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"max\_uses\_exceeded"

"too\_many\_requests"

"query\_too\_long"

"request\_too\_large"



class WebSearchToolResultError: type: "web\_search\_tool\_result\_error"; error\_code



type: Literal["web\_search\_tool\_result\_error"]

defaultweb\_search\_tool\_result\_error



error\_code: [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/python/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"max\_uses\_exceeded"

"too\_many\_requests"

"query\_too\_long"

"request\_too\_large"



type WebSearchToolResultErrorCode = Literal["invalid\_tool\_input", "unavailable", "max\_uses\_exceeded", 3 more]

One of the following:

"invalid\_tool\_input"

"unavailable"

"max\_uses\_exceeded"

"too\_many\_requests"

"query\_too\_long"

"request\_too\_large"

#### Messages[Batches](https://platform.claude.com/docs/en/api/python/messages/batches?version=2023-06-01)

##### [Create a Message Batch](https://platform.claude.com/docs/en/api/python/messages/batches/create?version=2023-06-01)

messages.batches.create(\*\*kwargs) -> [MessageBatch](https://platform.claude.com/docs/en/api/python/messages/batches?version=2023-06-01)

POST/v1/messages/batches

Send a batch of Message creation requests.

##### [Retrieve a Message Batch](https://platform.claude.com/docs/en/api/python/messages/batches/retrieve?version=2023-06-01)

messages.batches.retrieve(message\_batch\_id, \*\*kwargs) -> [MessageBatch](https://platform.claude.com/docs/en/api/python/messages/batches?version=2023-06-01)

GET/v1/messages/batches/{message\_batch\_id}

This endpoint is idempotent and can be used to poll for Message Batch completion. To access the results of a Message Batch, make a request to the `results_url` field in the response.

##### [List Message Batches](https://platform.claude.com/docs/en/api/python/messages/batches/list?version=2023-06-01)

messages.batches.list(\*\*kwargs) -> SyncPage[[MessageBatch](https://platform.claude.com/docs/en/api/python/messages/batches?version=2023-06-01)]

GET/v1/messages/batches

List all Message Batches within a Workspace. Most recently created batches are returned first.

##### [Cancel a Message Batch](https://platform.claude.com/docs/en/api/python/messages/batches/cancel?version=2023-06-01)

messages.batches.cancel(message\_batch\_id, \*\*kwargs) -> [MessageBatch](https://platform.claude.com/docs/en/api/python/messages/batches?version=2023-06-01)

POST/v1/messages/batches/{message\_batch\_id}/cancel

Batches may be canceled any time before processing ends. Once cancellation is initiated, the batch enters a `canceling` state, at which time the system may complete any in-progress, non-interruptible requests before finalizing cancellation.

##### [Delete a Message Batch](https://platform.claude.com/docs/en/api/python/messages/batches/delete?version=2023-06-01)

messages.batches.delete(message\_batch\_id, \*\*kwargs) -> [DeletedMessageBatch](https://platform.claude.com/docs/en/api/python/messages/batches?version=2023-06-01)

DELETE/v1/messages/batches/{message\_batch\_id}

##### [Retrieve Message Batch results](https://platform.claude.com/docs/en/api/python/messages/batches/results?version=2023-06-01)

messages.batches.results(message\_batch\_id, \*\*kwargs) -> JSONLDecoder[[MessageBatchIndividualResponse](https://platform.claude.com/docs/en/api/python/messages/batches?version=2023-06-01)]

GET/v1/messages/batches/{message\_batch\_id}/results

Streams the results of a Message Batch as a `.jsonl` file.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fpython%2Fmessages+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
