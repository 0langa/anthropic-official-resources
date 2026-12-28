# Messages

API versionAPI version: 2023-06-01

LanguageLanguage: Java

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/java/messages).

##### Endpoints

##### [Create a Message](https://platform.claude.com/docs/en/api/java/messages/create?version=2023-06-01)

[Message](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) messages().create(params, requestOptions = RequestOptions.none())

POST/v1/messages

Send a structured list of input messages with text and/or image content, and the model will generate the next message in the conversation.

##### [Count tokens in a Message](https://platform.claude.com/docs/en/api/java/messages/count_tokens?version=2023-06-01)

[MessageTokensCount](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) messages().countTokens(params, requestOptions = RequestOptions.none())

POST/v1/messages/count\_tokens

Count the number of tokens in a Message.

##### Models



class Base64ImageSource { type = "base64"; data; mediaType; }

JsonValue type = "base64"



String data

formatbyte



MediaType mediaType

One of the following:

IMAGE\_JPEG("image/jpeg")

IMAGE\_PNG("image/png")

IMAGE\_GIF("image/gif")

IMAGE\_WEBP("image/webp")



class Base64PdfSource { type = "base64"; data; mediaType; }

JsonValue type = "base64"



String data

formatbyte

JsonValue mediaType = "application/pdf"



class BashCodeExecutionOutputBlock { type = "bash\_code\_execution\_output"; fileId; }

JsonValue type = "bash\_code\_execution\_output"

String fileId



class BashCodeExecutionOutputBlockParam { type = "bash\_code\_execution\_output"; fileId; }

JsonValue type = "bash\_code\_execution\_output"

String fileId



class BashCodeExecutionResultBlock { type = "bash\_code\_execution\_result"; content; returnCode; /\* 2 more \*/ }

JsonValue type = "bash\_code\_execution\_result"



