# Messages

API versionAPI version: 2023-06-01

LanguageLanguage: Go

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/messages).

##### Endpoints

##### [Create a Message](https://platform.claude.com/docs/en/api/go/messages/create?version=2023-06-01)

client.Messages.New(ctx, params) (\*[Message](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01), error)

POST/v1/messages

Send a structured list of input messages with text and/or image content, and the model will generate the next message in the conversation.

##### [Count tokens in a Message](https://platform.claude.com/docs/en/api/go/messages/count_tokens?version=2023-06-01)

client.Messages.CountTokens(ctx, params) (\*[MessageTokensCount](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01), error)

POST/v1/messages/count\_tokens

Count the number of tokens in a Message.

##### Models



type Base64ImageSourceParam struct { Type: "base64"; Data; MediaType }

Type Base64



Data string

formatbyte



MediaType Base64ImageSourceMediaType

One of the following:

const Base64ImageSourceMediaTypeImageJPEG Base64ImageSourceMediaType = "image/jpeg"

const Base64ImageSourceMediaTypeImagePNG Base64ImageSourceMediaType = "image/png"

const Base64ImageSourceMediaTypeImageGIF Base64ImageSourceMediaType = "image/gif"

const Base64ImageSourceMediaTypeImageWebP Base64ImageSourceMediaType = "image/webp"



type Base64PDFSource struct { Type: "base64"; Data; MediaType }

Type Base64



Data string

formatbyte

MediaType ApplicationPDF



type BashCodeExecutionOutputBlock struct { Type: "bash\_code\_execution\_output"; FileID }



Type BashCodeExecutionOutput

defaultbash\_code\_execution\_output

FileID string



type BashCodeExecutionOutputBlockParam struct { Type: "bash\_code\_execution\_output"; FileID }

Type BashCodeExecutionOutput

FileID string



type BashCodeExecutionResultBlock struct { Type: "bash\_code\_execution\_result"; Content; ReturnCode; /\* 2 more \*/ }



Type BashCodeExecutionResult

defaultbash\_code\_execution\_result



Content [][BashCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)



Type BashCodeExecutionOutput

defaultbash\_code\_execution\_output

FileID string

ReturnCode int64

Stderr string

Stdout string



type BashCodeExecutionResultBlockParam struct { Type: "bash\_code\_execution\_result"; Content; ReturnCode; /\* 2 more \*/ }

Type BashCodeExecutionResult