List<[BashCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> content

JsonValue type = "bash\_code\_execution\_output"

String fileId

long returnCode

String stderr

String stdout



class BashCodeExecutionResultBlockParam { type = "bash\_code\_execution\_result"; content; returnCode; /\* 2 more \*/ }

JsonValue type = "bash\_code\_execution\_result"



List<[BashCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> content

JsonValue type = "bash\_code\_execution\_output"

String fileId

long returnCode

String stderr

String stdout



class BashCodeExecutionToolResultBlock { type = "bash\_code\_execution\_tool\_result"; content; toolUseId; }

JsonValue type = "bash\_code\_execution\_tool\_result"



Content content

One of the following:



class BashCodeExecutionToolResultError { type = "bash\_code\_execution\_tool\_result\_error"; errorCode; }

JsonValue type = "bash\_code\_execution\_tool\_result\_error"



[BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

TOO\_MANY\_REQUESTS("too\_many\_requests")

EXECUTION\_TIME\_EXCEEDED("execution\_time\_exceeded")

OUTPUT\_FILE\_TOO\_LARGE("output\_file\_too\_large")



class BashCodeExecutionResultBlock { type = "bash\_code\_execution\_result"; content; returnCode; /\* 2 more \*/ }

JsonValue type = "bash\_code\_execution\_result"



List<[BashCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> content

JsonValue type = "bash\_code\_execution\_output"

String fileId

long returnCode

String stderr

String stdout



String toolUseId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class BashCodeExecutionToolResultBlockParam { type = "bash\_code\_execution\_tool\_result"; content; toolUseId; cacheControl; }

JsonValue type = "bash\_code\_execution\_tool\_result"



Content content

One of the following:



class BashCodeExecutionToolResultErrorParam { type = "bash\_code\_execution\_tool\_result\_error"; errorCode; }

JsonValue type = "bash\_code\_execution\_tool\_result\_error"



[BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

TOO\_MANY\_REQUESTS("too\_many\_requests")

EXECUTION\_TIME\_EXCEEDED("execution\_time\_exceeded")

OUTPUT\_FILE\_TOO\_LARGE("output\_file\_too\_large")



class BashCodeExecutionResultBlockParam { type = "bash\_code\_execution\_result"; content; returnCode; /\* 2 more \*/ }

JsonValue type = "bash\_code\_execution\_result"



List<[BashCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> content

JsonValue type = "bash\_code\_execution\_output"

String fileId

long returnCode

String stderr

String stdout



String toolUseId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



class BashCodeExecutionToolResultError { type = "bash\_code\_execution\_tool\_result\_error"; errorCode; }

JsonValue type = "bash\_code\_execution\_tool\_result\_error"



[BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

TOO\_MANY\_REQUESTS("too\_many\_requests")

EXECUTION\_TIME\_EXCEEDED("execution\_time\_exceeded")

OUTPUT\_FILE\_TOO\_LARGE("output\_file\_too\_large")



enum BashCodeExecutionToolResultErrorCode

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

TOO\_MANY\_REQUESTS("too\_many\_requests")

EXECUTION\_TIME\_EXCEEDED("execution\_time\_exceeded")

OUTPUT\_FILE\_TOO\_LARGE("output\_file\_too\_large")



class BashCodeExecutionToolResultErrorParam { type = "bash\_code\_execution\_tool\_result\_error"; errorCode; }

JsonValue type = "bash\_code\_execution\_tool\_result\_error"



[BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

TOO\_MANY\_REQUESTS("too\_many\_requests")

EXECUTION\_TIME\_EXCEEDED("execution\_time\_exceeded")

OUTPUT\_FILE\_TOO\_LARGE("output\_file\_too\_large")



class BrowserClickTarget: union

Where to act: either a viewport coordinate or an element reference.



class BrowserCoordinateTarget { type = "coordinate"; x; y; }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget { type = "ref"; ref; }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

JsonValue type = "ref"

String ref

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



class BrowserCloseTabConfig { deferLoading; enabled; }

`close_tab`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserCloseTabInput { tabId; }

Close the tab with the given tab\_id.

String tabId

The tab to close.



class BrowserCloseTabToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserCloseTabInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Close the tab with the given tab\_id.

String tabId

The tab to close.

JsonValue name = "close\_tab"

JsonValue toolsetName = "browser"



class BrowserCoordinateTarget { type = "coordinate"; x; y; }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0



class BrowserDoubleClickConfig { deferLoading; enabled; }

`double_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserDoubleClickInput { target; modifiers; tabId; }

Double left-click at a viewport coordinate or on an element by reference.



[BrowserClickTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget { type = "coordinate"; x; y; }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget { type = "ref"; ref; }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

JsonValue type = "ref"

String ref

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Optional<String> modifiers

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserDoubleClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserDoubleClickInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Double left-click at a viewport coordinate or on an element by reference.



[BrowserClickTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget { type = "coordinate"; x; y; }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget { type = "ref"; ref; }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

JsonValue type = "ref"

String ref

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Optional<String> modifiers

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "double\_click"

JsonValue toolsetName = "browser"



class BrowserFileUploadConfig { deferLoading; enabled; }

`file_upload`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserFileUploadInput { target; documentIds; paths; tabId; }

Set the value of a file-input element to one or more files. The target must be an
element reference; at least one of paths or document\_ids is required.



[BrowserRefTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

JsonValue type = "ref"

String ref

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



Optional<List<String>> documentIds

References to files the harness has staged, for deployments where the browser executor cannot read the caller's filesystem.

minItems1



Optional<List<String>> paths

File paths on the browser executor's filesystem.

minItems1

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserFileUploadToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserFileUploadInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Set the value of a file-input element to one or more files. The target must be an
element reference; at least one of paths or document\_ids is required.



[BrowserRefTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

JsonValue type = "ref"

String ref

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



Optional<List<String>> documentIds

References to files the harness has staged, for deployments where the browser executor cannot read the caller's filesystem.

minItems1



Optional<List<String>> paths

File paths on the browser executor's filesystem.

minItems1

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "file\_upload"

JsonValue toolsetName = "browser"



class BrowserFindConfig { deferLoading; enabled; }

`find`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserFindInput { query; tabId; }

Find elements matching a natural-language description (e.g. "search bar", "add to
cart button") and return up to 20 matches with element references.

String query

Natural-language description of the element(s) to find.

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserFindToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserFindInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Find elements matching a natural-language description (e.g. "search bar", "add to
cart button") and return up to 20 matches with element references.

String query

Natural-language description of the element(s) to find.

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "find"

JsonValue toolsetName = "browser"



class BrowserFormInputConfig { deferLoading; enabled; }

`form_input`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserFormInputInput { target; value; tabId; }

Set the value of a form element (input, textarea, select, checkbox). Use a
boolean for checkboxes, an option value or text for selects.



[BrowserRefTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

JsonValue type = "ref"

String ref

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



[BrowserFormInputValue](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) value

The value to set.

One of the following:

String

double

boolean

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserFormInputToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserFormInputInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Set the value of a form element (input, textarea, select, checkbox). Use a
boolean for checkboxes, an option value or text for selects.



[BrowserRefTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

JsonValue type = "ref"

String ref

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



[BrowserFormInputValue](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) value

The value to set.

One of the following:

String

double

boolean

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "form\_input"

JsonValue toolsetName = "browser"



class BrowserFormInputValue: union

String

double

boolean



class BrowserGetPageTextConfig { deferLoading; enabled; }

`get_page_text`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserGetPageTextInput { tabId; }

Return the page's visible text content as plain text, prioritizing article
content. Suited to articles, documentation, and other text-heavy pages.

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserGetPageTextToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserGetPageTextInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Return the page's visible text content as plain text, prioritizing article
content. Suited to articles, documentation, and other text-heavy pages.

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "get\_page\_text"

JsonValue toolsetName = "browser"



class BrowserHoldKeyConfig { deferLoading; enabled; }

`hold_key`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserHoldKeyInput { duration; text; tabId; }

Hold a key or key chord down for a duration, then release it. Uses the same key
names and "+" chord syntax as the key action.



double duration

Seconds to hold the key down (maximum 30).

minimum0

maximum30

String text

The key or chord to hold.

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserHoldKeyToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserHoldKeyInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Hold a key or key chord down for a duration, then release it. Uses the same key
names and "+" chord syntax as the key action.



double duration

Seconds to hold the key down (maximum 30).

minimum0

maximum30

String text

The key or chord to hold.

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "hold\_key"

JsonValue toolsetName = "browser"



class BrowserHoverConfig { deferLoading; enabled; }

`hover`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserHoverInput { target; tabId; }

Move the cursor to a coordinate or element without clicking.



[BrowserClickTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget { type = "coordinate"; x; y; }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget { type = "ref"; ref; }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

JsonValue type = "ref"

String ref

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserHoverToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserHoverInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Move the cursor to a coordinate or element without clicking.



[BrowserClickTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget { type = "coordinate"; x; y; }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget { type = "ref"; ref; }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

JsonValue type = "ref"

String ref

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "hover"

JsonValue toolsetName = "browser"



class BrowserJavascriptExecConfig { deferLoading; enabled; }

`javascript_exec`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserJavascriptExecInput { text; tabId; }

Execute JavaScript in the page context and return the value of the last
expression. The code runs with access to the DOM, `window`, and page variables.
Write the expression you want evaluated — do NOT use `return`.

String text

JavaScript to execute in the page context.

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserJavascriptExecToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserJavascriptExecInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Execute JavaScript in the page context and return the value of the last
expression. The code runs with access to the DOM, `window`, and page variables.
Write the expression you want evaluated — do NOT use `return`.

String text

JavaScript to execute in the page context.

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "javascript\_exec"

JsonValue toolsetName = "browser"



class BrowserKeyConfig { deferLoading; enabled; }

`key`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserKeyInput { text; repeat; tabId; }

Press a key or key chord. Use "+" to combine modifiers with a key (e.g. "ctrl+a",
"cmd+shift+p") and space to sequence presses (e.g. "Backspace Backspace Delete").
Common names like "Return", "Tab", "Escape", "BackSpace" are supported.

String text

The key, chord, or space-separated sequence to press.



Optional<Long> repeat

Number of times to repeat. Default 1.

minimum1

maximum100

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserKeyToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserKeyInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Press a key or key chord. Use "+" to combine modifiers with a key (e.g. "ctrl+a",
"cmd+shift+p") and space to sequence presses (e.g. "Backspace Backspace Delete").
Common names like "Return", "Tab", "Escape", "BackSpace" are supported.

String text

The key, chord, or space-separated sequence to press.



Optional<Long> repeat

Number of times to repeat. Default 1.

minimum1

maximum100

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "key"

JsonValue toolsetName = "browser"



class BrowserLeftClickConfig { deferLoading; enabled; }

`left_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserLeftClickDragConfig { deferLoading; enabled; }

`left_click_drag`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserLeftClickDragInput { from; target; tabId; }

Press at `from`, drag to `target`, release. Both must be coordinate targets.



[BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) from

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0



[BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserLeftClickDragToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserLeftClickDragInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Press at `from`, drag to `target`, release. Both must be coordinate targets.



[BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) from

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0



[BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "left\_click\_drag"

JsonValue toolsetName = "browser"



class BrowserLeftClickInput { target; modifiers; tabId; }

Left-click at a viewport coordinate or on an element by reference.



[BrowserClickTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget { type = "coordinate"; x; y; }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget { type = "ref"; ref; }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

JsonValue type = "ref"

String ref

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Optional<String> modifiers

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserLeftClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserLeftClickInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Left-click at a viewport coordinate or on an element by reference.



[BrowserClickTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget { type = "coordinate"; x; y; }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget { type = "ref"; ref; }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

JsonValue type = "ref"

String ref

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Optional<String> modifiers

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "left\_click"

JsonValue toolsetName = "browser"



class BrowserLeftMouseDownConfig { deferLoading; enabled; }

`left_mouse_down`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserLeftMouseDownInput { target; tabId; }

Press and hold the left mouse button at a viewport coordinate. Pair with
left\_mouse\_up to perform a custom drag.



[BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserLeftMouseDownToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserLeftMouseDownInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Press and hold the left mouse button at a viewport coordinate. Pair with
left\_mouse\_up to perform a custom drag.



[BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "left\_mouse\_down"

JsonValue toolsetName = "browser"



class BrowserLeftMouseUpConfig { deferLoading; enabled; }

`left_mouse_up`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserLeftMouseUpInput { target; tabId; }

Release the left mouse button at a viewport coordinate.



[BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserLeftMouseUpToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserLeftMouseUpInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Release the left mouse button at a viewport coordinate.



[BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "left\_mouse\_up"

JsonValue toolsetName = "browser"



class BrowserListTabsConfig { deferLoading; enabled; }

`list_tabs`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

class BrowserListTabsInput:

List all open tabs with each tab's tab\_id, title, and URL.



class BrowserListTabsToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

[BrowserListTabsInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

List all open tabs with each tab's tab\_id, title, and URL.

JsonValue name = "list\_tabs"

JsonValue toolsetName = "browser"



class BrowserMiddleClickConfig { deferLoading; enabled; }

`middle_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserMiddleClickInput { target; modifiers; tabId; }

Middle-click at a viewport coordinate or on an element by reference.



[BrowserClickTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget { type = "coordinate"; x; y; }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget { type = "ref"; ref; }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

JsonValue type = "ref"

String ref

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Optional<String> modifiers

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserMiddleClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserMiddleClickInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Middle-click at a viewport coordinate or on an element by reference.



[BrowserClickTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget { type = "coordinate"; x; y; }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget { type = "ref"; ref; }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

JsonValue type = "ref"

String ref

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Optional<String> modifiers

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "middle\_click"

JsonValue toolsetName = "browser"



class BrowserMouseMoveConfig { deferLoading; enabled; }

`mouse_move`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserMouseMoveInput { target; tabId; }

Move the pointer to a viewport coordinate without clicking.



[BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserMouseMoveToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserMouseMoveInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Move the pointer to a viewport coordinate without clicking.



[BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "mouse\_move"

JsonValue toolsetName = "browser"



class BrowserNavigateConfig { deferLoading; enabled; }

`navigate`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserNavigateInput { url; tabId; }

Navigate to a URL, or go back/forward/reload in history. The protocol may be
omitted (defaults to https://).

String url

The URL to navigate to, or "back" / "forward" / "reload" for history navigation.

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserNavigateToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserNavigateInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Navigate to a URL, or go back/forward/reload in history. The protocol may be
omitted (defaults to https://).

String url

The URL to navigate to, or "back" / "forward" / "reload" for history navigation.

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "navigate"

JsonValue toolsetName = "browser"



class BrowserNewTabConfig { deferLoading; enabled; }

`new_tab`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

class BrowserNewTabInput:

Open a new empty tab and return its tab\_id.



class BrowserNewTabToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

[BrowserNewTabInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Open a new empty tab and return its tab\_id.

JsonValue name = "new\_tab"

JsonValue toolsetName = "browser"



class BrowserReadConsoleConfig { deferLoading; enabled; }

`read_console`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserReadConsoleInput { tabId; }

Return console output (log entries, errors, warnings) accumulated since the
driver attached to the tab and since the last read, one line per entry. An empty
result does not mean no traffic for a tab that predates attach.

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserReadConsoleToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserReadConsoleInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Return console output (log entries, errors, warnings) accumulated since the
driver attached to the tab and since the last read, one line per entry. An empty
result does not mean no traffic for a tab that predates attach.

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "read\_console"

JsonValue toolsetName = "browser"



class BrowserReadNetworkConfig { deferLoading; enabled; }

`read_network`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserReadNetworkInput { tabId; }

Return the network requests (method, URL, status, MIME type, timing) recorded
since the driver attached to the tab and since the last read, one line per entry.
An empty result does not mean no traffic for a tab that predates attach.

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserReadNetworkToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserReadNetworkInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Return the network requests (method, URL, status, MIME type, timing) recorded
since the driver attached to the tab and since the last read, one line per entry.
An empty result does not mean no traffic for a tab that predates attach.

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "read\_network"

JsonValue toolsetName = "browser"



class BrowserReadPageConfig { deferLoading; enabled; }

`read_page`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



enum BrowserReadPageFilter

ALL("all")

INTERACTIVE("interactive")



class BrowserReadPageInput { depth; filter; ref; tabId; }

Return a structured accessibility tree of the page (or the subtree rooted at
`ref`), with element references like [ref\_7] that can be used as targets on later
actions. Output is capped at 50,000 characters — narrow with `ref` or a smaller
`depth` when exceeded.



Optional<Long> depth

Maximum tree depth. Default 15.

minimum1



Optional<[BrowserReadPageFilter](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> filter

Which elements to include. Omitted: every visible element. "interactive": interactive elements only. "all": additionally includes off-viewport elements.

One of the following:

ALL("all")

INTERACTIVE("interactive")

Optional<String> ref

Element reference to read a subtree from. Omit to read from the page root.

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserReadPageToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserReadPageInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Return a structured accessibility tree of the page (or the subtree rooted at
`ref`), with element references like [ref\_7] that can be used as targets on later
actions. Output is capped at 50,000 characters — narrow with `ref` or a smaller
`depth` when exceeded.



Optional<Long> depth

Maximum tree depth. Default 15.

minimum1



Optional<[BrowserReadPageFilter](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> filter

Which elements to include. Omitted: every visible element. "interactive": interactive elements only. "all": additionally includes off-viewport elements.

One of the following:

ALL("all")

INTERACTIVE("interactive")

Optional<String> ref

Element reference to read a subtree from. Omit to read from the page root.

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "read\_page"

JsonValue toolsetName = "browser"



class BrowserRefTarget { type = "ref"; ref; }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

JsonValue type = "ref"

String ref

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



class BrowserRightClickConfig { deferLoading; enabled; }

`right_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserRightClickInput { target; modifiers; tabId; }

Right-click at a viewport coordinate or on an element by reference.



[BrowserClickTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget { type = "coordinate"; x; y; }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget { type = "ref"; ref; }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

JsonValue type = "ref"

String ref

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Optional<String> modifiers

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserRightClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserRightClickInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Right-click at a viewport coordinate or on an element by reference.



[BrowserClickTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget { type = "coordinate"; x; y; }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget { type = "ref"; ref; }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

JsonValue type = "ref"

String ref

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Optional<String> modifiers

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "right\_click"

JsonValue toolsetName = "browser"



class BrowserScreenshotConfig { deferLoading; enabled; }

`screenshot`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserScreenshotInput { tabId; }

Capture the current browser viewport.

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserScreenshotToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserScreenshotInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Capture the current browser viewport.

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "screenshot"

JsonValue toolsetName = "browser"



class BrowserScrollConfig { deferLoading; enabled; }

`scroll`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



enum BrowserScrollDirection

UP("up")

DOWN("down")

LEFT("left")

RIGHT("right")



class BrowserScrollInput { scrollDirection; target; scrollAmount; tabId; }

Scroll at a viewport position. `target` must be a coordinate target.



[BrowserScrollDirection](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) scrollDirection

One of the following:

UP("up")

DOWN("down")

LEFT("left")

RIGHT("right")



[BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0



Optional<Long> scrollAmount

Scroll-wheel notches (1–10). Default 3.

minimum1

maximum10

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserScrollToConfig { deferLoading; enabled; }

`scroll_to`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserScrollToInput { target; tabId; }

Scroll an element into view.



[BrowserRefTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

JsonValue type = "ref"

String ref

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserScrollToToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserScrollToInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Scroll an element into view.



[BrowserRefTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

JsonValue type = "ref"

String ref

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "scroll\_to"

JsonValue toolsetName = "browser"



class BrowserScrollToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserScrollInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Scroll at a viewport position. `target` must be a coordinate target.



[BrowserScrollDirection](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) scrollDirection

One of the following:

UP("up")

DOWN("down")

LEFT("left")

RIGHT("right")



[BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0



Optional<Long> scrollAmount

Scroll-wheel notches (1–10). Default 3.

minimum1

maximum10

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "scroll"

JsonValue toolsetName = "browser"



class BrowserStateBlockParam { type = "browser\_state"; tabs; cacheControl; stateChanges; }

The caller's browser state after a browser toolset member call —
the full inventory of open tabs, which tab is active, and any side
effects (tabs opened, download state changes) the call produced.

At most one per `tool_result`, only on a non-error result answering a
browser toolset member `tool_use`. The server renders the
model-visible text from it; the model never sees the raw fields.

JsonValue type = "browser\_state"



List<[BrowserStateTabEntry](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> tabs

All tabs open in the browser after this call — the full inventory, not a delta. May be empty. Whenever non-empty, exactly one entry carries `active: true`.

maxItems100



String tabId

The caller-assigned identifier for this tab, unique within the inventory.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



String title

The title of the page the tab is showing. May be empty.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



String url

The URL of the page the tab is showing. May be empty.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$

Optional<Boolean> active

Whether this tab is the active tab after this call. Whenever `tabs` is non-empty, exactly one entry is marked `active: true`.



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<List<[BrowserStateChange](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)>> stateChanges

Tabs opened and download state changes during this call. "Nothing to report" is expressed by omitting the field, never by an empty list.

minItems1

maxItems200

One of the following:



class BrowserStateChangeTabOpened { type = "tab\_opened"; tabId; }

A tab this call's execution opened that remains open at its end —
the creation delta of the `tabs` inventory, not an event log.

Carries only the `tab_id`; the tab's `title` and `url` live on its
`tabs` entry, which must include the same `tab_id`. A tab opened
during a failed call gets no deferred `tab_opened`; it simply appears
in the next result's `tabs` inventory.

JsonValue type = "tab\_opened"



String tabId

The `tab_id` of the opened tab, present in `tabs`.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateChangeDownloadStarted { type = "download\_started"; downloadId; url; }

A file download that started during this call.

JsonValue type = "download\_started"



String downloadId

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



String url

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateChangeDownloadCompleted { type = "download\_completed"; downloadId; url; /\* 2 more \*/ }

A file download that finished during this call, reported with the
same `download_id` as its `download_started` — or without a prior
`download_started`, when the download finished during the call that
started it (at most one state change per `download_id` per result).

JsonValue type = "download\_completed"



String downloadId

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



String url

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Optional<String> path

Where the executor saved the file, on the executor's filesystem. Only included when another tool in the same environment can read the file at that path.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Optional<Long> sizeBytes

The completed download's size.

minimum0



class BrowserStateChangeDownloadFailed { type = "download\_failed"; downloadId; url; error; }

A file download that failed — or was cancelled — during this call.

JsonValue type = "download\_failed"



String downloadId

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



String url

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Optional<String> error

The failure or cancellation detail, when known.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateChange: union



class BrowserStateChangeTabOpened { type = "tab\_opened"; tabId; }

A tab this call's execution opened that remains open at its end —
the creation delta of the `tabs` inventory, not an event log.

Carries only the `tab_id`; the tab's `title` and `url` live on its
`tabs` entry, which must include the same `tab_id`. A tab opened
during a failed call gets no deferred `tab_opened`; it simply appears
in the next result's `tabs` inventory.

JsonValue type = "tab\_opened"



String tabId

The `tab_id` of the opened tab, present in `tabs`.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateChangeDownloadStarted { type = "download\_started"; downloadId; url; }

A file download that started during this call.

JsonValue type = "download\_started"



String downloadId

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



String url

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateChangeDownloadCompleted { type = "download\_completed"; downloadId; url; /\* 2 more \*/ }

A file download that finished during this call, reported with the
same `download_id` as its `download_started` — or without a prior
`download_started`, when the download finished during the call that
started it (at most one state change per `download_id` per result).

JsonValue type = "download\_completed"



String downloadId

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



String url

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Optional<String> path

Where the executor saved the file, on the executor's filesystem. Only included when another tool in the same environment can read the file at that path.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Optional<Long> sizeBytes

The completed download's size.

minimum0



class BrowserStateChangeDownloadFailed { type = "download\_failed"; downloadId; url; error; }

A file download that failed — or was cancelled — during this call.

JsonValue type = "download\_failed"



String downloadId

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



String url

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Optional<String> error

The failure or cancellation detail, when known.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateChangeDownloadCompleted { type = "download\_completed"; downloadId; url; /\* 2 more \*/ }

A file download that finished during this call, reported with the
same `download_id` as its `download_started` — or without a prior
`download_started`, when the download finished during the call that
started it (at most one state change per `download_id` per result).

JsonValue type = "download\_completed"



String downloadId

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



String url

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Optional<String> path

Where the executor saved the file, on the executor's filesystem. Only included when another tool in the same environment can read the file at that path.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Optional<Long> sizeBytes

The completed download's size.

minimum0



class BrowserStateChangeDownloadFailed { type = "download\_failed"; downloadId; url; error; }

A file download that failed — or was cancelled — during this call.

JsonValue type = "download\_failed"



String downloadId

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



String url

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Optional<String> error

The failure or cancellation detail, when known.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateChangeDownloadStarted { type = "download\_started"; downloadId; url; }

A file download that started during this call.

JsonValue type = "download\_started"



String downloadId

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



String url

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateChangeTabOpened { type = "tab\_opened"; tabId; }

A tab this call's execution opened that remains open at its end —
the creation delta of the `tabs` inventory, not an event log.

Carries only the `tab_id`; the tab's `title` and `url` live on its
`tabs` entry, which must include the same `tab_id`. A tab opened
during a failed call gets no deferred `tab_opened`; it simply appears
in the next result's `tabs` inventory.

JsonValue type = "tab\_opened"



String tabId

The `tab_id` of the opened tab, present in `tabs`.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



class BrowserStateTabEntry { tabId; title; url; active; }

One open browser tab reported in a `browser_state` block's `tabs`
inventory.

`tab_id` is the caller-assigned identifier for the tab; `title` and
`url` describe the page the tab is currently showing and may be empty
strings (a blank tab legitimately has both empty). `active` marks the
tab that is active after this call; whenever `tabs` is non-empty,
exactly one entry is marked.



String tabId

The caller-assigned identifier for this tab, unique within the inventory.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



String title

The title of the page the tab is showing. May be empty.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



String url

The URL of the page the tab is showing. May be empty.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$

Optional<Boolean> active

Whether this tab is the active tab after this call. Whenever `tabs` is non-empty, exactly one entry is marked `active: true`.



class BrowserSwitchTabConfig { deferLoading; enabled; }

`switch_tab`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserSwitchTabInput { tabId; }

Make the tab with the given tab\_id the active tab — the tab that actions without
a tab\_id apply to.

String tabId

The tab to switch to.



class BrowserSwitchTabToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserSwitchTabInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Make the tab with the given tab\_id the active tab — the tab that actions without
a tab\_id apply to.

String tabId

The tab to switch to.

JsonValue name = "switch\_tab"

JsonValue toolsetName = "browser"



class BrowserToolUseBlock: union



class BrowserNavigateToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserListTabsToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserNewTabToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserSwitchTabToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserCloseTabToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserReadPageToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserGetPageTextToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserReadConsoleToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserReadNetworkToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserFindToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserFormInputToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserFileUploadToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserScrollToToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserScreenshotToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserZoomToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserLeftClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserRightClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserMiddleClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserDoubleClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserTripleClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserHoverToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserLeftClickDragToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserLeftMouseDownToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserLeftMouseUpToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserMouseMoveToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserScrollToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserTypeToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserKeyToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserHoldKeyToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserWaitToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserJavascriptExecToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserToolset20260801 { type = "browser\_toolset\_20260801"; cacheControl; configs; }

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.

JsonValue type = "browser\_toolset\_20260801"



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<[BrowserToolsetConfigs](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> configs

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



Optional<[BrowserTypeConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> type

`type`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserCloseTabConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> closeTab

`close_tab`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserDoubleClickConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> doubleClick

`double_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserFileUploadConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> fileUpload

`file_upload`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserFindConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> find

`find`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserFormInputConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> formInput

`form_input`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserGetPageTextConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> getPageText

`get_page_text`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserHoldKeyConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> holdKey

`hold_key`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserHoverConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> hover

`hover`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserJavascriptExecConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> javascriptExec

`javascript_exec`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserKeyConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> key

`key`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserLeftClickConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> leftClick

`left_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserLeftClickDragConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> leftClickDrag

`left_click_drag`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserLeftMouseDownConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> leftMouseDown

`left_mouse_down`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserLeftMouseUpConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> leftMouseUp

`left_mouse_up`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserListTabsConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> listTabs

`list_tabs`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserMiddleClickConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> middleClick

`middle_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserMouseMoveConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> mouseMove

`mouse_move`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserNavigateConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> navigate

`navigate`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserNewTabConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> newTab

`new_tab`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserReadConsoleConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> readConsole

`read_console`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserReadNetworkConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> readNetwork

`read_network`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserReadPageConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> readPage

`read_page`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserRightClickConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> rightClick

`right_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserScreenshotConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> screenshot

`screenshot`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserScrollConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> scroll

`scroll`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserScrollToConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> scrollTo

`scroll_to`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserSwitchTabConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> switchTab

`switch_tab`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserTripleClickConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> tripleClick

`triple_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserWaitConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> wait

`wait`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserZoomConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> zoom

`zoom`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserToolsetConfigs { type; closeTab; doubleClick; /\* 28 more \*/ }

Per-member configuration for `browser_toolset_20260801`: one
optional field per member tool, keyed by the member name — the same
name the member's `tool_use` blocks carry. Every member is an
accepted key, and a member's defaults apply wherever its key is
absent. Unknown keys are rejected: the field set is this toolset
version's complete member set.



Optional<[BrowserTypeConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> type

`type`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserCloseTabConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> closeTab

`close_tab`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserDoubleClickConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> doubleClick

`double_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserFileUploadConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> fileUpload

`file_upload`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserFindConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> find

`find`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserFormInputConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> formInput

`form_input`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserGetPageTextConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> getPageText

`get_page_text`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserHoldKeyConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> holdKey

`hold_key`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserHoverConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> hover

`hover`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserJavascriptExecConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> javascriptExec

`javascript_exec`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserKeyConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> key

`key`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserLeftClickConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> leftClick

`left_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserLeftClickDragConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> leftClickDrag

`left_click_drag`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserLeftMouseDownConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> leftMouseDown

`left_mouse_down`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserLeftMouseUpConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> leftMouseUp

`left_mouse_up`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserListTabsConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> listTabs

`list_tabs`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserMiddleClickConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> middleClick

`middle_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserMouseMoveConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> mouseMove

`mouse_move`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserNavigateConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> navigate

`navigate`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserNewTabConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> newTab

`new_tab`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserReadConsoleConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> readConsole

`read_console`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserReadNetworkConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> readNetwork

`read_network`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserReadPageConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> readPage

`read_page`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserRightClickConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> rightClick

`right_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserScreenshotConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> screenshot

`screenshot`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserScrollConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> scroll

`scroll`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserScrollToConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> scrollTo

`scroll_to`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserSwitchTabConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> switchTab

`switch_tab`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserTripleClickConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> tripleClick

`triple_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserWaitConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> wait

`wait`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[BrowserZoomConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> zoom

`zoom`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserTripleClickConfig { deferLoading; enabled; }

`triple_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserTripleClickInput { target; modifiers; tabId; }

Triple left-click at a viewport coordinate or on an element by reference
(typically selects a line or paragraph).



[BrowserClickTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget { type = "coordinate"; x; y; }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget { type = "ref"; ref; }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

JsonValue type = "ref"

String ref

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Optional<String> modifiers

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserTripleClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserTripleClickInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Triple left-click at a viewport coordinate or on an element by reference
(typically selects a line or paragraph).



[BrowserClickTarget](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) target

Where to act: either a viewport coordinate or an element reference.

One of the following:



class BrowserCoordinateTarget { type = "coordinate"; x; y; }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

JsonValue type = "coordinate"



long x

Pixels from the left edge of the viewport.

minimum0



long y

Pixels from the top edge of the viewport.

minimum0



class BrowserRefTarget { type = "ref"; ref; }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

JsonValue type = "ref"

String ref

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Optional<String> modifiers

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "triple\_click"

JsonValue toolsetName = "browser"



class BrowserTypeConfig { deferLoading; enabled; }

`type`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserTypeInput { text; tabId; }

Type a literal string at the current focus.

String text

The text to type.

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserTypeToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserTypeInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Type a literal string at the current focus.

String text

The text to type.

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "type"

JsonValue toolsetName = "browser"



class BrowserWaitConfig { deferLoading; enabled; }

`wait`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserWaitInput { duration; tabId; }

Pause for the given duration.



double duration

Seconds to wait (maximum 30).

minimum0

maximum30

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserWaitToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserWaitInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Pause for the given duration.



double duration

Seconds to wait (maximum 30).

minimum0

maximum30

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "wait"

JsonValue toolsetName = "browser"



class BrowserZoomConfig { deferLoading; enabled; }

`zoom`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class BrowserZoomInput { region; tabId; }

Return a cropped screenshot of the given viewport region, scaled up for closer
inspection — useful for small icons, buttons, or text. Coordinates are in the
same viewport-pixel space as a full screenshot.



List<Long> region

[x0, y0, x1, y1] in viewport pixels.

minItems4

maxItems4

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.



class BrowserZoomToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[BrowserZoomInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Return a cropped screenshot of the given viewport region, scaled up for closer
inspection — useful for small icons, buttons, or text. Coordinates are in the
same viewport-pixel space as a full screenshot.



List<Long> region

[x0, y0, x1, y1] in viewport pixels.

minItems4

maxItems4

Optional<String> tabId

Tab to act on. Defaults to the active tab when omitted.

JsonValue name = "zoom"

JsonValue toolsetName = "browser"



class CacheControlEphemeral { type = "ephemeral"; ttl; }

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



class CacheCreation { ephemeral1hInputTokens; ephemeral5mInputTokens; }



long ephemeral1hInputTokens

The number of input tokens used to create the 1 hour cache entry.

minimum0



long ephemeral5mInputTokens

The number of input tokens used to create the 5 minute cache entry.

minimum0



class CacheMissMessagesChanged { type = "messages\_changed"; cacheMissedInputTokens; }

A `cache_miss_reason` for a request whose `messages` differ from the previous request's in an earlier entry, instead of only having entries appended. The `model`, `system`, and `tools` match.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

JsonValue type = "messages\_changed"

long cacheMissedInputTokens

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissModelChanged { type = "model\_changed"; cacheMissedInputTokens; }

A `cache_miss_reason` for a request whose `model` or `speed` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

JsonValue type = "model\_changed"

long cacheMissedInputTokens

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissPreviousMessageNotFound { type = "previous\_message\_not\_found"; }

A `cache_miss_reason` for when the API doesn't have a stored record of the request that `diagnostics.previous_message_id` references.

This doesn't mean that this request changed.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

JsonValue type = "previous\_message\_not\_found"



class CacheMissReason: union



class CacheMissModelChanged { type = "model\_changed"; cacheMissedInputTokens; }

A `cache_miss_reason` for a request whose `model` or `speed` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

JsonValue type = "model\_changed"

long cacheMissedInputTokens

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissSystemChanged { type = "system\_changed"; cacheMissedInputTokens; }

A `cache_miss_reason` for a request whose `system` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

JsonValue type = "system\_changed"

long cacheMissedInputTokens

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissToolsChanged { type = "tools\_changed"; cacheMissedInputTokens; }

A `cache_miss_reason` for a request whose `tools` differ from the previous request's, for example because tools were added, removed, or reordered.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

JsonValue type = "tools\_changed"

long cacheMissedInputTokens

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissMessagesChanged { type = "messages\_changed"; cacheMissedInputTokens; }

A `cache_miss_reason` for a request whose `messages` differ from the previous request's in an earlier entry, instead of only having entries appended. The `model`, `system`, and `tools` match.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

JsonValue type = "messages\_changed"

long cacheMissedInputTokens

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissPreviousMessageNotFound { type = "previous\_message\_not\_found"; }

A `cache_miss_reason` for when the API doesn't have a stored record of the request that `diagnostics.previous_message_id` references.

This doesn't mean that this request changed.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

JsonValue type = "previous\_message\_not\_found"



class CacheMissUnavailable { type = "unavailable"; }

A `cache_miss_reason` for when the API can't give a diagnosis. The request itself was processed normally.

This includes a request whose `model`, `system`, and `tools` match the previous request's but whose other prompt-affecting parameters, such as `thinking` or `tool_choice`, differ.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

JsonValue type = "unavailable"



class CacheMissSystemChanged { type = "system\_changed"; cacheMissedInputTokens; }

A `cache_miss_reason` for a request whose `system` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

JsonValue type = "system\_changed"

long cacheMissedInputTokens

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissToolsChanged { type = "tools\_changed"; cacheMissedInputTokens; }

A `cache_miss_reason` for a request whose `tools` differ from the previous request's, for example because tools were added, removed, or reordered.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

JsonValue type = "tools\_changed"

long cacheMissedInputTokens

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissUnavailable { type = "unavailable"; }

A `cache_miss_reason` for when the API can't give a diagnosis. The request itself was processed normally.

This includes a request whose `model`, `system`, and `tools` match the previous request's but whose other prompt-affecting parameters, such as `thinking` or `tool_choice`, differ.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

JsonValue type = "unavailable"



class CitationCharLocation { type = "char\_location"; citedText; documentIndex; /\* 4 more \*/ }

JsonValue type = "char\_location"

String citedText



long documentIndex

minimum0

Optional<String> documentTitle

long endCharIndex

Optional<String> fileId



long startCharIndex

minimum0



class CitationCharLocationParam { type = "char\_location"; citedText; documentIndex; /\* 3 more \*/ }

JsonValue type = "char\_location"

String citedText



long documentIndex

minimum0



Optional<String> documentTitle

minLength1

maxLength500

long endCharIndex



long startCharIndex

minimum0



class CitationContentBlockLocation { type = "content\_block\_location"; citedText; documentIndex; /\* 4 more \*/ }

JsonValue type = "content\_block\_location"



String citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



long documentIndex

minimum0

Optional<String> documentTitle



long endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

Optional<String> fileId



long startBlockIndex

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationContentBlockLocationParam { type = "content\_block\_location"; citedText; documentIndex; /\* 3 more \*/ }

JsonValue type = "content\_block\_location"



String citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



long documentIndex

minimum0



Optional<String> documentTitle

minLength1

maxLength500



long endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



long startBlockIndex

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationPageLocation { type = "page\_location"; citedText; documentIndex; /\* 4 more \*/ }

JsonValue type = "page\_location"

String citedText



long documentIndex

minimum0

Optional<String> documentTitle

long endPageNumber

Optional<String> fileId



long startPageNumber

minimum1



class CitationPageLocationParam { type = "page\_location"; citedText; documentIndex; /\* 3 more \*/ }

JsonValue type = "page\_location"

String citedText



long documentIndex

minimum0



Optional<String> documentTitle

minLength1

maxLength500

long endPageNumber



long startPageNumber

minimum1



class CitationSearchResultLocationParam { type = "search\_result\_location"; citedText; endBlockIndex; /\* 4 more \*/ }

JsonValue type = "search\_result\_location"



String citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



long endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



long searchResultIndex

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

String source



long startBlockIndex

0-based index of the first cited block in the source's `content` array.

minimum0

Optional<String> title



class CitationWebSearchResultLocationParam { type = "web\_search\_result\_location"; citedText; encryptedIndex; /\* 2 more \*/ }

JsonValue type = "web\_search\_result\_location"

String citedText

String encryptedIndex



Optional<String> title

minLength1

maxLength512



String url

minLength1



class CitationsConfig { enabled; }

boolean enabled



class CitationsConfigParam { enabled; }

Optional<Boolean> enabled



class CitationsDelta { type = "citations\_delta"; citation; }

JsonValue type = "citations\_delta"



Citation citation

One of the following:



class CitationCharLocation { type = "char\_location"; citedText; documentIndex; /\* 4 more \*/ }

JsonValue type = "char\_location"

String citedText



long documentIndex

minimum0

Optional<String> documentTitle

long endCharIndex

Optional<String> fileId



long startCharIndex

minimum0



class CitationPageLocation { type = "page\_location"; citedText; documentIndex; /\* 4 more \*/ }

JsonValue type = "page\_location"

String citedText



long documentIndex

minimum0

Optional<String> documentTitle

long endPageNumber

Optional<String> fileId



long startPageNumber

minimum1



class CitationContentBlockLocation { type = "content\_block\_location"; citedText; documentIndex; /\* 4 more \*/ }

JsonValue type = "content\_block\_location"



String citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



long documentIndex

minimum0

Optional<String> documentTitle



long endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

Optional<String> fileId



long startBlockIndex

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationsWebSearchResultLocation { type = "web\_search\_result\_location"; citedText; encryptedIndex; /\* 2 more \*/ }

JsonValue type = "web\_search\_result\_location"

String citedText

String encryptedIndex



Optional<String> title

maxLength512

String url



class CitationsSearchResultLocation { type = "search\_result\_location"; citedText; endBlockIndex; /\* 4 more \*/ }

JsonValue type = "search\_result\_location"



String citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



long endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



long searchResultIndex

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

String source



long startBlockIndex

0-based index of the first cited block in the source's `content` array.

minimum0

Optional<String> title



class CitationsSearchResultLocation { type = "search\_result\_location"; citedText; endBlockIndex; /\* 4 more \*/ }

JsonValue type = "search\_result\_location"



String citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



long endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



long searchResultIndex

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

String source



long startBlockIndex

0-based index of the first cited block in the source's `content` array.

minimum0

Optional<String> title



class CitationsWebSearchResultLocation { type = "web\_search\_result\_location"; citedText; encryptedIndex; /\* 2 more \*/ }

JsonValue type = "web\_search\_result\_location"

String citedText

String encryptedIndex



Optional<String> title

maxLength512

String url



class CodeExecutionOutputBlock { type = "code\_execution\_output"; fileId; }

JsonValue type = "code\_execution\_output"

String fileId



class CodeExecutionOutputBlockParam { type = "code\_execution\_output"; fileId; }

JsonValue type = "code\_execution\_output"

String fileId



class CodeExecutionResultBlock { type = "code\_execution\_result"; content; returnCode; /\* 2 more \*/ }

JsonValue type = "code\_execution\_result"



List<[CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> content

JsonValue type = "code\_execution\_output"

String fileId

long returnCode

String stderr

String stdout



class CodeExecutionResultBlockParam { type = "code\_execution\_result"; content; returnCode; /\* 2 more \*/ }

JsonValue type = "code\_execution\_result"



List<[CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> content

JsonValue type = "code\_execution\_output"

String fileId

long returnCode

String stderr

String stdout



class CodeExecutionTool20250522 { type = "code\_execution\_20250522"; name; allowedCallers; /\* 3 more \*/ }

JsonValue type = "code\_execution\_20250522"



JsonValue name = "code\_execution"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



Optional<List<AllowedCaller>> allowedCallers

One of the following:

DIRECT("direct")

CODE\_EXECUTION\_20250825("code\_execution\_20250825")

CODE\_EXECUTION\_20260120("code\_execution\_20260120")

CODE\_EXECUTION\_20260521("code\_execution\_20260521")



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")

Optional<Boolean> deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Optional<Boolean> strict

When true, guarantees schema validation on tool names and inputs



class CodeExecutionTool20250825 { type = "code\_execution\_20250825"; name; allowedCallers; /\* 3 more \*/ }

JsonValue type = "code\_execution\_20250825"



JsonValue name = "code\_execution"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



Optional<List<AllowedCaller>> allowedCallers

One of the following:

DIRECT("direct")

CODE\_EXECUTION\_20250825("code\_execution\_20250825")

CODE\_EXECUTION\_20260120("code\_execution\_20260120")

CODE\_EXECUTION\_20260521("code\_execution\_20260521")



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")

Optional<Boolean> deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Optional<Boolean> strict

When true, guarantees schema validation on tool names and inputs



class CodeExecutionTool20260120 { type = "code\_execution\_20260120"; name; allowedCallers; /\* 3 more \*/ }

Code execution tool with REPL state persistence (daemon mode + gVisor checkpoint).

JsonValue type = "code\_execution\_20260120"



JsonValue name = "code\_execution"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



Optional<List<AllowedCaller>> allowedCallers

One of the following:

DIRECT("direct")

CODE\_EXECUTION\_20250825("code\_execution\_20250825")

CODE\_EXECUTION\_20260120("code\_execution\_20260120")

CODE\_EXECUTION\_20260521("code\_execution\_20260521")



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")

Optional<Boolean> deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Optional<Boolean> strict

When true, guarantees schema validation on tool names and inputs



class CodeExecutionTool20260521 { type = "code\_execution\_20260521"; name; allowedCallers; /\* 3 more \*/ }

Code execution tool with REPL state persistence.

JsonValue type = "code\_execution\_20260521"



JsonValue name = "code\_execution"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



Optional<List<AllowedCaller>> allowedCallers

One of the following:

DIRECT("direct")

CODE\_EXECUTION\_20250825("code\_execution\_20250825")

CODE\_EXECUTION\_20260120("code\_execution\_20260120")

CODE\_EXECUTION\_20260521("code\_execution\_20260521")



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")

Optional<Boolean> deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Optional<Boolean> strict

When true, guarantees schema validation on tool names and inputs



class CodeExecutionToolResultBlock { type = "code\_execution\_tool\_result"; content; toolUseId; }

JsonValue type = "code\_execution\_tool\_result"



[CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) content

One of the following:



class CodeExecutionToolResultError { type = "code\_execution\_tool\_result\_error"; errorCode; }

JsonValue type = "code\_execution\_tool\_result\_error"



[CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

TOO\_MANY\_REQUESTS("too\_many\_requests")

EXECUTION\_TIME\_EXCEEDED("execution\_time\_exceeded")



class CodeExecutionResultBlock { type = "code\_execution\_result"; content; returnCode; /\* 2 more \*/ }

JsonValue type = "code\_execution\_result"



List<[CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> content

JsonValue type = "code\_execution\_output"

String fileId

long returnCode

String stderr

String stdout



class EncryptedCodeExecutionResultBlock { type = "encrypted\_code\_execution\_result"; content; encryptedStdout; /\* 2 more \*/ }

Code execution result with encrypted stdout for PFC + web\_search results.

JsonValue type = "encrypted\_code\_execution\_result"



List<[CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> content

JsonValue type = "code\_execution\_output"

String fileId

String encryptedStdout

long returnCode

String stderr



String toolUseId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class CodeExecutionToolResultBlockContent: union



class CodeExecutionToolResultError { type = "code\_execution\_tool\_result\_error"; errorCode; }

JsonValue type = "code\_execution\_tool\_result\_error"



[CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

TOO\_MANY\_REQUESTS("too\_many\_requests")

EXECUTION\_TIME\_EXCEEDED("execution\_time\_exceeded")



class CodeExecutionResultBlock { type = "code\_execution\_result"; content; returnCode; /\* 2 more \*/ }

JsonValue type = "code\_execution\_result"



List<[CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> content

JsonValue type = "code\_execution\_output"

String fileId

long returnCode

String stderr

String stdout



class EncryptedCodeExecutionResultBlock { type = "encrypted\_code\_execution\_result"; content; encryptedStdout; /\* 2 more \*/ }

Code execution result with encrypted stdout for PFC + web\_search results.

JsonValue type = "encrypted\_code\_execution\_result"



List<[CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> content

JsonValue type = "code\_execution\_output"

String fileId

String encryptedStdout

long returnCode

String stderr



class CodeExecutionToolResultBlockParam { type = "code\_execution\_tool\_result"; content; toolUseId; cacheControl; }

JsonValue type = "code\_execution\_tool\_result"



[CodeExecutionToolResultBlockParamContent](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) content

One of the following:



class CodeExecutionToolResultErrorParam { type = "code\_execution\_tool\_result\_error"; errorCode; }

JsonValue type = "code\_execution\_tool\_result\_error"



[CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

TOO\_MANY\_REQUESTS("too\_many\_requests")

EXECUTION\_TIME\_EXCEEDED("execution\_time\_exceeded")



class CodeExecutionResultBlockParam { type = "code\_execution\_result"; content; returnCode; /\* 2 more \*/ }

JsonValue type = "code\_execution\_result"



List<[CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> content

JsonValue type = "code\_execution\_output"

String fileId

long returnCode

String stderr

String stdout



class EncryptedCodeExecutionResultBlockParam { type = "encrypted\_code\_execution\_result"; content; encryptedStdout; /\* 2 more \*/ }

Code execution result with encrypted stdout for PFC + web\_search results.

JsonValue type = "encrypted\_code\_execution\_result"



List<[CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> content

JsonValue type = "code\_execution\_output"

String fileId

String encryptedStdout

long returnCode

String stderr



String toolUseId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



class CodeExecutionToolResultBlockParamContent: union



class CodeExecutionToolResultErrorParam { type = "code\_execution\_tool\_result\_error"; errorCode; }

JsonValue type = "code\_execution\_tool\_result\_error"



[CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

TOO\_MANY\_REQUESTS("too\_many\_requests")

EXECUTION\_TIME\_EXCEEDED("execution\_time\_exceeded")



class CodeExecutionResultBlockParam { type = "code\_execution\_result"; content; returnCode; /\* 2 more \*/ }

JsonValue type = "code\_execution\_result"



List<[CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> content

JsonValue type = "code\_execution\_output"

String fileId

long returnCode

String stderr

String stdout



class EncryptedCodeExecutionResultBlockParam { type = "encrypted\_code\_execution\_result"; content; encryptedStdout; /\* 2 more \*/ }

Code execution result with encrypted stdout for PFC + web\_search results.

JsonValue type = "encrypted\_code\_execution\_result"



List<[CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> content

JsonValue type = "code\_execution\_output"

String fileId

String encryptedStdout

long returnCode

String stderr



class CodeExecutionToolResultError { type = "code\_execution\_tool\_result\_error"; errorCode; }

JsonValue type = "code\_execution\_tool\_result\_error"



[CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

TOO\_MANY\_REQUESTS("too\_many\_requests")

EXECUTION\_TIME\_EXCEEDED("execution\_time\_exceeded")



enum CodeExecutionToolResultErrorCode

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

TOO\_MANY\_REQUESTS("too\_many\_requests")

EXECUTION\_TIME\_EXCEEDED("execution\_time\_exceeded")



class CodeExecutionToolResultErrorParam { type = "code\_execution\_tool\_result\_error"; errorCode; }

JsonValue type = "code\_execution\_tool\_result\_error"



[CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

TOO\_MANY\_REQUESTS("too\_many\_requests")

EXECUTION\_TIME\_EXCEEDED("execution\_time\_exceeded")



class ComputerCursorPositionConfig { deferLoading; enabled; }

`cursor_position`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

class ComputerCursorPositionInput:

Get the current (x, y) pixel coordinate of the cursor.



class ComputerCursorPositionToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

[ComputerCursorPositionInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Get the current (x, y) pixel coordinate of the cursor.

JsonValue name = "cursor\_position"

JsonValue toolsetName = "computer"



class ComputerDoubleClickConfig { deferLoading; enabled; }

`double_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerDoubleClickInput { coordinate; text; }

Double-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



Optional<List<Long>> coordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Optional<String> text

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class ComputerDoubleClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[ComputerDoubleClickInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Double-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



Optional<List<Long>> coordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Optional<String> text

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

JsonValue name = "double\_click"

JsonValue toolsetName = "computer"



class ComputerHoldKeyConfig { deferLoading; enabled; }

`hold_key`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerHoldKeyInput { duration; text; }

Hold down a key or key-combination for a specified duration. Uses the same key
syntax as `key`.



long duration

Duration to hold the key, in seconds.

maximum300

String text

The key or key-combination to hold.



class ComputerHoldKeyToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[ComputerHoldKeyInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Hold down a key or key-combination for a specified duration. Uses the same key
syntax as `key`.



long duration

Duration to hold the key, in seconds.

maximum300

String text

The key or key-combination to hold.

JsonValue name = "hold\_key"

JsonValue toolsetName = "computer"



class ComputerKeyConfig { deferLoading; enabled; }

`key`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerKeyInput { text; repeat; }

Press a key or key-combination on the keyboard. Use "+" to combine modifiers with
a key (e.g. "ctrl+s", "alt+Tab", "ctrl+shift+Escape"). Key names are
case-insensitive; common names like "Return", "Tab", "Escape", "Up", "Down",
"Left", "Right", "Home", "End", "Page\_Up", "Page\_Down", "Delete", "BackSpace" are
supported.

String text

The key or key-combination to press.



Optional<Long> repeat

Number of times to repeat the key press. Default is 1.

minimum1

maximum100



class ComputerKeyToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[ComputerKeyInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Press a key or key-combination on the keyboard. Use "+" to combine modifiers with
a key (e.g. "ctrl+s", "alt+Tab", "ctrl+shift+Escape"). Key names are
case-insensitive; common names like "Return", "Tab", "Escape", "Up", "Down",
"Left", "Right", "Home", "End", "Page\_Up", "Page\_Down", "Delete", "BackSpace" are
supported.

String text

The key or key-combination to press.



Optional<Long> repeat

Number of times to repeat the key press. Default is 1.

minimum1

maximum100

JsonValue name = "key"

JsonValue toolsetName = "computer"



class ComputerLeftClickConfig { deferLoading; enabled; }

`left_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerLeftClickDragConfig { deferLoading; enabled; }

`left_click_drag`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerLeftClickDragInput { coordinate; startCoordinate; text; }

Click and drag the cursor from `start_coordinate` to `coordinate`.



List<Long> coordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2



List<Long> startCoordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Optional<String> text

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class ComputerLeftClickDragToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[ComputerLeftClickDragInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Click and drag the cursor from `start_coordinate` to `coordinate`.



List<Long> coordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2



List<Long> startCoordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Optional<String> text

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

JsonValue name = "left\_click\_drag"

JsonValue toolsetName = "computer"



class ComputerLeftClickInput { coordinate; text; }

Click the left mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



Optional<List<Long>> coordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Optional<String> text

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class ComputerLeftClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[ComputerLeftClickInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Click the left mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



Optional<List<Long>> coordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Optional<String> text

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

JsonValue name = "left\_click"

JsonValue toolsetName = "computer"



class ComputerLeftMouseDownConfig { deferLoading; enabled; }

`left_mouse_down`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

class ComputerLeftMouseDownInput:

Press and hold the left mouse button at the current cursor position.



class ComputerLeftMouseDownToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

[ComputerLeftMouseDownInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Press and hold the left mouse button at the current cursor position.

JsonValue name = "left\_mouse\_down"

JsonValue toolsetName = "computer"



class ComputerLeftMouseUpConfig { deferLoading; enabled; }

`left_mouse_up`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

class ComputerLeftMouseUpInput:

Release the left mouse button.



class ComputerLeftMouseUpToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

[ComputerLeftMouseUpInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Release the left mouse button.

JsonValue name = "left\_mouse\_up"

JsonValue toolsetName = "computer"



class ComputerMiddleClickConfig { deferLoading; enabled; }

`middle_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerMiddleClickInput { coordinate; text; }

Click the middle mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



Optional<List<Long>> coordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Optional<String> text

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class ComputerMiddleClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[ComputerMiddleClickInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Click the middle mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



Optional<List<Long>> coordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Optional<String> text

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

JsonValue name = "middle\_click"

JsonValue toolsetName = "computer"



class ComputerMouseMoveConfig { deferLoading; enabled; }

`mouse_move`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerMouseMoveInput { coordinate; }

Move the cursor to a specified (x, y) pixel coordinate. Use this ONLY to hover
without clicking; otherwise use a click action directly.



List<Long> coordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2



class ComputerMouseMoveToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[ComputerMouseMoveInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Move the cursor to a specified (x, y) pixel coordinate. Use this ONLY to hover
without clicking; otherwise use a click action directly.



List<Long> coordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

JsonValue name = "mouse\_move"

JsonValue toolsetName = "computer"



class ComputerRightClickConfig { deferLoading; enabled; }

`right_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerRightClickInput { coordinate; text; }

Click the right mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



Optional<List<Long>> coordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Optional<String> text

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class ComputerRightClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[ComputerRightClickInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Click the right mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



Optional<List<Long>> coordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Optional<String> text

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

JsonValue name = "right\_click"

JsonValue toolsetName = "computer"



class ComputerScreenshotConfig { deferLoading; enabled; }

`screenshot`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

class ComputerScreenshotInput:

Take a screenshot of the screen.



class ComputerScreenshotToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

[ComputerScreenshotInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Take a screenshot of the screen.

JsonValue name = "screenshot"

JsonValue toolsetName = "computer"



class ComputerScrollConfig { deferLoading; enabled; }

`scroll`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



enum ComputerScrollDirection

UP("up")

DOWN("down")

LEFT("left")

RIGHT("right")



class ComputerScrollInput { scrollAmount; scrollDirection; coordinate; text; }

Scroll the screen at the specified (x, y) pixel coordinate, or the current cursor
position if `coordinate` is omitted. Do NOT use PageUp/PageDown to scroll.

long scrollAmount

Number of 'clicks' of the scroll wheel.



[ComputerScrollDirection](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) scrollDirection

One of the following:

UP("up")

DOWN("down")

LEFT("left")

RIGHT("right")



Optional<List<Long>> coordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Optional<String> text

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class ComputerScrollToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[ComputerScrollInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Scroll the screen at the specified (x, y) pixel coordinate, or the current cursor
position if `coordinate` is omitted. Do NOT use PageUp/PageDown to scroll.

long scrollAmount

Number of 'clicks' of the scroll wheel.



[ComputerScrollDirection](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) scrollDirection

One of the following:

UP("up")

DOWN("down")

LEFT("left")

RIGHT("right")



Optional<List<Long>> coordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Optional<String> text

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

JsonValue name = "scroll"

JsonValue toolsetName = "computer"



class ComputerToolUseBlock: union



class ComputerKeyToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerHoldKeyToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerTypeToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerCursorPositionToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerMouseMoveToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerLeftMouseDownToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerLeftMouseUpToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerLeftClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerLeftClickDragToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerRightClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerMiddleClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerDoubleClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerTripleClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerScrollToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerWaitToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerScreenshotToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerZoomToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerToolset20260801 { type = "computer\_toolset\_20260801"; cacheControl; configs; }

The computer toolset: a single `tools[]` entry (carrying no
`name`) that declares the computer tool family. The model is
served the family's tool with any members disabled via `configs`
removed from its schema. Every member is enabled by default, zoom
included. The single-tool options `display_number` and
`enable_zoom` are not fields of a toolset entry — it carries only
`type`, `configs`, and `cache_control`; zoom is controlled
via `configs.zoom.enabled`.

JsonValue type = "computer\_toolset\_20260801"



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<[ComputerToolsetConfigs](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> configs

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



Optional<[ComputerTypeConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> type

`type`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerCursorPositionConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cursorPosition

`cursor_position`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerDoubleClickConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> doubleClick

`double_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerHoldKeyConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> holdKey

`hold_key`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerKeyConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> key

`key`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerLeftClickConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> leftClick

`left_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerLeftClickDragConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> leftClickDrag

`left_click_drag`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerLeftMouseDownConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> leftMouseDown

`left_mouse_down`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerLeftMouseUpConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> leftMouseUp

`left_mouse_up`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerMiddleClickConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> middleClick

`middle_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerMouseMoveConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> mouseMove

`mouse_move`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerRightClickConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> rightClick

`right_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerScreenshotConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> screenshot

`screenshot`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerScrollConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> scroll

`scroll`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerTripleClickConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> tripleClick

`triple_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerWaitConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> wait

`wait`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerZoomConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> zoom

`zoom`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerToolsetConfigs { type; cursorPosition; doubleClick; /\* 14 more \*/ }

Per-member configuration for `computer_toolset_20260801`: one
optional field per member tool, keyed by the member name — the same
name the member's `tool_use` blocks carry. Every member is an
accepted key, and a member's defaults apply wherever its key is
absent. Unknown keys are rejected: the field set is this toolset
version's complete member set.



Optional<[ComputerTypeConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> type

`type`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerCursorPositionConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cursorPosition

`cursor_position`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerDoubleClickConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> doubleClick

`double_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerHoldKeyConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> holdKey

`hold_key`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerKeyConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> key

`key`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerLeftClickConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> leftClick

`left_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerLeftClickDragConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> leftClickDrag

`left_click_drag`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerLeftMouseDownConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> leftMouseDown

`left_mouse_down`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerLeftMouseUpConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> leftMouseUp

`left_mouse_up`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerMiddleClickConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> middleClick

`middle_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerMouseMoveConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> mouseMove

`mouse_move`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerRightClickConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> rightClick

`right_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerScreenshotConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> screenshot

`screenshot`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerScrollConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> scroll

`scroll`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerTripleClickConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> tripleClick

`triple_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerWaitConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> wait

`wait`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Optional<[ComputerZoomConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> zoom

`zoom`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerTripleClickConfig { deferLoading; enabled; }

`triple_click`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerTripleClickInput { coordinate; text; }

Triple-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



Optional<List<Long>> coordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Optional<String> text

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class ComputerTripleClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[ComputerTripleClickInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Triple-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



Optional<List<Long>> coordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Optional<String> text

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

JsonValue name = "triple\_click"

JsonValue toolsetName = "computer"



class ComputerTypeConfig { deferLoading; enabled; }

`type`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerTypeInput { text; }

Type a string of text on the keyboard.

String text

The text to type.



class ComputerTypeToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[ComputerTypeInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Type a string of text on the keyboard.

String text

The text to type.

JsonValue name = "type"

JsonValue toolsetName = "computer"



class ComputerWaitConfig { deferLoading; enabled; }

`wait`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerWaitInput { duration; }

Wait for a specified duration.



long duration

Duration to wait, in seconds.

maximum300



class ComputerWaitToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[ComputerWaitInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Wait for a specified duration.



long duration

Duration to wait, in seconds.

maximum300

JsonValue name = "wait"

JsonValue toolsetName = "computer"



class ComputerZoomConfig { deferLoading; enabled; }

`zoom`'s config overrides.

Optional<Boolean> deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Optional<Boolean> enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class ComputerZoomInput { region; }

Take a screenshot of a rectangular region. Region coordinates are in the
full-screenshot space (not physical display pixels). The crop is scaled up to
fill the image budget so fine details become legible.



List<Long> region

(x0, y0, x1, y1): The region to capture.

minItems4

maxItems4



class ComputerZoomToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



[ToolUseCaller](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[ComputerZoomInput](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) input

Take a screenshot of a rectangular region. Region coordinates are in the
full-screenshot space (not physical display pixels). The crop is scaled up to
fill the image budget so fine details become legible.



List<Long> region

(x0, y0, x1, y1): The region to capture.

minItems4

maxItems4

JsonValue name = "zoom"

JsonValue toolsetName = "computer"



class Container { id; expiresAt; skills; }

Information about the container used in the request (for the code execution tool)

String id

Identifier for the container used in this request



OffsetDateTime expiresAt

The time at which the container will expire.

formatdate-time



Optional<List<[ContainerSkill](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)>> skills

Skills loaded in the container



Type type

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

ANTHROPIC("anthropic")

CUSTOM("custom")



String skillId

Skill ID

minLength1

maxLength64



String version

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



class ContainerParams { id; skills; }

Container parameters with skills to be loaded.

Optional<String> id

Container id



Optional<List<[SkillParams](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)>> skills

List of skills to load in the container

maxItems20



Type type

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

ANTHROPIC("anthropic")

CUSTOM("custom")



String skillId

Skill ID

minLength1

maxLength64



Optional<String> version

Skill version or 'latest' for most recent version

minLength1

maxLength64



class ContainerSkill { type; skillId; version; }

A skill that was loaded in a container (response model).



Type type

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

ANTHROPIC("anthropic")

CUSTOM("custom")



String skillId

Skill ID

minLength1

maxLength64



String version

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



class ContainerUploadBlock { type = "container\_upload"; fileId; }

Response model for a file uploaded to the container.

JsonValue type = "container\_upload"

String fileId



class ContainerUploadBlockParam { type = "container\_upload"; fileId; cacheControl; }

A content block that represents a file to be uploaded to the container
Files uploaded via this block will be available in the container's input directory.

JsonValue type = "container\_upload"

String fileId



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



class ContentBlock: union



class TextBlock { type = "text"; citations; text; }



class ThinkingBlock { type = "thinking"; signature; thinking; }

JsonValue type = "thinking"



String signature

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

String thinking

The text of Claude's thinking process for this block.



class RedactedThinkingBlock { type = "redacted\_thinking"; data; }

JsonValue type = "redacted\_thinking"



String data

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



class ToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ServerToolUseBlock { type = "server\_tool\_use"; id; caller; /\* 2 more \*/ }



class WebSearchToolResultBlock { type = "web\_search\_tool\_result"; caller; content; toolUseId; }



class WebFetchToolResultBlock { type = "web\_fetch\_tool\_result"; caller; content; toolUseId; }



class CodeExecutionToolResultBlock { type = "code\_execution\_tool\_result"; content; toolUseId; }

JsonValue type = "code\_execution\_tool\_result"



[CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) content

One of the following:



String toolUseId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class BashCodeExecutionToolResultBlock { type = "bash\_code\_execution\_tool\_result"; content; toolUseId; }



class TextEditorCodeExecutionToolResultBlock { type = "text\_editor\_code\_execution\_tool\_result"; content; toolUseId; }



class ToolSearchToolResultBlock { type = "tool\_search\_tool\_result"; content; toolUseId; }



class ContainerUploadBlock { type = "container\_upload"; fileId; }

Response model for a file uploaded to the container.

JsonValue type = "container\_upload"

String fileId



class ContentBlockParam: union



class TextBlockParam { type = "text"; text; cacheControl; citations; }



class ImageBlockParam { type = "image"; source; cacheControl; transformations; }



class DocumentBlockParam { type = "document"; source; cacheControl; /\* 3 more \*/ }



class SearchResultBlockParam { type = "search\_result"; content; source; /\* 3 more \*/ }



class ThinkingBlockParam { type = "thinking"; signature; thinking; }

JsonValue type = "thinking"



String signature

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

String thinking

The `thinking` text of this block as returned by the API.



class RedactedThinkingBlockParam { type = "redacted\_thinking"; data; }

JsonValue type = "redacted\_thinking"

String data

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



class ToolUseBlockParam { type = "tool\_use"; id; input; /\* 4 more \*/ }



class ToolResultBlockParam { type = "tool\_result"; toolUseId; cacheControl; /\* 3 more \*/ }



class ServerToolUseBlockParam { type = "server\_tool\_use"; id; input; /\* 3 more \*/ }



class WebSearchToolResultBlockParam { type = "web\_search\_tool\_result"; content; toolUseId; /\* 2 more \*/ }



class WebFetchToolResultBlockParam { type = "web\_fetch\_tool\_result"; content; toolUseId; /\* 2 more \*/ }



class CodeExecutionToolResultBlockParam { type = "code\_execution\_tool\_result"; content; toolUseId; cacheControl; }

JsonValue type = "code\_execution\_tool\_result"



[CodeExecutionToolResultBlockParamContent](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) content

One of the following:



String toolUseId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



class BashCodeExecutionToolResultBlockParam { type = "bash\_code\_execution\_tool\_result"; content; toolUseId; cacheControl; }



class TextEditorCodeExecutionToolResultBlockParam { type = "text\_editor\_code\_execution\_tool\_result"; content; toolUseId; cacheControl; }



class ToolSearchToolResultBlockParam { type = "tool\_search\_tool\_result"; content; toolUseId; cacheControl; }



class ContainerUploadBlockParam { type = "container\_upload"; fileId; cacheControl; }

A content block that represents a file to be uploaded to the container
Files uploaded via this block will be available in the container's input directory.

JsonValue type = "container\_upload"

String fileId



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



class ContentBlockSource { type = "content"; content; }

JsonValue type = "content"



Content content

One of the following:

String



List<[ContentBlockSourceContent](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)>

One of the following:



class TextBlockParam { type = "text"; text; cacheControl; citations; }

JsonValue type = "text"



String text

minLength1



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<List<[TextCitationParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)>> citations

One of the following:



class CitationCharLocationParam { type = "char\_location"; citedText; documentIndex; /\* 3 more \*/ }

JsonValue type = "char\_location"

String citedText



long documentIndex

minimum0



Optional<String> documentTitle

minLength1

maxLength500

long endCharIndex



long startCharIndex

minimum0



class CitationPageLocationParam { type = "page\_location"; citedText; documentIndex; /\* 3 more \*/ }

JsonValue type = "page\_location"

String citedText



long documentIndex

minimum0



Optional<String> documentTitle

minLength1

maxLength500

long endPageNumber



long startPageNumber

minimum1



class CitationContentBlockLocationParam { type = "content\_block\_location"; citedText; documentIndex; /\* 3 more \*/ }

JsonValue type = "content\_block\_location"



String citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



long documentIndex

minimum0



Optional<String> documentTitle

minLength1

maxLength500



long endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



long startBlockIndex

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationWebSearchResultLocationParam { type = "web\_search\_result\_location"; citedText; encryptedIndex; /\* 2 more \*/ }

JsonValue type = "web\_search\_result\_location"

String citedText

String encryptedIndex



Optional<String> title

minLength1

maxLength512



String url

minLength1



class CitationSearchResultLocationParam { type = "search\_result\_location"; citedText; endBlockIndex; /\* 4 more \*/ }

JsonValue type = "search\_result\_location"



String citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



long endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



long searchResultIndex

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

String source



long startBlockIndex

0-based index of the first cited block in the source's `content` array.

minimum0

Optional<String> title



class ImageBlockParam { type = "image"; source; cacheControl; transformations; }

JsonValue type = "image"



Source source

One of the following:



class Base64ImageSource { type = "base64"; data; mediaType; }

JsonValue type = "base64"



String data

formatbyte



MediaType mediaType

One of the following:

IMAGE\_JPEG("image/jpeg")

IMAGE\_PNG("image/png")

IMAGE\_GIF("image/gif")

IMAGE\_WEBP("image/webp")



class UrlImageSource { type = "url"; url; }

JsonValue type = "url"

String url



class FileImageSource { type = "file"; fileId; }

JsonValue type = "file"

String fileId



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<[ImageTransformationsParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> transformations

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



Optional<OversizedImage> oversizedImage

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

DOWNSIZE("downsize")

ERROR("error")



class ContentBlockSourceContent: union



class TextBlockParam { type = "text"; text; cacheControl; citations; }

JsonValue type = "text"



String text

minLength1



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<List<[TextCitationParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)>> citations

One of the following:



class CitationCharLocationParam { type = "char\_location"; citedText; documentIndex; /\* 3 more \*/ }

JsonValue type = "char\_location"

String citedText



long documentIndex

minimum0



Optional<String> documentTitle

minLength1

maxLength500

long endCharIndex



long startCharIndex

minimum0



class CitationPageLocationParam { type = "page\_location"; citedText; documentIndex; /\* 3 more \*/ }

JsonValue type = "page\_location"

String citedText



long documentIndex

minimum0



Optional<String> documentTitle

minLength1

maxLength500

long endPageNumber



long startPageNumber

minimum1



class CitationContentBlockLocationParam { type = "content\_block\_location"; citedText; documentIndex; /\* 3 more \*/ }

JsonValue type = "content\_block\_location"



String citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



long documentIndex

minimum0



Optional<String> documentTitle

minLength1

maxLength500



long endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



long startBlockIndex

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationWebSearchResultLocationParam { type = "web\_search\_result\_location"; citedText; encryptedIndex; /\* 2 more \*/ }

JsonValue type = "web\_search\_result\_location"

String citedText

String encryptedIndex



Optional<String> title

minLength1

maxLength512



String url

minLength1



class CitationSearchResultLocationParam { type = "search\_result\_location"; citedText; endBlockIndex; /\* 4 more \*/ }

JsonValue type = "search\_result\_location"



String citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



long endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



long searchResultIndex

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

String source



long startBlockIndex

0-based index of the first cited block in the source's `content` array.

minimum0

Optional<String> title



class ImageBlockParam { type = "image"; source; cacheControl; transformations; }

JsonValue type = "image"



Source source

One of the following:



class Base64ImageSource { type = "base64"; data; mediaType; }

JsonValue type = "base64"



String data

formatbyte



MediaType mediaType

One of the following:

IMAGE\_JPEG("image/jpeg")

IMAGE\_PNG("image/png")

IMAGE\_GIF("image/gif")

IMAGE\_WEBP("image/webp")



class UrlImageSource { type = "url"; url; }

JsonValue type = "url"

String url



class FileImageSource { type = "file"; fileId; }

JsonValue type = "file"

String fileId



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<[ImageTransformationsParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> transformations

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



Optional<OversizedImage> oversizedImage

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

DOWNSIZE("downsize")

ERROR("error")



class Diagnostics { cacheMissReason; }

Request-level diagnostics: why the prompt cache could not fully reuse
the prefix of the request named by `diagnostics.previous_message_id`.



Optional<[CacheMissReason](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheMissReason

Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed.

One of the following:



class CacheMissModelChanged { type = "model\_changed"; cacheMissedInputTokens; }

A `cache_miss_reason` for a request whose `model` or `speed` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

JsonValue type = "model\_changed"

long cacheMissedInputTokens

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissSystemChanged { type = "system\_changed"; cacheMissedInputTokens; }

A `cache_miss_reason` for a request whose `system` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

JsonValue type = "system\_changed"

long cacheMissedInputTokens

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissToolsChanged { type = "tools\_changed"; cacheMissedInputTokens; }

A `cache_miss_reason` for a request whose `tools` differ from the previous request's, for example because tools were added, removed, or reordered.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

JsonValue type = "tools\_changed"

long cacheMissedInputTokens

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissMessagesChanged { type = "messages\_changed"; cacheMissedInputTokens; }

A `cache_miss_reason` for a request whose `messages` differ from the previous request's in an earlier entry, instead of only having entries appended. The `model`, `system`, and `tools` match.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

JsonValue type = "messages\_changed"

long cacheMissedInputTokens

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class CacheMissPreviousMessageNotFound { type = "previous\_message\_not\_found"; }

A `cache_miss_reason` for when the API doesn't have a stored record of the request that `diagnostics.previous_message_id` references.

This doesn't mean that this request changed.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

JsonValue type = "previous\_message\_not\_found"



class CacheMissUnavailable { type = "unavailable"; }

A `cache_miss_reason` for when the API can't give a diagnosis. The request itself was processed normally.

This includes a request whose `model`, `system`, and `tools` match the previous request's but whose other prompt-affecting parameters, such as `thinking` or `tool_choice`, differ.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.

JsonValue type = "unavailable"



class DiagnosticsParam { previousMessageId; }

Request-level diagnostics. Currently carries the previous response
id for prompt-cache divergence reporting.



Optional<String> previousMessageId

The `id` (`msg_...`) from this client's previous /v1/messages response. The server compares that request's prompt fingerprint against this one and returns `diagnostics.cache_miss_reason` when the prompt-cache prefix could not be reused. Pass `null` on the first turn to opt in without a prior message to compare.

maxLength256



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class DocumentBlock { type = "document"; citations; source; title; }

JsonValue type = "document"



Optional<[CitationsConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> citations

Citation configuration for the document

boolean enabled



Source source

One of the following:



class Base64PdfSource { type = "base64"; data; mediaType; }

JsonValue type = "base64"



String data

formatbyte

JsonValue mediaType = "application/pdf"



class PlainTextSource { type = "text"; data; mediaType; }

JsonValue type = "text"

String data

JsonValue mediaType = "text/plain"

Optional<String> title

The title of the document



class DocumentBlockParam { type = "document"; source; cacheControl; /\* 3 more \*/ }

JsonValue type = "document"



Source source

One of the following:



class Base64PdfSource { type = "base64"; data; mediaType; }

JsonValue type = "base64"



String data

formatbyte

JsonValue mediaType = "application/pdf"



class PlainTextSource { type = "text"; data; mediaType; }

JsonValue type = "text"

String data

JsonValue mediaType = "text/plain"



class ContentBlockSource { type = "content"; content; }

JsonValue type = "content"



Content content

One of the following:

String



List<[ContentBlockSourceContent](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)>

One of the following:



class TextBlockParam { type = "text"; text; cacheControl; citations; }



class ImageBlockParam { type = "image"; source; cacheControl; transformations; }



class UrlPdfSource { type = "url"; url; }

JsonValue type = "url"

String url



class FileDocumentSource { type = "file"; fileId; }

JsonValue type = "file"

String fileId



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<[CitationsConfigParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> citations

Optional<Boolean> enabled



Optional<String> context

minLength1



Optional<String> title

minLength1

maxLength500



class EncryptedCodeExecutionResultBlock { type = "encrypted\_code\_execution\_result"; content; encryptedStdout; /\* 2 more \*/ }

Code execution result with encrypted stdout for PFC + web\_search results.

JsonValue type = "encrypted\_code\_execution\_result"



List<[CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> content

JsonValue type = "code\_execution\_output"

String fileId

String encryptedStdout

long returnCode

String stderr



class EncryptedCodeExecutionResultBlockParam { type = "encrypted\_code\_execution\_result"; content; encryptedStdout; /\* 2 more \*/ }

Code execution result with encrypted stdout for PFC + web\_search results.

JsonValue type = "encrypted\_code\_execution\_result"



List<[CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> content

JsonValue type = "code\_execution\_output"

String fileId

String encryptedStdout

long returnCode

String stderr



class FileDocumentSource { type = "file"; fileId; }

JsonValue type = "file"

String fileId



class FileImageSource { type = "file"; fileId; }

JsonValue type = "file"

String fileId



class ImageBlockParam { type = "image"; source; cacheControl; transformations; }

JsonValue type = "image"



Source source

One of the following:



class Base64ImageSource { type = "base64"; data; mediaType; }

JsonValue type = "base64"



String data

formatbyte



MediaType mediaType

One of the following:

IMAGE\_JPEG("image/jpeg")

IMAGE\_PNG("image/png")

IMAGE\_GIF("image/gif")

IMAGE\_WEBP("image/webp")



class UrlImageSource { type = "url"; url; }

JsonValue type = "url"

String url



class FileImageSource { type = "file"; fileId; }

JsonValue type = "file"

String fileId



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<[ImageTransformationsParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> transformations

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



Optional<OversizedImage> oversizedImage

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

DOWNSIZE("downsize")

ERROR("error")



class ImageTransformationsParam { oversizedImage; }

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



Optional<OversizedImage> oversizedImage

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

DOWNSIZE("downsize")

ERROR("error")



class InputJsonDelta { type = "input\_json\_delta"; partialJson; }

JsonValue type = "input\_json\_delta"

String partialJson



class JsonOutputFormat { type = "json\_schema"; schema; }

JsonValue type = "json\_schema"

Schema schema

The JSON schema of the format



class MemoryTool20250818 { type = "memory\_20250818"; name; allowedCallers; /\* 4 more \*/ }

JsonValue type = "memory\_20250818"



JsonValue name = "memory"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



Optional<List<AllowedCaller>> allowedCallers

One of the following:

DIRECT("direct")

CODE\_EXECUTION\_20250825("code\_execution\_20250825")

CODE\_EXECUTION\_20260120("code\_execution\_20260120")

CODE\_EXECUTION\_20260521("code\_execution\_20260521")



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")

Optional<Boolean> deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Optional<List<InputExample>> inputExamples

Optional<Boolean> strict

When true, guarantees schema validation on tool names and inputs



class Message { type = "message"; id; container; /\* 8 more \*/ }



JsonValue type = "message"

Object type.

For Messages, this is always `"message"`.



String id

Unique object identifier.

The format and length of IDs may change over time.



Optional<[Container](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> container

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.

String id

Identifier for the container used in this request



OffsetDateTime expiresAt

The time at which the container will expire.

formatdate-time



Optional<List<[ContainerSkill](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)>> skills

Skills loaded in the container



Type type

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

ANTHROPIC("anthropic")

CUSTOM("custom")



String skillId

Skill ID

minLength1

maxLength64



String version

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



List<[ContentBlock](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> content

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

class TextBlock { type = "text"; citations; text; }



class ThinkingBlock { type = "thinking"; signature; thinking; }

JsonValue type = "thinking"



String signature

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

String thinking

The text of Claude's thinking process for this block.



class RedactedThinkingBlock { type = "redacted\_thinking"; data; }

JsonValue type = "redacted\_thinking"



String data

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



class ToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ServerToolUseBlock { type = "server\_tool\_use"; id; caller; /\* 2 more \*/ }



class WebSearchToolResultBlock { type = "web\_search\_tool\_result"; caller; content; toolUseId; }



class WebFetchToolResultBlock { type = "web\_fetch\_tool\_result"; caller; content; toolUseId; }



class CodeExecutionToolResultBlock { type = "code\_execution\_tool\_result"; content; toolUseId; }

JsonValue type = "code\_execution\_tool\_result"



[CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) content

One of the following:



String toolUseId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class BashCodeExecutionToolResultBlock { type = "bash\_code\_execution\_tool\_result"; content; toolUseId; }



class TextEditorCodeExecutionToolResultBlock { type = "text\_editor\_code\_execution\_tool\_result"; content; toolUseId; }



class ToolSearchToolResultBlock { type = "tool\_search\_tool\_result"; content; toolUseId; }



class ContainerUploadBlock { type = "container\_upload"; fileId; }

Response model for a file uploaded to the container.

JsonValue type = "container\_upload"

String fileId



Optional<[Diagnostics](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> diagnostics

Request-level diagnostics. `null` when the request did not supply `diagnostics`, or when it did and no prompt-cache divergence was detected.



Optional<[CacheMissReason](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheMissReason

Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed.

One of the following:



Model model

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



JsonValue role = "assistant"

Conversational role of the generated message.

This will always be `"assistant"`.



Optional<[RefusalStopDetails](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> stopDetails

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.

JsonValue type = "refusal"



Optional<Category> category

The policy category that triggered the refusal.

`null` when the refusal doesn't map to a named category.

One of the following:

CYBER("cyber")

The request could enable cyber harm, such as malware or exploit development. Benign cybersecurity work can also trigger this category.

BIO("bio")

The request could enable biological harm, such as dangerous lab methods. Beneficial life sciences work can also trigger this category.

FRONTIER\_LLM("frontier\_llm")

The request could assist the development of competing AI models, which is restricted under [Anthropic's commercial terms](https://www.anthropic.com/legal/commercial-terms). Benign machine learning work can also trigger this category.

REASONING\_EXTRACTION("reasoning\_extraction")

The request asks the model to reproduce its internal reasoning in the response text. To get reasoning in a structured form instead, use [adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking).

GENERAL\_HARMS("general\_harms")

The request could be related to an area that was determined as harmful. Benign work might sometimes trigger this category.



Optional<String> explanation

Human-readable explanation of the refusal.

This text is not guaranteed to be stable. `null` when no explanation is available for the category.



Optional<[StopReason](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> stopReason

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

END\_TURN("end\_turn")

MAX\_TOKENS("max\_tokens")

STOP\_SEQUENCE("stop\_sequence")

TOOL\_USE("tool\_use")

PAUSE\_TURN("pause\_turn")

REFUSAL("refusal")

MODEL\_CONTEXT\_WINDOW\_EXCEEDED("model\_context\_window\_exceeded")



Optional<String> stopSequence

Which custom stop sequence was generated, if any.

This value will be a non-null string if one of your custom stop sequences was generated.



[Usage](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) usage

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



class MessageCountTokensTool: union



class Tool { type; inputSchema; name; /\* 7 more \*/ }



class ToolBash20250124 { type = "bash\_20250124"; name; allowedCallers; /\* 4 more \*/ }



class CodeExecutionTool20250522 { type = "code\_execution\_20250522"; name; allowedCallers; /\* 3 more \*/ }



class CodeExecutionTool20250825 { type = "code\_execution\_20250825"; name; allowedCallers; /\* 3 more \*/ }



class CodeExecutionTool20260120 { type = "code\_execution\_20260120"; name; allowedCallers; /\* 3 more \*/ }

Code execution tool with REPL state persistence (daemon mode + gVisor checkpoint).



class CodeExecutionTool20260521 { type = "code\_execution\_20260521"; name; allowedCallers; /\* 3 more \*/ }

Code execution tool with REPL state persistence.



class BrowserToolset20260801 { type = "browser\_toolset\_20260801"; cacheControl; configs; }

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.

JsonValue type = "browser\_toolset\_20260801"



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<[BrowserToolsetConfigs](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> configs

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



class MemoryTool20250818 { type = "memory\_20250818"; name; allowedCallers; /\* 4 more \*/ }



class ComputerToolset20260801 { type = "computer\_toolset\_20260801"; cacheControl; configs; }

The computer toolset: a single `tools[]` entry (carrying no
`name`) that declares the computer tool family. The model is
served the family's tool with any members disabled via `configs`
removed from its schema. Every member is enabled by default, zoom
included. The single-tool options `display_number` and
`enable_zoom` are not fields of a toolset entry — it carries only
`type`, `configs`, and `cache_control`; zoom is controlled
via `configs.zoom.enabled`.

JsonValue type = "computer\_toolset\_20260801"



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<[ComputerToolsetConfigs](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> configs

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



class ToolTextEditor20250124 { type = "text\_editor\_20250124"; name; allowedCallers; /\* 4 more \*/ }



class ToolTextEditor20250429 { type = "text\_editor\_20250429"; name; allowedCallers; /\* 4 more \*/ }



class ToolTextEditor20250728 { type = "text\_editor\_20250728"; name; allowedCallers; /\* 5 more \*/ }



class WebSearchTool20250305 { type = "web\_search\_20250305"; name; allowedCallers; /\* 7 more \*/ }



class WebFetchTool20250910 { type = "web\_fetch\_20250910"; name; allowedCallers; /\* 9 more \*/ }



class WebSearchTool20260209 { type = "web\_search\_20260209"; name; allowedCallers; /\* 7 more \*/ }



class WebFetchTool20260209 { type = "web\_fetch\_20260209"; name; allowedCallers; /\* 9 more \*/ }



class WebFetchTool20260309 { type = "web\_fetch\_20260309"; name; allowedCallers; /\* 10 more \*/ }

Web fetch tool with use\_cache parameter for bypassing cached content.



class WebSearchTool20260318 { type = "web\_search\_20260318"; name; allowedCallers; /\* 8 more \*/ }



class WebFetchTool20260318 { type = "web\_fetch\_20260318"; name; allowedCallers; /\* 11 more \*/ }



class ToolSearchToolBm25\_20251119 { type; name; allowedCallers; /\* 3 more \*/ }



class ToolSearchToolRegex20251119 { type; name; allowedCallers; /\* 3 more \*/ }



class MessageCreateParamsContainer: union

Container identifier for reuse across requests.



class ContainerParams { id; skills; }

Container parameters with skills to be loaded.

Optional<String> id

Container id



Optional<List<[SkillParams](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)>> skills

List of skills to load in the container

maxItems20



Type type

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

ANTHROPIC("anthropic")

CUSTOM("custom")



String skillId

Skill ID

minLength1

maxLength64



Optional<String> version

Skill version or 'latest' for most recent version

minLength1

maxLength64

String



class MessageDeltaUsage { cacheCreationInputTokens; cacheReadInputTokens; inputTokens; /\* 3 more \*/ }



Optional<Long> cacheCreationInputTokens

The cumulative number of input tokens used to create the cache entry.

minimum0



Optional<Long> cacheReadInputTokens

The cumulative number of input tokens read from the cache.

minimum0



Optional<Long> inputTokens

The cumulative number of input tokens which were used.

minimum0

long outputTokens

The cumulative number of output tokens which were used.



Optional<[OutputTokensDetails](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> outputTokensDetails

Breakdown of output tokens by category.

`output_tokens` remains the inclusive, authoritative total used for billing.
This object provides a read-only decomposition for observability — for example,
how many of the billed output tokens were spent on internal reasoning that may
have been summarized before being returned to you.



long thinkingTokens

Number of output tokens the model generated as internal reasoning, including
the thinking-block delimiter tokens.

Reflects the raw reasoning the model produced, not the (possibly shorter)
summarized thinking text returned in the response body. Computed by
re-tokenizing the raw reasoning text, so it may differ from the model's exact
generation count by a small number of tokens. Always ≤ `output_tokens`;
`output_tokens - thinking_tokens` approximates the non-reasoning output.

minimum0



Optional<[ServerToolUsage](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> serverToolUse

The number of server tool requests.



long webFetchRequests

The number of web fetch tool requests.

minimum0



long webSearchRequests

The number of web search tool requests.

minimum0



class MessageParam { content; role; }



Content content

One of the following:

String



List<[ContentBlockParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)>

One of the following:



class TextBlockParam { type = "text"; text; cacheControl; citations; }



class ImageBlockParam { type = "image"; source; cacheControl; transformations; }



class DocumentBlockParam { type = "document"; source; cacheControl; /\* 3 more \*/ }



class SearchResultBlockParam { type = "search\_result"; content; source; /\* 3 more \*/ }



class ThinkingBlockParam { type = "thinking"; signature; thinking; }

JsonValue type = "thinking"



String signature

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

String thinking

The `thinking` text of this block as returned by the API.



class RedactedThinkingBlockParam { type = "redacted\_thinking"; data; }

JsonValue type = "redacted\_thinking"

String data

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



class ToolUseBlockParam { type = "tool\_use"; id; input; /\* 4 more \*/ }



class ToolResultBlockParam { type = "tool\_result"; toolUseId; cacheControl; /\* 3 more \*/ }



class ServerToolUseBlockParam { type = "server\_tool\_use"; id; input; /\* 3 more \*/ }



class WebSearchToolResultBlockParam { type = "web\_search\_tool\_result"; content; toolUseId; /\* 2 more \*/ }



class WebFetchToolResultBlockParam { type = "web\_fetch\_tool\_result"; content; toolUseId; /\* 2 more \*/ }



class CodeExecutionToolResultBlockParam { type = "code\_execution\_tool\_result"; content; toolUseId; cacheControl; }

JsonValue type = "code\_execution\_tool\_result"



[CodeExecutionToolResultBlockParamContent](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) content

One of the following:



String toolUseId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



class BashCodeExecutionToolResultBlockParam { type = "bash\_code\_execution\_tool\_result"; content; toolUseId; cacheControl; }



class TextEditorCodeExecutionToolResultBlockParam { type = "text\_editor\_code\_execution\_tool\_result"; content; toolUseId; cacheControl; }



class ToolSearchToolResultBlockParam { type = "tool\_search\_tool\_result"; content; toolUseId; cacheControl; }



class ContainerUploadBlockParam { type = "container\_upload"; fileId; cacheControl; }

A content block that represents a file to be uploaded to the container
Files uploaded via this block will be available in the container's input directory.

JsonValue type = "container\_upload"

String fileId



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Role role

One of the following:

USER("user")

ASSISTANT("assistant")

SYSTEM("system")



class MessageTokensCount { inputTokens; }

long inputTokens

The total number of tokens across the provided list of messages, system prompt, and tools.



class Metadata { userId; }



Optional<String> userId

An external identifier for the user who is associated with the request.

This should be a uuid, hash value, or other opaque identifier. Anthropic may use this id to help detect abuse. Do not include any identifying information such as name, email address, or phone number.

maxLength512



enum Model

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

CLAUDE\_HAIKU\_5\_5("claude-haiku-5-5")

Fastest model for high-volume, real-time tasks

CLAUDE\_SONNET\_5\_5("claude-sonnet-5-5")

Efficient model for coding and agents

CLAUDE\_FABLE\_5\_1("claude-fable-5-1")

Frontier intelligence for ambitious tasks across coding, scientific discovery, and enterprise workflows

CLAUDE\_OPUS\_5\_5("claude-opus-5-5")

Powerful intelligence for coding, knowledge work, and long-running agents

CLAUDE\_MYTHOS\_5\_1("claude-mythos-5-1")

Our most capable model for cybersecurity and biology research, available through trusted access programs

CLAUDE\_SONNET\_5("claude-sonnet-5")

Efficient model for coding and agents

CLAUDE\_FABLE\_5("claude-fable-5")

Next generation of intelligence for the hardest knowledge work and coding problems

CLAUDE\_MYTHOS\_5("claude-mythos-5")

Most capable model for cybersecurity and biology research

CLAUDE\_OPUS\_5("claude-opus-5")

Powerful intelligence for long-running agents and coding

CLAUDE\_OPUS\_4\_8("claude-opus-4-8")

Powerful intelligence for long-running agents and coding

CLAUDE\_OPUS\_4\_7("claude-opus-4-7")

Powerful intelligence for long-running agents and coding

CLAUDE\_OPUS\_4\_6("claude-opus-4-6")

Powerful intelligence for long-running agents and coding

CLAUDE\_SONNET\_4\_6("claude-sonnet-4-6")

Best combination of speed and intelligence

CLAUDE\_HAIKU\_4\_5("claude-haiku-4-5")

CLAUDE\_HAIKU\_4\_5\_20251001("claude-haiku-4-5-20251001")

CLAUDE\_OPUS\_4\_5("claude-opus-4-5")

Powerful intelligence for long-running agents and coding

CLAUDE\_OPUS\_4\_5\_20251101("claude-opus-4-5-20251101")

Powerful intelligence for long-running agents and coding



CLAUDE\_MYTHOS\_PREVIEW("claude-mythos-preview")⁠Deprecated

New class of intelligence, strongest in coding and cybersecurity

Will reach end-of-life on June 30, 2026. Please migrate to claude-mythos-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



CLAUDE\_SONNET\_4\_5("claude-sonnet-4-5")⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



CLAUDE\_SONNET\_4\_5\_20250929("claude-sonnet-4-5-20250929")⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



class OutputConfig { effort; format; }



Optional<Effort> effort

How much effort the model should put into its response. Higher effort levels may result in more thorough analysis but take longer.

Valid values are `low`, `medium`, `high`, `xhigh`, or `max`.

One of the following:

LOW("low")

MEDIUM("medium")

HIGH("high")

XHIGH("xhigh")

MAX("max")



Optional<[JsonOutputFormat](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> format

A schema to specify Claude's output format in responses. See [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)

JsonValue type = "json\_schema"

Schema schema

The JSON schema of the format



class OutputTokensDetails { thinkingTokens; }



long thinkingTokens

Number of output tokens the model generated as internal reasoning, including
the thinking-block delimiter tokens.

Reflects the raw reasoning the model produced, not the (possibly shorter)
summarized thinking text returned in the response body. Computed by
re-tokenizing the raw reasoning text, so it may differ from the model's exact
generation count by a small number of tokens. Always ≤ `output_tokens`;
`output_tokens - thinking_tokens` approximates the non-reasoning output.

minimum0



class PlainTextSource { type = "text"; data; mediaType; }

JsonValue type = "text"

String data

JsonValue mediaType = "text/plain"



class RawContentBlockDelta: union



class TextDelta { type = "text\_delta"; text; }

JsonValue type = "text\_delta"

String text



class InputJsonDelta { type = "input\_json\_delta"; partialJson; }

JsonValue type = "input\_json\_delta"

String partialJson



class CitationsDelta { type = "citations\_delta"; citation; }



class ThinkingDelta { type = "thinking\_delta"; thinking; }

JsonValue type = "thinking\_delta"

String thinking

The incremental `thinking` text for this content block. Concatenate the `thinking` values of successive `thinking_delta` events to assemble the block's full `thinking` value.



class SignatureDelta { type = "signature\_delta"; signature; }

JsonValue type = "signature\_delta"

String signature

The `signature` for this thinking block: an opaque value used to verify that the block was generated by Claude when it is passed back to the API. Delivered in a `signature_delta` event just before the block's `content_block_stop` event.



class RawContentBlockDeltaEvent { type = "content\_block\_delta"; delta; index; }

JsonValue type = "content\_block\_delta"



[RawContentBlockDelta](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) delta

One of the following:



class TextDelta { type = "text\_delta"; text; }

JsonValue type = "text\_delta"

String text



class InputJsonDelta { type = "input\_json\_delta"; partialJson; }

JsonValue type = "input\_json\_delta"

String partialJson



class CitationsDelta { type = "citations\_delta"; citation; }



class ThinkingDelta { type = "thinking\_delta"; thinking; }

JsonValue type = "thinking\_delta"

String thinking

The incremental `thinking` text for this content block. Concatenate the `thinking` values of successive `thinking_delta` events to assemble the block's full `thinking` value.



class SignatureDelta { type = "signature\_delta"; signature; }

JsonValue type = "signature\_delta"

String signature

The `signature` for this thinking block: an opaque value used to verify that the block was generated by Claude when it is passed back to the API. Delivered in a `signature_delta` event just before the block's `content_block_stop` event.

long index



class RawContentBlockStartEvent { type = "content\_block\_start"; contentBlock; index; }

JsonValue type = "content\_block\_start"



ContentBlock contentBlock

One of the following:



class TextBlock { type = "text"; citations; text; }



class ThinkingBlock { type = "thinking"; signature; thinking; }

JsonValue type = "thinking"



String signature

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

String thinking

The text of Claude's thinking process for this block.



class RedactedThinkingBlock { type = "redacted\_thinking"; data; }

JsonValue type = "redacted\_thinking"



String data

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



class ToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ServerToolUseBlock { type = "server\_tool\_use"; id; caller; /\* 2 more \*/ }



class WebSearchToolResultBlock { type = "web\_search\_tool\_result"; caller; content; toolUseId; }



class WebFetchToolResultBlock { type = "web\_fetch\_tool\_result"; caller; content; toolUseId; }



class CodeExecutionToolResultBlock { type = "code\_execution\_tool\_result"; content; toolUseId; }

JsonValue type = "code\_execution\_tool\_result"



[CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) content

One of the following:



String toolUseId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class BashCodeExecutionToolResultBlock { type = "bash\_code\_execution\_tool\_result"; content; toolUseId; }



class TextEditorCodeExecutionToolResultBlock { type = "text\_editor\_code\_execution\_tool\_result"; content; toolUseId; }



class ToolSearchToolResultBlock { type = "tool\_search\_tool\_result"; content; toolUseId; }



class ContainerUploadBlock { type = "container\_upload"; fileId; }

Response model for a file uploaded to the container.

JsonValue type = "container\_upload"

String fileId

long index



class RawContentBlockStopEvent { type = "content\_block\_stop"; index; }

JsonValue type = "content\_block\_stop"

long index



class RawMessageDeltaEvent { type = "message\_delta"; delta; usage; }

JsonValue type = "message\_delta"



Delta delta



Optional<[Container](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> container

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.

String id

Identifier for the container used in this request



OffsetDateTime expiresAt

The time at which the container will expire.

formatdate-time



Optional<List<[ContainerSkill](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)>> skills

Skills loaded in the container



Type type

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

ANTHROPIC("anthropic")

CUSTOM("custom")



String skillId

Skill ID

minLength1

maxLength64



String version

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



Optional<[RefusalStopDetails](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> stopDetails

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.

JsonValue type = "refusal"



Optional<Category> category

The policy category that triggered the refusal.

`null` when the refusal doesn't map to a named category.

One of the following:

CYBER("cyber")

The request could enable cyber harm, such as malware or exploit development. Benign cybersecurity work can also trigger this category.

BIO("bio")

The request could enable biological harm, such as dangerous lab methods. Beneficial life sciences work can also trigger this category.

FRONTIER\_LLM("frontier\_llm")

The request could assist the development of competing AI models, which is restricted under [Anthropic's commercial terms](https://www.anthropic.com/legal/commercial-terms). Benign machine learning work can also trigger this category.

REASONING\_EXTRACTION("reasoning\_extraction")

The request asks the model to reproduce its internal reasoning in the response text. To get reasoning in a structured form instead, use [adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking).

GENERAL\_HARMS("general\_harms")

The request could be related to an area that was determined as harmful. Benign work might sometimes trigger this category.



Optional<String> explanation

Human-readable explanation of the refusal.

This text is not guaranteed to be stable. `null` when no explanation is available for the category.



Optional<[StopReason](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> stopReason

One of the following:

END\_TURN("end\_turn")

MAX\_TOKENS("max\_tokens")

STOP\_SEQUENCE("stop\_sequence")

TOOL\_USE("tool\_use")

PAUSE\_TURN("pause\_turn")

REFUSAL("refusal")

MODEL\_CONTEXT\_WINDOW\_EXCEEDED("model\_context\_window\_exceeded")

Optional<String> stopSequence



[MessageDeltaUsage](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) usage

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



Optional<Long> cacheCreationInputTokens

The cumulative number of input tokens used to create the cache entry.

minimum0



Optional<Long> cacheReadInputTokens

The cumulative number of input tokens read from the cache.

minimum0



Optional<Long> inputTokens

The cumulative number of input tokens which were used.

minimum0

long outputTokens

The cumulative number of output tokens which were used.



Optional<[OutputTokensDetails](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> outputTokensDetails

Breakdown of output tokens by category.

`output_tokens` remains the inclusive, authoritative total used for billing.
This object provides a read-only decomposition for observability — for example,
how many of the billed output tokens were spent on internal reasoning that may
have been summarized before being returned to you.



long thinkingTokens

Number of output tokens the model generated as internal reasoning, including
the thinking-block delimiter tokens.

Reflects the raw reasoning the model produced, not the (possibly shorter)
summarized thinking text returned in the response body. Computed by
re-tokenizing the raw reasoning text, so it may differ from the model's exact
generation count by a small number of tokens. Always ≤ `output_tokens`;
`output_tokens - thinking_tokens` approximates the non-reasoning output.

minimum0



Optional<[ServerToolUsage](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> serverToolUse

The number of server tool requests.



long webFetchRequests

The number of web fetch tool requests.

minimum0



long webSearchRequests

The number of web search tool requests.

minimum0



class RawMessageStartEvent { type = "message\_start"; message; }

JsonValue type = "message\_start"



[Message](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) message



JsonValue type = "message"

Object type.

For Messages, this is always `"message"`.



String id

Unique object identifier.

The format and length of IDs may change over time.



Optional<[Container](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> container

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.

String id

Identifier for the container used in this request



OffsetDateTime expiresAt

The time at which the container will expire.

formatdate-time



Optional<List<[ContainerSkill](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)>> skills

Skills loaded in the container



Type type

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

ANTHROPIC("anthropic")

CUSTOM("custom")



String skillId

Skill ID

minLength1

maxLength64



String version

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



List<[ContentBlock](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> content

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

class TextBlock { type = "text"; citations; text; }



class ThinkingBlock { type = "thinking"; signature; thinking; }

JsonValue type = "thinking"



String signature

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

String thinking

The text of Claude's thinking process for this block.



class RedactedThinkingBlock { type = "redacted\_thinking"; data; }

JsonValue type = "redacted\_thinking"



String data

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



class ToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ServerToolUseBlock { type = "server\_tool\_use"; id; caller; /\* 2 more \*/ }



class WebSearchToolResultBlock { type = "web\_search\_tool\_result"; caller; content; toolUseId; }



class WebFetchToolResultBlock { type = "web\_fetch\_tool\_result"; caller; content; toolUseId; }



class CodeExecutionToolResultBlock { type = "code\_execution\_tool\_result"; content; toolUseId; }

JsonValue type = "code\_execution\_tool\_result"



[CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) content

One of the following:



String toolUseId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class BashCodeExecutionToolResultBlock { type = "bash\_code\_execution\_tool\_result"; content; toolUseId; }



class TextEditorCodeExecutionToolResultBlock { type = "text\_editor\_code\_execution\_tool\_result"; content; toolUseId; }



class ToolSearchToolResultBlock { type = "tool\_search\_tool\_result"; content; toolUseId; }



class ContainerUploadBlock { type = "container\_upload"; fileId; }

Response model for a file uploaded to the container.

JsonValue type = "container\_upload"

String fileId



Optional<[Diagnostics](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> diagnostics

Request-level diagnostics. `null` when the request did not supply `diagnostics`, or when it did and no prompt-cache divergence was detected.



Optional<[CacheMissReason](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheMissReason

Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed.

One of the following:



Model model

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



JsonValue role = "assistant"

Conversational role of the generated message.

This will always be `"assistant"`.



Optional<[RefusalStopDetails](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> stopDetails

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.

JsonValue type = "refusal"



Optional<Category> category

The policy category that triggered the refusal.

`null` when the refusal doesn't map to a named category.

One of the following:

CYBER("cyber")

The request could enable cyber harm, such as malware or exploit development. Benign cybersecurity work can also trigger this category.

BIO("bio")

The request could enable biological harm, such as dangerous lab methods. Beneficial life sciences work can also trigger this category.

FRONTIER\_LLM("frontier\_llm")

The request could assist the development of competing AI models, which is restricted under [Anthropic's commercial terms](https://www.anthropic.com/legal/commercial-terms). Benign machine learning work can also trigger this category.

REASONING\_EXTRACTION("reasoning\_extraction")

The request asks the model to reproduce its internal reasoning in the response text. To get reasoning in a structured form instead, use [adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking).

GENERAL\_HARMS("general\_harms")

The request could be related to an area that was determined as harmful. Benign work might sometimes trigger this category.



Optional<String> explanation

Human-readable explanation of the refusal.

This text is not guaranteed to be stable. `null` when no explanation is available for the category.



Optional<[StopReason](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> stopReason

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

END\_TURN("end\_turn")

MAX\_TOKENS("max\_tokens")

STOP\_SEQUENCE("stop\_sequence")

TOOL\_USE("tool\_use")

PAUSE\_TURN("pause\_turn")

REFUSAL("refusal")

MODEL\_CONTEXT\_WINDOW\_EXCEEDED("model\_context\_window\_exceeded")



Optional<String> stopSequence

Which custom stop sequence was generated, if any.

This value will be a non-null string if one of your custom stop sequences was generated.



[Usage](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) usage

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



class RawMessageStopEvent { type = "message\_stop"; }

JsonValue type = "message\_stop"



class RawMessageStreamEvent: union



class RawMessageStartEvent { type = "message\_start"; message; }

JsonValue type = "message\_start"



[Message](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) message



class RawMessageDeltaEvent { type = "message\_delta"; delta; usage; }



class RawMessageStopEvent { type = "message\_stop"; }

JsonValue type = "message\_stop"



class RawContentBlockStartEvent { type = "content\_block\_start"; contentBlock; index; }



class RawContentBlockDeltaEvent { type = "content\_block\_delta"; delta; index; }

JsonValue type = "content\_block\_delta"



[RawContentBlockDelta](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) delta

One of the following:

long index



class RawContentBlockStopEvent { type = "content\_block\_stop"; index; }

JsonValue type = "content\_block\_stop"

long index



class RedactedThinkingBlock { type = "redacted\_thinking"; data; }

JsonValue type = "redacted\_thinking"



String data

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



class RedactedThinkingBlockParam { type = "redacted\_thinking"; data; }

JsonValue type = "redacted\_thinking"

String data

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



class RefusalStopDetails { type = "refusal"; category; explanation; }

Structured information about a refusal.

JsonValue type = "refusal"



Optional<Category> category

The policy category that triggered the refusal.

`null` when the refusal doesn't map to a named category.

One of the following:

CYBER("cyber")

The request could enable cyber harm, such as malware or exploit development. Benign cybersecurity work can also trigger this category.

BIO("bio")

The request could enable biological harm, such as dangerous lab methods. Beneficial life sciences work can also trigger this category.

FRONTIER\_LLM("frontier\_llm")

The request could assist the development of competing AI models, which is restricted under [Anthropic's commercial terms](https://www.anthropic.com/legal/commercial-terms). Benign machine learning work can also trigger this category.

REASONING\_EXTRACTION("reasoning\_extraction")

The request asks the model to reproduce its internal reasoning in the response text. To get reasoning in a structured form instead, use [adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking).

GENERAL\_HARMS("general\_harms")

The request could be related to an area that was determined as harmful. Benign work might sometimes trigger this category.



Optional<String> explanation

Human-readable explanation of the refusal.

This text is not guaranteed to be stable. `null` when no explanation is available for the category.



class SearchResultBlockParam { type = "search\_result"; content; source; /\* 3 more \*/ }

JsonValue type = "search\_result"



List<[TextBlockParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> content

JsonValue type = "text"



String text

minLength1



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<List<[TextCitationParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)>> citations

One of the following:



class CitationCharLocationParam { type = "char\_location"; citedText; documentIndex; /\* 3 more \*/ }

JsonValue type = "char\_location"

String citedText



long documentIndex

minimum0



Optional<String> documentTitle

minLength1

maxLength500

long endCharIndex



long startCharIndex

minimum0



class CitationPageLocationParam { type = "page\_location"; citedText; documentIndex; /\* 3 more \*/ }

JsonValue type = "page\_location"

String citedText



long documentIndex

minimum0



Optional<String> documentTitle

minLength1

maxLength500

long endPageNumber



long startPageNumber

minimum1



class CitationContentBlockLocationParam { type = "content\_block\_location"; citedText; documentIndex; /\* 3 more \*/ }

JsonValue type = "content\_block\_location"



String citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



long documentIndex

minimum0



Optional<String> documentTitle

minLength1

maxLength500



long endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



long startBlockIndex

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationWebSearchResultLocationParam { type = "web\_search\_result\_location"; citedText; encryptedIndex; /\* 2 more \*/ }

JsonValue type = "web\_search\_result\_location"

String citedText

String encryptedIndex



Optional<String> title

minLength1

maxLength512



String url

minLength1



class CitationSearchResultLocationParam { type = "search\_result\_location"; citedText; endBlockIndex; /\* 4 more \*/ }

JsonValue type = "search\_result\_location"



String citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



long endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



long searchResultIndex

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

String source



long startBlockIndex

0-based index of the first cited block in the source's `content` array.

minimum0

Optional<String> title

String source

String title



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<[CitationsConfigParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> citations

Optional<Boolean> enabled



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolUsage { webFetchRequests; webSearchRequests; }



long webFetchRequests

The number of web fetch tool requests.

minimum0



long webSearchRequests

The number of web search tool requests.

minimum0



class ServerToolUseBlock { type = "server\_tool\_use"; id; caller; /\* 2 more \*/ }

JsonValue type = "server\_tool\_use"



String id

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Caller caller

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

Input input



Name name

One of the following:

WEB\_SEARCH("web\_search")

WEB\_FETCH("web\_fetch")

CODE\_EXECUTION("code\_execution")

BASH\_CODE\_EXECUTION("bash\_code\_execution")

TEXT\_EDITOR\_CODE\_EXECUTION("text\_editor\_code\_execution")

TOOL\_SEARCH\_TOOL\_REGEX("tool\_search\_tool\_regex")

TOOL\_SEARCH\_TOOL\_BM25("tool\_search\_tool\_bm25")



class ServerToolUseBlockParam { type = "server\_tool\_use"; id; input; /\* 3 more \*/ }

JsonValue type = "server\_tool\_use"



String id

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

Input input



Name name

One of the following:

WEB\_SEARCH("web\_search")

WEB\_FETCH("web\_fetch")

CODE\_EXECUTION("code\_execution")

BASH\_CODE\_EXECUTION("bash\_code\_execution")

TEXT\_EDITOR\_CODE\_EXECUTION("text\_editor\_code\_execution")

TOOL\_SEARCH\_TOOL\_REGEX("tool\_search\_tool\_regex")

TOOL\_SEARCH\_TOOL\_BM25("tool\_search\_tool\_bm25")



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<Caller> caller

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class SignatureDelta { type = "signature\_delta"; signature; }

JsonValue type = "signature\_delta"

String signature

The `signature` for this thinking block: an opaque value used to verify that the block was generated by Claude when it is passed back to the API. Delivered in a `signature_delta` event just before the block's `content_block_stop` event.



class SkillParams { type; skillId; version; }

Specification for a skill to be loaded in a container (request model).



Type type

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

ANTHROPIC("anthropic")

CUSTOM("custom")



String skillId

Skill ID

minLength1

maxLength64



Optional<String> version

Skill version or 'latest' for most recent version

minLength1

maxLength64



enum StopReason

END\_TURN("end\_turn")

MAX\_TOKENS("max\_tokens")

STOP\_SEQUENCE("stop\_sequence")

TOOL\_USE("tool\_use")

PAUSE\_TURN("pause\_turn")

REFUSAL("refusal")

MODEL\_CONTEXT\_WINDOW\_EXCEEDED("model\_context\_window\_exceeded")



class TextBlock { type = "text"; citations; text; }

JsonValue type = "text"



Optional<List<[TextCitation](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)>> citations

Citations supporting the text block.

The type of citation returned will depend on the type of document being cited. Citing a PDF results in `page_location`, plain text results in `char_location`, and content document results in `content_block_location`.

One of the following:



class CitationCharLocation { type = "char\_location"; citedText; documentIndex; /\* 4 more \*/ }

JsonValue type = "char\_location"

String citedText



long documentIndex

minimum0

Optional<String> documentTitle

long endCharIndex

Optional<String> fileId



long startCharIndex

minimum0



class CitationPageLocation { type = "page\_location"; citedText; documentIndex; /\* 4 more \*/ }

JsonValue type = "page\_location"

String citedText



long documentIndex

minimum0

Optional<String> documentTitle

long endPageNumber

Optional<String> fileId



long startPageNumber

minimum1



class CitationContentBlockLocation { type = "content\_block\_location"; citedText; documentIndex; /\* 4 more \*/ }

JsonValue type = "content\_block\_location"



String citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



long documentIndex

minimum0

Optional<String> documentTitle



long endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

Optional<String> fileId



long startBlockIndex

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationsWebSearchResultLocation { type = "web\_search\_result\_location"; citedText; encryptedIndex; /\* 2 more \*/ }

JsonValue type = "web\_search\_result\_location"

String citedText

String encryptedIndex



Optional<String> title

maxLength512

String url



class CitationsSearchResultLocation { type = "search\_result\_location"; citedText; endBlockIndex; /\* 4 more \*/ }

JsonValue type = "search\_result\_location"



String citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



long endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



long searchResultIndex

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

String source



long startBlockIndex

0-based index of the first cited block in the source's `content` array.

minimum0

Optional<String> title

String text



class TextBlockParam { type = "text"; text; cacheControl; citations; }

JsonValue type = "text"



String text

minLength1



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<List<[TextCitationParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)>> citations

One of the following:



class CitationCharLocationParam { type = "char\_location"; citedText; documentIndex; /\* 3 more \*/ }

JsonValue type = "char\_location"

String citedText



long documentIndex

minimum0



Optional<String> documentTitle

minLength1

maxLength500

long endCharIndex



long startCharIndex

minimum0



class CitationPageLocationParam { type = "page\_location"; citedText; documentIndex; /\* 3 more \*/ }

JsonValue type = "page\_location"

String citedText



long documentIndex

minimum0



Optional<String> documentTitle

minLength1

maxLength500

long endPageNumber



long startPageNumber

minimum1



class CitationContentBlockLocationParam { type = "content\_block\_location"; citedText; documentIndex; /\* 3 more \*/ }

JsonValue type = "content\_block\_location"



String citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



long documentIndex

minimum0



Optional<String> documentTitle

minLength1

maxLength500



long endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



long startBlockIndex

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationWebSearchResultLocationParam { type = "web\_search\_result\_location"; citedText; encryptedIndex; /\* 2 more \*/ }

JsonValue type = "web\_search\_result\_location"

String citedText

String encryptedIndex



Optional<String> title

minLength1

maxLength512



String url

minLength1



class CitationSearchResultLocationParam { type = "search\_result\_location"; citedText; endBlockIndex; /\* 4 more \*/ }

JsonValue type = "search\_result\_location"



String citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



long endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



long searchResultIndex

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

String source



long startBlockIndex

0-based index of the first cited block in the source's `content` array.

minimum0

Optional<String> title



class TextCitation: union



class CitationCharLocation { type = "char\_location"; citedText; documentIndex; /\* 4 more \*/ }

JsonValue type = "char\_location"

String citedText



long documentIndex

minimum0

Optional<String> documentTitle

long endCharIndex

Optional<String> fileId



long startCharIndex

minimum0



class CitationPageLocation { type = "page\_location"; citedText; documentIndex; /\* 4 more \*/ }

JsonValue type = "page\_location"

String citedText



long documentIndex

minimum0

Optional<String> documentTitle

long endPageNumber

Optional<String> fileId



long startPageNumber

minimum1



class CitationContentBlockLocation { type = "content\_block\_location"; citedText; documentIndex; /\* 4 more \*/ }

JsonValue type = "content\_block\_location"



String citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



long documentIndex

minimum0

Optional<String> documentTitle



long endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

Optional<String> fileId



long startBlockIndex

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationsWebSearchResultLocation { type = "web\_search\_result\_location"; citedText; encryptedIndex; /\* 2 more \*/ }

JsonValue type = "web\_search\_result\_location"

String citedText

String encryptedIndex



Optional<String> title

maxLength512

String url



class CitationsSearchResultLocation { type = "search\_result\_location"; citedText; endBlockIndex; /\* 4 more \*/ }

JsonValue type = "search\_result\_location"



String citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



long endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



long searchResultIndex

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

String source



long startBlockIndex

0-based index of the first cited block in the source's `content` array.

minimum0

Optional<String> title



class TextCitationParam: union



class CitationCharLocationParam { type = "char\_location"; citedText; documentIndex; /\* 3 more \*/ }

JsonValue type = "char\_location"

String citedText



long documentIndex

minimum0



Optional<String> documentTitle

minLength1

maxLength500

long endCharIndex



long startCharIndex

minimum0



class CitationPageLocationParam { type = "page\_location"; citedText; documentIndex; /\* 3 more \*/ }

JsonValue type = "page\_location"

String citedText



long documentIndex

minimum0



Optional<String> documentTitle

minLength1

maxLength500

long endPageNumber



long startPageNumber

minimum1



class CitationContentBlockLocationParam { type = "content\_block\_location"; citedText; documentIndex; /\* 3 more \*/ }

JsonValue type = "content\_block\_location"



String citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



long documentIndex

minimum0



Optional<String> documentTitle

minLength1

maxLength500



long endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



long startBlockIndex

0-based index of the first cited block in the source's `content` array.

minimum0



class CitationWebSearchResultLocationParam { type = "web\_search\_result\_location"; citedText; encryptedIndex; /\* 2 more \*/ }

JsonValue type = "web\_search\_result\_location"

String citedText

String encryptedIndex



Optional<String> title

minLength1

maxLength512



String url

minLength1



class CitationSearchResultLocationParam { type = "search\_result\_location"; citedText; endBlockIndex; /\* 4 more \*/ }

JsonValue type = "search\_result\_location"



String citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



long endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



long searchResultIndex

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

String source



long startBlockIndex

0-based index of the first cited block in the source's `content` array.

minimum0

Optional<String> title



class TextDelta { type = "text\_delta"; text; }

JsonValue type = "text\_delta"

String text



class TextEditorCodeExecutionCreateResultBlock { type = "text\_editor\_code\_execution\_create\_result"; isFileUpdate; }

JsonValue type = "text\_editor\_code\_execution\_create\_result"

boolean isFileUpdate



class TextEditorCodeExecutionCreateResultBlockParam { type = "text\_editor\_code\_execution\_create\_result"; isFileUpdate; }

JsonValue type = "text\_editor\_code\_execution\_create\_result"

boolean isFileUpdate



class TextEditorCodeExecutionStrReplaceResultBlock { type = "text\_editor\_code\_execution\_str\_replace\_result"; lines; newLines; /\* 3 more \*/ }

JsonValue type = "text\_editor\_code\_execution\_str\_replace\_result"

Optional<List<String>> lines

Optional<Long> newLines

Optional<Long> newStart

Optional<Long> oldLines

Optional<Long> oldStart



class TextEditorCodeExecutionStrReplaceResultBlockParam { type = "text\_editor\_code\_execution\_str\_replace\_result"; lines; newLines; /\* 3 more \*/ }

JsonValue type = "text\_editor\_code\_execution\_str\_replace\_result"

Optional<List<String>> lines

Optional<Long> newLines

Optional<Long> newStart

Optional<Long> oldLines

Optional<Long> oldStart



class TextEditorCodeExecutionToolResultBlock { type = "text\_editor\_code\_execution\_tool\_result"; content; toolUseId; }

JsonValue type = "text\_editor\_code\_execution\_tool\_result"



Content content

One of the following:



class TextEditorCodeExecutionToolResultError { type = "text\_editor\_code\_execution\_tool\_result\_error"; errorCode; errorMessage; }

JsonValue type = "text\_editor\_code\_execution\_tool\_result\_error"



[TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

TOO\_MANY\_REQUESTS("too\_many\_requests")

EXECUTION\_TIME\_EXCEEDED("execution\_time\_exceeded")

FILE\_NOT\_FOUND("file\_not\_found")

Optional<String> errorMessage



class TextEditorCodeExecutionViewResultBlock { type = "text\_editor\_code\_execution\_view\_result"; content; fileType; /\* 3 more \*/ }

JsonValue type = "text\_editor\_code\_execution\_view\_result"

String content



FileType fileType

One of the following:

TEXT("text")

IMAGE("image")

PDF("pdf")

Optional<Long> numLines

Optional<Long> startLine

Optional<Long> totalLines



class TextEditorCodeExecutionCreateResultBlock { type = "text\_editor\_code\_execution\_create\_result"; isFileUpdate; }

JsonValue type = "text\_editor\_code\_execution\_create\_result"

boolean isFileUpdate



class TextEditorCodeExecutionStrReplaceResultBlock { type = "text\_editor\_code\_execution\_str\_replace\_result"; lines; newLines; /\* 3 more \*/ }

JsonValue type = "text\_editor\_code\_execution\_str\_replace\_result"

Optional<List<String>> lines

Optional<Long> newLines

Optional<Long> newStart

Optional<Long> oldLines

Optional<Long> oldStart



String toolUseId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class TextEditorCodeExecutionToolResultBlockParam { type = "text\_editor\_code\_execution\_tool\_result"; content; toolUseId; cacheControl; }

JsonValue type = "text\_editor\_code\_execution\_tool\_result"



Content content

One of the following:



class TextEditorCodeExecutionToolResultErrorParam { type = "text\_editor\_code\_execution\_tool\_result\_error"; errorCode; errorMessage; }

JsonValue type = "text\_editor\_code\_execution\_tool\_result\_error"



[TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

TOO\_MANY\_REQUESTS("too\_many\_requests")

EXECUTION\_TIME\_EXCEEDED("execution\_time\_exceeded")

FILE\_NOT\_FOUND("file\_not\_found")

Optional<String> errorMessage



class TextEditorCodeExecutionViewResultBlockParam { type = "text\_editor\_code\_execution\_view\_result"; content; fileType; /\* 3 more \*/ }

JsonValue type = "text\_editor\_code\_execution\_view\_result"

String content



FileType fileType

One of the following:

TEXT("text")

IMAGE("image")

PDF("pdf")

Optional<Long> numLines

Optional<Long> startLine

Optional<Long> totalLines



class TextEditorCodeExecutionCreateResultBlockParam { type = "text\_editor\_code\_execution\_create\_result"; isFileUpdate; }

JsonValue type = "text\_editor\_code\_execution\_create\_result"

boolean isFileUpdate



class TextEditorCodeExecutionStrReplaceResultBlockParam { type = "text\_editor\_code\_execution\_str\_replace\_result"; lines; newLines; /\* 3 more \*/ }

JsonValue type = "text\_editor\_code\_execution\_str\_replace\_result"

Optional<List<String>> lines

Optional<Long> newLines

Optional<Long> newStart

Optional<Long> oldLines

Optional<Long> oldStart



String toolUseId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



class TextEditorCodeExecutionToolResultError { type = "text\_editor\_code\_execution\_tool\_result\_error"; errorCode; errorMessage; }

JsonValue type = "text\_editor\_code\_execution\_tool\_result\_error"



[TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

TOO\_MANY\_REQUESTS("too\_many\_requests")

EXECUTION\_TIME\_EXCEEDED("execution\_time\_exceeded")

FILE\_NOT\_FOUND("file\_not\_found")

Optional<String> errorMessage



enum TextEditorCodeExecutionToolResultErrorCode

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

TOO\_MANY\_REQUESTS("too\_many\_requests")

EXECUTION\_TIME\_EXCEEDED("execution\_time\_exceeded")

FILE\_NOT\_FOUND("file\_not\_found")



class TextEditorCodeExecutionToolResultErrorParam { type = "text\_editor\_code\_execution\_tool\_result\_error"; errorCode; errorMessage; }

JsonValue type = "text\_editor\_code\_execution\_tool\_result\_error"



[TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

TOO\_MANY\_REQUESTS("too\_many\_requests")

EXECUTION\_TIME\_EXCEEDED("execution\_time\_exceeded")

FILE\_NOT\_FOUND("file\_not\_found")

Optional<String> errorMessage



class TextEditorCodeExecutionViewResultBlock { type = "text\_editor\_code\_execution\_view\_result"; content; fileType; /\* 3 more \*/ }

JsonValue type = "text\_editor\_code\_execution\_view\_result"

String content



FileType fileType

One of the following:

TEXT("text")

IMAGE("image")

PDF("pdf")

Optional<Long> numLines

Optional<Long> startLine

Optional<Long> totalLines



class TextEditorCodeExecutionViewResultBlockParam { type = "text\_editor\_code\_execution\_view\_result"; content; fileType; /\* 3 more \*/ }

JsonValue type = "text\_editor\_code\_execution\_view\_result"

String content



FileType fileType

One of the following:

TEXT("text")

IMAGE("image")

PDF("pdf")

Optional<Long> numLines

Optional<Long> startLine

Optional<Long> totalLines



class ThinkingBlock { type = "thinking"; signature; thinking; }

JsonValue type = "thinking"



String signature

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

String thinking

The text of Claude's thinking process for this block.



class ThinkingBlockParam { type = "thinking"; signature; thinking; }

JsonValue type = "thinking"



String signature

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

String thinking

The `thinking` text of this block as returned by the API.



class ThinkingConfigAdaptive { type = "adaptive"; display; }

JsonValue type = "adaptive"



Optional<Display> display

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

SUMMARIZED("summarized")

OMITTED("omitted")



class ThinkingConfigBetweenTools { type = "between\_tools"; }

JsonValue type = "between\_tools"



class ThinkingConfigDisabled { type = "disabled"; }

JsonValue type = "disabled"



class ThinkingConfigEnabled { type = "enabled"; budgetTokens; display; }

JsonValue type = "enabled"



long budgetTokens

Determines how many tokens Claude can use for its internal reasoning process. Larger budgets can enable more thorough analysis for complex problems, improving response quality.

Must be ≥1024 and less than `max_tokens`.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

minimum1024



Optional<Display> display

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

SUMMARIZED("summarized")

OMITTED("omitted")



class ThinkingConfigParam: union

Configuration for Claude's thinking.

With `{"type": "adaptive"}`, Claude decides when and how much to think. With `{"type": "enabled"}` (manual extended thinking), you set a `budget_tokens` of at least 1,024. Thinking tokens count toward your `max_tokens` limit.

Which `type` values are accepted, and what happens when you omit `thinking`, depend on the model. See [thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) for each model's behavior.



class ThinkingConfigEnabled { type = "enabled"; budgetTokens; display; }

JsonValue type = "enabled"



long budgetTokens

Determines how many tokens Claude can use for its internal reasoning process. Larger budgets can enable more thorough analysis for complex problems, improving response quality.

Must be ≥1024 and less than `max_tokens`.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

minimum1024



Optional<Display> display

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

SUMMARIZED("summarized")

OMITTED("omitted")



class ThinkingConfigDisabled { type = "disabled"; }

JsonValue type = "disabled"



class ThinkingConfigBetweenTools { type = "between\_tools"; }

JsonValue type = "between\_tools"



class ThinkingConfigAdaptive { type = "adaptive"; display; }

JsonValue type = "adaptive"



Optional<Display> display

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

SUMMARIZED("summarized")

OMITTED("omitted")



class ThinkingDelta { type = "thinking\_delta"; thinking; }

JsonValue type = "thinking\_delta"

String thinking

The incremental `thinking` text for this content block. Concatenate the `thinking` values of successive `thinking_delta` events to assemble the block's full `thinking` value.



class Tool { type; inputSchema; name; /\* 7 more \*/ }

Optional<Type> type



InputSchema inputSchema

[JSON schema](https://json-schema.org/draft/2020-12) for this tool's input.

This defines the shape of the `input` that your tool accepts and that the model will produce.

JsonValue type = "object"

Optional<Properties> properties

Optional<List<String>> required



String name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

minLength1

maxLength128

pattern^[a-zA-Z0-9\_-]{1,128}$



Optional<List<AllowedCaller>> allowedCallers

One of the following:

DIRECT("direct")

CODE\_EXECUTION\_20250825("code\_execution\_20250825")

CODE\_EXECUTION\_20260120("code\_execution\_20260120")

CODE\_EXECUTION\_20260521("code\_execution\_20260521")



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")

Optional<Boolean> deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



Optional<String> description

Description of what this tool does.

Tool descriptions should be as detailed as possible. The more information that the model has about what the tool is and how to use it, the better it will perform. You can use natural language descriptions to reinforce important aspects of the tool input JSON schema.

Optional<Boolean> eagerInputStreaming

Enable eager input streaming for this tool. When true, tool input parameters will be streamed incrementally as they are generated, and types will be inferred on-the-fly rather than buffering the full JSON output. When false, streaming is disabled for this tool even if the fine-grained-tool-streaming beta is active. When null (default), uses the default behavior based on beta headers.

Optional<List<InputExample>> inputExamples

Optional<Boolean> strict

When true, guarantees schema validation on tool names and inputs



class ToolBash20250124 { type = "bash\_20250124"; name; allowedCallers; /\* 4 more \*/ }

JsonValue type = "bash\_20250124"



JsonValue name = "bash"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



Optional<List<AllowedCaller>> allowedCallers

One of the following:

DIRECT("direct")

CODE\_EXECUTION\_20250825("code\_execution\_20250825")

CODE\_EXECUTION\_20260120("code\_execution\_20260120")

CODE\_EXECUTION\_20260521("code\_execution\_20260521")



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")

Optional<Boolean> deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Optional<List<InputExample>> inputExamples

Optional<Boolean> strict

When true, guarantees schema validation on tool names and inputs



class ToolChoice: union

How the model should use the provided tools. The model can use a specific tool, any available tool, decide by itself, or not use tools at all.



class ToolChoiceAuto { type = "auto"; disableParallelToolUse; }

The model will automatically decide whether to use tools.

JsonValue type = "auto"



Optional<Boolean> disableParallelToolUse

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output at most one tool use.



class ToolChoiceAny { type = "any"; disableParallelToolUse; }

The model will use any available tools.

JsonValue type = "any"



Optional<Boolean> disableParallelToolUse

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



class ToolChoiceTool { type = "tool"; name; disableParallelToolUse; }

The model will use the specified tool with `tool_choice.name`.

JsonValue type = "tool"

String name

The name of the tool to use.



Optional<Boolean> disableParallelToolUse

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



class ToolChoiceNone { type = "none"; }

The model will not be allowed to use tools.

JsonValue type = "none"



class ToolChoiceAny { type = "any"; disableParallelToolUse; }

The model will use any available tools.

JsonValue type = "any"



Optional<Boolean> disableParallelToolUse

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



class ToolChoiceAuto { type = "auto"; disableParallelToolUse; }

The model will automatically decide whether to use tools.

JsonValue type = "auto"



Optional<Boolean> disableParallelToolUse

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output at most one tool use.



class ToolChoiceNone { type = "none"; }

The model will not be allowed to use tools.

JsonValue type = "none"



class ToolChoiceTool { type = "tool"; name; disableParallelToolUse; }

The model will use the specified tool with `tool_choice.name`.

JsonValue type = "tool"

String name

The name of the tool to use.



Optional<Boolean> disableParallelToolUse

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



class ToolReferenceBlock { type = "tool\_reference"; toolName; }

JsonValue type = "tool\_reference"



String toolName

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



class ToolReferenceBlockParam { type = "tool\_reference"; toolName; cacheControl; }

Tool reference block that can be included in tool\_result content.

JsonValue type = "tool\_reference"



String toolName

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



class ToolResultBlockParam { type = "tool\_result"; toolUseId; cacheControl; /\* 3 more \*/ }

JsonValue type = "tool\_result"



String toolUseId

pattern^[a-zA-Z0-9\_-]+$



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<Content> content

One of the following:

String



List<Block>

One of the following:



class TextBlockParam { type = "text"; text; cacheControl; citations; }



class ImageBlockParam { type = "image"; source; cacheControl; transformations; }



class SearchResultBlockParam { type = "search\_result"; content; source; /\* 3 more \*/ }



class DocumentBlockParam { type = "document"; source; cacheControl; /\* 3 more \*/ }



class ToolReferenceBlockParam { type = "tool\_reference"; toolName; cacheControl; }

Tool reference block that can be included in tool\_result content.

JsonValue type = "tool\_reference"



String toolName

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



class BrowserStateBlockParam { type = "browser\_state"; tabs; cacheControl; stateChanges; }

The caller's browser state after a browser toolset member call —
the full inventory of open tabs, which tab is active, and any side
effects (tabs opened, download state changes) the call produced.

At most one per `tool_result`, only on a non-error result answering a
browser toolset member `tool_use`. The server renders the
model-visible text from it; the model never sees the raw fields.

Optional<Boolean> isError



Optional<String> toolsetName

For a toolset member tool\_result, the toolset family of the paired tool\_use.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



class ToolSearchToolBm25\_20251119 { type; name; allowedCallers; /\* 3 more \*/ }



Type type

One of the following:

TOOL\_SEARCH\_TOOL\_BM25\_20251119("tool\_search\_tool\_bm25\_20251119")

TOOL\_SEARCH\_TOOL\_BM25("tool\_search\_tool\_bm25")



JsonValue name = "tool\_search\_tool\_bm25"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



Optional<List<AllowedCaller>> allowedCallers

One of the following:

DIRECT("direct")

CODE\_EXECUTION\_20250825("code\_execution\_20250825")

CODE\_EXECUTION\_20260120("code\_execution\_20260120")

CODE\_EXECUTION\_20260521("code\_execution\_20260521")



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")

Optional<Boolean> deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Optional<Boolean> strict

When true, guarantees schema validation on tool names and inputs



class ToolSearchToolRegex20251119 { type; name; allowedCallers; /\* 3 more \*/ }



Type type

One of the following:

TOOL\_SEARCH\_TOOL\_REGEX\_20251119("tool\_search\_tool\_regex\_20251119")

TOOL\_SEARCH\_TOOL\_REGEX("tool\_search\_tool\_regex")



JsonValue name = "tool\_search\_tool\_regex"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



Optional<List<AllowedCaller>> allowedCallers

One of the following:

DIRECT("direct")

CODE\_EXECUTION\_20250825("code\_execution\_20250825")

CODE\_EXECUTION\_20260120("code\_execution\_20260120")

CODE\_EXECUTION\_20260521("code\_execution\_20260521")



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")

Optional<Boolean> deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Optional<Boolean> strict

When true, guarantees schema validation on tool names and inputs



class ToolSearchToolResultBlock { type = "tool\_search\_tool\_result"; content; toolUseId; }

JsonValue type = "tool\_search\_tool\_result"



Content content

One of the following:



class ToolSearchToolResultError { type = "tool\_search\_tool\_result\_error"; errorCode; errorMessage; }

JsonValue type = "tool\_search\_tool\_result\_error"



[ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

TOO\_MANY\_REQUESTS("too\_many\_requests")

EXECUTION\_TIME\_EXCEEDED("execution\_time\_exceeded")

Optional<String> errorMessage



class ToolSearchToolSearchResultBlock { type = "tool\_search\_tool\_search\_result"; toolReferences; }

JsonValue type = "tool\_search\_tool\_search\_result"



List<[ToolReferenceBlock](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> toolReferences

JsonValue type = "tool\_reference"



String toolName

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



String toolUseId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ToolSearchToolResultBlockParam { type = "tool\_search\_tool\_result"; content; toolUseId; cacheControl; }

JsonValue type = "tool\_search\_tool\_result"



Content content

One of the following:



class ToolSearchToolResultErrorParam { type = "tool\_search\_tool\_result\_error"; errorCode; errorMessage; }

JsonValue type = "tool\_search\_tool\_result\_error"



[ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

TOO\_MANY\_REQUESTS("too\_many\_requests")

EXECUTION\_TIME\_EXCEEDED("execution\_time\_exceeded")

Optional<String> errorMessage



class ToolSearchToolSearchResultBlockParam { type = "tool\_search\_tool\_search\_result"; toolReferences; }

JsonValue type = "tool\_search\_tool\_search\_result"



List<[ToolReferenceBlockParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> toolReferences

JsonValue type = "tool\_reference"



String toolName

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



String toolUseId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



class ToolSearchToolResultError { type = "tool\_search\_tool\_result\_error"; errorCode; errorMessage; }

JsonValue type = "tool\_search\_tool\_result\_error"



[ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

TOO\_MANY\_REQUESTS("too\_many\_requests")

EXECUTION\_TIME\_EXCEEDED("execution\_time\_exceeded")

Optional<String> errorMessage



enum ToolSearchToolResultErrorCode

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

TOO\_MANY\_REQUESTS("too\_many\_requests")

EXECUTION\_TIME\_EXCEEDED("execution\_time\_exceeded")



class ToolSearchToolResultErrorParam { type = "tool\_search\_tool\_result\_error"; errorCode; errorMessage; }

JsonValue type = "tool\_search\_tool\_result\_error"



[ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

TOO\_MANY\_REQUESTS("too\_many\_requests")

EXECUTION\_TIME\_EXCEEDED("execution\_time\_exceeded")

Optional<String> errorMessage



class ToolSearchToolSearchResultBlock { type = "tool\_search\_tool\_search\_result"; toolReferences; }

JsonValue type = "tool\_search\_tool\_search\_result"



List<[ToolReferenceBlock](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> toolReferences

JsonValue type = "tool\_reference"



String toolName

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



class ToolSearchToolSearchResultBlockParam { type = "tool\_search\_tool\_search\_result"; toolReferences; }

JsonValue type = "tool\_search\_tool\_search\_result"



List<[ToolReferenceBlockParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> toolReferences

JsonValue type = "tool\_reference"



String toolName

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



class ToolTextEditor20250124 { type = "text\_editor\_20250124"; name; allowedCallers; /\* 4 more \*/ }

JsonValue type = "text\_editor\_20250124"



JsonValue name = "str\_replace\_editor"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



Optional<List<AllowedCaller>> allowedCallers

One of the following:

DIRECT("direct")

CODE\_EXECUTION\_20250825("code\_execution\_20250825")

CODE\_EXECUTION\_20260120("code\_execution\_20260120")

CODE\_EXECUTION\_20260521("code\_execution\_20260521")



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")

Optional<Boolean> deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Optional<List<InputExample>> inputExamples

Optional<Boolean> strict

When true, guarantees schema validation on tool names and inputs



class ToolTextEditor20250429 { type = "text\_editor\_20250429"; name; allowedCallers; /\* 4 more \*/ }

JsonValue type = "text\_editor\_20250429"



JsonValue name = "str\_replace\_based\_edit\_tool"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



Optional<List<AllowedCaller>> allowedCallers

One of the following:

DIRECT("direct")

CODE\_EXECUTION\_20250825("code\_execution\_20250825")

CODE\_EXECUTION\_20260120("code\_execution\_20260120")

CODE\_EXECUTION\_20260521("code\_execution\_20260521")



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")

Optional<Boolean> deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Optional<List<InputExample>> inputExamples

Optional<Boolean> strict

When true, guarantees schema validation on tool names and inputs



class ToolTextEditor20250728 { type = "text\_editor\_20250728"; name; allowedCallers; /\* 5 more \*/ }

JsonValue type = "text\_editor\_20250728"



JsonValue name = "str\_replace\_based\_edit\_tool"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



Optional<List<AllowedCaller>> allowedCallers

One of the following:

DIRECT("direct")

CODE\_EXECUTION\_20250825("code\_execution\_20250825")

CODE\_EXECUTION\_20260120("code\_execution\_20260120")

CODE\_EXECUTION\_20260521("code\_execution\_20260521")



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")

Optional<Boolean> deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Optional<List<InputExample>> inputExamples



Optional<Long> maxCharacters

Maximum number of characters to display when viewing a file. If not specified, defaults to displaying the full file.

minimum1

Optional<Boolean> strict

When true, guarantees schema validation on tool names and inputs



class ToolUnion: union



class Tool { type; inputSchema; name; /\* 7 more \*/ }



class ToolBash20250124 { type = "bash\_20250124"; name; allowedCallers; /\* 4 more \*/ }



class CodeExecutionTool20250522 { type = "code\_execution\_20250522"; name; allowedCallers; /\* 3 more \*/ }



class CodeExecutionTool20250825 { type = "code\_execution\_20250825"; name; allowedCallers; /\* 3 more \*/ }



class CodeExecutionTool20260120 { type = "code\_execution\_20260120"; name; allowedCallers; /\* 3 more \*/ }

Code execution tool with REPL state persistence (daemon mode + gVisor checkpoint).



class CodeExecutionTool20260521 { type = "code\_execution\_20260521"; name; allowedCallers; /\* 3 more \*/ }

Code execution tool with REPL state persistence.



class BrowserToolset20260801 { type = "browser\_toolset\_20260801"; cacheControl; configs; }

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.

JsonValue type = "browser\_toolset\_20260801"



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<[BrowserToolsetConfigs](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> configs

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



class MemoryTool20250818 { type = "memory\_20250818"; name; allowedCallers; /\* 4 more \*/ }



class ComputerToolset20260801 { type = "computer\_toolset\_20260801"; cacheControl; configs; }

The computer toolset: a single `tools[]` entry (carrying no
`name`) that declares the computer tool family. The model is
served the family's tool with any members disabled via `configs`
removed from its schema. Every member is enabled by default, zoom
included. The single-tool options `display_number` and
`enable_zoom` are not fields of a toolset entry — it carries only
`type`, `configs`, and `cache_control`; zoom is controlled
via `configs.zoom.enabled`.

JsonValue type = "computer\_toolset\_20260801"



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<[ComputerToolsetConfigs](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> configs

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



class ToolTextEditor20250124 { type = "text\_editor\_20250124"; name; allowedCallers; /\* 4 more \*/ }



class ToolTextEditor20250429 { type = "text\_editor\_20250429"; name; allowedCallers; /\* 4 more \*/ }



class ToolTextEditor20250728 { type = "text\_editor\_20250728"; name; allowedCallers; /\* 5 more \*/ }



class WebSearchTool20250305 { type = "web\_search\_20250305"; name; allowedCallers; /\* 7 more \*/ }



class WebFetchTool20250910 { type = "web\_fetch\_20250910"; name; allowedCallers; /\* 9 more \*/ }



class WebSearchTool20260209 { type = "web\_search\_20260209"; name; allowedCallers; /\* 7 more \*/ }



class WebFetchTool20260209 { type = "web\_fetch\_20260209"; name; allowedCallers; /\* 9 more \*/ }



class WebFetchTool20260309 { type = "web\_fetch\_20260309"; name; allowedCallers; /\* 10 more \*/ }

Web fetch tool with use\_cache parameter for bypassing cached content.



class WebSearchTool20260318 { type = "web\_search\_20260318"; name; allowedCallers; /\* 8 more \*/ }



class WebFetchTool20260318 { type = "web\_fetch\_20260318"; name; allowedCallers; /\* 11 more \*/ }



class ToolSearchToolBm25\_20251119 { type; name; allowedCallers; /\* 3 more \*/ }



class ToolSearchToolRegex20251119 { type; name; allowedCallers; /\* 3 more \*/ }



class ToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



Caller caller

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

Input input



String name

minLength1



Optional<String> toolsetName

For a toolset member tool\_use, the toolset family.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



class ToolUseBlockParam { type = "tool\_use"; id; input; /\* 4 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$

Input input



String name

minLength1

maxLength200



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<Caller> caller

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Optional<String> toolsetName

For a toolset member tool\_use, the toolset family this member belongs to.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



class ToolUseCaller: union

Which party invoked the tool call: the model directly, or a server tool on its behalf.



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ToolsetToolUseBlock: union



class BrowserToolUseBlock: union



class BrowserNavigateToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserListTabsToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserNewTabToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserSwitchTabToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserCloseTabToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserReadPageToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserGetPageTextToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserReadConsoleToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserReadNetworkToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserFindToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserFormInputToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserFileUploadToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserScrollToToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserScreenshotToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserZoomToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserLeftClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserRightClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserMiddleClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserDoubleClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserTripleClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserHoverToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserLeftClickDragToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserLeftMouseDownToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserLeftMouseUpToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserMouseMoveToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserScrollToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserTypeToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserKeyToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserHoldKeyToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserWaitToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class BrowserJavascriptExecToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerToolUseBlock: union



class ComputerKeyToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerHoldKeyToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerTypeToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerCursorPositionToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerMouseMoveToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerLeftMouseDownToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerLeftMouseUpToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerLeftClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerLeftClickDragToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerRightClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerMiddleClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerDoubleClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerTripleClickToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerScrollToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerWaitToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerScreenshotToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ComputerZoomToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }



class ToolUseBlock { type = "tool\_use"; id; caller; /\* 3 more \*/ }

JsonValue type = "tool\_use"



String id

pattern^[a-zA-Z0-9\_-]+$



Caller caller

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

Input input



String name

minLength1



Optional<String> toolsetName

For a toolset member tool\_use, the toolset family.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



class UrlImageSource { type = "url"; url; }

JsonValue type = "url"

String url



class UrlPdfSource { type = "url"; url; }

JsonValue type = "url"

String url



class Usage { cacheCreation; cacheCreationInputTokens; cacheReadInputTokens; /\* 7 more \*/ }



Optional<[CacheCreation](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheCreation

Breakdown of cached tokens by TTL



long ephemeral1hInputTokens

The number of input tokens used to create the 1 hour cache entry.

minimum0



long ephemeral5mInputTokens

The number of input tokens used to create the 5 minute cache entry.

minimum0



Optional<Long> cacheCreationInputTokens

The number of input tokens used to create the cache entry.

minimum0



Optional<Long> cacheReadInputTokens

The number of input tokens read from the cache.

minimum0

Optional<String> inferenceGeo

The geographic region where inference was performed for this request.



long inputTokens

The number of input tokens which were used.

minimum0



long outputTokens

The number of output tokens which were used.

minimum0



Optional<[OutputTokensDetails](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> outputTokensDetails

Breakdown of output tokens by category.

`output_tokens` remains the inclusive, authoritative total used for billing.
This object provides a read-only decomposition for observability — for example,
how many of the billed output tokens were spent on internal reasoning that may
have been summarized before being returned to you.



long thinkingTokens

Number of output tokens the model generated as internal reasoning, including
the thinking-block delimiter tokens.

Reflects the raw reasoning the model produced, not the (possibly shorter)
summarized thinking text returned in the response body. Computed by
re-tokenizing the raw reasoning text, so it may differ from the model's exact
generation count by a small number of tokens. Always ≤ `output_tokens`;
`output_tokens - thinking_tokens` approximates the non-reasoning output.

minimum0



Optional<[ServerToolUsage](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> serverToolUse

The number of server tool requests.



long webFetchRequests

The number of web fetch tool requests.

minimum0



long webSearchRequests

The number of web search tool requests.

minimum0



Optional<ServiceTier> serviceTier

If the request used the priority, standard, or batch tier.

One of the following:

STANDARD("standard")

PRIORITY("priority")

BATCH("batch")



Optional<Speed> speed

The inference speed mode used for this request.

One of the following:

STANDARD("standard")

FAST("fast")



class UserLocation { type = "approximate"; city; country; /\* 2 more \*/ }

JsonValue type = "approximate"



Optional<String> city

The city of the user.

minLength1

maxLength255



Optional<String> country

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



Optional<String> region

The region of the user.

minLength1

maxLength255



Optional<String> timezone

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



class WebFetchBlock { type = "web\_fetch\_result"; content; retrievedAt; url; }

JsonValue type = "web\_fetch\_result"



[DocumentBlock](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) content

JsonValue type = "document"



Optional<[CitationsConfig](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> citations

Citation configuration for the document

boolean enabled



Source source

One of the following:



class Base64PdfSource { type = "base64"; data; mediaType; }

JsonValue type = "base64"



String data

formatbyte

JsonValue mediaType = "application/pdf"



class PlainTextSource { type = "text"; data; mediaType; }

JsonValue type = "text"

String data

JsonValue mediaType = "text/plain"

Optional<String> title

The title of the document

Optional<String> retrievedAt

ISO 8601 timestamp when the content was retrieved

String url

Fetched content URL



class WebFetchBlockParam { type = "web\_fetch\_result"; content; url; retrievedAt; }

JsonValue type = "web\_fetch\_result"



[DocumentBlockParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) content

JsonValue type = "document"



Source source

One of the following:



class Base64PdfSource { type = "base64"; data; mediaType; }

JsonValue type = "base64"



String data

formatbyte

JsonValue mediaType = "application/pdf"



class PlainTextSource { type = "text"; data; mediaType; }

JsonValue type = "text"

String data

JsonValue mediaType = "text/plain"



class ContentBlockSource { type = "content"; content; }

JsonValue type = "content"



Content content

One of the following:

String



List<[ContentBlockSourceContent](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)>

One of the following:



class TextBlockParam { type = "text"; text; cacheControl; citations; }



class ImageBlockParam { type = "image"; source; cacheControl; transformations; }



class UrlPdfSource { type = "url"; url; }

JsonValue type = "url"

String url



class FileDocumentSource { type = "file"; fileId; }

JsonValue type = "file"

String fileId



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<[CitationsConfigParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> citations

Optional<Boolean> enabled



Optional<String> context

minLength1



Optional<String> title

minLength1

maxLength500

String url

Fetched content URL

Optional<String> retrievedAt

ISO 8601 timestamp when the content was retrieved



class WebFetchTool20250910 { type = "web\_fetch\_20250910"; name; allowedCallers; /\* 9 more \*/ }

JsonValue type = "web\_fetch\_20250910"



JsonValue name = "web\_fetch"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



Optional<List<AllowedCaller>> allowedCallers

One of the following:

DIRECT("direct")

CODE\_EXECUTION\_20250825("code\_execution\_20250825")

CODE\_EXECUTION\_20260120("code\_execution\_20260120")

CODE\_EXECUTION\_20260521("code\_execution\_20260521")

Optional<List<String>> allowedDomains

List of domains to allow fetching from

Optional<List<String>> blockedDomains

List of domains to block fetching from



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<[CitationsConfigParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> citations

Citations configuration for fetched documents. Citations are disabled by default.

Optional<Boolean> enabled

Optional<Boolean> deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



Optional<Long> maxContentTokens

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



Optional<Long> maxUses

Maximum number of times the tool can be used in the API request.

minimum1

Optional<Boolean> strict

When true, guarantees schema validation on tool names and inputs



Optional<[WebFetchUrlSources](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> urlSources

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.



class WebFetchTool20260209 { type = "web\_fetch\_20260209"; name; allowedCallers; /\* 9 more \*/ }

JsonValue type = "web\_fetch\_20260209"



JsonValue name = "web\_fetch"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



Optional<List<AllowedCaller>> allowedCallers

One of the following:

DIRECT("direct")

CODE\_EXECUTION\_20250825("code\_execution\_20250825")

CODE\_EXECUTION\_20260120("code\_execution\_20260120")

CODE\_EXECUTION\_20260521("code\_execution\_20260521")

Optional<List<String>> allowedDomains

List of domains to allow fetching from

Optional<List<String>> blockedDomains

List of domains to block fetching from



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<[CitationsConfigParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> citations

Citations configuration for fetched documents. Citations are disabled by default.

Optional<Boolean> enabled

Optional<Boolean> deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



Optional<Long> maxContentTokens

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



Optional<Long> maxUses

Maximum number of times the tool can be used in the API request.

minimum1

Optional<Boolean> strict

When true, guarantees schema validation on tool names and inputs



Optional<[WebFetchUrlSources](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> urlSources

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.



class WebFetchTool20260309 { type = "web\_fetch\_20260309"; name; allowedCallers; /\* 10 more \*/ }

Web fetch tool with use\_cache parameter for bypassing cached content.

JsonValue type = "web\_fetch\_20260309"



JsonValue name = "web\_fetch"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



Optional<List<AllowedCaller>> allowedCallers

One of the following:

DIRECT("direct")

CODE\_EXECUTION\_20250825("code\_execution\_20250825")

CODE\_EXECUTION\_20260120("code\_execution\_20260120")

CODE\_EXECUTION\_20260521("code\_execution\_20260521")

Optional<List<String>> allowedDomains

List of domains to allow fetching from

Optional<List<String>> blockedDomains

List of domains to block fetching from



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<[CitationsConfigParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> citations

Citations configuration for fetched documents. Citations are disabled by default.

Optional<Boolean> enabled

Optional<Boolean> deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



Optional<Long> maxContentTokens

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



Optional<Long> maxUses

Maximum number of times the tool can be used in the API request.

minimum1

Optional<Boolean> strict

When true, guarantees schema validation on tool names and inputs



Optional<[WebFetchUrlSources](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> urlSources

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.

Optional<Boolean> useCache

Whether to use cached content. Set to false to bypass the cache and fetch fresh content. Only set to false when the user explicitly requests fresh content or when fetching rapidly-changing sources.



class WebFetchTool20260318 { type = "web\_fetch\_20260318"; name; allowedCallers; /\* 11 more \*/ }

JsonValue type = "web\_fetch\_20260318"



JsonValue name = "web\_fetch"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



Optional<List<AllowedCaller>> allowedCallers

One of the following:

DIRECT("direct")

CODE\_EXECUTION\_20250825("code\_execution\_20250825")

CODE\_EXECUTION\_20260120("code\_execution\_20260120")

CODE\_EXECUTION\_20260521("code\_execution\_20260521")

Optional<List<String>> allowedDomains

List of domains to allow fetching from

Optional<List<String>> blockedDomains

List of domains to block fetching from



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<[CitationsConfigParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> citations

Citations configuration for fetched documents. Citations are disabled by default.

Optional<Boolean> enabled

Optional<Boolean> deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



Optional<Long> maxContentTokens

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



Optional<Long> maxUses

Maximum number of times the tool can be used in the API request.

minimum1



Optional<ResponseInclusion> responseInclusion

How this tool's result blocks appear in the API response when the result was consumed by a completed code\_execution call in the same turn. 'full' returns the complete content (default). 'excluded' drops the nested server\_tool\_use and result block pair entirely. Results from direct calls, or from code\_execution calls that paused before completing, are always returned in full so they can be sent back on the next turn.

One of the following:

FULL("full")

EXCLUDED("excluded")

Optional<Boolean> strict

When true, guarantees schema validation on tool names and inputs



Optional<[WebFetchUrlSources](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> urlSources

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.

Optional<Boolean> useCache

Whether to use cached content. Set to false to bypass the cache and fetch fresh content. Only set to false when the user explicitly requests fresh content or when fetching rapidly-changing sources.



class WebFetchToolResultBlock { type = "web\_fetch\_tool\_result"; caller; content; toolUseId; }

JsonValue type = "web\_fetch\_tool\_result"



Caller caller

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Content content

One of the following:



class WebFetchToolResultErrorBlock { type = "web\_fetch\_tool\_result\_error"; errorCode; }

JsonValue type = "web\_fetch\_tool\_result\_error"



[WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

URL\_TOO\_LONG("url\_too\_long")

URL\_NOT\_ALLOWED("url\_not\_allowed")

URL\_NOT\_IN\_PRIOR\_CONTEXT("url\_not\_in\_prior\_context")

URL\_NOT\_ACCESSIBLE("url\_not\_accessible")

UNSUPPORTED\_CONTENT\_TYPE("unsupported\_content\_type")

TOO\_MANY\_REQUESTS("too\_many\_requests")

MAX\_USES\_EXCEEDED("max\_uses\_exceeded")

UNAVAILABLE("unavailable")

CONTENT\_TOO\_LARGE("content\_too\_large")



class WebFetchBlock { type = "web\_fetch\_result"; content; retrievedAt; url; }

JsonValue type = "web\_fetch\_result"



[DocumentBlock](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) content

Optional<String> retrievedAt

ISO 8601 timestamp when the content was retrieved

String url

Fetched content URL



String toolUseId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class WebFetchToolResultBlockParam { type = "web\_fetch\_tool\_result"; content; toolUseId; /\* 2 more \*/ }

JsonValue type = "web\_fetch\_tool\_result"



Content content

One of the following:



class WebFetchToolResultErrorBlockParam { type = "web\_fetch\_tool\_result\_error"; errorCode; }

JsonValue type = "web\_fetch\_tool\_result\_error"



[WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

URL\_TOO\_LONG("url\_too\_long")

URL\_NOT\_ALLOWED("url\_not\_allowed")

URL\_NOT\_IN\_PRIOR\_CONTEXT("url\_not\_in\_prior\_context")

URL\_NOT\_ACCESSIBLE("url\_not\_accessible")

UNSUPPORTED\_CONTENT\_TYPE("unsupported\_content\_type")

TOO\_MANY\_REQUESTS("too\_many\_requests")

MAX\_USES\_EXCEEDED("max\_uses\_exceeded")

UNAVAILABLE("unavailable")

CONTENT\_TOO\_LARGE("content\_too\_large")



class WebFetchBlockParam { type = "web\_fetch\_result"; content; url; retrievedAt; }

JsonValue type = "web\_fetch\_result"



[DocumentBlockParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) content

String url

Fetched content URL

Optional<String> retrievedAt

ISO 8601 timestamp when the content was retrieved



String toolUseId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<Caller> caller

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class WebFetchToolResultErrorBlock { type = "web\_fetch\_tool\_result\_error"; errorCode; }

JsonValue type = "web\_fetch\_tool\_result\_error"



[WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

URL\_TOO\_LONG("url\_too\_long")

URL\_NOT\_ALLOWED("url\_not\_allowed")

URL\_NOT\_IN\_PRIOR\_CONTEXT("url\_not\_in\_prior\_context")

URL\_NOT\_ACCESSIBLE("url\_not\_accessible")

UNSUPPORTED\_CONTENT\_TYPE("unsupported\_content\_type")

TOO\_MANY\_REQUESTS("too\_many\_requests")

MAX\_USES\_EXCEEDED("max\_uses\_exceeded")

UNAVAILABLE("unavailable")

CONTENT\_TOO\_LARGE("content\_too\_large")



class WebFetchToolResultErrorBlockParam { type = "web\_fetch\_tool\_result\_error"; errorCode; }

JsonValue type = "web\_fetch\_tool\_result\_error"



[WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

URL\_TOO\_LONG("url\_too\_long")

URL\_NOT\_ALLOWED("url\_not\_allowed")

URL\_NOT\_IN\_PRIOR\_CONTEXT("url\_not\_in\_prior\_context")

URL\_NOT\_ACCESSIBLE("url\_not\_accessible")

UNSUPPORTED\_CONTENT\_TYPE("unsupported\_content\_type")

TOO\_MANY\_REQUESTS("too\_many\_requests")

MAX\_USES\_EXCEEDED("max\_uses\_exceeded")

UNAVAILABLE("unavailable")

CONTENT\_TOO\_LARGE("content\_too\_large")



enum WebFetchToolResultErrorCode

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

URL\_TOO\_LONG("url\_too\_long")

URL\_NOT\_ALLOWED("url\_not\_allowed")

URL\_NOT\_IN\_PRIOR\_CONTEXT("url\_not\_in\_prior\_context")

URL\_NOT\_ACCESSIBLE("url\_not\_accessible")

UNSUPPORTED\_CONTENT\_TYPE("unsupported\_content\_type")

TOO\_MANY\_REQUESTS("too\_many\_requests")

MAX\_USES\_EXCEEDED("max\_uses\_exceeded")

UNAVAILABLE("unavailable")

CONTENT\_TOO\_LARGE("content\_too\_large")



class WebFetchUrlSourceAll { type = "all"; }

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

JsonValue type = "all"



class WebFetchUrlSourceExcept { type = "except"; tools; }

The tool filter variant under which every result but the named
tools' contributes.

JsonValue type = "except"



List<[WebFetchUrlSourceToolReference](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> tools

JsonValue type = "tool\_reference"

String name



class WebFetchUrlSourceNone { type = "none"; }

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

JsonValue type = "none"



class WebFetchUrlSourceOnly { type = "only"; tools; }

The tool filter variant under which only the named tools' results
contribute.

JsonValue type = "only"



List<[WebFetchUrlSourceToolReference](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> tools

JsonValue type = "tool\_reference"

String name



class WebFetchUrlSourceToolReference { type = "tool\_reference"; name; }

One entry of a tool filter's `tools`: it must name a tool declared
in this request's `tools[]`.

JsonValue type = "tool\_reference"

String name



class WebFetchUrlSources { clientToolResults; serverToolResults; userInput; }

Which sources contribute to the set of URLs web fetch may fetch.

Each key is a tagged variant: `user_input` is `all` or `none`; the
two tool filters are `all`, `none`, `only` (only the named tools'
results) or `except` (every result but the named tools'). A named tool
must be declared in this request's `tools[]`.



Optional<ClientToolResults> clientToolResults

Which client tools' results contribute fetchable URLs: "all", "none", or an only or except list of client tool names from tools[].

One of the following:



class WebFetchUrlSourceAll { type = "all"; }

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

JsonValue type = "all"



class WebFetchUrlSourceNone { type = "none"; }

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

JsonValue type = "none"



class WebFetchUrlSourceOnly { type = "only"; tools; }

The tool filter variant under which only the named tools' results
contribute.

JsonValue type = "only"



List<[WebFetchUrlSourceToolReference](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> tools

JsonValue type = "tool\_reference"

String name



class WebFetchUrlSourceExcept { type = "except"; tools; }

The tool filter variant under which every result but the named
tools' contributes.

JsonValue type = "except"



List<[WebFetchUrlSourceToolReference](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> tools

JsonValue type = "tool\_reference"

String name



Optional<ServerToolResults> serverToolResults

Which server tools' results contribute fetchable URLs: "all", "none", or an only or except list of server tool names from tools[]; only web\_search and web\_fetch results ever contribute.

One of the following:



class WebFetchUrlSourceAll { type = "all"; }

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

JsonValue type = "all"



class WebFetchUrlSourceNone { type = "none"; }

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

JsonValue type = "none"



class WebFetchUrlSourceOnly { type = "only"; tools; }

The tool filter variant under which only the named tools' results
contribute.

JsonValue type = "only"



List<[WebFetchUrlSourceToolReference](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> tools

JsonValue type = "tool\_reference"

String name



class WebFetchUrlSourceExcept { type = "except"; tools; }

The tool filter variant under which every result but the named
tools' contributes.

JsonValue type = "except"



List<[WebFetchUrlSourceToolReference](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> tools

JsonValue type = "tool\_reference"

String name



Optional<UserInput> userInput

Whether URLs in user messages are fetchable: "all" or "none".

One of the following:



class WebFetchUrlSourceAll { type = "all"; }

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

JsonValue type = "all"



class WebFetchUrlSourceNone { type = "none"; }

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

JsonValue type = "none"



class WebSearchResultBlock { type = "web\_search\_result"; encryptedContent; pageAge; /\* 2 more \*/ }

JsonValue type = "web\_search\_result"

String encryptedContent

Optional<String> pageAge

String title

String url



class WebSearchResultBlockParam { type = "web\_search\_result"; encryptedContent; title; /\* 2 more \*/ }

JsonValue type = "web\_search\_result"

String encryptedContent

String title

String url

Optional<String> pageAge



class WebSearchTool20250305 { type = "web\_search\_20250305"; name; allowedCallers; /\* 7 more \*/ }

JsonValue type = "web\_search\_20250305"



JsonValue name = "web\_search"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



Optional<List<AllowedCaller>> allowedCallers

One of the following:

DIRECT("direct")

CODE\_EXECUTION\_20250825("code\_execution\_20250825")

CODE\_EXECUTION\_20260120("code\_execution\_20260120")

CODE\_EXECUTION\_20260521("code\_execution\_20260521")

Optional<List<String>> allowedDomains

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

Optional<List<String>> blockedDomains

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")

Optional<Boolean> deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



Optional<Long> maxUses

Maximum number of times the tool can be used in the API request.

minimum1

Optional<Boolean> strict

When true, guarantees schema validation on tool names and inputs



Optional<[UserLocation](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> userLocation

Parameters for the user's location. Used to provide more relevant search results.

JsonValue type = "approximate"



Optional<String> city

The city of the user.

minLength1

maxLength255



Optional<String> country

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



Optional<String> region

The region of the user.

minLength1

maxLength255



Optional<String> timezone

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



class WebSearchTool20260209 { type = "web\_search\_20260209"; name; allowedCallers; /\* 7 more \*/ }

JsonValue type = "web\_search\_20260209"



JsonValue name = "web\_search"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



Optional<List<AllowedCaller>> allowedCallers

One of the following:

DIRECT("direct")

CODE\_EXECUTION\_20250825("code\_execution\_20250825")

CODE\_EXECUTION\_20260120("code\_execution\_20260120")

CODE\_EXECUTION\_20260521("code\_execution\_20260521")

Optional<List<String>> allowedDomains

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

Optional<List<String>> blockedDomains

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")

Optional<Boolean> deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



Optional<Long> maxUses

Maximum number of times the tool can be used in the API request.

minimum1

Optional<Boolean> strict

When true, guarantees schema validation on tool names and inputs



Optional<[UserLocation](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> userLocation

Parameters for the user's location. Used to provide more relevant search results.

JsonValue type = "approximate"



Optional<String> city

The city of the user.

minLength1

maxLength255



Optional<String> country

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



Optional<String> region

The region of the user.

minLength1

maxLength255



Optional<String> timezone

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



class WebSearchTool20260318 { type = "web\_search\_20260318"; name; allowedCallers; /\* 8 more \*/ }

JsonValue type = "web\_search\_20260318"



JsonValue name = "web\_search"

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



Optional<List<AllowedCaller>> allowedCallers

One of the following:

DIRECT("direct")

CODE\_EXECUTION\_20250825("code\_execution\_20250825")

CODE\_EXECUTION\_20260120("code\_execution\_20260120")

CODE\_EXECUTION\_20260521("code\_execution\_20260521")

Optional<List<String>> allowedDomains

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

Optional<List<String>> blockedDomains

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")

Optional<Boolean> deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



Optional<Long> maxUses

Maximum number of times the tool can be used in the API request.

minimum1



Optional<ResponseInclusion> responseInclusion

How this tool's result blocks appear in the API response when the result was consumed by a completed code\_execution call in the same turn. 'full' returns the complete content (default). 'excluded' drops the nested server\_tool\_use and result block pair entirely. Results from direct calls, or from code\_execution calls that paused before completing, are always returned in full so they can be sent back on the next turn.

One of the following:

FULL("full")

EXCLUDED("excluded")

Optional<Boolean> strict

When true, guarantees schema validation on tool names and inputs



Optional<[UserLocation](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> userLocation

Parameters for the user's location. Used to provide more relevant search results.

JsonValue type = "approximate"



Optional<String> city

The city of the user.

minLength1

maxLength255



Optional<String> country

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



Optional<String> region

The region of the user.

minLength1

maxLength255



Optional<String> timezone

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



class WebSearchToolRequestError { type = "web\_search\_tool\_result\_error"; errorCode; }

JsonValue type = "web\_search\_tool\_result\_error"



[WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

MAX\_USES\_EXCEEDED("max\_uses\_exceeded")

TOO\_MANY\_REQUESTS("too\_many\_requests")

QUERY\_TOO\_LONG("query\_too\_long")

REQUEST\_TOO\_LARGE("request\_too\_large")



class WebSearchToolResultBlock { type = "web\_search\_tool\_result"; caller; content; toolUseId; }

JsonValue type = "web\_search\_tool\_result"



Caller caller

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



[WebSearchToolResultBlockContent](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) content

One of the following:



String toolUseId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class WebSearchToolResultBlockContent: union



class WebSearchToolResultError { type = "web\_search\_tool\_result\_error"; errorCode; }

JsonValue type = "web\_search\_tool\_result\_error"



[WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

MAX\_USES\_EXCEEDED("max\_uses\_exceeded")

TOO\_MANY\_REQUESTS("too\_many\_requests")

QUERY\_TOO\_LONG("query\_too\_long")

REQUEST\_TOO\_LARGE("request\_too\_large")



List<[WebSearchResultBlock](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)>

JsonValue type = "web\_search\_result"

String encryptedContent

Optional<String> pageAge

String title

String url



class WebSearchToolResultBlockParam { type = "web\_search\_tool\_result"; content; toolUseId; /\* 2 more \*/ }

JsonValue type = "web\_search\_tool\_result"



[WebSearchToolResultBlockParamContent](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) content

One of the following:



String toolUseId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Optional<[CacheControlEphemeral](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)> cacheControl

Create a cache control breakpoint at this content block.

JsonValue type = "ephemeral"



Optional<Ttl> ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

TTL\_5M("5m")

TTL\_1H("1h")



Optional<Caller> caller

One of the following:



class DirectCaller { type = "direct"; }

Tool invocation directly from the model.

JsonValue type = "direct"



class ServerToolCaller { type = "code\_execution\_20250825"; toolId; }

Tool invocation generated by a server-side tool.

JsonValue type = "code\_execution\_20250825"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class ServerToolCaller20260120 { type = "code\_execution\_20260120"; toolId; }

JsonValue type = "code\_execution\_20260120"



String toolId

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



class WebSearchToolResultBlockParamContent: union



List<[WebSearchResultBlockParam](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01)>

JsonValue type = "web\_search\_result"

String encryptedContent

String title

String url

Optional<String> pageAge



class WebSearchToolRequestError { type = "web\_search\_tool\_result\_error"; errorCode; }

JsonValue type = "web\_search\_tool\_result\_error"



[WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

MAX\_USES\_EXCEEDED("max\_uses\_exceeded")

TOO\_MANY\_REQUESTS("too\_many\_requests")

QUERY\_TOO\_LONG("query\_too\_long")

REQUEST\_TOO\_LARGE("request\_too\_large")



class WebSearchToolResultError { type = "web\_search\_tool\_result\_error"; errorCode; }

JsonValue type = "web\_search\_tool\_result\_error"



[WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/java/messages?version=2023-06-01) errorCode

One of the following:

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

MAX\_USES\_EXCEEDED("max\_uses\_exceeded")

TOO\_MANY\_REQUESTS("too\_many\_requests")

QUERY\_TOO\_LONG("query\_too\_long")

REQUEST\_TOO\_LARGE("request\_too\_large")



enum WebSearchToolResultErrorCode

INVALID\_TOOL\_INPUT("invalid\_tool\_input")

UNAVAILABLE("unavailable")

MAX\_USES\_EXCEEDED("max\_uses\_exceeded")

TOO\_MANY\_REQUESTS("too\_many\_requests")

QUERY\_TOO\_LONG("query\_too\_long")

REQUEST\_TOO\_LARGE("request\_too\_large")

#### Messages[Batches](https://platform.claude.com/docs/en/api/java/messages/batches?version=2023-06-01)

##### [Create a Message Batch](https://platform.claude.com/docs/en/api/java/messages/batches/create?version=2023-06-01)

[MessageBatch](https://platform.claude.com/docs/en/api/java/messages/batches?version=2023-06-01) messages().batches().create(params, requestOptions = RequestOptions.none())

POST/v1/messages/batches

Send a batch of Message creation requests.

##### [Retrieve a Message Batch](https://platform.claude.com/docs/en/api/java/messages/batches/retrieve?version=2023-06-01)

[MessageBatch](https://platform.claude.com/docs/en/api/java/messages/batches?version=2023-06-01) messages().batches().retrieve(params = BatchRetrieveParams.none(), requestOptions = RequestOptions.none())

GET/v1/messages/batches/{message\_batch\_id}

This endpoint is idempotent and can be used to poll for Message Batch completion. To access the results of a Message Batch, make a request to the `results_url` field in the response.

##### [List Message Batches](https://platform.claude.com/docs/en/api/java/messages/batches/list?version=2023-06-01)

BatchListPage messages().batches().list(params = BatchListParams.none(), requestOptions = RequestOptions.none())

GET/v1/messages/batches

List all Message Batches within a Workspace. Most recently created batches are returned first.

##### [Cancel a Message Batch](https://platform.claude.com/docs/en/api/java/messages/batches/cancel?version=2023-06-01)

[MessageBatch](https://platform.claude.com/docs/en/api/java/messages/batches?version=2023-06-01) messages().batches().cancel(params = BatchCancelParams.none(), requestOptions = RequestOptions.none())

POST/v1/messages/batches/{message\_batch\_id}/cancel

Batches may be canceled any time before processing ends. Once cancellation is initiated, the batch enters a `canceling` state, at which time the system may complete any in-progress, non-interruptible requests before finalizing cancellation.

##### [Delete a Message Batch](https://platform.claude.com/docs/en/api/java/messages/batches/delete?version=2023-06-01)

[DeletedMessageBatch](https://platform.claude.com/docs/en/api/java/messages/batches?version=2023-06-01) messages().batches().delete(params = BatchDeleteParams.none(), requestOptions = RequestOptions.none())

DELETE/v1/messages/batches/{message\_batch\_id}

##### [Retrieve Message Batch results](https://platform.claude.com/docs/en/api/java/messages/batches/results?version=2023-06-01)

StreamResponse<[MessageBatchIndividualResponse](https://platform.claude.com/docs/en/api/java/messages/batches?version=2023-06-01)> messages().batches().resultsStreaming(params = BatchResultsParams.none(), requestOptions = RequestOptions.none())

GET/v1/messages/batches/{message\_batch\_id}/results

Streams the results of a Message Batch as a `.jsonl` file.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fjava%2Fmessages+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