Content [][BashCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Type BashCodeExecutionOutput

FileID string

ReturnCode int64

Stderr string

Stdout string



type BashCodeExecutionToolResultBlock struct { Type: "bash\_code\_execution\_tool\_result"; Content; ToolUseID }



Type BashCodeExecutionToolResult

defaultbash\_code\_execution\_tool\_result



Content BashCodeExecutionToolResultBlockContentUnion

One of the following:



type BashCodeExecutionToolResultError struct { Type: "bash\_code\_execution\_tool\_result\_error"; ErrorCode }



Type BashCodeExecutionToolResultError

defaultbash\_code\_execution\_tool\_result\_error



ErrorCode [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const BashCodeExecutionToolResultErrorCodeInvalidToolInput [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const BashCodeExecutionToolResultErrorCodeUnavailable [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const BashCodeExecutionToolResultErrorCodeTooManyRequests [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const BashCodeExecutionToolResultErrorCodeExecutionTimeExceeded [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "execution\_time\_exceeded"

const BashCodeExecutionToolResultErrorCodeOutputFileTooLarge [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "output\_file\_too\_large"



type BashCodeExecutionResultBlock struct { Type: "bash\_code\_execution\_result"; Content; ReturnCode; /\* 2 more \*/ }



Type BashCodeExecutionResult

defaultbash\_code\_execution\_result



Content [][BashCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)



Type BashCodeExecutionOutput

defaultbash\_code\_execution\_output

FileID string

ReturnCode int64

Stderr string

Stdout string



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BashCodeExecutionToolResultBlockParam struct { Type: "bash\_code\_execution\_tool\_result"; Content; ToolUseID; CacheControl }

Type BashCodeExecutionToolResult



Content BashCodeExecutionToolResultBlockParamContentUnion

One of the following:



type BashCodeExecutionToolResultErrorParam struct { Type: "bash\_code\_execution\_tool\_result\_error"; ErrorCode }

Type BashCodeExecutionToolResultError



ErrorCode [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const BashCodeExecutionToolResultErrorCodeInvalidToolInput [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const BashCodeExecutionToolResultErrorCodeUnavailable [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const BashCodeExecutionToolResultErrorCodeTooManyRequests [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const BashCodeExecutionToolResultErrorCodeExecutionTimeExceeded [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "execution\_time\_exceeded"

const BashCodeExecutionToolResultErrorCodeOutputFileTooLarge [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "output\_file\_too\_large"



type BashCodeExecutionResultBlockParam struct { Type: "bash\_code\_execution\_result"; Content; ReturnCode; /\* 2 more \*/ }

Type BashCodeExecutionResult



Content [][BashCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Type BashCodeExecutionOutput

FileID string

ReturnCode int64

Stderr string

Stdout string



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



type BashCodeExecutionToolResultError struct { Type: "bash\_code\_execution\_tool\_result\_error"; ErrorCode }



Type BashCodeExecutionToolResultError

defaultbash\_code\_execution\_tool\_result\_error



ErrorCode [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const BashCodeExecutionToolResultErrorCodeInvalidToolInput [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const BashCodeExecutionToolResultErrorCodeUnavailable [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const BashCodeExecutionToolResultErrorCodeTooManyRequests [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const BashCodeExecutionToolResultErrorCodeExecutionTimeExceeded [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "execution\_time\_exceeded"

const BashCodeExecutionToolResultErrorCodeOutputFileTooLarge [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "output\_file\_too\_large"



type BashCodeExecutionToolResultErrorCode string

One of the following:

const BashCodeExecutionToolResultErrorCodeInvalidToolInput [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const BashCodeExecutionToolResultErrorCodeUnavailable [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const BashCodeExecutionToolResultErrorCodeTooManyRequests [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const BashCodeExecutionToolResultErrorCodeExecutionTimeExceeded [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "execution\_time\_exceeded"

const BashCodeExecutionToolResultErrorCodeOutputFileTooLarge [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "output\_file\_too\_large"



type BashCodeExecutionToolResultErrorParam struct { Type: "bash\_code\_execution\_tool\_result\_error"; ErrorCode }

Type BashCodeExecutionToolResultError



ErrorCode [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const BashCodeExecutionToolResultErrorCodeInvalidToolInput [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const BashCodeExecutionToolResultErrorCodeUnavailable [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const BashCodeExecutionToolResultErrorCodeTooManyRequests [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const BashCodeExecutionToolResultErrorCodeExecutionTimeExceeded [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "execution\_time\_exceeded"

const BashCodeExecutionToolResultErrorCodeOutputFileTooLarge [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "output\_file\_too\_large"



type BrowserClickTargetUnion interface{…}

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



type BrowserCloseTabConfigParam struct { DeferLoading; Enabled }

`close_tab`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserCloseTabInput struct { TabID }

Close the tab with the given tab\_id.

TabID string

The tab to close.



type BrowserCloseTabToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserCloseTabInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Close the tab with the given tab\_id.

TabID string

The tab to close.

Name CloseTab

ToolsetName Browser



type BrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BrowserDoubleClickConfigParam struct { DeferLoading; Enabled }

`double_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserDoubleClickInput struct { Target; Modifiers; TabID }

Double left-click at a viewport coordinate or on an element by reference.



Target [BrowserClickTargetUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Modifiers string Optional

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserDoubleClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserDoubleClickInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Double left-click at a viewport coordinate or on an element by reference.



Target [BrowserClickTargetUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Modifiers string Optional

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name DoubleClick

ToolsetName Browser



type BrowserFileUploadConfigParam struct { DeferLoading; Enabled }

`file_upload`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserFileUploadInput struct { Target; DocumentIDs; Paths; TabID }

Set the value of a file-input element to one or more files. The target must be an
element reference; at least one of paths or document\_ids is required.



Target [BrowserRefTarget](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



DocumentIDs []string Optional

References to files the harness has staged, for deployments where the browser executor cannot read the caller's filesystem.

minItems1



Paths []string Optional

File paths on the browser executor's filesystem.

minItems1

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserFileUploadToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserFileUploadInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Set the value of a file-input element to one or more files. The target must be an
element reference; at least one of paths or document\_ids is required.



Target [BrowserRefTarget](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



DocumentIDs []string Optional

References to files the harness has staged, for deployments where the browser executor cannot read the caller's filesystem.

minItems1



Paths []string Optional

File paths on the browser executor's filesystem.

minItems1

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name FileUpload

ToolsetName Browser



type BrowserFindConfigParam struct { DeferLoading; Enabled }

`find`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserFindInput struct { Query; TabID }

Find elements matching a natural-language description (e.g. "search bar", "add to
cart button") and return up to 20 matches with element references.

Query string

Natural-language description of the element(s) to find.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserFindToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserFindInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Find elements matching a natural-language description (e.g. "search bar", "add to
cart button") and return up to 20 matches with element references.

Query string

Natural-language description of the element(s) to find.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name Find

ToolsetName Browser



type BrowserFormInputConfigParam struct { DeferLoading; Enabled }

`form_input`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserFormInputInput struct { Target; Value; TabID }

Set the value of a form element (input, textarea, select, checkbox). Use a
boolean for checkboxes, an option value or text for selects.



Target [BrowserRefTarget](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



Value [BrowserFormInputValueUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The value to set.

One of the following:

string

float64

bool

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserFormInputToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserFormInputInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Set the value of a form element (input, textarea, select, checkbox). Use a
boolean for checkboxes, an option value or text for selects.



Target [BrowserRefTarget](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



Value [BrowserFormInputValueUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The value to set.

One of the following:

string

float64

bool

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name FormInput

ToolsetName Browser



type BrowserFormInputValueUnion interface{…}

One of the following:

string

float64

bool



type BrowserGetPageTextConfigParam struct { DeferLoading; Enabled }

`get_page_text`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserGetPageTextInput struct { TabID }

Return the page's visible text content as plain text, prioritizing article
content. Suited to articles, documentation, and other text-heavy pages.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserGetPageTextToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserGetPageTextInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Return the page's visible text content as plain text, prioritizing article
content. Suited to articles, documentation, and other text-heavy pages.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name GetPageText

ToolsetName Browser



type BrowserHoldKeyConfigParam struct { DeferLoading; Enabled }

`hold_key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserHoldKeyInput struct { Duration; Text; TabID }

Hold a key or key chord down for a duration, then release it. Uses the same key
names and "+" chord syntax as the key action.



Duration float64

Seconds to hold the key down (maximum 30).

minimum0

maximum30

Text string

The key or chord to hold.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserHoldKeyToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserHoldKeyInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Hold a key or key chord down for a duration, then release it. Uses the same key
names and "+" chord syntax as the key action.



Duration float64

Seconds to hold the key down (maximum 30).

minimum0

maximum30

Text string

The key or chord to hold.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name HoldKey

ToolsetName Browser



type BrowserHoverConfigParam struct { DeferLoading; Enabled }

`hover`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserHoverInput struct { Target; TabID }

Move the cursor to a coordinate or element without clicking.



Target [BrowserClickTargetUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserHoverToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserHoverInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Move the cursor to a coordinate or element without clicking.



Target [BrowserClickTargetUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name Hover

ToolsetName Browser



type BrowserJavascriptExecConfigParam struct { DeferLoading; Enabled }

`javascript_exec`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserJavascriptExecInput struct { Text; TabID }

Execute JavaScript in the page context and return the value of the last
expression. The code runs with access to the DOM, `window`, and page variables.
Write the expression you want evaluated — do NOT use `return`.

Text string

JavaScript to execute in the page context.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserJavascriptExecToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserJavascriptExecInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Execute JavaScript in the page context and return the value of the last
expression. The code runs with access to the DOM, `window`, and page variables.
Write the expression you want evaluated — do NOT use `return`.

Text string

JavaScript to execute in the page context.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name JavascriptExec

ToolsetName Browser



type BrowserKeyConfigParam struct { DeferLoading; Enabled }

`key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserKeyInput struct { Text; Repeat; TabID }

Press a key or key chord. Use "+" to combine modifiers with a key (e.g. "ctrl+a",
"cmd+shift+p") and space to sequence presses (e.g. "Backspace Backspace Delete").
Common names like "Return", "Tab", "Escape", "BackSpace" are supported.

Text string

The key, chord, or space-separated sequence to press.



Repeat int64 Optional

Number of times to repeat. Default 1.

minimum1

maximum100

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserKeyToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserKeyInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Press a key or key chord. Use "+" to combine modifiers with a key (e.g. "ctrl+a",
"cmd+shift+p") and space to sequence presses (e.g. "Backspace Backspace Delete").
Common names like "Return", "Tab", "Escape", "BackSpace" are supported.

Text string

The key, chord, or space-separated sequence to press.



Repeat int64 Optional

Number of times to repeat. Default 1.

minimum1

maximum100

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name Key

ToolsetName Browser



type BrowserLeftClickConfigParam struct { DeferLoading; Enabled }

`left_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserLeftClickDragConfigParam struct { DeferLoading; Enabled }

`left_click_drag`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserLeftClickDragInput struct { From; Target; TabID }

Press at `from`, drag to `target`, release. Both must be coordinate targets.



From [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



Target [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserLeftClickDragToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserLeftClickDragInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Press at `from`, drag to `target`, release. Both must be coordinate targets.



From [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



Target [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name LeftClickDrag

ToolsetName Browser



type BrowserLeftClickInput struct { Target; Modifiers; TabID }

Left-click at a viewport coordinate or on an element by reference.



Target [BrowserClickTargetUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Modifiers string Optional

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserLeftClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserLeftClickInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Left-click at a viewport coordinate or on an element by reference.



Target [BrowserClickTargetUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Modifiers string Optional

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name LeftClick

ToolsetName Browser



type BrowserLeftMouseDownConfigParam struct { DeferLoading; Enabled }

`left_mouse_down`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserLeftMouseDownInput struct { Target; TabID }

Press and hold the left mouse button at a viewport coordinate. Pair with
left\_mouse\_up to perform a custom drag.



Target [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserLeftMouseDownToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserLeftMouseDownInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Press and hold the left mouse button at a viewport coordinate. Pair with
left\_mouse\_up to perform a custom drag.



Target [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name LeftMouseDown

ToolsetName Browser



type BrowserLeftMouseUpConfigParam struct { DeferLoading; Enabled }

`left_mouse_up`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserLeftMouseUpInput struct { Target; TabID }

Release the left mouse button at a viewport coordinate.



Target [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserLeftMouseUpToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserLeftMouseUpInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Release the left mouse button at a viewport coordinate.



Target [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name LeftMouseUp

ToolsetName Browser



type BrowserListTabsConfigParam struct { DeferLoading; Enabled }

`list_tabs`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

type BrowserListTabsInput struct{…}

List all open tabs with each tab's tab\_id, title, and URL.



type BrowserListTabsToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

Input [BrowserListTabsInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

List all open tabs with each tab's tab\_id, title, and URL.

Name ListTabs

ToolsetName Browser



type BrowserMiddleClickConfigParam struct { DeferLoading; Enabled }

`middle_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserMiddleClickInput struct { Target; Modifiers; TabID }

Middle-click at a viewport coordinate or on an element by reference.



Target [BrowserClickTargetUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Modifiers string Optional

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserMiddleClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserMiddleClickInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Middle-click at a viewport coordinate or on an element by reference.



Target [BrowserClickTargetUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Modifiers string Optional

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name MiddleClick

ToolsetName Browser



type BrowserMouseMoveConfigParam struct { DeferLoading; Enabled }

`mouse_move`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserMouseMoveInput struct { Target; TabID }

Move the pointer to a viewport coordinate without clicking.



Target [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserMouseMoveToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserMouseMoveInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Move the pointer to a viewport coordinate without clicking.



Target [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name MouseMove

ToolsetName Browser



type BrowserNavigateConfigParam struct { DeferLoading; Enabled }

`navigate`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserNavigateInput struct { URL; TabID }

Navigate to a URL, or go back/forward/reload in history. The protocol may be
omitted (defaults to https://).

URL string

The URL to navigate to, or "back" / "forward" / "reload" for history navigation.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserNavigateToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserNavigateInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Navigate to a URL, or go back/forward/reload in history. The protocol may be
omitted (defaults to https://).

URL string

The URL to navigate to, or "back" / "forward" / "reload" for history navigation.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name Navigate

ToolsetName Browser



type BrowserNewTabConfigParam struct { DeferLoading; Enabled }

`new_tab`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

type BrowserNewTabInput struct{…}

Open a new empty tab and return its tab\_id.



type BrowserNewTabToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

Input [BrowserNewTabInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Open a new empty tab and return its tab\_id.

Name NewTab

ToolsetName Browser



type BrowserReadConsoleConfigParam struct { DeferLoading; Enabled }

`read_console`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserReadConsoleInput struct { TabID }

Return console output (log entries, errors, warnings) accumulated since the
driver attached to the tab and since the last read, one line per entry. An empty
result does not mean no traffic for a tab that predates attach.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserReadConsoleToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserReadConsoleInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Return console output (log entries, errors, warnings) accumulated since the
driver attached to the tab and since the last read, one line per entry. An empty
result does not mean no traffic for a tab that predates attach.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name ReadConsole

ToolsetName Browser



type BrowserReadNetworkConfigParam struct { DeferLoading; Enabled }

`read_network`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserReadNetworkInput struct { TabID }

Return the network requests (method, URL, status, MIME type, timing) recorded
since the driver attached to the tab and since the last read, one line per entry.
An empty result does not mean no traffic for a tab that predates attach.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserReadNetworkToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserReadNetworkInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Return the network requests (method, URL, status, MIME type, timing) recorded
since the driver attached to the tab and since the last read, one line per entry.
An empty result does not mean no traffic for a tab that predates attach.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name ReadNetwork

ToolsetName Browser



type BrowserReadPageConfigParam struct { DeferLoading; Enabled }

`read_page`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserReadPageFilter string

One of the following:

const BrowserReadPageFilterAll [BrowserReadPageFilter](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "all"

const BrowserReadPageFilterInteractive [BrowserReadPageFilter](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "interactive"



type BrowserReadPageInput struct { Depth; Filter; Ref; TabID }

Return a structured accessibility tree of the page (or the subtree rooted at
`ref`), with element references like [ref\_7] that can be used as targets on later
actions. Output is capped at 50,000 characters — narrow with `ref` or a smaller
`depth` when exceeded.



Depth int64 Optional

Maximum tree depth. Default 15.

minimum1



Filter [BrowserReadPageFilter](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Which elements to include. Omitted: every visible element. "interactive": interactive elements only. "all": additionally includes off-viewport elements.

One of the following:

const BrowserReadPageFilterAll [BrowserReadPageFilter](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "all"

const BrowserReadPageFilterInteractive [BrowserReadPageFilter](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "interactive"

Ref string Optional

Element reference to read a subtree from. Omit to read from the page root.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserReadPageToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserReadPageInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Return a structured accessibility tree of the page (or the subtree rooted at
`ref`), with element references like [ref\_7] that can be used as targets on later
actions. Output is capped at 50,000 characters — narrow with `ref` or a smaller
`depth` when exceeded.



Depth int64 Optional

Maximum tree depth. Default 15.

minimum1



Filter [BrowserReadPageFilter](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Which elements to include. Omitted: every visible element. "interactive": interactive elements only. "all": additionally includes off-viewport elements.

One of the following:

const BrowserReadPageFilterAll [BrowserReadPageFilter](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "all"

const BrowserReadPageFilterInteractive [BrowserReadPageFilter](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "interactive"

Ref string Optional

Element reference to read a subtree from. Omit to read from the page root.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name ReadPage

ToolsetName Browser



type BrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



type BrowserRightClickConfigParam struct { DeferLoading; Enabled }

`right_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserRightClickInput struct { Target; Modifiers; TabID }

Right-click at a viewport coordinate or on an element by reference.



Target [BrowserClickTargetUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Modifiers string Optional

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserRightClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserRightClickInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Right-click at a viewport coordinate or on an element by reference.



Target [BrowserClickTargetUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Modifiers string Optional

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name RightClick

ToolsetName Browser



type BrowserScreenshotConfigParam struct { DeferLoading; Enabled }

`screenshot`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserScreenshotInput struct { TabID }

Capture the current browser viewport.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserScreenshotToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserScreenshotInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Capture the current browser viewport.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name Screenshot

ToolsetName Browser



type BrowserScrollConfigParam struct { DeferLoading; Enabled }

`scroll`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserScrollDirection string

One of the following:

const BrowserScrollDirectionUp [BrowserScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "up"

const BrowserScrollDirectionDown [BrowserScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "down"

const BrowserScrollDirectionLeft [BrowserScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "left"

const BrowserScrollDirectionRight [BrowserScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "right"



type BrowserScrollInput struct { ScrollDirection; Target; ScrollAmount; TabID }

Scroll at a viewport position. `target` must be a coordinate target.



ScrollDirection [BrowserScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const BrowserScrollDirectionUp [BrowserScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "up"

const BrowserScrollDirectionDown [BrowserScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "down"

const BrowserScrollDirectionLeft [BrowserScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "left"

const BrowserScrollDirectionRight [BrowserScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "right"



Target [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



ScrollAmount int64 Optional

Scroll-wheel notches (1–10). Default 3.

minimum1

maximum10

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserScrollToConfigParam struct { DeferLoading; Enabled }

`scroll_to`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserScrollToInput struct { Target; TabID }

Scroll an element into view.



Target [BrowserRefTarget](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserScrollToToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserScrollToInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Scroll an element into view.



Target [BrowserRefTarget](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name ScrollTo

ToolsetName Browser



type BrowserScrollToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserScrollInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Scroll at a viewport position. `target` must be a coordinate target.



ScrollDirection [BrowserScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const BrowserScrollDirectionUp [BrowserScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "up"

const BrowserScrollDirectionDown [BrowserScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "down"

const BrowserScrollDirectionLeft [BrowserScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "left"

const BrowserScrollDirectionRight [BrowserScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "right"



Target [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



ScrollAmount int64 Optional

Scroll-wheel notches (1–10). Default 3.

minimum1

maximum10

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name Scroll

ToolsetName Browser



type BrowserStateBlockParam struct { Type: "browser\_state"; Tabs; CacheControl; StateChanges }

The caller's browser state after a browser toolset member call —
the full inventory of open tabs, which tab is active, and any side
effects (tabs opened, download state changes) the call produced.

At most one per `tool_result`, only on a non-error result answering a
browser toolset member `tool_use`. The server renders the
model-visible text from it; the model never sees the raw fields.

Type BrowserState



Tabs [][BrowserStateTabEntryParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

All tabs open in the browser after this call — the full inventory, not a delta. May be empty. Whenever non-empty, exactly one entry carries `active: true`.

maxItems100



TabID string

The caller-assigned identifier for this tab, unique within the inventory.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Title string

The title of the page the tab is showing. May be empty.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



URL string

The URL of the page the tab is showing. May be empty.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$

Active bool Optional

Whether this tab is the active tab after this call. Whenever `tabs` is non-empty, exactly one entry is marked `active: true`.



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



StateChanges [][BrowserStateChangeUnionParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Tabs opened and download state changes during this call. "Nothing to report" is expressed by omitting the field, never by an empty list.

minItems1

maxItems200

One of the following:



type BrowserStateChangeTabOpenedParam struct { Type: "tab\_opened"; TabID }

A tab this call's execution opened that remains open at its end —
the creation delta of the `tabs` inventory, not an event log.

Carries only the `tab_id`; the tab's `title` and `url` live on its
`tabs` entry, which must include the same `tab_id`. A tab opened
during a failed call gets no deferred `tab_opened`; it simply appears
in the next result's `tabs` inventory.

Type TabOpened



TabID string

The `tab_id` of the opened tab, present in `tabs`.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



type BrowserStateChangeDownloadStartedParam struct { Type: "download\_started"; DownloadID; URL }

A file download that started during this call.

Type DownloadStarted



DownloadID string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



URL string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



type BrowserStateChangeDownloadCompletedParam struct { Type: "download\_completed"; DownloadID; URL; /\* 2 more \*/ }

A file download that finished during this call, reported with the
same `download_id` as its `download_started` — or without a prior
`download_started`, when the download finished during the call that
started it (at most one state change per `download_id` per result).

Type DownloadCompleted



DownloadID string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



URL string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Path string Optional

Where the executor saved the file, on the executor's filesystem. Only included when another tool in the same environment can read the file at that path.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



SizeBytes int64 Optional

The completed download's size.

minimum0



type BrowserStateChangeDownloadFailedParam struct { Type: "download\_failed"; DownloadID; URL; Error }

A file download that failed — or was cancelled — during this call.

Type DownloadFailed



DownloadID string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



URL string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Error string Optional

The failure or cancellation detail, when known.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



type BrowserStateChangeUnionParam interface{…}

One of the following:



type BrowserStateChangeTabOpenedParam struct { Type: "tab\_opened"; TabID }

A tab this call's execution opened that remains open at its end —
the creation delta of the `tabs` inventory, not an event log.

Carries only the `tab_id`; the tab's `title` and `url` live on its
`tabs` entry, which must include the same `tab_id`. A tab opened
during a failed call gets no deferred `tab_opened`; it simply appears
in the next result's `tabs` inventory.

Type TabOpened



TabID string

The `tab_id` of the opened tab, present in `tabs`.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



type BrowserStateChangeDownloadStartedParam struct { Type: "download\_started"; DownloadID; URL }

A file download that started during this call.

Type DownloadStarted



DownloadID string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



URL string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



type BrowserStateChangeDownloadCompletedParam struct { Type: "download\_completed"; DownloadID; URL; /\* 2 more \*/ }

A file download that finished during this call, reported with the
same `download_id` as its `download_started` — or without a prior
`download_started`, when the download finished during the call that
started it (at most one state change per `download_id` per result).

Type DownloadCompleted



DownloadID string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



URL string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Path string Optional

Where the executor saved the file, on the executor's filesystem. Only included when another tool in the same environment can read the file at that path.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



SizeBytes int64 Optional

The completed download's size.

minimum0



type BrowserStateChangeDownloadFailedParam struct { Type: "download\_failed"; DownloadID; URL; Error }

A file download that failed — or was cancelled — during this call.

Type DownloadFailed



DownloadID string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



URL string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Error string Optional

The failure or cancellation detail, when known.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



type BrowserStateChangeDownloadCompletedParam struct { Type: "download\_completed"; DownloadID; URL; /\* 2 more \*/ }

A file download that finished during this call, reported with the
same `download_id` as its `download_started` — or without a prior
`download_started`, when the download finished during the call that
started it (at most one state change per `download_id` per result).

Type DownloadCompleted



DownloadID string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



URL string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Path string Optional

Where the executor saved the file, on the executor's filesystem. Only included when another tool in the same environment can read the file at that path.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



SizeBytes int64 Optional

The completed download's size.

minimum0



type BrowserStateChangeDownloadFailedParam struct { Type: "download\_failed"; DownloadID; URL; Error }

A file download that failed — or was cancelled — during this call.

Type DownloadFailed



DownloadID string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



URL string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Error string Optional

The failure or cancellation detail, when known.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



type BrowserStateChangeDownloadStartedParam struct { Type: "download\_started"; DownloadID; URL }

A file download that started during this call.

Type DownloadStarted



DownloadID string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



URL string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



type BrowserStateChangeTabOpenedParam struct { Type: "tab\_opened"; TabID }

A tab this call's execution opened that remains open at its end —
the creation delta of the `tabs` inventory, not an event log.

Carries only the `tab_id`; the tab's `title` and `url` live on its
`tabs` entry, which must include the same `tab_id`. A tab opened
during a failed call gets no deferred `tab_opened`; it simply appears
in the next result's `tabs` inventory.

Type TabOpened



TabID string

The `tab_id` of the opened tab, present in `tabs`.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



type BrowserStateTabEntryParam struct { TabID; Title; URL; Active }

One open browser tab reported in a `browser_state` block's `tabs`
inventory.

`tab_id` is the caller-assigned identifier for the tab; `title` and
`url` describe the page the tab is currently showing and may be empty
strings (a blank tab legitimately has both empty). `active` marks the
tab that is active after this call; whenever `tabs` is non-empty,
exactly one entry is marked.



TabID string

The caller-assigned identifier for this tab, unique within the inventory.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Title string

The title of the page the tab is showing. May be empty.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



URL string

The URL of the page the tab is showing. May be empty.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$

Active bool Optional

Whether this tab is the active tab after this call. Whenever `tabs` is non-empty, exactly one entry is marked `active: true`.



type BrowserSwitchTabConfigParam struct { DeferLoading; Enabled }

`switch_tab`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserSwitchTabInput struct { TabID }

Make the tab with the given tab\_id the active tab — the tab that actions without
a tab\_id apply to.

TabID string

The tab to switch to.



type BrowserSwitchTabToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserSwitchTabInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Make the tab with the given tab\_id the active tab — the tab that actions without
a tab\_id apply to.

TabID string

The tab to switch to.

Name SwitchTab

ToolsetName Browser



type BrowserToolUseBlockUnion interface{…}

One of the following:



type BrowserNavigateToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserListTabsToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserNewTabToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserSwitchTabToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserCloseTabToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserReadPageToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserGetPageTextToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserReadConsoleToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserReadNetworkToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserFindToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserFormInputToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserFileUploadToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserScrollToToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserScreenshotToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserZoomToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserLeftClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserRightClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserMiddleClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserDoubleClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserTripleClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserHoverToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserLeftClickDragToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserLeftMouseDownToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserLeftMouseUpToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserMouseMoveToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserScrollToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserTypeToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserKeyToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserHoldKeyToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserWaitToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserJavascriptExecToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserToolset20260801Param struct { Type: "browser\_toolset\_20260801"; CacheControl; Configs }

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.

Type BrowserToolset20260801



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Configs [BrowserToolsetConfigsParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



Type [BrowserTypeConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`type`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



CloseTab [BrowserCloseTabConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`close_tab`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



DoubleClick [BrowserDoubleClickConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`double_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



FileUpload [BrowserFileUploadConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`file_upload`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Find [BrowserFindConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`find`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



FormInput [BrowserFormInputConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`form_input`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



GetPageText [BrowserGetPageTextConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`get_page_text`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



HoldKey [BrowserHoldKeyConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`hold_key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Hover [BrowserHoverConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`hover`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



JavascriptExec [BrowserJavascriptExecConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`javascript_exec`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Key [BrowserKeyConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftClick [BrowserLeftClickConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`left_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftClickDrag [BrowserLeftClickDragConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`left_click_drag`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftMouseDown [BrowserLeftMouseDownConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`left_mouse_down`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftMouseUp [BrowserLeftMouseUpConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`left_mouse_up`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ListTabs [BrowserListTabsConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`list_tabs`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



MiddleClick [BrowserMiddleClickConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`middle_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



MouseMove [BrowserMouseMoveConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`mouse_move`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Navigate [BrowserNavigateConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`navigate`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



NewTab [BrowserNewTabConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`new_tab`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ReadConsole [BrowserReadConsoleConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`read_console`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ReadNetwork [BrowserReadNetworkConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`read_network`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ReadPage [BrowserReadPageConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`read_page`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



RightClick [BrowserRightClickConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`right_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Screenshot [BrowserScreenshotConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`screenshot`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Scroll [BrowserScrollConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`scroll`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ScrollTo [BrowserScrollToConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`scroll_to`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



SwitchTab [BrowserSwitchTabConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`switch_tab`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



TripleClick [BrowserTripleClickConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`triple_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Wait [BrowserWaitConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`wait`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Zoom [BrowserZoomConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`zoom`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserToolsetConfigsParam struct { Type; CloseTab; DoubleClick; /\* 28 more \*/ }

Per-member configuration for `browser_toolset_20260801`: one
optional field per member tool, keyed by the member name — the same
name the member's `tool_use` blocks carry. Every member is an
accepted key, and a member's defaults apply wherever its key is
absent. Unknown keys are rejected: the field set is this toolset
version's complete member set.



Type [BrowserTypeConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`type`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



CloseTab [BrowserCloseTabConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`close_tab`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



DoubleClick [BrowserDoubleClickConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`double_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



FileUpload [BrowserFileUploadConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`file_upload`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Find [BrowserFindConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`find`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



FormInput [BrowserFormInputConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`form_input`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



GetPageText [BrowserGetPageTextConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`get_page_text`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



HoldKey [BrowserHoldKeyConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`hold_key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Hover [BrowserHoverConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`hover`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



JavascriptExec [BrowserJavascriptExecConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`javascript_exec`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Key [BrowserKeyConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftClick [BrowserLeftClickConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`left_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftClickDrag [BrowserLeftClickDragConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`left_click_drag`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftMouseDown [BrowserLeftMouseDownConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`left_mouse_down`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftMouseUp [BrowserLeftMouseUpConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`left_mouse_up`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ListTabs [BrowserListTabsConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`list_tabs`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



MiddleClick [BrowserMiddleClickConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`middle_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



MouseMove [BrowserMouseMoveConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`mouse_move`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Navigate [BrowserNavigateConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`navigate`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



NewTab [BrowserNewTabConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`new_tab`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ReadConsole [BrowserReadConsoleConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`read_console`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ReadNetwork [BrowserReadNetworkConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`read_network`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ReadPage [BrowserReadPageConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`read_page`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



RightClick [BrowserRightClickConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`right_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Screenshot [BrowserScreenshotConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`screenshot`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Scroll [BrowserScrollConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`scroll`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ScrollTo [BrowserScrollToConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`scroll_to`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



SwitchTab [BrowserSwitchTabConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`switch_tab`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



TripleClick [BrowserTripleClickConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`triple_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Wait [BrowserWaitConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`wait`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Zoom [BrowserZoomConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`zoom`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserTripleClickConfigParam struct { DeferLoading; Enabled }

`triple_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserTripleClickInput struct { Target; Modifiers; TabID }

Triple left-click at a viewport coordinate or on an element by reference
(typically selects a line or paragraph).



Target [BrowserClickTargetUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Modifiers string Optional

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserTripleClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserTripleClickInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Triple left-click at a viewport coordinate or on an element by reference
(typically selects a line or paragraph).



Target [BrowserClickTargetUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Modifiers string Optional

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name TripleClick

ToolsetName Browser



type BrowserTypeConfigParam struct { DeferLoading; Enabled }

`type`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserTypeInput struct { Text; TabID }

Type a literal string at the current focus.

Text string

The text to type.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserTypeToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserTypeInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Type a literal string at the current focus.

Text string

The text to type.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name Type

ToolsetName Browser



type BrowserWaitConfigParam struct { DeferLoading; Enabled }

`wait`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserWaitInput struct { Duration; TabID }

Pause for the given duration.



Duration float64

Seconds to wait (maximum 30).

minimum0

maximum30

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserWaitToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserWaitInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Pause for the given duration.



Duration float64

Seconds to wait (maximum 30).

minimum0

maximum30

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name Wait

ToolsetName Browser



type BrowserZoomConfigParam struct { DeferLoading; Enabled }

`zoom`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BrowserZoomInput struct { Region; TabID }

Return a cropped screenshot of the given viewport region, scaled up for closer
inspection — useful for small icons, buttons, or text. Coordinates are in the
same viewport-pixel space as a full screenshot.



Region []int64

[x0, y0, x1, y1] in viewport pixels.

minItems4

maxItems4

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BrowserZoomToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [BrowserZoomInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Return a cropped screenshot of the given viewport region, scaled up for closer
inspection — useful for small icons, buttons, or text. Coordinates are in the
same viewport-pixel space as a full screenshot.



Region []int64

[x0, y0, x1, y1] in viewport pixels.

minItems4

maxItems4

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name Zoom

ToolsetName Browser



type CacheControlEphemeralParam struct { Type: "ephemeral"; TTL }

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



type CacheCreation struct { Ephemeral1hInputTokens; Ephemeral5mInputTokens }



Ephemeral1hInputTokens int64

The number of input tokens used to create the 1 hour cache entry.

default0

minimum0



Ephemeral5mInputTokens int64

The number of input tokens used to create the 5 minute cache entry.

default0

minimum0



type CacheMissMessagesChanged struct { Type: "messages\_changed"; CacheMissedInputTokens }

A `cache_miss_reason` for a request whose `messages` differ from the previous request's in an earlier entry, instead of only having entries appended. The `model`, `system`, and `tools` match.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type MessagesChanged

defaultmessages\_changed

CacheMissedInputTokens int64

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



type CacheMissModelChanged struct { Type: "model\_changed"; CacheMissedInputTokens }

A `cache_miss_reason` for a request whose `model` or `speed` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type ModelChanged

defaultmodel\_changed

CacheMissedInputTokens int64

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



type CacheMissPreviousMessageNotFound struct { Type: "previous\_message\_not\_found" }

A `cache_miss_reason` for when the API doesn't have a stored record of the request that `diagnostics.previous_message_id` references.

This doesn't mean that this request changed.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type PreviousMessageNotFound

defaultprevious\_message\_not\_found



type CacheMissReasonUnion interface{…}

One of the following:



type CacheMissModelChanged struct { Type: "model\_changed"; CacheMissedInputTokens }

A `cache_miss_reason` for a request whose `model` or `speed` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type ModelChanged

defaultmodel\_changed

CacheMissedInputTokens int64

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



type CacheMissSystemChanged struct { Type: "system\_changed"; CacheMissedInputTokens }

A `cache_miss_reason` for a request whose `system` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type SystemChanged

defaultsystem\_changed

CacheMissedInputTokens int64

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



type CacheMissToolsChanged struct { Type: "tools\_changed"; CacheMissedInputTokens }

A `cache_miss_reason` for a request whose `tools` differ from the previous request's, for example because tools were added, removed, or reordered.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type ToolsChanged

defaulttools\_changed

CacheMissedInputTokens int64

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



type CacheMissMessagesChanged struct { Type: "messages\_changed"; CacheMissedInputTokens }

A `cache_miss_reason` for a request whose `messages` differ from the previous request's in an earlier entry, instead of only having entries appended. The `model`, `system`, and `tools` match.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type MessagesChanged

defaultmessages\_changed

CacheMissedInputTokens int64

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



type CacheMissPreviousMessageNotFound struct { Type: "previous\_message\_not\_found" }

A `cache_miss_reason` for when the API doesn't have a stored record of the request that `diagnostics.previous_message_id` references.

This doesn't mean that this request changed.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type PreviousMessageNotFound

defaultprevious\_message\_not\_found



type CacheMissUnavailable struct { Type: "unavailable" }

A `cache_miss_reason` for when the API can't give a diagnosis. The request itself was processed normally.

This includes a request whose `model`, `system`, and `tools` match the previous request's but whose other prompt-affecting parameters, such as `thinking` or `tool_choice`, differ.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type Unavailable

defaultunavailable



type CacheMissSystemChanged struct { Type: "system\_changed"; CacheMissedInputTokens }

A `cache_miss_reason` for a request whose `system` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type SystemChanged

defaultsystem\_changed

CacheMissedInputTokens int64

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



type CacheMissToolsChanged struct { Type: "tools\_changed"; CacheMissedInputTokens }

A `cache_miss_reason` for a request whose `tools` differ from the previous request's, for example because tools were added, removed, or reordered.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type ToolsChanged

defaulttools\_changed

CacheMissedInputTokens int64

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



type CacheMissUnavailable struct { Type: "unavailable" }

A `cache_miss_reason` for when the API can't give a diagnosis. The request itself was processed normally.

This includes a request whose `model`, `system`, and `tools` match the previous request's but whose other prompt-affecting parameters, such as `thinking` or `tool_choice`, differ.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type Unavailable

defaultunavailable



type CitationCharLocation struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type CharLocation

defaultchar\_location

CitedText string



DocumentIndex int64

minimum0

DocumentTitle string

EndCharIndex int64

FileID string



StartCharIndex int64

minimum0



type CitationCharLocationParam struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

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

type CitationContentBlockLocation struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type ContentBlockLocation

defaultcontent\_block\_location



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



DocumentIndex int64

minimum0

DocumentTitle string



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

FileID string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0



type CitationContentBlockLocationParam struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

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

type CitationPageLocation struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type PageLocation

defaultpage\_location

CitedText string



DocumentIndex int64

minimum0

DocumentTitle string

EndPageNumber int64

FileID string



StartPageNumber int64

minimum1



type CitationPageLocationParam struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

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

type CitationSearchResultLocationParam struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }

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

type CitationWebSearchResultLocationParam struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }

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

type CitationsConfig struct { Enabled }



Enabled bool

defaultfalse



type CitationsConfigParam struct { Enabled }

Enabled bool Optional



type CitationsDelta struct { Type: "citations\_delta"; Citation }



Type CitationsDelta

defaultcitations\_delta



Citation CitationsDeltaCitationUnion

One of the following:



type CitationCharLocation struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type CharLocation

defaultchar\_location

CitedText string



DocumentIndex int64

minimum0

DocumentTitle string

EndCharIndex int64

FileID string



StartCharIndex int64

minimum0



type CitationPageLocation struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type PageLocation

defaultpage\_location

CitedText string



DocumentIndex int64

minimum0

DocumentTitle string

EndPageNumber int64

FileID string



StartPageNumber int64

minimum1



type CitationContentBlockLocation struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type ContentBlockLocation

defaultcontent\_block\_location



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



DocumentIndex int64

minimum0

DocumentTitle string



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

FileID string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0



type CitationsWebSearchResultLocation struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }



Type WebSearchResultLocation

defaultweb\_search\_result\_location

CitedText string

EncryptedIndex string



Title string

maxLength512

URL string



type CitationsSearchResultLocation struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }



Type SearchResultLocation

defaultsearch\_result\_location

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

type CitationsSearchResultLocation struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }



Type SearchResultLocation

defaultsearch\_result\_location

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

type CitationsWebSearchResultLocation struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }



Type WebSearchResultLocation

defaultweb\_search\_result\_location

CitedText string

EncryptedIndex string



Title string

maxLength512

URL string



type CodeExecutionOutputBlock struct { Type: "code\_execution\_output"; FileID }



Type CodeExecutionOutput

defaultcode\_execution\_output

FileID string



type CodeExecutionOutputBlockParam struct { Type: "code\_execution\_output"; FileID }

Type CodeExecutionOutput

FileID string



type CodeExecutionResultBlock struct { Type: "code\_execution\_result"; Content; ReturnCode; /\* 2 more \*/ }



Type CodeExecutionResult

defaultcode\_execution\_result



Content [][CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)



Type CodeExecutionOutput

defaultcode\_execution\_output

FileID string

ReturnCode int64

Stderr string

Stdout string



type CodeExecutionResultBlockParam struct { Type: "code\_execution\_result"; Content; ReturnCode; /\* 2 more \*/ }

Type CodeExecutionResult



Content [][CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Type CodeExecutionOutput

FileID string

ReturnCode int64

Stderr string

Stdout string



type CodeExecutionTool20250522Param struct { Type: "code\_execution\_20250522"; Name; AllowedCallers; /\* 3 more \*/ }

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type CodeExecutionTool20250825Param struct { Type: "code\_execution\_20250825"; Name; AllowedCallers; /\* 3 more \*/ }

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type CodeExecutionTool20260120Param struct { Type: "code\_execution\_20260120"; Name; AllowedCallers; /\* 3 more \*/ }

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type CodeExecutionTool20260521Param struct { Type: "code\_execution\_20260521"; Name; AllowedCallers; /\* 3 more \*/ }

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type CodeExecutionToolResultBlock struct { Type: "code\_execution\_tool\_result"; Content; ToolUseID }



Type CodeExecutionToolResult

defaultcode\_execution\_tool\_result



Content [CodeExecutionToolResultBlockContentUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:



type CodeExecutionToolResultError struct { Type: "code\_execution\_tool\_result\_error"; ErrorCode }



Type CodeExecutionToolResultError

defaultcode\_execution\_tool\_result\_error



ErrorCode [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const CodeExecutionToolResultErrorCodeInvalidToolInput [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const CodeExecutionToolResultErrorCodeUnavailable [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const CodeExecutionToolResultErrorCodeTooManyRequests [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const CodeExecutionToolResultErrorCodeExecutionTimeExceeded [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "execution\_time\_exceeded"



type CodeExecutionResultBlock struct { Type: "code\_execution\_result"; Content; ReturnCode; /\* 2 more \*/ }



Type CodeExecutionResult

defaultcode\_execution\_result



Content [][CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)



Type CodeExecutionOutput

defaultcode\_execution\_output

FileID string

ReturnCode int64

Stderr string

Stdout string



type EncryptedCodeExecutionResultBlock struct { Type: "encrypted\_code\_execution\_result"; Content; EncryptedStdout; /\* 2 more \*/ }

Code execution result with encrypted stdout for PFC + web\_search results.



Type EncryptedCodeExecutionResult

defaultencrypted\_code\_execution\_result



Content [][CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)



Type CodeExecutionOutput

defaultcode\_execution\_output

FileID string

EncryptedStdout string

ReturnCode int64

Stderr string



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type CodeExecutionToolResultBlockContentUnion interface{…}

One of the following:



type CodeExecutionToolResultError struct { Type: "code\_execution\_tool\_result\_error"; ErrorCode }



Type CodeExecutionToolResultError

defaultcode\_execution\_tool\_result\_error



ErrorCode [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const CodeExecutionToolResultErrorCodeInvalidToolInput [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const CodeExecutionToolResultErrorCodeUnavailable [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const CodeExecutionToolResultErrorCodeTooManyRequests [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const CodeExecutionToolResultErrorCodeExecutionTimeExceeded [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "execution\_time\_exceeded"



type CodeExecutionResultBlock struct { Type: "code\_execution\_result"; Content; ReturnCode; /\* 2 more \*/ }



Type CodeExecutionResult

defaultcode\_execution\_result



Content [][CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)



Type CodeExecutionOutput

defaultcode\_execution\_output

FileID string

ReturnCode int64

Stderr string

Stdout string



type EncryptedCodeExecutionResultBlock struct { Type: "encrypted\_code\_execution\_result"; Content; EncryptedStdout; /\* 2 more \*/ }

Code execution result with encrypted stdout for PFC + web\_search results.



Type EncryptedCodeExecutionResult

defaultencrypted\_code\_execution\_result



Content [][CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)



Type CodeExecutionOutput

defaultcode\_execution\_output

FileID string

EncryptedStdout string

ReturnCode int64

Stderr string



type CodeExecutionToolResultBlockParam struct { Type: "code\_execution\_tool\_result"; Content; ToolUseID; CacheControl }

Type CodeExecutionToolResult



Content [CodeExecutionToolResultBlockParamContentUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:



type CodeExecutionToolResultErrorParam struct { Type: "code\_execution\_tool\_result\_error"; ErrorCode }

Type CodeExecutionToolResultError



ErrorCode [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const CodeExecutionToolResultErrorCodeInvalidToolInput [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const CodeExecutionToolResultErrorCodeUnavailable [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const CodeExecutionToolResultErrorCodeTooManyRequests [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const CodeExecutionToolResultErrorCodeExecutionTimeExceeded [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "execution\_time\_exceeded"



type CodeExecutionResultBlockParam struct { Type: "code\_execution\_result"; Content; ReturnCode; /\* 2 more \*/ }

Type CodeExecutionResult



Content [][CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Type CodeExecutionOutput

FileID string

ReturnCode int64

Stderr string

Stdout string



type EncryptedCodeExecutionResultBlockParam struct { Type: "encrypted\_code\_execution\_result"; Content; EncryptedStdout; /\* 2 more \*/ }

Code execution result with encrypted stdout for PFC + web\_search results.

Type EncryptedCodeExecutionResult



Content [][CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Type CodeExecutionOutput

FileID string

EncryptedStdout string

ReturnCode int64

Stderr string



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



type CodeExecutionToolResultBlockParamContentUnion interface{…}

One of the following:



type CodeExecutionToolResultErrorParam struct { Type: "code\_execution\_tool\_result\_error"; ErrorCode }

Type CodeExecutionToolResultError



ErrorCode [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const CodeExecutionToolResultErrorCodeInvalidToolInput [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const CodeExecutionToolResultErrorCodeUnavailable [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const CodeExecutionToolResultErrorCodeTooManyRequests [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const CodeExecutionToolResultErrorCodeExecutionTimeExceeded [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "execution\_time\_exceeded"



type CodeExecutionResultBlockParam struct { Type: "code\_execution\_result"; Content; ReturnCode; /\* 2 more \*/ }

Type CodeExecutionResult



Content [][CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Type CodeExecutionOutput

FileID string

ReturnCode int64

Stderr string

Stdout string



type EncryptedCodeExecutionResultBlockParam struct { Type: "encrypted\_code\_execution\_result"; Content; EncryptedStdout; /\* 2 more \*/ }

Code execution result with encrypted stdout for PFC + web\_search results.

Type EncryptedCodeExecutionResult



Content [][CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Type CodeExecutionOutput

FileID string

EncryptedStdout string

ReturnCode int64

Stderr string



type CodeExecutionToolResultError struct { Type: "code\_execution\_tool\_result\_error"; ErrorCode }



Type CodeExecutionToolResultError

defaultcode\_execution\_tool\_result\_error



ErrorCode [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const CodeExecutionToolResultErrorCodeInvalidToolInput [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const CodeExecutionToolResultErrorCodeUnavailable [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const CodeExecutionToolResultErrorCodeTooManyRequests [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const CodeExecutionToolResultErrorCodeExecutionTimeExceeded [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "execution\_time\_exceeded"



type CodeExecutionToolResultErrorCode string

One of the following:

const CodeExecutionToolResultErrorCodeInvalidToolInput [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const CodeExecutionToolResultErrorCodeUnavailable [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const CodeExecutionToolResultErrorCodeTooManyRequests [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const CodeExecutionToolResultErrorCodeExecutionTimeExceeded [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "execution\_time\_exceeded"



type CodeExecutionToolResultErrorParam struct { Type: "code\_execution\_tool\_result\_error"; ErrorCode }

Type CodeExecutionToolResultError



ErrorCode [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const CodeExecutionToolResultErrorCodeInvalidToolInput [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const CodeExecutionToolResultErrorCodeUnavailable [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const CodeExecutionToolResultErrorCodeTooManyRequests [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const CodeExecutionToolResultErrorCodeExecutionTimeExceeded [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "execution\_time\_exceeded"



type ComputerCursorPositionConfigParam struct { DeferLoading; Enabled }

`cursor_position`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

type ComputerCursorPositionInput struct{…}

Get the current (x, y) pixel coordinate of the cursor.



type ComputerCursorPositionToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

Input [ComputerCursorPositionInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Get the current (x, y) pixel coordinate of the cursor.

Name CursorPosition

ToolsetName Computer



type ComputerDoubleClickConfigParam struct { DeferLoading; Enabled }

`double_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type ComputerDoubleClickInput struct { Coordinate; Text }

Double-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



Coordinate []int64 Optional

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



type ComputerDoubleClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [ComputerDoubleClickInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Double-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



Coordinate []int64 Optional

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

Name DoubleClick

ToolsetName Computer



type ComputerHoldKeyConfigParam struct { DeferLoading; Enabled }

`hold_key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type ComputerHoldKeyInput struct { Duration; Text }

Hold down a key or key-combination for a specified duration. Uses the same key
syntax as `key`.



Duration int64

Duration to hold the key, in seconds.

maximum300

Text string

The key or key-combination to hold.



type ComputerHoldKeyToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [ComputerHoldKeyInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Hold down a key or key-combination for a specified duration. Uses the same key
syntax as `key`.



Duration int64

Duration to hold the key, in seconds.

maximum300

Text string

The key or key-combination to hold.

Name HoldKey

ToolsetName Computer



type ComputerKeyConfigParam struct { DeferLoading; Enabled }

`key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type ComputerKeyInput struct { Text; Repeat }

Press a key or key-combination on the keyboard. Use "+" to combine modifiers with
a key (e.g. "ctrl+s", "alt+Tab", "ctrl+shift+Escape"). Key names are
case-insensitive; common names like "Return", "Tab", "Escape", "Up", "Down",
"Left", "Right", "Home", "End", "Page\_Up", "Page\_Down", "Delete", "BackSpace" are
supported.

Text string

The key or key-combination to press.



Repeat int64 Optional

Number of times to repeat the key press. Default is 1.

minimum1

maximum100



type ComputerKeyToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [ComputerKeyInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Press a key or key-combination on the keyboard. Use "+" to combine modifiers with
a key (e.g. "ctrl+s", "alt+Tab", "ctrl+shift+Escape"). Key names are
case-insensitive; common names like "Return", "Tab", "Escape", "Up", "Down",
"Left", "Right", "Home", "End", "Page\_Up", "Page\_Down", "Delete", "BackSpace" are
supported.

Text string

The key or key-combination to press.



Repeat int64 Optional

Number of times to repeat the key press. Default is 1.

minimum1

maximum100

Name Key

ToolsetName Computer



type ComputerLeftClickConfigParam struct { DeferLoading; Enabled }

`left_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type ComputerLeftClickDragConfigParam struct { DeferLoading; Enabled }

`left_click_drag`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type ComputerLeftClickDragInput struct { Coordinate; StartCoordinate; Text }

Click and drag the cursor from `start_coordinate` to `coordinate`.



Coordinate []int64

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2



StartCoordinate []int64

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



type ComputerLeftClickDragToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [ComputerLeftClickDragInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Click and drag the cursor from `start_coordinate` to `coordinate`.



Coordinate []int64

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2



StartCoordinate []int64

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

Name LeftClickDrag

ToolsetName Computer



type ComputerLeftClickInput struct { Coordinate; Text }

Click the left mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



Coordinate []int64 Optional

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



type ComputerLeftClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [ComputerLeftClickInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Click the left mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



Coordinate []int64 Optional

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

Name LeftClick

ToolsetName Computer



type ComputerLeftMouseDownConfigParam struct { DeferLoading; Enabled }

`left_mouse_down`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

type ComputerLeftMouseDownInput struct{…}

Press and hold the left mouse button at the current cursor position.



type ComputerLeftMouseDownToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

Input [ComputerLeftMouseDownInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Press and hold the left mouse button at the current cursor position.

Name LeftMouseDown

ToolsetName Computer



type ComputerLeftMouseUpConfigParam struct { DeferLoading; Enabled }

`left_mouse_up`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

type ComputerLeftMouseUpInput struct{…}

Release the left mouse button.



type ComputerLeftMouseUpToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

Input [ComputerLeftMouseUpInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Release the left mouse button.

Name LeftMouseUp

ToolsetName Computer



type ComputerMiddleClickConfigParam struct { DeferLoading; Enabled }

`middle_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type ComputerMiddleClickInput struct { Coordinate; Text }

Click the middle mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



Coordinate []int64 Optional

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



type ComputerMiddleClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [ComputerMiddleClickInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Click the middle mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



Coordinate []int64 Optional

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

Name MiddleClick

ToolsetName Computer



type ComputerMouseMoveConfigParam struct { DeferLoading; Enabled }

`mouse_move`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type ComputerMouseMoveInput struct { Coordinate }

Move the cursor to a specified (x, y) pixel coordinate. Use this ONLY to hover
without clicking; otherwise use a click action directly.



Coordinate []int64

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2



type ComputerMouseMoveToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [ComputerMouseMoveInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Move the cursor to a specified (x, y) pixel coordinate. Use this ONLY to hover
without clicking; otherwise use a click action directly.



Coordinate []int64

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Name MouseMove

ToolsetName Computer



type ComputerRightClickConfigParam struct { DeferLoading; Enabled }

`right_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type ComputerRightClickInput struct { Coordinate; Text }

Click the right mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



Coordinate []int64 Optional

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



type ComputerRightClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [ComputerRightClickInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Click the right mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



Coordinate []int64 Optional

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

Name RightClick

ToolsetName Computer



type ComputerScreenshotConfigParam struct { DeferLoading; Enabled }

`screenshot`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

type ComputerScreenshotInput struct{…}

Take a screenshot of the screen.



type ComputerScreenshotToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

Input [ComputerScreenshotInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Take a screenshot of the screen.

Name Screenshot

ToolsetName Computer



type ComputerScrollConfigParam struct { DeferLoading; Enabled }

`scroll`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type ComputerScrollDirection string

One of the following:

const ComputerScrollDirectionUp [ComputerScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "up"

const ComputerScrollDirectionDown [ComputerScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "down"

const ComputerScrollDirectionLeft [ComputerScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "left"

const ComputerScrollDirectionRight [ComputerScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "right"



type ComputerScrollInput struct { ScrollAmount; ScrollDirection; Coordinate; Text }

Scroll the screen at the specified (x, y) pixel coordinate, or the current cursor
position if `coordinate` is omitted. Do NOT use PageUp/PageDown to scroll.

ScrollAmount int64

Number of 'clicks' of the scroll wheel.



ScrollDirection [ComputerScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const ComputerScrollDirectionUp [ComputerScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "up"

const ComputerScrollDirectionDown [ComputerScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "down"

const ComputerScrollDirectionLeft [ComputerScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "left"

const ComputerScrollDirectionRight [ComputerScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "right"



Coordinate []int64 Optional

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



type ComputerScrollToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [ComputerScrollInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Scroll the screen at the specified (x, y) pixel coordinate, or the current cursor
position if `coordinate` is omitted. Do NOT use PageUp/PageDown to scroll.

ScrollAmount int64

Number of 'clicks' of the scroll wheel.



ScrollDirection [ComputerScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const ComputerScrollDirectionUp [ComputerScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "up"

const ComputerScrollDirectionDown [ComputerScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "down"

const ComputerScrollDirectionLeft [ComputerScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "left"

const ComputerScrollDirectionRight [ComputerScrollDirection](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "right"



Coordinate []int64 Optional

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

Name Scroll

ToolsetName Computer



type ComputerToolUseBlockUnion interface{…}

One of the following:



type ComputerKeyToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerHoldKeyToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerTypeToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerCursorPositionToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerMouseMoveToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerLeftMouseDownToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerLeftMouseUpToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerLeftClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerLeftClickDragToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerRightClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerMiddleClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerDoubleClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerTripleClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerScrollToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerWaitToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerScreenshotToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerZoomToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerToolset20260801Param struct { Type: "computer\_toolset\_20260801"; CacheControl; Configs }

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Configs [ComputerToolsetConfigsParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



Type [ComputerTypeConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`type`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



CursorPosition [ComputerCursorPositionConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`cursor_position`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



DoubleClick [ComputerDoubleClickConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`double_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



HoldKey [ComputerHoldKeyConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`hold_key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Key [ComputerKeyConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftClick [ComputerLeftClickConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`left_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftClickDrag [ComputerLeftClickDragConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`left_click_drag`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftMouseDown [ComputerLeftMouseDownConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`left_mouse_down`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftMouseUp [ComputerLeftMouseUpConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`left_mouse_up`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



MiddleClick [ComputerMiddleClickConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`middle_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



MouseMove [ComputerMouseMoveConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`mouse_move`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



RightClick [ComputerRightClickConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`right_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Screenshot [ComputerScreenshotConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`screenshot`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Scroll [ComputerScrollConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`scroll`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



TripleClick [ComputerTripleClickConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`triple_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Wait [ComputerWaitConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`wait`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Zoom [ComputerZoomConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`zoom`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type ComputerToolsetConfigsParam struct { Type; CursorPosition; DoubleClick; /\* 14 more \*/ }

Per-member configuration for `computer_toolset_20260801`: one
optional field per member tool, keyed by the member name — the same
name the member's `tool_use` blocks carry. Every member is an
accepted key, and a member's defaults apply wherever its key is
absent. Unknown keys are rejected: the field set is this toolset
version's complete member set.



Type [ComputerTypeConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`type`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



CursorPosition [ComputerCursorPositionConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`cursor_position`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



DoubleClick [ComputerDoubleClickConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`double_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



HoldKey [ComputerHoldKeyConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`hold_key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Key [ComputerKeyConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftClick [ComputerLeftClickConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`left_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftClickDrag [ComputerLeftClickDragConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`left_click_drag`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftMouseDown [ComputerLeftMouseDownConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`left_mouse_down`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftMouseUp [ComputerLeftMouseUpConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`left_mouse_up`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



MiddleClick [ComputerMiddleClickConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`middle_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



MouseMove [ComputerMouseMoveConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`mouse_move`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



RightClick [ComputerRightClickConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`right_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Screenshot [ComputerScreenshotConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`screenshot`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Scroll [ComputerScrollConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`scroll`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



TripleClick [ComputerTripleClickConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`triple_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Wait [ComputerWaitConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`wait`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Zoom [ComputerZoomConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

`zoom`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type ComputerTripleClickConfigParam struct { DeferLoading; Enabled }

`triple_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type ComputerTripleClickInput struct { Coordinate; Text }

Triple-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



Coordinate []int64 Optional

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



type ComputerTripleClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [ComputerTripleClickInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Triple-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



Coordinate []int64 Optional

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

Name TripleClick

ToolsetName Computer



type ComputerTypeConfigParam struct { DeferLoading; Enabled }

`type`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type ComputerTypeInput struct { Text }

Type a string of text on the keyboard.

Text string

The text to type.



type ComputerTypeToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [ComputerTypeInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Type a string of text on the keyboard.

Text string

The text to type.

Name Type

ToolsetName Computer



type ComputerWaitConfigParam struct { DeferLoading; Enabled }

`wait`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type ComputerWaitInput struct { Duration }

Wait for a specified duration.



Duration int64

Duration to wait, in seconds.

maximum300



type ComputerWaitToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [ComputerWaitInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Wait for a specified duration.



Duration int64

Duration to wait, in seconds.

maximum300

Name Wait

ToolsetName Computer



type ComputerZoomConfigParam struct { DeferLoading; Enabled }

`zoom`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type ComputerZoomInput struct { Region }

Take a screenshot of a rectangular region. Region coordinates are in the
full-screenshot space (not physical display pixels). The crop is scaled up to
fill the image budget so fine details become legible.



Region []int64

(x0, y0, x1, y1): The region to capture.

minItems4

maxItems4



type ComputerZoomToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller [ToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Input [ComputerZoomInput](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Take a screenshot of a rectangular region. Region coordinates are in the
full-screenshot space (not physical display pixels). The crop is scaled up to
fill the image budget so fine details become legible.



Region []int64

(x0, y0, x1, y1): The region to capture.

minItems4

maxItems4

Name Zoom

ToolsetName Computer



type Container struct { ID; ExpiresAt; Skills }

Information about the container used in the request (for the code execution tool)

ID string

Identifier for the container used in this request



ExpiresAt Time

The time at which the container will expire.

formatdate-time



Skills [][ContainerSkill](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Skills loaded in the container



Type ContainerSkillType

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

const ContainerSkillTypeAnthropic ContainerSkillType = "anthropic"

const ContainerSkillTypeCustom ContainerSkillType = "custom"



SkillID string

Skill ID

minLength1

maxLength64



Version string

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



type ContainerParams struct { ID; Skills }

Container parameters with skills to be loaded.

ID string Optional

Container id



Skills [][SkillParams](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

List of skills to load in the container

maxItems20



Type SkillParamsType

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

const SkillParamsTypeAnthropic SkillParamsType = "anthropic"

const SkillParamsTypeCustom SkillParamsType = "custom"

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



type ContainerSkill struct { Type; SkillID; Version }

A skill that was loaded in a container (response model).



Type ContainerSkillType

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

const ContainerSkillTypeAnthropic ContainerSkillType = "anthropic"

const ContainerSkillTypeCustom ContainerSkillType = "custom"



SkillID string

Skill ID

minLength1

maxLength64



Version string

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



type ContainerUploadBlock struct { Type: "container\_upload"; FileID }

Response model for a file uploaded to the container.



Type ContainerUpload

defaultcontainer\_upload

FileID string



type ContainerUploadBlockParam struct { Type: "container\_upload"; FileID; CacheControl }

A content block that represents a file to be uploaded to the container
Files uploaded via this block will be available in the container's input directory.

Type ContainerUpload

FileID string



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



type ContentBlockUnion interface{…}

One of the following:



type TextBlock struct { Type: "text"; Citations; Text }



type ThinkingBlock struct { Type: "thinking"; Signature; Thinking }



Type Thinking

defaultthinking



Signature string

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

Thinking string

The text of Claude's thinking process for this block.



type RedactedThinkingBlock struct { Type: "redacted\_thinking"; Data }



Type RedactedThinking

defaultredacted\_thinking



Data string

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



type ToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ServerToolUseBlock struct { Type: "server\_tool\_use"; ID; Caller; /\* 2 more \*/ }



type WebSearchToolResultBlock struct { Type: "web\_search\_tool\_result"; Caller; Content; ToolUseID }



type WebFetchToolResultBlock struct { Type: "web\_fetch\_tool\_result"; Caller; Content; ToolUseID }



type CodeExecutionToolResultBlock struct { Type: "code\_execution\_tool\_result"; Content; ToolUseID }



Type CodeExecutionToolResult

defaultcode\_execution\_tool\_result



Content [CodeExecutionToolResultBlockContentUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BashCodeExecutionToolResultBlock struct { Type: "bash\_code\_execution\_tool\_result"; Content; ToolUseID }



type TextEditorCodeExecutionToolResultBlock struct { Type: "text\_editor\_code\_execution\_tool\_result"; Content; ToolUseID }



type ToolSearchToolResultBlock struct { Type: "tool\_search\_tool\_result"; Content; ToolUseID }



type ContainerUploadBlock struct { Type: "container\_upload"; FileID }

Response model for a file uploaded to the container.



Type ContainerUpload

defaultcontainer\_upload

FileID string



type ContentBlockParamUnion interface{…}

One of the following:



type TextBlockParam struct { Type: "text"; Text; CacheControl; Citations }



type ImageBlockParam struct { Type: "image"; Source; CacheControl; Transformations }



type DocumentBlockParam struct { Type: "document"; Source; CacheControl; /\* 3 more \*/ }



type SearchResultBlockParam struct { Type: "search\_result"; Content; Source; /\* 3 more \*/ }



type ThinkingBlockParam struct { Type: "thinking"; Signature; Thinking }

Type Thinking



Signature string

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

Thinking string

The `thinking` text of this block as returned by the API.



type RedactedThinkingBlockParam struct { Type: "redacted\_thinking"; Data }

Type RedactedThinking

Data string

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



type ToolUseBlockParam struct { Type: "tool\_use"; ID; Input; /\* 4 more \*/ }



type ToolResultBlockParam struct { Type: "tool\_result"; ToolUseID; CacheControl; /\* 3 more \*/ }



type ServerToolUseBlockParam struct { Type: "server\_tool\_use"; ID; Input; /\* 3 more \*/ }



type WebSearchToolResultBlockParam struct { Type: "web\_search\_tool\_result"; Content; ToolUseID; /\* 2 more \*/ }



type WebFetchToolResultBlockParam struct { Type: "web\_fetch\_tool\_result"; Content; ToolUseID; /\* 2 more \*/ }



type CodeExecutionToolResultBlockParam struct { Type: "code\_execution\_tool\_result"; Content; ToolUseID; CacheControl }

Type CodeExecutionToolResult



Content [CodeExecutionToolResultBlockParamContentUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



type BashCodeExecutionToolResultBlockParam struct { Type: "bash\_code\_execution\_tool\_result"; Content; ToolUseID; CacheControl }



type TextEditorCodeExecutionToolResultBlockParam struct { Type: "text\_editor\_code\_execution\_tool\_result"; Content; ToolUseID; CacheControl }



type ToolSearchToolResultBlockParam struct { Type: "tool\_search\_tool\_result"; Content; ToolUseID; CacheControl }



type ContainerUploadBlockParam struct { Type: "container\_upload"; FileID; CacheControl }

A content block that represents a file to be uploaded to the container
Files uploaded via this block will be available in the container's input directory.

Type ContainerUpload

FileID string



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



type ContentBlockSourceParam struct { Type: "content"; Content }

Type Content



Content ContentBlockSourceContentUnionParam

One of the following:

string



[][ContentBlockSourceContentItemUnionParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:



type TextBlockParam struct { Type: "text"; Text; CacheControl; Citations }

Type Text



Text string

minLength1



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Citations [][TextCitationParamUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

One of the following:



type CitationCharLocationParam struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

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

type CitationPageLocationParam struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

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

type CitationContentBlockLocationParam struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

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

type CitationWebSearchResultLocationParam struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }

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

type CitationSearchResultLocationParam struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }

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

type ImageBlockParam struct { Type: "image"; Source; CacheControl; Transformations }

Type Image



Source ImageBlockParamSourceUnion

One of the following:



type Base64ImageSourceParam struct { Type: "base64"; Data; MediaType }

Type Base64



Data string

formatbyte



MediaType Base64ImageSourceMediaType

One of the following:

const Base64ImageSourceMediaTypeImageJPEG Base64ImageSourceMediaType = "image/jpeg"

const Base64ImageSourceMediaTypeImagePNG Base64ImageSourceMediaType = "image/png"

const Base64ImageSourceMediaTypeImageGIF Base64ImageSourceMediaType = "image/gif"

const Base64ImageSourceMediaTypeImageWebP Base64ImageSourceMediaType = "image/webp"



type URLImageSourceParam struct { Type: "url"; URL }

Type URL

URL string



type FileImageSourceParam struct { Type: "file"; FileID }

Type File

FileID string



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Transformations [ImageTransformationsParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



OversizedImage ImageTransformationsParamOversizedImage Optional

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

const ImageTransformationsParamOversizedImageDownsize ImageTransformationsParamOversizedImage = "downsize"

const ImageTransformationsParamOversizedImageError ImageTransformationsParamOversizedImage = "error"



type ContentBlockSourceContentItemUnionParam interface{…}

One of the following:



type TextBlockParam struct { Type: "text"; Text; CacheControl; Citations }

Type Text



Text string

minLength1



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Citations [][TextCitationParamUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

One of the following:



type CitationCharLocationParam struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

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

type CitationPageLocationParam struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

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

type CitationContentBlockLocationParam struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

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

type CitationWebSearchResultLocationParam struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }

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

type CitationSearchResultLocationParam struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }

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

type ImageBlockParam struct { Type: "image"; Source; CacheControl; Transformations }

Type Image



Source ImageBlockParamSourceUnion

One of the following:



type Base64ImageSourceParam struct { Type: "base64"; Data; MediaType }

Type Base64



Data string

formatbyte



MediaType Base64ImageSourceMediaType

One of the following:

const Base64ImageSourceMediaTypeImageJPEG Base64ImageSourceMediaType = "image/jpeg"

const Base64ImageSourceMediaTypeImagePNG Base64ImageSourceMediaType = "image/png"

const Base64ImageSourceMediaTypeImageGIF Base64ImageSourceMediaType = "image/gif"

const Base64ImageSourceMediaTypeImageWebP Base64ImageSourceMediaType = "image/webp"



type URLImageSourceParam struct { Type: "url"; URL }

Type URL

URL string



type FileImageSourceParam struct { Type: "file"; FileID }

Type File

FileID string



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Transformations [ImageTransformationsParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



OversizedImage ImageTransformationsParamOversizedImage Optional

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

const ImageTransformationsParamOversizedImageDownsize ImageTransformationsParamOversizedImage = "downsize"

const ImageTransformationsParamOversizedImageError ImageTransformationsParamOversizedImage = "error"



type Diagnostics struct { CacheMissReason }

Request-level diagnostics: why the prompt cache could not fully reuse
the prefix of the request named by `diagnostics.previous_message_id`.



CacheMissReason [CacheMissReasonUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed.

One of the following:



type CacheMissModelChanged struct { Type: "model\_changed"; CacheMissedInputTokens }

A `cache_miss_reason` for a request whose `model` or `speed` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type ModelChanged

defaultmodel\_changed

CacheMissedInputTokens int64

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



type CacheMissSystemChanged struct { Type: "system\_changed"; CacheMissedInputTokens }

A `cache_miss_reason` for a request whose `system` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type SystemChanged

defaultsystem\_changed

CacheMissedInputTokens int64

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



type CacheMissToolsChanged struct { Type: "tools\_changed"; CacheMissedInputTokens }

A `cache_miss_reason` for a request whose `tools` differ from the previous request's, for example because tools were added, removed, or reordered.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type ToolsChanged

defaulttools\_changed

CacheMissedInputTokens int64

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



type CacheMissMessagesChanged struct { Type: "messages\_changed"; CacheMissedInputTokens }

A `cache_miss_reason` for a request whose `messages` differ from the previous request's in an earlier entry, instead of only having entries appended. The `model`, `system`, and `tools` match.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type MessagesChanged

defaultmessages\_changed

CacheMissedInputTokens int64

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



type CacheMissPreviousMessageNotFound struct { Type: "previous\_message\_not\_found" }

A `cache_miss_reason` for when the API doesn't have a stored record of the request that `diagnostics.previous_message_id` references.

This doesn't mean that this request changed.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type PreviousMessageNotFound

defaultprevious\_message\_not\_found



type CacheMissUnavailable struct { Type: "unavailable" }

A `cache_miss_reason` for when the API can't give a diagnosis. The request itself was processed normally.

This includes a request whose `model`, `system`, and `tools` match the previous request's but whose other prompt-affecting parameters, such as `thinking` or `tool_choice`, differ.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type Unavailable

defaultunavailable



type DiagnosticsParam struct { PreviousMessageID }

Request-level diagnostics. Currently carries the previous response
id for prompt-cache divergence reporting.



PreviousMessageID string Optional

The `id` (`msg_...`) from this client's previous /v1/messages response. The server compares that request's prompt fingerprint against this one and returns `diagnostics.cache_miss_reason` when the prompt-cache prefix could not be reused. Pass `null` on the first turn to opt in without a prior message to compare.

maxLength256



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type DocumentBlock struct { Type: "document"; Citations; Source; Title }



Type Document

defaultdocument



Citations [CitationsConfig](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Citation configuration for the document



Enabled bool

defaultfalse



Source DocumentBlockSourceUnion

One of the following:



type Base64PDFSource struct { Type: "base64"; Data; MediaType }

Type Base64



Data string

formatbyte

MediaType ApplicationPDF



type PlainTextSource struct { Type: "text"; Data; MediaType }

Type Text

Data string

MediaType TextPlain

Title string

The title of the document



type DocumentBlockParam struct { Type: "document"; Source; CacheControl; /\* 3 more \*/ }

Type Document



Source DocumentBlockParamSourceUnion

One of the following:



type Base64PDFSource struct { Type: "base64"; Data; MediaType }

Type Base64



Data string

formatbyte

MediaType ApplicationPDF



type PlainTextSource struct { Type: "text"; Data; MediaType }

Type Text

Data string

MediaType TextPlain



type ContentBlockSourceParam struct { Type: "content"; Content }

Type Content



Content ContentBlockSourceContentUnionParam

One of the following:

string



[][ContentBlockSourceContentItemUnionParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:



type TextBlockParam struct { Type: "text"; Text; CacheControl; Citations }



type ImageBlockParam struct { Type: "image"; Source; CacheControl; Transformations }



type URLPDFSourceParam struct { Type: "url"; URL }

Type URL

URL string



type FileDocumentSourceParam struct { Type: "file"; FileID }

Type File

FileID string



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Citations [CitationsConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Enabled bool Optional



Context string Optional

minLength1



Title string Optional

minLength1

maxLength500



type EncryptedCodeExecutionResultBlock struct { Type: "encrypted\_code\_execution\_result"; Content; EncryptedStdout; /\* 2 more \*/ }

Code execution result with encrypted stdout for PFC + web\_search results.



Type EncryptedCodeExecutionResult

defaultencrypted\_code\_execution\_result



Content [][CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)



Type CodeExecutionOutput

defaultcode\_execution\_output

FileID string

EncryptedStdout string

ReturnCode int64

Stderr string



type EncryptedCodeExecutionResultBlockParam struct { Type: "encrypted\_code\_execution\_result"; Content; EncryptedStdout; /\* 2 more \*/ }

Code execution result with encrypted stdout for PFC + web\_search results.

Type EncryptedCodeExecutionResult



Content [][CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Type CodeExecutionOutput

FileID string

EncryptedStdout string

ReturnCode int64

Stderr string



type FileDocumentSourceParam struct { Type: "file"; FileID }

Type File

FileID string



type FileImageSourceParam struct { Type: "file"; FileID }

Type File

FileID string



type ImageBlockParam struct { Type: "image"; Source; CacheControl; Transformations }

Type Image



Source ImageBlockParamSourceUnion

One of the following:



type Base64ImageSourceParam struct { Type: "base64"; Data; MediaType }

Type Base64



Data string

formatbyte



MediaType Base64ImageSourceMediaType

One of the following:

const Base64ImageSourceMediaTypeImageJPEG Base64ImageSourceMediaType = "image/jpeg"

const Base64ImageSourceMediaTypeImagePNG Base64ImageSourceMediaType = "image/png"

const Base64ImageSourceMediaTypeImageGIF Base64ImageSourceMediaType = "image/gif"

const Base64ImageSourceMediaTypeImageWebP Base64ImageSourceMediaType = "image/webp"



type URLImageSourceParam struct { Type: "url"; URL }

Type URL

URL string



type FileImageSourceParam struct { Type: "file"; FileID }

Type File

FileID string



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Transformations [ImageTransformationsParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



OversizedImage ImageTransformationsParamOversizedImage Optional

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

const ImageTransformationsParamOversizedImageDownsize ImageTransformationsParamOversizedImage = "downsize"

const ImageTransformationsParamOversizedImageError ImageTransformationsParamOversizedImage = "error"



type ImageTransformationsParam struct { OversizedImage }

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



OversizedImage ImageTransformationsParamOversizedImage Optional

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

const ImageTransformationsParamOversizedImageDownsize ImageTransformationsParamOversizedImage = "downsize"

const ImageTransformationsParamOversizedImageError ImageTransformationsParamOversizedImage = "error"



type InputJSONDelta struct { Type: "input\_json\_delta"; PartialJSON }



Type InputJSONDelta

defaultinput\_json\_delta

PartialJSON string



type JSONOutputFormatParam struct { Type: "json\_schema"; Schema }

Type JSONSchema

Schema map[string]any

The JSON schema of the format



type MemoryTool20250818Param struct { Type: "memory\_20250818"; Name; AllowedCallers; /\* 4 more \*/ }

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type Message struct { Type: "message"; ID; Container; /\* 8 more \*/ }



Type Message

Object type.

For Messages, this is always `"message"`.

defaultmessage



ID string

Unique object identifier.

The format and length of IDs may change over time.



Container [Container](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.

ID string

Identifier for the container used in this request



ExpiresAt Time

The time at which the container will expire.

formatdate-time



Skills [][ContainerSkill](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Skills loaded in the container



Type ContainerSkillType

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

const ContainerSkillTypeAnthropic ContainerSkillType = "anthropic"

const ContainerSkillTypeCustom ContainerSkillType = "custom"



SkillID string

Skill ID

minLength1

maxLength64



Version string

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



Content [][ContentBlockUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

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

type TextBlock struct { Type: "text"; Citations; Text }



type ThinkingBlock struct { Type: "thinking"; Signature; Thinking }



Type Thinking

defaultthinking



Signature string

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

Thinking string

The text of Claude's thinking process for this block.



type RedactedThinkingBlock struct { Type: "redacted\_thinking"; Data }



Type RedactedThinking

defaultredacted\_thinking



Data string

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



type ToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ServerToolUseBlock struct { Type: "server\_tool\_use"; ID; Caller; /\* 2 more \*/ }



type WebSearchToolResultBlock struct { Type: "web\_search\_tool\_result"; Caller; Content; ToolUseID }



type WebFetchToolResultBlock struct { Type: "web\_fetch\_tool\_result"; Caller; Content; ToolUseID }



type CodeExecutionToolResultBlock struct { Type: "code\_execution\_tool\_result"; Content; ToolUseID }



Type CodeExecutionToolResult

defaultcode\_execution\_tool\_result



Content [CodeExecutionToolResultBlockContentUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BashCodeExecutionToolResultBlock struct { Type: "bash\_code\_execution\_tool\_result"; Content; ToolUseID }



type TextEditorCodeExecutionToolResultBlock struct { Type: "text\_editor\_code\_execution\_tool\_result"; Content; ToolUseID }



type ToolSearchToolResultBlock struct { Type: "tool\_search\_tool\_result"; Content; ToolUseID }



type ContainerUploadBlock struct { Type: "container\_upload"; FileID }

Response model for a file uploaded to the container.



Type ContainerUpload

defaultcontainer\_upload

FileID string



Diagnostics [Diagnostics](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Request-level diagnostics. `null` when the request did not supply `diagnostics`, or when it did and no prompt-cache divergence was detected.



CacheMissReason [CacheMissReasonUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed.

One of the following:



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



Role Assistant

Conversational role of the generated message.

This will always be `"assistant"`.

defaultassistant



StopDetails [RefusalStopDetails](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.



Type Refusal

defaultrefusal



Category RefusalStopDetailsCategory

The policy category that triggered the refusal.

`null` when the refusal doesn't map to a named category.

One of the following:

const RefusalStopDetailsCategoryCyber RefusalStopDetailsCategory = "cyber"

The request could enable cyber harm, such as malware or exploit development. Benign cybersecurity work can also trigger this category.

const RefusalStopDetailsCategoryBio RefusalStopDetailsCategory = "bio"

The request could enable biological harm, such as dangerous lab methods. Beneficial life sciences work can also trigger this category.

const RefusalStopDetailsCategoryFrontierLLM RefusalStopDetailsCategory = "frontier\_llm"

The request could assist the development of competing AI models, which is restricted under [Anthropic's commercial terms](https://www.anthropic.com/legal/commercial-terms). Benign machine learning work can also trigger this category.

const RefusalStopDetailsCategoryReasoningExtraction RefusalStopDetailsCategory = "reasoning\_extraction"

The request asks the model to reproduce its internal reasoning in the response text. To get reasoning in a structured form instead, use [adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking).

const RefusalStopDetailsCategoryGeneralHarms RefusalStopDetailsCategory = "general\_harms"

The request could be related to an area that was determined as harmful. Benign work might sometimes trigger this category.



Explanation string

Human-readable explanation of the refusal.

This text is not guaranteed to be stable. `null` when no explanation is available for the category.



StopReason [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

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

const StopReasonEndTurn [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "end\_turn"

const StopReasonMaxTokens [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "max\_tokens"

const StopReasonStopSequence [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "stop\_sequence"

const StopReasonToolUse [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "tool\_use"

const StopReasonPauseTurn [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "pause\_turn"

const StopReasonRefusal [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "refusal"

const StopReasonModelContextWindowExceeded [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "model\_context\_window\_exceeded"



StopSequence string

Which custom stop sequence was generated, if any.

This value will be a non-null string if one of your custom stop sequences was generated.



Usage [Usage](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



type MessageCountTokensToolUnionParam interface{…}

One of the following:



type ToolParam struct { Type: "custom"; InputSchema; Name; /\* 7 more \*/ }



type ToolBash20250124Param struct { Type: "bash\_20250124"; Name; AllowedCallers; /\* 4 more \*/ }



type CodeExecutionTool20250522Param struct { Type: "code\_execution\_20250522"; Name; AllowedCallers; /\* 3 more \*/ }



type CodeExecutionTool20250825Param struct { Type: "code\_execution\_20250825"; Name; AllowedCallers; /\* 3 more \*/ }



type CodeExecutionTool20260120Param struct { Type: "code\_execution\_20260120"; Name; AllowedCallers; /\* 3 more \*/ }

Code execution tool with REPL state persistence (daemon mode + gVisor checkpoint).



type CodeExecutionTool20260521Param struct { Type: "code\_execution\_20260521"; Name; AllowedCallers; /\* 3 more \*/ }

Code execution tool with REPL state persistence.



type BrowserToolset20260801Param struct { Type: "browser\_toolset\_20260801"; CacheControl; Configs }

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.

Type BrowserToolset20260801



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Configs [BrowserToolsetConfigsParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



type MemoryTool20250818Param struct { Type: "memory\_20250818"; Name; AllowedCallers; /\* 4 more \*/ }



type ComputerToolset20260801Param struct { Type: "computer\_toolset\_20260801"; CacheControl; Configs }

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Configs [ComputerToolsetConfigsParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



type ToolTextEditor20250124Param struct { Type: "text\_editor\_20250124"; Name; AllowedCallers; /\* 4 more \*/ }



type ToolTextEditor20250429Param struct { Type: "text\_editor\_20250429"; Name; AllowedCallers; /\* 4 more \*/ }



type ToolTextEditor20250728Param struct { Type: "text\_editor\_20250728"; Name; AllowedCallers; /\* 5 more \*/ }



type WebSearchTool20250305Param struct { Type: "web\_search\_20250305"; Name; AllowedCallers; /\* 7 more \*/ }



type WebFetchTool20250910Param struct { Type: "web\_fetch\_20250910"; Name; AllowedCallers; /\* 9 more \*/ }



type WebSearchTool20260209Param struct { Type: "web\_search\_20260209"; Name; AllowedCallers; /\* 7 more \*/ }



type WebFetchTool20260209Param struct { Type: "web\_fetch\_20260209"; Name; AllowedCallers; /\* 9 more \*/ }



type WebFetchTool20260309Param struct { Type: "web\_fetch\_20260309"; Name; AllowedCallers; /\* 10 more \*/ }

Web fetch tool with use\_cache parameter for bypassing cached content.



type WebSearchTool20260318Param struct { Type: "web\_search\_20260318"; Name; AllowedCallers; /\* 8 more \*/ }



type WebFetchTool20260318Param struct { Type: "web\_fetch\_20260318"; Name; AllowedCallers; /\* 11 more \*/ }



type ToolSearchToolBm25\_20251119Param struct { Type; Name; AllowedCallers; /\* 3 more \*/ }



type ToolSearchToolRegex20251119Param struct { Type; Name; AllowedCallers; /\* 3 more \*/ }



type MessageCreateParamsContainerUnion interface{…}

Container identifier for reuse across requests.

One of the following:



type ContainerParams struct { ID; Skills }

Container parameters with skills to be loaded.

ID string Optional

Container id



Skills [][SkillParams](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

List of skills to load in the container

maxItems20



Type SkillParamsType

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

const SkillParamsTypeAnthropic SkillParamsType = "anthropic"

const SkillParamsTypeCustom SkillParamsType = "custom"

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

type MessageDeltaUsage struct { CacheCreationInputTokens; CacheReadInputTokens; InputTokens; /\* 3 more \*/ }



CacheCreationInputTokens int64

The cumulative number of input tokens used to create the cache entry.

minimum0



CacheReadInputTokens int64

The cumulative number of input tokens read from the cache.

minimum0



InputTokens int64

The cumulative number of input tokens which were used.

minimum0

OutputTokens int64

The cumulative number of output tokens which were used.



OutputTokensDetails [OutputTokensDetails](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Breakdown of output tokens by category.

`output_tokens` remains the inclusive, authoritative total used for billing.
This object provides a read-only decomposition for observability — for example,
how many of the billed output tokens were spent on internal reasoning that may
have been summarized before being returned to you.



ThinkingTokens int64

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

ServerToolUse [ServerToolUsage](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The number of server tool requests.



WebFetchRequests int64

The number of web fetch tool requests.

default0

minimum0



WebSearchRequests int64

The number of web search tool requests.

default0

minimum0



type MessageParam struct { Content; Role }



Content [][ContentBlockParamUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:



[][ContentBlockParamUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:



type TextBlockParam struct { Type: "text"; Text; CacheControl; Citations }



type ImageBlockParam struct { Type: "image"; Source; CacheControl; Transformations }



type DocumentBlockParam struct { Type: "document"; Source; CacheControl; /\* 3 more \*/ }



type SearchResultBlockParam struct { Type: "search\_result"; Content; Source; /\* 3 more \*/ }



type ThinkingBlockParam struct { Type: "thinking"; Signature; Thinking }

Type Thinking



Signature string

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

Thinking string

The `thinking` text of this block as returned by the API.



type RedactedThinkingBlockParam struct { Type: "redacted\_thinking"; Data }

Type RedactedThinking

Data string

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



type ToolUseBlockParam struct { Type: "tool\_use"; ID; Input; /\* 4 more \*/ }



type ToolResultBlockParam struct { Type: "tool\_result"; ToolUseID; CacheControl; /\* 3 more \*/ }



type ServerToolUseBlockParam struct { Type: "server\_tool\_use"; ID; Input; /\* 3 more \*/ }



type WebSearchToolResultBlockParam struct { Type: "web\_search\_tool\_result"; Content; ToolUseID; /\* 2 more \*/ }



type WebFetchToolResultBlockParam struct { Type: "web\_fetch\_tool\_result"; Content; ToolUseID; /\* 2 more \*/ }



type CodeExecutionToolResultBlockParam struct { Type: "code\_execution\_tool\_result"; Content; ToolUseID; CacheControl }

Type CodeExecutionToolResult



Content [CodeExecutionToolResultBlockParamContentUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



type BashCodeExecutionToolResultBlockParam struct { Type: "bash\_code\_execution\_tool\_result"; Content; ToolUseID; CacheControl }



type TextEditorCodeExecutionToolResultBlockParam struct { Type: "text\_editor\_code\_execution\_tool\_result"; Content; ToolUseID; CacheControl }



type ToolSearchToolResultBlockParam struct { Type: "tool\_search\_tool\_result"; Content; ToolUseID; CacheControl }



type ContainerUploadBlockParam struct { Type: "container\_upload"; FileID; CacheControl }

A content block that represents a file to be uploaded to the container
Files uploaded via this block will be available in the container's input directory.

Type ContainerUpload

FileID string



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Role MessageParamRole

One of the following:

const MessageParamRoleUser MessageParamRole = "user"

const MessageParamRoleAssistant MessageParamRole = "assistant"

const MessageParamRoleSystem MessageParamRole = "system"



type MessageTokensCount struct { InputTokens }

InputTokens int64

The total number of tokens across the provided list of messages, system prompt, and tools.



type MetadataParam struct { UserID }



UserID string Optional

An external identifier for the user who is associated with the request.

This should be a uuid, hash value, or other opaque identifier. Anthropic may use this id to help detect abuse. Do not include any identifying information such as name, email address, or phone number.

maxLength512



type Model string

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

type OutputConfigParam struct { Effort; Format }



Effort OutputConfigEffort Optional

How much effort the model should put into its response. Higher effort levels may result in more thorough analysis but take longer.

Valid values are `low`, `medium`, `high`, `xhigh`, or `max`.

One of the following:

const OutputConfigEffortLow OutputConfigEffort = "low"

const OutputConfigEffortMedium OutputConfigEffort = "medium"

const OutputConfigEffortHigh OutputConfigEffort = "high"

const OutputConfigEffortXhigh OutputConfigEffort = "xhigh"

const OutputConfigEffortMax OutputConfigEffort = "max"



Format [JSONOutputFormatParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

A schema to specify Claude's output format in responses. See [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)

Type JSONSchema

Schema map[string]any

The JSON schema of the format



type OutputTokensDetails struct { ThinkingTokens }



ThinkingTokens int64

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

type PlainTextSource struct { Type: "text"; Data; MediaType }

Type Text

Data string

MediaType TextPlain



type RawContentBlockDeltaUnion interface{…}

One of the following:



type TextDelta struct { Type: "text\_delta"; Text }



Type TextDelta

defaulttext\_delta

Text string



type InputJSONDelta struct { Type: "input\_json\_delta"; PartialJSON }



Type InputJSONDelta

defaultinput\_json\_delta

PartialJSON string



type CitationsDelta struct { Type: "citations\_delta"; Citation }



type ThinkingDelta struct { Type: "thinking\_delta"; Thinking }



Type ThinkingDelta

defaultthinking\_delta

Thinking string

The incremental `thinking` text for this content block. Concatenate the `thinking` values of successive `thinking_delta` events to assemble the block's full `thinking` value.



type SignatureDelta struct { Type: "signature\_delta"; Signature }



Type SignatureDelta

defaultsignature\_delta

Signature string

The `signature` for this thinking block: an opaque value used to verify that the block was generated by Claude when it is passed back to the API. Delivered in a `signature_delta` event just before the block's `content_block_stop` event.



type ContentBlockDeltaEvent struct { Type: "content\_block\_delta"; Delta; Index }



Type ContentBlockDelta

defaultcontent\_block\_delta



Delta [RawContentBlockDeltaUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:



type TextDelta struct { Type: "text\_delta"; Text }



Type TextDelta

defaulttext\_delta

Text string



type InputJSONDelta struct { Type: "input\_json\_delta"; PartialJSON }



Type InputJSONDelta

defaultinput\_json\_delta

PartialJSON string



type CitationsDelta struct { Type: "citations\_delta"; Citation }



type ThinkingDelta struct { Type: "thinking\_delta"; Thinking }



Type ThinkingDelta

defaultthinking\_delta

Thinking string

The incremental `thinking` text for this content block. Concatenate the `thinking` values of successive `thinking_delta` events to assemble the block's full `thinking` value.



type SignatureDelta struct { Type: "signature\_delta"; Signature }



Type SignatureDelta

defaultsignature\_delta

Signature string

The `signature` for this thinking block: an opaque value used to verify that the block was generated by Claude when it is passed back to the API. Delivered in a `signature_delta` event just before the block's `content_block_stop` event.

Index int64



type ContentBlockStartEvent struct { Type: "content\_block\_start"; ContentBlock; Index }



Type ContentBlockStart

defaultcontent\_block\_start



ContentBlock ContentBlockStartEventContentBlockUnion

One of the following:



type TextBlock struct { Type: "text"; Citations; Text }



type ThinkingBlock struct { Type: "thinking"; Signature; Thinking }



Type Thinking

defaultthinking



Signature string

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

Thinking string

The text of Claude's thinking process for this block.



type RedactedThinkingBlock struct { Type: "redacted\_thinking"; Data }



Type RedactedThinking

defaultredacted\_thinking



Data string

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



type ToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ServerToolUseBlock struct { Type: "server\_tool\_use"; ID; Caller; /\* 2 more \*/ }



type WebSearchToolResultBlock struct { Type: "web\_search\_tool\_result"; Caller; Content; ToolUseID }



type WebFetchToolResultBlock struct { Type: "web\_fetch\_tool\_result"; Caller; Content; ToolUseID }



type CodeExecutionToolResultBlock struct { Type: "code\_execution\_tool\_result"; Content; ToolUseID }



Type CodeExecutionToolResult

defaultcode\_execution\_tool\_result



Content [CodeExecutionToolResultBlockContentUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BashCodeExecutionToolResultBlock struct { Type: "bash\_code\_execution\_tool\_result"; Content; ToolUseID }



type TextEditorCodeExecutionToolResultBlock struct { Type: "text\_editor\_code\_execution\_tool\_result"; Content; ToolUseID }



type ToolSearchToolResultBlock struct { Type: "tool\_search\_tool\_result"; Content; ToolUseID }



type ContainerUploadBlock struct { Type: "container\_upload"; FileID }

Response model for a file uploaded to the container.



Type ContainerUpload

defaultcontainer\_upload

FileID string

Index int64



type ContentBlockStopEvent struct { Type: "content\_block\_stop"; Index }



Type ContentBlockStop

defaultcontent\_block\_stop

Index int64



type MessageDeltaEvent struct { Type: "message\_delta"; Delta; Usage }



Type MessageDelta

defaultmessage\_delta



Delta MessageDeltaEventDelta



Container [Container](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.

ID string

Identifier for the container used in this request



ExpiresAt Time

The time at which the container will expire.

formatdate-time



Skills [][ContainerSkill](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Skills loaded in the container



Type ContainerSkillType

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

const ContainerSkillTypeAnthropic ContainerSkillType = "anthropic"

const ContainerSkillTypeCustom ContainerSkillType = "custom"



SkillID string

Skill ID

minLength1

maxLength64



Version string

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



StopDetails [RefusalStopDetails](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.



Type Refusal

defaultrefusal



Category RefusalStopDetailsCategory

The policy category that triggered the refusal.

`null` when the refusal doesn't map to a named category.

One of the following:

const RefusalStopDetailsCategoryCyber RefusalStopDetailsCategory = "cyber"

The request could enable cyber harm, such as malware or exploit development. Benign cybersecurity work can also trigger this category.

const RefusalStopDetailsCategoryBio RefusalStopDetailsCategory = "bio"

The request could enable biological harm, such as dangerous lab methods. Beneficial life sciences work can also trigger this category.

const RefusalStopDetailsCategoryFrontierLLM RefusalStopDetailsCategory = "frontier\_llm"

The request could assist the development of competing AI models, which is restricted under [Anthropic's commercial terms](https://www.anthropic.com/legal/commercial-terms). Benign machine learning work can also trigger this category.

const RefusalStopDetailsCategoryReasoningExtraction RefusalStopDetailsCategory = "reasoning\_extraction"

The request asks the model to reproduce its internal reasoning in the response text. To get reasoning in a structured form instead, use [adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking).

const RefusalStopDetailsCategoryGeneralHarms RefusalStopDetailsCategory = "general\_harms"

The request could be related to an area that was determined as harmful. Benign work might sometimes trigger this category.



Explanation string

Human-readable explanation of the refusal.

This text is not guaranteed to be stable. `null` when no explanation is available for the category.



StopReason [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const StopReasonEndTurn [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "end\_turn"

const StopReasonMaxTokens [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "max\_tokens"

const StopReasonStopSequence [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "stop\_sequence"

const StopReasonToolUse [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "tool\_use"

const StopReasonPauseTurn [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "pause\_turn"

const StopReasonRefusal [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "refusal"

const StopReasonModelContextWindowExceeded [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "model\_context\_window\_exceeded"

StopSequence string



Usage [MessageDeltaUsage](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



CacheCreationInputTokens int64

The cumulative number of input tokens used to create the cache entry.

minimum0



CacheReadInputTokens int64

The cumulative number of input tokens read from the cache.

minimum0



InputTokens int64

The cumulative number of input tokens which were used.

minimum0

OutputTokens int64

The cumulative number of output tokens which were used.



OutputTokensDetails [OutputTokensDetails](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Breakdown of output tokens by category.

`output_tokens` remains the inclusive, authoritative total used for billing.
This object provides a read-only decomposition for observability — for example,
how many of the billed output tokens were spent on internal reasoning that may
have been summarized before being returned to you.



ThinkingTokens int64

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

ServerToolUse [ServerToolUsage](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The number of server tool requests.



WebFetchRequests int64

The number of web fetch tool requests.

default0

minimum0



WebSearchRequests int64

The number of web search tool requests.

default0

minimum0



type MessageStartEvent struct { Type: "message\_start"; Message }



Type MessageStart

defaultmessage\_start



Message [Message](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)



Type Message

Object type.

For Messages, this is always `"message"`.

defaultmessage



ID string

Unique object identifier.

The format and length of IDs may change over time.



Container [Container](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.

ID string

Identifier for the container used in this request



ExpiresAt Time

The time at which the container will expire.

formatdate-time



Skills [][ContainerSkill](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Skills loaded in the container



Type ContainerSkillType

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

const ContainerSkillTypeAnthropic ContainerSkillType = "anthropic"

const ContainerSkillTypeCustom ContainerSkillType = "custom"



SkillID string

Skill ID

minLength1

maxLength64



Version string

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



Content [][ContentBlockUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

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

type TextBlock struct { Type: "text"; Citations; Text }



type ThinkingBlock struct { Type: "thinking"; Signature; Thinking }



Type Thinking

defaultthinking



Signature string

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

Thinking string

The text of Claude's thinking process for this block.



type RedactedThinkingBlock struct { Type: "redacted\_thinking"; Data }



Type RedactedThinking

defaultredacted\_thinking



Data string

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



type ToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ServerToolUseBlock struct { Type: "server\_tool\_use"; ID; Caller; /\* 2 more \*/ }



type WebSearchToolResultBlock struct { Type: "web\_search\_tool\_result"; Caller; Content; ToolUseID }



type WebFetchToolResultBlock struct { Type: "web\_fetch\_tool\_result"; Caller; Content; ToolUseID }



type CodeExecutionToolResultBlock struct { Type: "code\_execution\_tool\_result"; Content; ToolUseID }



Type CodeExecutionToolResult

defaultcode\_execution\_tool\_result



Content [CodeExecutionToolResultBlockContentUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BashCodeExecutionToolResultBlock struct { Type: "bash\_code\_execution\_tool\_result"; Content; ToolUseID }



type TextEditorCodeExecutionToolResultBlock struct { Type: "text\_editor\_code\_execution\_tool\_result"; Content; ToolUseID }



type ToolSearchToolResultBlock struct { Type: "tool\_search\_tool\_result"; Content; ToolUseID }



type ContainerUploadBlock struct { Type: "container\_upload"; FileID }

Response model for a file uploaded to the container.



Type ContainerUpload

defaultcontainer\_upload

FileID string



Diagnostics [Diagnostics](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Request-level diagnostics. `null` when the request did not supply `diagnostics`, or when it did and no prompt-cache divergence was detected.



CacheMissReason [CacheMissReasonUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed.

One of the following:



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



Role Assistant

Conversational role of the generated message.

This will always be `"assistant"`.

defaultassistant



StopDetails [RefusalStopDetails](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.



Type Refusal

defaultrefusal



Category RefusalStopDetailsCategory

The policy category that triggered the refusal.

`null` when the refusal doesn't map to a named category.

One of the following:

const RefusalStopDetailsCategoryCyber RefusalStopDetailsCategory = "cyber"

The request could enable cyber harm, such as malware or exploit development. Benign cybersecurity work can also trigger this category.

const RefusalStopDetailsCategoryBio RefusalStopDetailsCategory = "bio"

The request could enable biological harm, such as dangerous lab methods. Beneficial life sciences work can also trigger this category.

const RefusalStopDetailsCategoryFrontierLLM RefusalStopDetailsCategory = "frontier\_llm"

The request could assist the development of competing AI models, which is restricted under [Anthropic's commercial terms](https://www.anthropic.com/legal/commercial-terms). Benign machine learning work can also trigger this category.

const RefusalStopDetailsCategoryReasoningExtraction RefusalStopDetailsCategory = "reasoning\_extraction"

The request asks the model to reproduce its internal reasoning in the response text. To get reasoning in a structured form instead, use [adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking).

const RefusalStopDetailsCategoryGeneralHarms RefusalStopDetailsCategory = "general\_harms"

The request could be related to an area that was determined as harmful. Benign work might sometimes trigger this category.



Explanation string

Human-readable explanation of the refusal.

This text is not guaranteed to be stable. `null` when no explanation is available for the category.



StopReason [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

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

const StopReasonEndTurn [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "end\_turn"

const StopReasonMaxTokens [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "max\_tokens"

const StopReasonStopSequence [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "stop\_sequence"

const StopReasonToolUse [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "tool\_use"

const StopReasonPauseTurn [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "pause\_turn"

const StopReasonRefusal [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "refusal"

const StopReasonModelContextWindowExceeded [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "model\_context\_window\_exceeded"



StopSequence string

Which custom stop sequence was generated, if any.

This value will be a non-null string if one of your custom stop sequences was generated.



Usage [Usage](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



type MessageStopEvent struct { Type: "message\_stop" }



Type MessageStop

defaultmessage\_stop



type MessageStreamEventUnion interface{…}

One of the following:



type MessageStartEvent struct { Type: "message\_start"; Message }



Type MessageStart

defaultmessage\_start



Message [Message](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)



type MessageDeltaEvent struct { Type: "message\_delta"; Delta; Usage }



type MessageStopEvent struct { Type: "message\_stop" }



Type MessageStop

defaultmessage\_stop



type ContentBlockStartEvent struct { Type: "content\_block\_start"; ContentBlock; Index }



type ContentBlockDeltaEvent struct { Type: "content\_block\_delta"; Delta; Index }



Type ContentBlockDelta

defaultcontent\_block\_delta



Delta [RawContentBlockDeltaUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

Index int64



type ContentBlockStopEvent struct { Type: "content\_block\_stop"; Index }



Type ContentBlockStop

defaultcontent\_block\_stop

Index int64



type RedactedThinkingBlock struct { Type: "redacted\_thinking"; Data }



Type RedactedThinking

defaultredacted\_thinking



Data string

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



type RedactedThinkingBlockParam struct { Type: "redacted\_thinking"; Data }

Type RedactedThinking

Data string

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



type RefusalStopDetails struct { Type: "refusal"; Category; Explanation }

Structured information about a refusal.



Type Refusal

defaultrefusal



Category RefusalStopDetailsCategory

The policy category that triggered the refusal.

`null` when the refusal doesn't map to a named category.

One of the following:

const RefusalStopDetailsCategoryCyber RefusalStopDetailsCategory = "cyber"

The request could enable cyber harm, such as malware or exploit development. Benign cybersecurity work can also trigger this category.

const RefusalStopDetailsCategoryBio RefusalStopDetailsCategory = "bio"

The request could enable biological harm, such as dangerous lab methods. Beneficial life sciences work can also trigger this category.

const RefusalStopDetailsCategoryFrontierLLM RefusalStopDetailsCategory = "frontier\_llm"

The request could assist the development of competing AI models, which is restricted under [Anthropic's commercial terms](https://www.anthropic.com/legal/commercial-terms). Benign machine learning work can also trigger this category.

const RefusalStopDetailsCategoryReasoningExtraction RefusalStopDetailsCategory = "reasoning\_extraction"

The request asks the model to reproduce its internal reasoning in the response text. To get reasoning in a structured form instead, use [adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking).

const RefusalStopDetailsCategoryGeneralHarms RefusalStopDetailsCategory = "general\_harms"

The request could be related to an area that was determined as harmful. Benign work might sometimes trigger this category.



Explanation string

Human-readable explanation of the refusal.

This text is not guaranteed to be stable. `null` when no explanation is available for the category.



type SearchResultBlockParam struct { Type: "search\_result"; Content; Source; /\* 3 more \*/ }

Type SearchResult



Content [][TextBlockParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Type Text



Text string

minLength1



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Citations [][TextCitationParamUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

One of the following:



type CitationCharLocationParam struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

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

type CitationPageLocationParam struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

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

type CitationContentBlockLocationParam struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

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

type CitationWebSearchResultLocationParam struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }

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

type CitationSearchResultLocationParam struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Citations [CitationsConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Enabled bool Optional



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolUsage struct { WebFetchRequests; WebSearchRequests }



WebFetchRequests int64

The number of web fetch tool requests.

default0

minimum0



WebSearchRequests int64

The number of web search tool requests.

default0

minimum0



type ServerToolUseBlock struct { Type: "server\_tool\_use"; ID; Caller; /\* 2 more \*/ }



Type ServerToolUse

defaultserver\_tool\_use



ID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Caller ServerToolUseBlockCallerUnion

default{"type":"direct"}

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

Input map[string]any



Name ServerToolUseBlockName

One of the following:

const ServerToolUseBlockNameWebSearch ServerToolUseBlockName = "web\_search"

const ServerToolUseBlockNameWebFetch ServerToolUseBlockName = "web\_fetch"

const ServerToolUseBlockNameCodeExecution ServerToolUseBlockName = "code\_execution"

const ServerToolUseBlockNameBashCodeExecution ServerToolUseBlockName = "bash\_code\_execution"

const ServerToolUseBlockNameTextEditorCodeExecution ServerToolUseBlockName = "text\_editor\_code\_execution"

const ServerToolUseBlockNameToolSearchToolRegex ServerToolUseBlockName = "tool\_search\_tool\_regex"

const ServerToolUseBlockNameToolSearchToolBm25 ServerToolUseBlockName = "tool\_search\_tool\_bm25"



type ServerToolUseBlockParam struct { Type: "server\_tool\_use"; ID; Input; /\* 3 more \*/ }

Type ServerToolUse



ID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

Input map[string]any



Name ServerToolUseBlockParamName

One of the following:

const ServerToolUseBlockParamNameWebSearch ServerToolUseBlockParamName = "web\_search"

const ServerToolUseBlockParamNameWebFetch ServerToolUseBlockParamName = "web\_fetch"

const ServerToolUseBlockParamNameCodeExecution ServerToolUseBlockParamName = "code\_execution"

const ServerToolUseBlockParamNameBashCodeExecution ServerToolUseBlockParamName = "bash\_code\_execution"

const ServerToolUseBlockParamNameTextEditorCodeExecution ServerToolUseBlockParamName = "text\_editor\_code\_execution"

const ServerToolUseBlockParamNameToolSearchToolRegex ServerToolUseBlockParamName = "tool\_search\_tool\_regex"

const ServerToolUseBlockParamNameToolSearchToolBm25 ServerToolUseBlockParamName = "tool\_search\_tool\_bm25"



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Caller ServerToolUseBlockParamCallerUnion Optional

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type SignatureDelta struct { Type: "signature\_delta"; Signature }



Type SignatureDelta

defaultsignature\_delta

Signature string

The `signature` for this thinking block: an opaque value used to verify that the block was generated by Claude when it is passed back to the API. Delivered in a `signature_delta` event just before the block's `content_block_stop` event.



type SkillParams struct { Type; SkillID; Version }

Specification for a skill to be loaded in a container (request model).



Type SkillParamsType

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

const SkillParamsTypeAnthropic SkillParamsType = "anthropic"

const SkillParamsTypeCustom SkillParamsType = "custom"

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



type StopReason string

One of the following:

const StopReasonEndTurn [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "end\_turn"

const StopReasonMaxTokens [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "max\_tokens"

const StopReasonStopSequence [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "stop\_sequence"

const StopReasonToolUse [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "tool\_use"

const StopReasonPauseTurn [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "pause\_turn"

const StopReasonRefusal [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "refusal"

const StopReasonModelContextWindowExceeded [StopReason](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "model\_context\_window\_exceeded"



type TextBlock struct { Type: "text"; Citations; Text }



Type Text

defaulttext



Citations [][TextCitationUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Citations supporting the text block.

The type of citation returned will depend on the type of document being cited. Citing a PDF results in `page_location`, plain text results in `char_location`, and content document results in `content_block_location`.

One of the following:



type CitationCharLocation struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type CharLocation

defaultchar\_location

CitedText string



DocumentIndex int64

minimum0

DocumentTitle string

EndCharIndex int64

FileID string



StartCharIndex int64

minimum0



type CitationPageLocation struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type PageLocation

defaultpage\_location

CitedText string



DocumentIndex int64

minimum0

DocumentTitle string

EndPageNumber int64

FileID string



StartPageNumber int64

minimum1



type CitationContentBlockLocation struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type ContentBlockLocation

defaultcontent\_block\_location



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



DocumentIndex int64

minimum0

DocumentTitle string



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

FileID string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0



type CitationsWebSearchResultLocation struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }



Type WebSearchResultLocation

defaultweb\_search\_result\_location

CitedText string

EncryptedIndex string



Title string

maxLength512

URL string



type CitationsSearchResultLocation struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }



Type SearchResultLocation

defaultsearch\_result\_location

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

Text string



type TextBlockParam struct { Type: "text"; Text; CacheControl; Citations }

Type Text



Text string

minLength1



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Citations [][TextCitationParamUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

One of the following:



type CitationCharLocationParam struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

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

type CitationPageLocationParam struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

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

type CitationContentBlockLocationParam struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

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

type CitationWebSearchResultLocationParam struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }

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

type CitationSearchResultLocationParam struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }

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

type TextCitationUnion interface{…}

One of the following:



type CitationCharLocation struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type CharLocation

defaultchar\_location

CitedText string



DocumentIndex int64

minimum0

DocumentTitle string

EndCharIndex int64

FileID string



StartCharIndex int64

minimum0



type CitationPageLocation struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type PageLocation

defaultpage\_location

CitedText string



DocumentIndex int64

minimum0

DocumentTitle string

EndPageNumber int64

FileID string



StartPageNumber int64

minimum1



type CitationContentBlockLocation struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type ContentBlockLocation

defaultcontent\_block\_location



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



DocumentIndex int64

minimum0

DocumentTitle string



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

FileID string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0



type CitationsWebSearchResultLocation struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }



Type WebSearchResultLocation

defaultweb\_search\_result\_location

CitedText string

EncryptedIndex string



Title string

maxLength512

URL string



type CitationsSearchResultLocation struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }



Type SearchResultLocation

defaultsearch\_result\_location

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

type TextCitationParamUnion interface{…}

One of the following:



type CitationCharLocationParam struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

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

type CitationPageLocationParam struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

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

type CitationContentBlockLocationParam struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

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

type CitationWebSearchResultLocationParam struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }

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

type CitationSearchResultLocationParam struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }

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

type TextDelta struct { Type: "text\_delta"; Text }



Type TextDelta

defaulttext\_delta

Text string



type TextEditorCodeExecutionCreateResultBlock struct { Type: "text\_editor\_code\_execution\_create\_result"; IsFileUpdate }



Type TextEditorCodeExecutionCreateResult

defaulttext\_editor\_code\_execution\_create\_result

IsFileUpdate bool



type TextEditorCodeExecutionCreateResultBlockParam struct { Type: "text\_editor\_code\_execution\_create\_result"; IsFileUpdate }

Type TextEditorCodeExecutionCreateResult

IsFileUpdate bool



type TextEditorCodeExecutionStrReplaceResultBlock struct { Type: "text\_editor\_code\_execution\_str\_replace\_result"; Lines; NewLines; /\* 3 more \*/ }



Type TextEditorCodeExecutionStrReplaceResult

defaulttext\_editor\_code\_execution\_str\_replace\_result

Lines []string

NewLines int64

NewStart int64

OldLines int64

OldStart int64



type TextEditorCodeExecutionStrReplaceResultBlockParam struct { Type: "text\_editor\_code\_execution\_str\_replace\_result"; Lines; NewLines; /\* 3 more \*/ }

Type TextEditorCodeExecutionStrReplaceResult

Lines []string Optional

NewLines int64 Optional

NewStart int64 Optional

OldLines int64 Optional

OldStart int64 Optional



type TextEditorCodeExecutionToolResultBlock struct { Type: "text\_editor\_code\_execution\_tool\_result"; Content; ToolUseID }



Type TextEditorCodeExecutionToolResult

defaulttext\_editor\_code\_execution\_tool\_result



Content TextEditorCodeExecutionToolResultBlockContentUnion

One of the following:



type TextEditorCodeExecutionToolResultError struct { Type: "text\_editor\_code\_execution\_tool\_result\_error"; ErrorCode; ErrorMessage }



Type TextEditorCodeExecutionToolResultError

defaulttext\_editor\_code\_execution\_tool\_result\_error



ErrorCode [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const TextEditorCodeExecutionToolResultErrorCodeInvalidToolInput [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const TextEditorCodeExecutionToolResultErrorCodeUnavailable [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const TextEditorCodeExecutionToolResultErrorCodeTooManyRequests [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const TextEditorCodeExecutionToolResultErrorCodeExecutionTimeExceeded [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "execution\_time\_exceeded"

const TextEditorCodeExecutionToolResultErrorCodeFileNotFound [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "file\_not\_found"

ErrorMessage string



type TextEditorCodeExecutionViewResultBlock struct { Type: "text\_editor\_code\_execution\_view\_result"; Content; FileType; /\* 3 more \*/ }



Type TextEditorCodeExecutionViewResult

defaulttext\_editor\_code\_execution\_view\_result

Content string



FileType TextEditorCodeExecutionViewResultBlockFileType

One of the following:

const TextEditorCodeExecutionViewResultBlockFileTypeText TextEditorCodeExecutionViewResultBlockFileType = "text"

const TextEditorCodeExecutionViewResultBlockFileTypeImage TextEditorCodeExecutionViewResultBlockFileType = "image"

const TextEditorCodeExecutionViewResultBlockFileTypePDF TextEditorCodeExecutionViewResultBlockFileType = "pdf"

NumLines int64

StartLine int64

TotalLines int64



type TextEditorCodeExecutionCreateResultBlock struct { Type: "text\_editor\_code\_execution\_create\_result"; IsFileUpdate }



Type TextEditorCodeExecutionCreateResult

defaulttext\_editor\_code\_execution\_create\_result

IsFileUpdate bool



type TextEditorCodeExecutionStrReplaceResultBlock struct { Type: "text\_editor\_code\_execution\_str\_replace\_result"; Lines; NewLines; /\* 3 more \*/ }



Type TextEditorCodeExecutionStrReplaceResult

defaulttext\_editor\_code\_execution\_str\_replace\_result

Lines []string

NewLines int64

NewStart int64

OldLines int64

OldStart int64



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type TextEditorCodeExecutionToolResultBlockParam struct { Type: "text\_editor\_code\_execution\_tool\_result"; Content; ToolUseID; CacheControl }

Type TextEditorCodeExecutionToolResult



Content TextEditorCodeExecutionToolResultBlockParamContentUnion

One of the following:



type TextEditorCodeExecutionToolResultErrorParam struct { Type: "text\_editor\_code\_execution\_tool\_result\_error"; ErrorCode; ErrorMessage }

Type TextEditorCodeExecutionToolResultError



ErrorCode [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const TextEditorCodeExecutionToolResultErrorCodeInvalidToolInput [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const TextEditorCodeExecutionToolResultErrorCodeUnavailable [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const TextEditorCodeExecutionToolResultErrorCodeTooManyRequests [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const TextEditorCodeExecutionToolResultErrorCodeExecutionTimeExceeded [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "execution\_time\_exceeded"

const TextEditorCodeExecutionToolResultErrorCodeFileNotFound [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "file\_not\_found"

ErrorMessage string Optional



type TextEditorCodeExecutionViewResultBlockParam struct { Type: "text\_editor\_code\_execution\_view\_result"; Content; FileType; /\* 3 more \*/ }

Type TextEditorCodeExecutionViewResult

Content string



FileType TextEditorCodeExecutionViewResultBlockParamFileType

One of the following:

const TextEditorCodeExecutionViewResultBlockParamFileTypeText TextEditorCodeExecutionViewResultBlockParamFileType = "text"

const TextEditorCodeExecutionViewResultBlockParamFileTypeImage TextEditorCodeExecutionViewResultBlockParamFileType = "image"

const TextEditorCodeExecutionViewResultBlockParamFileTypePDF TextEditorCodeExecutionViewResultBlockParamFileType = "pdf"

NumLines int64 Optional

StartLine int64 Optional

TotalLines int64 Optional



type TextEditorCodeExecutionCreateResultBlockParam struct { Type: "text\_editor\_code\_execution\_create\_result"; IsFileUpdate }

Type TextEditorCodeExecutionCreateResult

IsFileUpdate bool



type TextEditorCodeExecutionStrReplaceResultBlockParam struct { Type: "text\_editor\_code\_execution\_str\_replace\_result"; Lines; NewLines; /\* 3 more \*/ }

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



type TextEditorCodeExecutionToolResultError struct { Type: "text\_editor\_code\_execution\_tool\_result\_error"; ErrorCode; ErrorMessage }



Type TextEditorCodeExecutionToolResultError

defaulttext\_editor\_code\_execution\_tool\_result\_error



ErrorCode [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const TextEditorCodeExecutionToolResultErrorCodeInvalidToolInput [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const TextEditorCodeExecutionToolResultErrorCodeUnavailable [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const TextEditorCodeExecutionToolResultErrorCodeTooManyRequests [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const TextEditorCodeExecutionToolResultErrorCodeExecutionTimeExceeded [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "execution\_time\_exceeded"

const TextEditorCodeExecutionToolResultErrorCodeFileNotFound [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "file\_not\_found"

ErrorMessage string



type TextEditorCodeExecutionToolResultErrorCode string

One of the following:

const TextEditorCodeExecutionToolResultErrorCodeInvalidToolInput [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const TextEditorCodeExecutionToolResultErrorCodeUnavailable [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const TextEditorCodeExecutionToolResultErrorCodeTooManyRequests [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const TextEditorCodeExecutionToolResultErrorCodeExecutionTimeExceeded [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "execution\_time\_exceeded"

const TextEditorCodeExecutionToolResultErrorCodeFileNotFound [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "file\_not\_found"



type TextEditorCodeExecutionToolResultErrorParam struct { Type: "text\_editor\_code\_execution\_tool\_result\_error"; ErrorCode; ErrorMessage }

Type TextEditorCodeExecutionToolResultError



ErrorCode [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const TextEditorCodeExecutionToolResultErrorCodeInvalidToolInput [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const TextEditorCodeExecutionToolResultErrorCodeUnavailable [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const TextEditorCodeExecutionToolResultErrorCodeTooManyRequests [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const TextEditorCodeExecutionToolResultErrorCodeExecutionTimeExceeded [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "execution\_time\_exceeded"

const TextEditorCodeExecutionToolResultErrorCodeFileNotFound [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "file\_not\_found"

ErrorMessage string Optional



type TextEditorCodeExecutionViewResultBlock struct { Type: "text\_editor\_code\_execution\_view\_result"; Content; FileType; /\* 3 more \*/ }



Type TextEditorCodeExecutionViewResult

defaulttext\_editor\_code\_execution\_view\_result

Content string



FileType TextEditorCodeExecutionViewResultBlockFileType

One of the following:

const TextEditorCodeExecutionViewResultBlockFileTypeText TextEditorCodeExecutionViewResultBlockFileType = "text"

const TextEditorCodeExecutionViewResultBlockFileTypeImage TextEditorCodeExecutionViewResultBlockFileType = "image"

const TextEditorCodeExecutionViewResultBlockFileTypePDF TextEditorCodeExecutionViewResultBlockFileType = "pdf"

NumLines int64

StartLine int64

TotalLines int64



type TextEditorCodeExecutionViewResultBlockParam struct { Type: "text\_editor\_code\_execution\_view\_result"; Content; FileType; /\* 3 more \*/ }

Type TextEditorCodeExecutionViewResult

Content string



FileType TextEditorCodeExecutionViewResultBlockParamFileType

One of the following:

const TextEditorCodeExecutionViewResultBlockParamFileTypeText TextEditorCodeExecutionViewResultBlockParamFileType = "text"

const TextEditorCodeExecutionViewResultBlockParamFileTypeImage TextEditorCodeExecutionViewResultBlockParamFileType = "image"

const TextEditorCodeExecutionViewResultBlockParamFileTypePDF TextEditorCodeExecutionViewResultBlockParamFileType = "pdf"

NumLines int64 Optional

StartLine int64 Optional

TotalLines int64 Optional



type ThinkingBlock struct { Type: "thinking"; Signature; Thinking }



Type Thinking

defaultthinking



Signature string

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

Thinking string

The text of Claude's thinking process for this block.



type ThinkingBlockParam struct { Type: "thinking"; Signature; Thinking }

Type Thinking



Signature string

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

Thinking string

The `thinking` text of this block as returned by the API.



type ThinkingConfigAdaptiveParam struct { Type: "adaptive"; Display }

Type Adaptive



Display ThinkingConfigAdaptiveDisplay Optional

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

const ThinkingConfigAdaptiveDisplaySummarized ThinkingConfigAdaptiveDisplay = "summarized"

const ThinkingConfigAdaptiveDisplayOmitted ThinkingConfigAdaptiveDisplay = "omitted"



type ThinkingConfigBetweenToolsParam struct { Type: "between\_tools" }

Type BetweenTools



type ThinkingConfigDisabledParam struct { Type: "disabled" }

Type Disabled



type ThinkingConfigEnabledParam struct { Type: "enabled"; BudgetTokens; Display }

Type Enabled



BudgetTokens int64

Determines how many tokens Claude can use for its internal reasoning process. Larger budgets can enable more thorough analysis for complex problems, improving response quality.

Must be ≥1024 and less than `max_tokens`.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

minimum1024



Display ThinkingConfigEnabledDisplay Optional

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

const ThinkingConfigEnabledDisplaySummarized ThinkingConfigEnabledDisplay = "summarized"

const ThinkingConfigEnabledDisplayOmitted ThinkingConfigEnabledDisplay = "omitted"



type ThinkingConfigParamUnion interface{…}

Configuration for Claude's thinking.

With `{"type": "adaptive"}`, Claude decides when and how much to think. With `{"type": "enabled"}` (manual extended thinking), you set a `budget_tokens` of at least 1,024. Thinking tokens count toward your `max_tokens` limit.

Which `type` values are accepted, and what happens when you omit `thinking`, depend on the model. See [thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) for each model's behavior.

One of the following:



type ThinkingConfigEnabledParam struct { Type: "enabled"; BudgetTokens; Display }

Type Enabled



BudgetTokens int64

Determines how many tokens Claude can use for its internal reasoning process. Larger budgets can enable more thorough analysis for complex problems, improving response quality.

Must be ≥1024 and less than `max_tokens`.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

minimum1024



Display ThinkingConfigEnabledDisplay Optional

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

const ThinkingConfigEnabledDisplaySummarized ThinkingConfigEnabledDisplay = "summarized"

const ThinkingConfigEnabledDisplayOmitted ThinkingConfigEnabledDisplay = "omitted"



type ThinkingConfigDisabledParam struct { Type: "disabled" }

Type Disabled



type ThinkingConfigBetweenToolsParam struct { Type: "between\_tools" }

Type BetweenTools



type ThinkingConfigAdaptiveParam struct { Type: "adaptive"; Display }

Type Adaptive



Display ThinkingConfigAdaptiveDisplay Optional

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

const ThinkingConfigAdaptiveDisplaySummarized ThinkingConfigAdaptiveDisplay = "summarized"

const ThinkingConfigAdaptiveDisplayOmitted ThinkingConfigAdaptiveDisplay = "omitted"



type ThinkingDelta struct { Type: "thinking\_delta"; Thinking }



Type ThinkingDelta

defaultthinking\_delta

Thinking string

The incremental `thinking` text for this content block. Concatenate the `thinking` values of successive `thinking_delta` events to assemble the block's full `thinking` value.



type ToolParam struct { Type: "custom"; InputSchema; Name; /\* 7 more \*/ }

Type ToolType Optional



InputSchema ToolInputSchemaParam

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"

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

type ToolBash20250124Param struct { Type: "bash\_20250124"; Name; AllowedCallers; /\* 4 more \*/ }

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type ToolChoiceUnionParam interface{…}

How the model should use the provided tools. The model can use a specific tool, any available tool, decide by itself, or not use tools at all.

One of the following:



type ToolChoiceAutoParam struct { Type: "auto"; DisableParallelToolUse }

The model will automatically decide whether to use tools.

Type Auto



DisableParallelToolUse bool Optional

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output at most one tool use.



type ToolChoiceAnyParam struct { Type: "any"; DisableParallelToolUse }

The model will use any available tools.

Type Any



DisableParallelToolUse bool Optional

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



type ToolChoiceToolParam struct { Type: "tool"; Name; DisableParallelToolUse }

The model will use the specified tool with `tool_choice.name`.

Type Tool

Name string

The name of the tool to use.



DisableParallelToolUse bool Optional

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



type ToolChoiceNoneParam struct { Type: "none" }

The model will not be allowed to use tools.

Type None



type ToolChoiceAnyParam struct { Type: "any"; DisableParallelToolUse }

The model will use any available tools.

Type Any



DisableParallelToolUse bool Optional

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



type ToolChoiceAutoParam struct { Type: "auto"; DisableParallelToolUse }

The model will automatically decide whether to use tools.

Type Auto



DisableParallelToolUse bool Optional

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output at most one tool use.



type ToolChoiceNoneParam struct { Type: "none" }

The model will not be allowed to use tools.

Type None



type ToolChoiceToolParam struct { Type: "tool"; Name; DisableParallelToolUse }

The model will use the specified tool with `tool_choice.name`.

Type Tool

Name string

The name of the tool to use.



DisableParallelToolUse bool Optional

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



type ToolReferenceBlock struct { Type: "tool\_reference"; ToolName }



Type ToolReference

defaulttool\_reference



ToolName string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



type ToolReferenceBlockParam struct { Type: "tool\_reference"; ToolName; CacheControl }

Tool reference block that can be included in tool\_result content.

Type ToolReference



ToolName string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



type ToolResultBlockParam struct { Type: "tool\_result"; ToolUseID; CacheControl; /\* 3 more \*/ }

Type ToolResult



ToolUseID string

pattern^[a-zA-Z0-9\_-]+$



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Content []ToolResultBlockParamContentUnion Optional

One of the following:



[]ToolResultBlockParamContentUnion

One of the following:



type TextBlockParam struct { Type: "text"; Text; CacheControl; Citations }



type ImageBlockParam struct { Type: "image"; Source; CacheControl; Transformations }



type SearchResultBlockParam struct { Type: "search\_result"; Content; Source; /\* 3 more \*/ }



type DocumentBlockParam struct { Type: "document"; Source; CacheControl; /\* 3 more \*/ }



type ToolReferenceBlockParam struct { Type: "tool\_reference"; ToolName; CacheControl }

Tool reference block that can be included in tool\_result content.

Type ToolReference



ToolName string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



type BrowserStateBlockParam struct { Type: "browser\_state"; Tabs; CacheControl; StateChanges }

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

type ToolSearchToolBm25\_20251119Param struct { Type; Name; AllowedCallers; /\* 3 more \*/ }



Type ToolSearchToolBm25\_20251119Type

One of the following:

const ToolSearchToolBm25\_20251119TypeToolSearchToolBm25\_20251119 ToolSearchToolBm25\_20251119Type = "tool\_search\_tool\_bm25\_20251119"

const ToolSearchToolBm25\_20251119TypeToolSearchToolBm25 ToolSearchToolBm25\_20251119Type = "tool\_search\_tool\_bm25"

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type ToolSearchToolRegex20251119Param struct { Type; Name; AllowedCallers; /\* 3 more \*/ }



Type ToolSearchToolRegex20251119Type

One of the following:

const ToolSearchToolRegex20251119TypeToolSearchToolRegex20251119 ToolSearchToolRegex20251119Type = "tool\_search\_tool\_regex\_20251119"

const ToolSearchToolRegex20251119TypeToolSearchToolRegex ToolSearchToolRegex20251119Type = "tool\_search\_tool\_regex"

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type ToolSearchToolResultBlock struct { Type: "tool\_search\_tool\_result"; Content; ToolUseID }



Type ToolSearchToolResult

defaulttool\_search\_tool\_result



Content ToolSearchToolResultBlockContentUnion

One of the following:



type ToolSearchToolResultError struct { Type: "tool\_search\_tool\_result\_error"; ErrorCode; ErrorMessage }



Type ToolSearchToolResultError

defaulttool\_search\_tool\_result\_error



ErrorCode [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const ToolSearchToolResultErrorCodeInvalidToolInput [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const ToolSearchToolResultErrorCodeUnavailable [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const ToolSearchToolResultErrorCodeTooManyRequests [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const ToolSearchToolResultErrorCodeExecutionTimeExceeded [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "execution\_time\_exceeded"

ErrorMessage string



type ToolSearchToolSearchResultBlock struct { Type: "tool\_search\_tool\_search\_result"; ToolReferences }



Type ToolSearchToolSearchResult

defaulttool\_search\_tool\_search\_result



ToolReferences [][ToolReferenceBlock](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)



Type ToolReference

defaulttool\_reference



ToolName string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ToolSearchToolResultBlockParam struct { Type: "tool\_search\_tool\_result"; Content; ToolUseID; CacheControl }

Type ToolSearchToolResult



Content ToolSearchToolResultBlockParamContentUnion

One of the following:



type ToolSearchToolResultErrorParam struct { Type: "tool\_search\_tool\_result\_error"; ErrorCode; ErrorMessage }

Type ToolSearchToolResultError



ErrorCode [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const ToolSearchToolResultErrorCodeInvalidToolInput [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const ToolSearchToolResultErrorCodeUnavailable [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const ToolSearchToolResultErrorCodeTooManyRequests [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const ToolSearchToolResultErrorCodeExecutionTimeExceeded [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "execution\_time\_exceeded"

ErrorMessage string Optional



type ToolSearchToolSearchResultBlockParam struct { Type: "tool\_search\_tool\_search\_result"; ToolReferences }

Type ToolSearchToolSearchResult



ToolReferences [][ToolReferenceBlockParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Type ToolReference



ToolName string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



type ToolSearchToolResultError struct { Type: "tool\_search\_tool\_result\_error"; ErrorCode; ErrorMessage }



Type ToolSearchToolResultError

defaulttool\_search\_tool\_result\_error



ErrorCode [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const ToolSearchToolResultErrorCodeInvalidToolInput [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const ToolSearchToolResultErrorCodeUnavailable [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const ToolSearchToolResultErrorCodeTooManyRequests [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const ToolSearchToolResultErrorCodeExecutionTimeExceeded [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "execution\_time\_exceeded"

ErrorMessage string



type ToolSearchToolResultErrorCode string

One of the following:

const ToolSearchToolResultErrorCodeInvalidToolInput [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const ToolSearchToolResultErrorCodeUnavailable [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const ToolSearchToolResultErrorCodeTooManyRequests [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const ToolSearchToolResultErrorCodeExecutionTimeExceeded [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "execution\_time\_exceeded"



type ToolSearchToolResultErrorParam struct { Type: "tool\_search\_tool\_result\_error"; ErrorCode; ErrorMessage }

Type ToolSearchToolResultError



ErrorCode [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const ToolSearchToolResultErrorCodeInvalidToolInput [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const ToolSearchToolResultErrorCodeUnavailable [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const ToolSearchToolResultErrorCodeTooManyRequests [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const ToolSearchToolResultErrorCodeExecutionTimeExceeded [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "execution\_time\_exceeded"

ErrorMessage string Optional



type ToolSearchToolSearchResultBlock struct { Type: "tool\_search\_tool\_search\_result"; ToolReferences }



Type ToolSearchToolSearchResult

defaulttool\_search\_tool\_search\_result



ToolReferences [][ToolReferenceBlock](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)



Type ToolReference

defaulttool\_reference



ToolName string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



type ToolSearchToolSearchResultBlockParam struct { Type: "tool\_search\_tool\_search\_result"; ToolReferences }

Type ToolSearchToolSearchResult



ToolReferences [][ToolReferenceBlockParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Type ToolReference



ToolName string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



type ToolTextEditor20250124Param struct { Type: "text\_editor\_20250124"; Name; AllowedCallers; /\* 4 more \*/ }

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type ToolTextEditor20250429Param struct { Type: "text\_editor\_20250429"; Name; AllowedCallers; /\* 4 more \*/ }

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type ToolTextEditor20250728Param struct { Type: "text\_editor\_20250728"; Name; AllowedCallers; /\* 5 more \*/ }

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"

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

type ToolUnionParam interface{…}

One of the following:



type ToolParam struct { Type: "custom"; InputSchema; Name; /\* 7 more \*/ }



type ToolBash20250124Param struct { Type: "bash\_20250124"; Name; AllowedCallers; /\* 4 more \*/ }



type CodeExecutionTool20250522Param struct { Type: "code\_execution\_20250522"; Name; AllowedCallers; /\* 3 more \*/ }



type CodeExecutionTool20250825Param struct { Type: "code\_execution\_20250825"; Name; AllowedCallers; /\* 3 more \*/ }



type CodeExecutionTool20260120Param struct { Type: "code\_execution\_20260120"; Name; AllowedCallers; /\* 3 more \*/ }

Code execution tool with REPL state persistence (daemon mode + gVisor checkpoint).



type CodeExecutionTool20260521Param struct { Type: "code\_execution\_20260521"; Name; AllowedCallers; /\* 3 more \*/ }

Code execution tool with REPL state persistence.



type BrowserToolset20260801Param struct { Type: "browser\_toolset\_20260801"; CacheControl; Configs }

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.

Type BrowserToolset20260801



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Configs [BrowserToolsetConfigsParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



type MemoryTool20250818Param struct { Type: "memory\_20250818"; Name; AllowedCallers; /\* 4 more \*/ }



type ComputerToolset20260801Param struct { Type: "computer\_toolset\_20260801"; CacheControl; Configs }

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Configs [ComputerToolsetConfigsParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



type ToolTextEditor20250124Param struct { Type: "text\_editor\_20250124"; Name; AllowedCallers; /\* 4 more \*/ }



type ToolTextEditor20250429Param struct { Type: "text\_editor\_20250429"; Name; AllowedCallers; /\* 4 more \*/ }



type ToolTextEditor20250728Param struct { Type: "text\_editor\_20250728"; Name; AllowedCallers; /\* 5 more \*/ }



type WebSearchTool20250305Param struct { Type: "web\_search\_20250305"; Name; AllowedCallers; /\* 7 more \*/ }



type WebFetchTool20250910Param struct { Type: "web\_fetch\_20250910"; Name; AllowedCallers; /\* 9 more \*/ }



type WebSearchTool20260209Param struct { Type: "web\_search\_20260209"; Name; AllowedCallers; /\* 7 more \*/ }



type WebFetchTool20260209Param struct { Type: "web\_fetch\_20260209"; Name; AllowedCallers; /\* 9 more \*/ }



type WebFetchTool20260309Param struct { Type: "web\_fetch\_20260309"; Name; AllowedCallers; /\* 10 more \*/ }

Web fetch tool with use\_cache parameter for bypassing cached content.



type WebSearchTool20260318Param struct { Type: "web\_search\_20260318"; Name; AllowedCallers; /\* 8 more \*/ }



type WebFetchTool20260318Param struct { Type: "web\_fetch\_20260318"; Name; AllowedCallers; /\* 11 more \*/ }



type ToolSearchToolBm25\_20251119Param struct { Type; Name; AllowedCallers; /\* 3 more \*/ }



type ToolSearchToolRegex20251119Param struct { Type; Name; AllowedCallers; /\* 3 more \*/ }



type ToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller ToolUseBlockCallerUnion

default{"type":"direct"}

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

Input map[string]any



Name string

minLength1



ToolsetName string Optional

For a toolset member tool\_use, the toolset family.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



type ToolUseBlockParam struct { Type: "tool\_use"; ID; Input; /\* 4 more \*/ }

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Caller ToolUseBlockParamCallerUnion Optional

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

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

type ToolUseCallerUnion interface{…}

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ToolsetToolUseBlockUnion interface{…}

One of the following:



type BrowserToolUseBlockUnion interface{…}

One of the following:



type BrowserNavigateToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserListTabsToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserNewTabToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserSwitchTabToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserCloseTabToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserReadPageToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserGetPageTextToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserReadConsoleToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserReadNetworkToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserFindToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserFormInputToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserFileUploadToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserScrollToToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserScreenshotToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserZoomToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserLeftClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserRightClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserMiddleClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserDoubleClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserTripleClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserHoverToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserLeftClickDragToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserLeftMouseDownToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserLeftMouseUpToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserMouseMoveToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserScrollToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserTypeToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserKeyToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserHoldKeyToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserWaitToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type BrowserJavascriptExecToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerToolUseBlockUnion interface{…}

One of the following:



type ComputerKeyToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerHoldKeyToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerTypeToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerCursorPositionToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerMouseMoveToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerLeftMouseDownToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerLeftMouseUpToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerLeftClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerLeftClickDragToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerRightClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerMiddleClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerDoubleClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerTripleClickToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerScrollToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerWaitToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerScreenshotToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ComputerZoomToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



type ToolUseBlock struct { Type: "tool\_use"; ID; Caller; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Caller ToolUseBlockCallerUnion

default{"type":"direct"}

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

Input map[string]any



Name string

minLength1



ToolsetName string Optional

For a toolset member tool\_use, the toolset family.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



type URLImageSourceParam struct { Type: "url"; URL }

Type URL

URL string



type URLPDFSourceParam struct { Type: "url"; URL }

Type URL

URL string



type Usage struct { CacheCreation; CacheCreationInputTokens; CacheReadInputTokens; /\* 7 more \*/ }



CacheCreation [CacheCreation](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Breakdown of cached tokens by TTL



Ephemeral1hInputTokens int64

The number of input tokens used to create the 1 hour cache entry.

default0

minimum0



Ephemeral5mInputTokens int64

The number of input tokens used to create the 5 minute cache entry.

default0

minimum0



CacheCreationInputTokens int64

The number of input tokens used to create the cache entry.

minimum0



CacheReadInputTokens int64

The number of input tokens read from the cache.

minimum0

InferenceGeo string

The geographic region where inference was performed for this request.



InputTokens int64

The number of input tokens which were used.

minimum0



OutputTokens int64

The number of output tokens which were used.

minimum0



OutputTokensDetails [OutputTokensDetails](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Breakdown of output tokens by category.

`output_tokens` remains the inclusive, authoritative total used for billing.
This object provides a read-only decomposition for observability — for example,
how many of the billed output tokens were spent on internal reasoning that may
have been summarized before being returned to you.



ThinkingTokens int64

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

ServerToolUse [ServerToolUsage](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The number of server tool requests.



WebFetchRequests int64

The number of web fetch tool requests.

default0

minimum0



WebSearchRequests int64

The number of web search tool requests.

default0

minimum0



ServiceTier UsageServiceTier

If the request used the priority, standard, or batch tier.

One of the following:

const UsageServiceTierStandard UsageServiceTier = "standard"

const UsageServiceTierPriority UsageServiceTier = "priority"

const UsageServiceTierBatch UsageServiceTier = "batch"



Speed UsageSpeed

The inference speed mode used for this request.

One of the following:

const UsageSpeedStandard UsageSpeed = "standard"

const UsageSpeedFast UsageSpeed = "fast"



type UserLocationParam struct { Type: "approximate"; City; Country; /\* 2 more \*/ }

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

type WebFetchBlock struct { Type: "web\_fetch\_result"; Content; RetrievedAt; URL }



Type WebFetchResult

defaultweb\_fetch\_result



Content [DocumentBlock](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)



Type Document

defaultdocument



Citations [CitationsConfig](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Citation configuration for the document



Enabled bool

defaultfalse



Source DocumentBlockSourceUnion

One of the following:



type Base64PDFSource struct { Type: "base64"; Data; MediaType }

Type Base64



Data string

formatbyte

MediaType ApplicationPDF



type PlainTextSource struct { Type: "text"; Data; MediaType }

Type Text

Data string

MediaType TextPlain

Title string

The title of the document

RetrievedAt string

ISO 8601 timestamp when the content was retrieved

URL string

Fetched content URL



type WebFetchBlockParam struct { Type: "web\_fetch\_result"; Content; URL; RetrievedAt }

Type WebFetchResult



Content [DocumentBlockParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Type Document



Source DocumentBlockParamSourceUnion

One of the following:



type Base64PDFSource struct { Type: "base64"; Data; MediaType }

Type Base64



Data string

formatbyte

MediaType ApplicationPDF



type PlainTextSource struct { Type: "text"; Data; MediaType }

Type Text

Data string

MediaType TextPlain



type ContentBlockSourceParam struct { Type: "content"; Content }

Type Content



Content ContentBlockSourceContentUnionParam

One of the following:

string



[][ContentBlockSourceContentItemUnionParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:



type TextBlockParam struct { Type: "text"; Text; CacheControl; Citations }



type ImageBlockParam struct { Type: "image"; Source; CacheControl; Transformations }



type URLPDFSourceParam struct { Type: "url"; URL }

Type URL

URL string



type FileDocumentSourceParam struct { Type: "file"; FileID }

Type File

FileID string



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Citations [CitationsConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Enabled bool Optional



Context string Optional

minLength1



Title string Optional

minLength1

maxLength500

URL string

Fetched content URL

RetrievedAt string Optional

ISO 8601 timestamp when the content was retrieved



type WebFetchTool20250910Param struct { Type: "web\_fetch\_20250910"; Name; AllowedCallers; /\* 9 more \*/ }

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Citations [CitationsConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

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

URLSources [WebFetchURLSourcesParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.



type WebFetchTool20260209Param struct { Type: "web\_fetch\_20260209"; Name; AllowedCallers; /\* 9 more \*/ }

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Citations [CitationsConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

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

URLSources [WebFetchURLSourcesParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.



type WebFetchTool20260309Param struct { Type: "web\_fetch\_20260309"; Name; AllowedCallers; /\* 10 more \*/ }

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Citations [CitationsConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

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

URLSources [WebFetchURLSourcesParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.

UseCache bool Optional

Whether to use cached content. Set to false to bypass the cache and fetch fresh content. Only set to false when the user explicitly requests fresh content or when fetching rapidly-changing sources.



type WebFetchTool20260318Param struct { Type: "web\_fetch\_20260318"; Name; AllowedCallers; /\* 11 more \*/ }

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Citations [CitationsConfigParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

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

ResponseInclusion WebFetchTool20260318ResponseInclusion Optional

How this tool's result blocks appear in the API response when the result was consumed by a completed code\_execution call in the same turn. 'full' returns the complete content (default). 'excluded' drops the nested server\_tool\_use and result block pair entirely. Results from direct calls, or from code\_execution calls that paused before completing, are always returned in full so they can be sent back on the next turn.

One of the following:

const WebFetchTool20260318ResponseInclusionFull WebFetchTool20260318ResponseInclusion = "full"

const WebFetchTool20260318ResponseInclusionExcluded WebFetchTool20260318ResponseInclusion = "excluded"

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



URLSources [WebFetchURLSourcesParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.

UseCache bool Optional

Whether to use cached content. Set to false to bypass the cache and fetch fresh content. Only set to false when the user explicitly requests fresh content or when fetching rapidly-changing sources.



type WebFetchToolResultBlock struct { Type: "web\_fetch\_tool\_result"; Caller; Content; ToolUseID }



Type WebFetchToolResult

defaultweb\_fetch\_tool\_result



Caller WebFetchToolResultBlockCallerUnion

default{"type":"direct"}

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Content WebFetchToolResultBlockContentUnion

One of the following:



type WebFetchToolResultErrorBlock struct { Type: "web\_fetch\_tool\_result\_error"; ErrorCode }



type WebFetchBlock struct { Type: "web\_fetch\_result"; Content; RetrievedAt; URL }



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type WebFetchToolResultBlockParam struct { Type: "web\_fetch\_tool\_result"; Content; ToolUseID; /\* 2 more \*/ }

Type WebFetchToolResult



Content WebFetchToolResultBlockParamContentUnion

One of the following:



type WebFetchToolResultErrorBlockParam struct { Type: "web\_fetch\_tool\_result\_error"; ErrorCode }



type WebFetchBlockParam struct { Type: "web\_fetch\_result"; Content; URL; RetrievedAt }

Type WebFetchResult



Content [DocumentBlockParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

URL string

Fetched content URL

RetrievedAt string Optional

ISO 8601 timestamp when the content was retrieved



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Caller WebFetchToolResultBlockParamCallerUnion Optional

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type WebFetchToolResultErrorBlock struct { Type: "web\_fetch\_tool\_result\_error"; ErrorCode }



Type WebFetchToolResultError

defaultweb\_fetch\_tool\_result\_error



ErrorCode [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const WebFetchToolResultErrorCodeInvalidToolInput [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const WebFetchToolResultErrorCodeURLTooLong [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "url\_too\_long"

const WebFetchToolResultErrorCodeURLNotAllowed [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "url\_not\_allowed"

const WebFetchToolResultErrorCodeURLNotInPriorContext [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "url\_not\_in\_prior\_context"

const WebFetchToolResultErrorCodeURLNotAccessible [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "url\_not\_accessible"

const WebFetchToolResultErrorCodeUnsupportedContentType [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unsupported\_content\_type"

const WebFetchToolResultErrorCodeTooManyRequests [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const WebFetchToolResultErrorCodeMaxUsesExceeded [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "max\_uses\_exceeded"

const WebFetchToolResultErrorCodeUnavailable [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const WebFetchToolResultErrorCodeContentTooLarge [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "content\_too\_large"



type WebFetchToolResultErrorBlockParam struct { Type: "web\_fetch\_tool\_result\_error"; ErrorCode }

Type WebFetchToolResultError



ErrorCode [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const WebFetchToolResultErrorCodeInvalidToolInput [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const WebFetchToolResultErrorCodeURLTooLong [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "url\_too\_long"

const WebFetchToolResultErrorCodeURLNotAllowed [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "url\_not\_allowed"

const WebFetchToolResultErrorCodeURLNotInPriorContext [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "url\_not\_in\_prior\_context"

const WebFetchToolResultErrorCodeURLNotAccessible [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "url\_not\_accessible"

const WebFetchToolResultErrorCodeUnsupportedContentType [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unsupported\_content\_type"

const WebFetchToolResultErrorCodeTooManyRequests [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const WebFetchToolResultErrorCodeMaxUsesExceeded [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "max\_uses\_exceeded"

const WebFetchToolResultErrorCodeUnavailable [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const WebFetchToolResultErrorCodeContentTooLarge [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "content\_too\_large"



type WebFetchToolResultErrorCode string

One of the following:

const WebFetchToolResultErrorCodeInvalidToolInput [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const WebFetchToolResultErrorCodeURLTooLong [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "url\_too\_long"

const WebFetchToolResultErrorCodeURLNotAllowed [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "url\_not\_allowed"

const WebFetchToolResultErrorCodeURLNotInPriorContext [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "url\_not\_in\_prior\_context"

const WebFetchToolResultErrorCodeURLNotAccessible [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "url\_not\_accessible"

const WebFetchToolResultErrorCodeUnsupportedContentType [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unsupported\_content\_type"

const WebFetchToolResultErrorCodeTooManyRequests [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const WebFetchToolResultErrorCodeMaxUsesExceeded [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "max\_uses\_exceeded"

const WebFetchToolResultErrorCodeUnavailable [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const WebFetchToolResultErrorCodeContentTooLarge [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "content\_too\_large"



type WebFetchURLSourceAllParam struct { Type: "all" }

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

Type All



type WebFetchURLSourceExceptParam struct { Type: "except"; Tools }

The tool filter variant under which every result but the named
tools' contributes.

Type Except



Tools [][WebFetchURLSourceToolReferenceParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Type ToolReference

Name string



type WebFetchURLSourceNoneParam struct { Type: "none" }

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

Type None



type WebFetchURLSourceOnlyParam struct { Type: "only"; Tools }

The tool filter variant under which only the named tools' results
contribute.

Type Only



Tools [][WebFetchURLSourceToolReferenceParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Type ToolReference

Name string



type WebFetchURLSourceToolReferenceParam struct { Type: "tool\_reference"; Name }

One entry of a tool filter's `tools`: it must name a tool declared
in this request's `tools[]`.

Type ToolReference

Name string



type WebFetchURLSourcesParam struct { ClientToolResults; ServerToolResults; UserInput }

Which sources contribute to the set of URLs web fetch may fetch.

Each key is a tagged variant: `user_input` is `all` or `none`; the
two tool filters are `all`, `none`, `only` (only the named tools'
results) or `except` (every result but the named tools'). A named tool
must be declared in this request's `tools[]`.



ClientToolResults WebFetchURLSourcesClientToolResultsUnionParam Optional

Which client tools' results contribute fetchable URLs: "all", "none", or an only or except list of client tool names from tools[].

One of the following:



type WebFetchURLSourceAllParam struct { Type: "all" }

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

Type All



type WebFetchURLSourceNoneParam struct { Type: "none" }

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

Type None



type WebFetchURLSourceOnlyParam struct { Type: "only"; Tools }

The tool filter variant under which only the named tools' results
contribute.

Type Only



Tools [][WebFetchURLSourceToolReferenceParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Type ToolReference

Name string



type WebFetchURLSourceExceptParam struct { Type: "except"; Tools }

The tool filter variant under which every result but the named
tools' contributes.

Type Except



Tools [][WebFetchURLSourceToolReferenceParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Type ToolReference

Name string



ServerToolResults WebFetchURLSourcesServerToolResultsUnionParam Optional

Which server tools' results contribute fetchable URLs: "all", "none", or an only or except list of server tool names from tools[]; only web\_search and web\_fetch results ever contribute.

One of the following:



type WebFetchURLSourceAllParam struct { Type: "all" }

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

Type All



type WebFetchURLSourceNoneParam struct { Type: "none" }

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

Type None



type WebFetchURLSourceOnlyParam struct { Type: "only"; Tools }

The tool filter variant under which only the named tools' results
contribute.

Type Only



Tools [][WebFetchURLSourceToolReferenceParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Type ToolReference

Name string



type WebFetchURLSourceExceptParam struct { Type: "except"; Tools }

The tool filter variant under which every result but the named
tools' contributes.

Type Except



Tools [][WebFetchURLSourceToolReferenceParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Type ToolReference

Name string



UserInput WebFetchURLSourcesUserInputUnionParam Optional

Whether URLs in user messages are fetchable: "all" or "none".

One of the following:



type WebFetchURLSourceAllParam struct { Type: "all" }

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

Type All



type WebFetchURLSourceNoneParam struct { Type: "none" }

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

Type None



type WebSearchResultBlock struct { Type: "web\_search\_result"; EncryptedContent; PageAge; /\* 2 more \*/ }



Type WebSearchResult

defaultweb\_search\_result

EncryptedContent string

PageAge string

Title string

URL string



type WebSearchResultBlockParam struct { Type: "web\_search\_result"; EncryptedContent; Title; /\* 2 more \*/ }

Type WebSearchResult

EncryptedContent string

Title string

URL string

PageAge string Optional



type WebSearchTool20250305Param struct { Type: "web\_search\_20250305"; Name; AllowedCallers; /\* 7 more \*/ }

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



MaxUses int64 Optional

Maximum number of times the tool can be used in the API request.

minimum1

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



UserLocation [UserLocationParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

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

type WebSearchTool20260209Param struct { Type: "web\_search\_20260209"; Name; AllowedCallers; /\* 7 more \*/ }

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



MaxUses int64 Optional

Maximum number of times the tool can be used in the API request.

minimum1

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



UserLocation [UserLocationParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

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

type WebSearchTool20260318Param struct { Type: "web\_search\_20260318"; Name; AllowedCallers; /\* 8 more \*/ }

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

CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



MaxUses int64 Optional

Maximum number of times the tool can be used in the API request.

minimum1



ResponseInclusion WebSearchTool20260318ResponseInclusion Optional

How this tool's result blocks appear in the API response when the result was consumed by a completed code\_execution call in the same turn. 'full' returns the complete content (default). 'excluded' drops the nested server\_tool\_use and result block pair entirely. Results from direct calls, or from code\_execution calls that paused before completing, are always returned in full so they can be sent back on the next turn.

One of the following:

const WebSearchTool20260318ResponseInclusionFull WebSearchTool20260318ResponseInclusion = "full"

const WebSearchTool20260318ResponseInclusionExcluded WebSearchTool20260318ResponseInclusion = "excluded"

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



UserLocation [UserLocationParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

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

type WebSearchToolRequestErrorParam struct { Type: "web\_search\_tool\_result\_error"; ErrorCode }

Type WebSearchToolResultError



ErrorCode [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const WebSearchToolResultErrorCodeInvalidToolInput [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const WebSearchToolResultErrorCodeUnavailable [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const WebSearchToolResultErrorCodeMaxUsesExceeded [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "max\_uses\_exceeded"

const WebSearchToolResultErrorCodeTooManyRequests [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const WebSearchToolResultErrorCodeQueryTooLong [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "query\_too\_long"

const WebSearchToolResultErrorCodeRequestTooLarge [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "request\_too\_large"



type WebSearchToolResultBlock struct { Type: "web\_search\_tool\_result"; Caller; Content; ToolUseID }



Type WebSearchToolResult

defaultweb\_search\_tool\_result



Caller WebSearchToolResultBlockCallerUnion

default{"type":"direct"}

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Content [WebSearchToolResultBlockContentUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type WebSearchToolResultBlockContentUnion interface{…}

One of the following:



type WebSearchToolResultError struct { Type: "web\_search\_tool\_result\_error"; ErrorCode }



Type WebSearchToolResultError

defaultweb\_search\_tool\_result\_error



ErrorCode [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const WebSearchToolResultErrorCodeInvalidToolInput [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const WebSearchToolResultErrorCodeUnavailable [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const WebSearchToolResultErrorCodeMaxUsesExceeded [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "max\_uses\_exceeded"

const WebSearchToolResultErrorCodeTooManyRequests [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const WebSearchToolResultErrorCodeQueryTooLong [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "query\_too\_long"

const WebSearchToolResultErrorCodeRequestTooLarge [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "request\_too\_large"



[][WebSearchResultBlock](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)



Type WebSearchResult

defaultweb\_search\_result

EncryptedContent string

PageAge string

Title string

URL string



type WebSearchToolResultBlockParam struct { Type: "web\_search\_tool\_result"; Content; ToolUseID; /\* 2 more \*/ }

Type WebSearchToolResult



Content [WebSearchToolResultBlockParamContentUnion](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CacheControl [CacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL CacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const CacheControlEphemeralTTLTTL5m CacheControlEphemeralTTL = "5m"

const CacheControlEphemeralTTLTTL1h CacheControlEphemeralTTL = "1h"



Caller WebSearchToolResultBlockParamCallerUnion Optional

One of the following:



type DirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type ServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type ServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type WebSearchToolResultBlockParamContentUnion interface{…}

One of the following:



[][WebSearchResultBlockParam](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

Type WebSearchResult

EncryptedContent string

Title string

URL string

PageAge string Optional



type WebSearchToolRequestErrorParam struct { Type: "web\_search\_tool\_result\_error"; ErrorCode }

Type WebSearchToolResultError



ErrorCode [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const WebSearchToolResultErrorCodeInvalidToolInput [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const WebSearchToolResultErrorCodeUnavailable [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const WebSearchToolResultErrorCodeMaxUsesExceeded [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "max\_uses\_exceeded"

const WebSearchToolResultErrorCodeTooManyRequests [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const WebSearchToolResultErrorCodeQueryTooLong [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "query\_too\_long"

const WebSearchToolResultErrorCodeRequestTooLarge [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "request\_too\_large"



type WebSearchToolResultError struct { Type: "web\_search\_tool\_result\_error"; ErrorCode }



Type WebSearchToolResultError

defaultweb\_search\_tool\_result\_error



ErrorCode [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

One of the following:

const WebSearchToolResultErrorCodeInvalidToolInput [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const WebSearchToolResultErrorCodeUnavailable [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const WebSearchToolResultErrorCodeMaxUsesExceeded [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "max\_uses\_exceeded"

const WebSearchToolResultErrorCodeTooManyRequests [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const WebSearchToolResultErrorCodeQueryTooLong [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "query\_too\_long"

const WebSearchToolResultErrorCodeRequestTooLarge [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "request\_too\_large"



type WebSearchToolResultErrorCode string

One of the following:

const WebSearchToolResultErrorCodeInvalidToolInput [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "invalid\_tool\_input"

const WebSearchToolResultErrorCodeUnavailable [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "unavailable"

const WebSearchToolResultErrorCodeMaxUsesExceeded [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "max\_uses\_exceeded"

const WebSearchToolResultErrorCodeTooManyRequests [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "too\_many\_requests"

const WebSearchToolResultErrorCodeQueryTooLong [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "query\_too\_long"

const WebSearchToolResultErrorCodeRequestTooLarge [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "request\_too\_large"

#### Messages[Batches](https://platform.claude.com/docs/en/api/go/messages/batches?version=2023-06-01)

##### [Create a Message Batch](https://platform.claude.com/docs/en/api/go/messages/batches/create?version=2023-06-01)

client.Messages.Batches.New(ctx, params) (\*[MessageBatch](https://platform.claude.com/docs/en/api/go/messages/batches?version=2023-06-01), error)

POST/v1/messages/batches

Send a batch of Message creation requests.

##### [Retrieve a Message Batch](https://platform.claude.com/docs/en/api/go/messages/batches/retrieve?version=2023-06-01)

client.Messages.Batches.Get(ctx, messageBatchID, query) (\*[MessageBatch](https://platform.claude.com/docs/en/api/go/messages/batches?version=2023-06-01), error)

GET/v1/messages/batches/{message\_batch\_id}

This endpoint is idempotent and can be used to poll for Message Batch completion. To access the results of a Message Batch, make a request to the `results_url` field in the response.

##### [List Message Batches](https://platform.claude.com/docs/en/api/go/messages/batches/list?version=2023-06-01)

client.Messages.Batches.List(ctx, params) (\*Page[[MessageBatch](https://platform.claude.com/docs/en/api/go/messages/batches?version=2023-06-01)], error)

GET/v1/messages/batches

List all Message Batches within a Workspace. Most recently created batches are returned first.

##### [Cancel a Message Batch](https://platform.claude.com/docs/en/api/go/messages/batches/cancel?version=2023-06-01)

client.Messages.Batches.Cancel(ctx, messageBatchID, body) (\*[MessageBatch](https://platform.claude.com/docs/en/api/go/messages/batches?version=2023-06-01), error)

POST/v1/messages/batches/{message\_batch\_id}/cancel

Batches may be canceled any time before processing ends. Once cancellation is initiated, the batch enters a `canceling` state, at which time the system may complete any in-progress, non-interruptible requests before finalizing cancellation.

##### [Delete a Message Batch](https://platform.claude.com/docs/en/api/go/messages/batches/delete?version=2023-06-01)

client.Messages.Batches.Delete(ctx, messageBatchID, body) (\*[DeletedMessageBatch](https://platform.claude.com/docs/en/api/go/messages/batches?version=2023-06-01), error)

DELETE/v1/messages/batches/{message\_batch\_id}

##### [Retrieve Message Batch results](https://platform.claude.com/docs/en/api/go/messages/batches/results?version=2023-06-01)

client.Messages.Batches.ResultsStreaming(ctx, messageBatchID, query) \*jsonl.Stream[[MessageBatchIndividualResponse](https://platform.claude.com/docs/en/api/go/messages/batches?version=2023-06-01)]

GET/v1/messages/batches/{message\_batch\_id}/results

Streams the results of a Message Batch as a `.jsonl` file.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fmessages+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
