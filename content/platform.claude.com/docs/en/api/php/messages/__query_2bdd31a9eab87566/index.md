# Messages

API versionAPI version: 2023-06-01

LanguageLanguage: PHP

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/php/messages).

##### Endpoints

##### [Create a Message](https://platform.claude.com/docs/en/api/php/messages/create?version=2023-06-01)

$client->messages->create(int maxTokens, list<[MessageParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> messages, [Model](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) model, ?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl, ?[MessageCreateParamsContainer](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) container, ?[DiagnosticsParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) diagnostics, ?string inferenceGeo, ?[Metadata](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) metadata, ?[OutputConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) outputConfig, ?[ServiceTier](https://platform.claude.com/docs/en/api/php/messages/create?version=2023-06-01) serviceTier, ?[Speed](https://platform.claude.com/docs/en/api/php/messages/create?version=2023-06-01) speed, ?list<string> stopSequences, ?[System](https://platform.claude.com/docs/en/api/php/messages/create?version=2023-06-01) system, ?float temperature, ?[ThinkingConfigParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) thinking, ?[ToolChoice](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) toolChoice, ?list<[ToolUnion](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> tools, ?int topK, ?float topP, ?string userProfileID, ?string workspaceID): [Message](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

POST/v1/messages

Send a structured list of input messages with text and/or image content, and the model will generate the next message in the conversation.

##### [Count tokens in a Message](https://platform.claude.com/docs/en/api/php/messages/count_tokens?version=2023-06-01)

$client->messages->countTokens(list<[MessageParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> messages, [Model](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) model, ?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl, ?[OutputConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) outputConfig, ?[Speed](https://platform.claude.com/docs/en/api/php/messages/count_tokens?version=2023-06-01) speed, ?[System](https://platform.claude.com/docs/en/api/php/messages/count_tokens?version=2023-06-01) system, ?[ThinkingConfigParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) thinking, ?[ToolChoice](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) toolChoice, ?list<[MessageCountTokensTool](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> tools, ?string userProfileID, ?string workspaceID): [MessageTokensCount](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

POST/v1/messages/count\_tokens

Count the number of tokens in a Message.

##### Models



class [Base64ImageSource](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'base64'; $data; $mediaType; }

"base64" type

string data

MediaType mediaType



class [Base64PDFSource](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'base64'; $data; $mediaType; }

"base64" type

string data

"application/pdf" mediaType



class [BashCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'bash\_code\_execution\_output'; $fileID; }

"bash\_code\_execution\_output" type

string fileID



class [BashCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'bash\_code\_execution\_output'; $fileID; }

"bash\_code\_execution\_output" type

string fileID



class [BashCodeExecutionResultBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'bash\_code\_execution\_result'; $content; $returnCode; /\* 2 more \*/ }

"bash\_code\_execution\_result" type

list<[BashCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> content

int returnCode

string stderr

string stdout



class [BashCodeExecutionResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'bash\_code\_execution\_result'; $content; $returnCode; /\* 2 more \*/ }

"bash\_code\_execution\_result" type

list<[BashCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> content

int returnCode

string stderr

string stdout



class [BashCodeExecutionToolResultBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'bash\_code\_execution\_tool\_result'; $content; $toolUseID; }

"bash\_code\_execution\_tool\_result" type

Content content

string toolUseID



class [BashCodeExecutionToolResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'bash\_code\_execution\_tool\_result'; $content; $toolUseID; $cacheControl; }

"bash\_code\_execution\_tool\_result" type

Content content

string toolUseID

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.



class [BashCodeExecutionToolResultError](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'bash\_code\_execution\_tool\_result\_error'; $errorCode; }

"bash\_code\_execution\_tool\_result\_error" type

[BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) errorCode



enum [BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"output\_file\_too\_large"



class [BashCodeExecutionToolResultErrorParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'bash\_code\_execution\_tool\_result\_error'; $errorCode; }

"bash\_code\_execution\_tool\_result\_error" type

[BashCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) errorCode



class [BrowserClickTarget](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'coordinate'; $x; $y; }

"coordinate" type

int x

Pixels from the left edge of the viewport.

int y

Pixels from the top edge of the viewport.



class [BrowserRefTarget](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'ref'; $ref; }

"ref" type

string ref

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



class [BrowserCloseTabConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserCloseTabInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $tabID; }

string tabID

The tab to close.



class [BrowserCloseTabToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserCloseTabInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Close the tab with the given tab\_id.

"close\_tab" name

"browser" toolsetName



class [BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'coordinate'; $x; $y; }

"coordinate" type

int x

Pixels from the left edge of the viewport.

int y

Pixels from the top edge of the viewport.



class [BrowserDoubleClickConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserDoubleClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $target; $modifiers; $tabID; }

[BrowserClickTarget](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) target

Where to act: either a viewport coordinate or an element reference.

?string modifiers

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserDoubleClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserDoubleClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Double left-click at a viewport coordinate or on an element by reference.

"double\_click" name

"browser" toolsetName



class [BrowserFileUploadConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserFileUploadInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $target; $documentIDs; $paths; $tabID; }

[BrowserRefTarget](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) target

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

?list<string> documentIDs

References to files the harness has staged, for deployments where the browser executor cannot read the caller's filesystem.

?list<string> paths

File paths on the browser executor's filesystem.

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserFileUploadToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserFileUploadInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Set the value of a file-input element to one or more files. The target must be an
element reference; at least one of paths or document\_ids is required.

"file\_upload" name

"browser" toolsetName



class [BrowserFindConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserFindInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $query; $tabID; }

string query

Natural-language description of the element(s) to find.

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserFindToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserFindInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Find elements matching a natural-language description (e.g. "search bar", "add to
cart button") and return up to 20 matches with element references.

"find" name

"browser" toolsetName



class [BrowserFormInputConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserFormInputInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $target; $value; $tabID; }

[BrowserRefTarget](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) target

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

[BrowserFormInputValue](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) value

The value to set.

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserFormInputToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserFormInputInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Set the value of a form element (input, textarea, select, checkbox). Use a
boolean for checkboxes, an option value or text for selects.

"form\_input" name

"browser" toolsetName



class [BrowserFormInputValue](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:

string

float

bool



class [BrowserGetPageTextConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserGetPageTextInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $tabID; }

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserGetPageTextToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserGetPageTextInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Return the page's visible text content as plain text, prioritizing article
content. Suited to articles, documentation, and other text-heavy pages.

"get\_page\_text" name

"browser" toolsetName



class [BrowserHoldKeyConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserHoldKeyInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $duration; $text; $tabID; }

float duration

Seconds to hold the key down (maximum 30).

string text

The key or chord to hold.

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserHoldKeyToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserHoldKeyInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Hold a key or key chord down for a duration, then release it. Uses the same key
names and "+" chord syntax as the key action.

"hold\_key" name

"browser" toolsetName



class [BrowserHoverConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserHoverInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $target; $tabID; }

[BrowserClickTarget](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) target

Where to act: either a viewport coordinate or an element reference.

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserHoverToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserHoverInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Move the cursor to a coordinate or element without clicking.

"hover" name

"browser" toolsetName



class [BrowserJavascriptExecConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserJavascriptExecInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $text; $tabID; }

string text

JavaScript to execute in the page context.

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserJavascriptExecToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserJavascriptExecInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Execute JavaScript in the page context and return the value of the last
expression. The code runs with access to the DOM, `window`, and page variables.
Write the expression you want evaluated — do NOT use `return`.

"javascript\_exec" name

"browser" toolsetName



class [BrowserKeyConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserKeyInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $text; $repeat; $tabID; }

string text

The key, chord, or space-separated sequence to press.

?int repeat

Number of times to repeat. Default 1.

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserKeyToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserKeyInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Press a key or key chord. Use "+" to combine modifiers with a key (e.g. "ctrl+a",
"cmd+shift+p") and space to sequence presses (e.g. "Backspace Backspace Delete").
Common names like "Return", "Tab", "Escape", "BackSpace" are supported.

"key" name

"browser" toolsetName



class [BrowserLeftClickConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserLeftClickDragConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserLeftClickDragInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $from; $target; $tabID; }

[BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) from

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

[BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) target

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserLeftClickDragToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserLeftClickDragInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Press at `from`, drag to `target`, release. Both must be coordinate targets.

"left\_click\_drag" name

"browser" toolsetName



class [BrowserLeftClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $target; $modifiers; $tabID; }

[BrowserClickTarget](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) target

Where to act: either a viewport coordinate or an element reference.

?string modifiers

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserLeftClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserLeftClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Left-click at a viewport coordinate or on an element by reference.

"left\_click" name

"browser" toolsetName



class [BrowserLeftMouseDownConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserLeftMouseDownInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $target; $tabID; }

[BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) target

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserLeftMouseDownToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserLeftMouseDownInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Press and hold the left mouse button at a viewport coordinate. Pair with
left\_mouse\_up to perform a custom drag.

"left\_mouse\_down" name

"browser" toolsetName



class [BrowserLeftMouseUpConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserLeftMouseUpInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $target; $tabID; }

[BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) target

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserLeftMouseUpToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserLeftMouseUpInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Release the left mouse button at a viewport coordinate.

"left\_mouse\_up" name

"browser" toolsetName



class [BrowserListTabsConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

[BrowserListTabsInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)



class [BrowserListTabsToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserListTabsInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

List all open tabs with each tab's tab\_id, title, and URL.

"list\_tabs" name

"browser" toolsetName



class [BrowserMiddleClickConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserMiddleClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $target; $modifiers; $tabID; }

[BrowserClickTarget](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) target

Where to act: either a viewport coordinate or an element reference.

?string modifiers

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserMiddleClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserMiddleClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Middle-click at a viewport coordinate or on an element by reference.

"middle\_click" name

"browser" toolsetName



class [BrowserMouseMoveConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserMouseMoveInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $target; $tabID; }

[BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) target

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserMouseMoveToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserMouseMoveInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Move the pointer to a viewport coordinate without clicking.

"mouse\_move" name

"browser" toolsetName



class [BrowserNavigateConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserNavigateInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $url; $tabID; }

string url

The URL to navigate to, or "back" / "forward" / "reload" for history navigation.

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserNavigateToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserNavigateInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Navigate to a URL, or go back/forward/reload in history. The protocol may be
omitted (defaults to https://).

"navigate" name

"browser" toolsetName



class [BrowserNewTabConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

[BrowserNewTabInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)



class [BrowserNewTabToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserNewTabInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Open a new empty tab and return its tab\_id.

"new\_tab" name

"browser" toolsetName



class [BrowserReadConsoleConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserReadConsoleInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $tabID; }

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserReadConsoleToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserReadConsoleInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Return console output (log entries, errors, warnings) accumulated since the
driver attached to the tab and since the last read, one line per entry. An empty
result does not mean no traffic for a tab that predates attach.

"read\_console" name

"browser" toolsetName



class [BrowserReadNetworkConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserReadNetworkInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $tabID; }

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserReadNetworkToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserReadNetworkInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Return the network requests (method, URL, status, MIME type, timing) recorded
since the driver attached to the tab and since the last read, one line per entry.
An empty result does not mean no traffic for a tab that predates attach.

"read\_network" name

"browser" toolsetName



class [BrowserReadPageConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



enum [BrowserReadPageFilter](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:

"all"

"interactive"



class [BrowserReadPageInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $depth; $filter; $ref; $tabID; }

?int depth

Maximum tree depth. Default 15.

?[BrowserReadPageFilter](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) filter

Which elements to include. Omitted: every visible element. "interactive": interactive elements only. "all": additionally includes off-viewport elements.

?string ref

Element reference to read a subtree from. Omit to read from the page root.

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserReadPageToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserReadPageInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Return a structured accessibility tree of the page (or the subtree rooted at
`ref`), with element references like [ref\_7] that can be used as targets on later
actions. Output is capped at 50,000 characters — narrow with `ref` or a smaller
`depth` when exceeded.

"read\_page" name

"browser" toolsetName



class [BrowserRefTarget](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'ref'; $ref; }

"ref" type

string ref

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



class [BrowserRightClickConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserRightClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $target; $modifiers; $tabID; }

[BrowserClickTarget](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) target

Where to act: either a viewport coordinate or an element reference.

?string modifiers

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserRightClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserRightClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Right-click at a viewport coordinate or on an element by reference.

"right\_click" name

"browser" toolsetName



class [BrowserScreenshotConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserScreenshotInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $tabID; }

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserScreenshotToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserScreenshotInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Capture the current browser viewport.

"screenshot" name

"browser" toolsetName



class [BrowserScrollConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



enum [BrowserScrollDirection](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:

"up"

"down"

"left"

"right"



class [BrowserScrollInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $scrollDirection; $target; $scrollAmount; $tabID; }

[BrowserScrollDirection](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) scrollDirection

[BrowserCoordinateTarget](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) target

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

?int scrollAmount

Scroll-wheel notches (1–10). Default 3.

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserScrollToConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserScrollToInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $target; $tabID; }

[BrowserRefTarget](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) target

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserScrollToToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserScrollToInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Scroll an element into view.

"scroll\_to" name

"browser" toolsetName



class [BrowserScrollToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserScrollInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Scroll at a viewport position. `target` must be a coordinate target.

"scroll" name

"browser" toolsetName



class [BrowserStateBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'browser\_state'; $tabs; $cacheControl; $stateChanges; }

"browser\_state" type

list<[BrowserStateTabEntry](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> tabs

All tabs open in the browser after this call — the full inventory, not a delta. May be empty. Whenever non-empty, exactly one entry carries `active: true`.

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?list<[BrowserStateChange](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> stateChanges

Tabs opened and download state changes during this call. "Nothing to report" is expressed by omitting the field, never by an empty list.



class [BrowserStateChange](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class [BrowserStateChangeTabOpened](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tab\_opened'; $tabID; }

"tab\_opened" type

string tabID

The `tab_id` of the opened tab, present in `tabs`.



class [BrowserStateChangeDownloadStarted](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'download\_started'; $downloadID; $url; }

"download\_started" type

string downloadID

The caller-assigned identifier for this download, stable across the state changes reporting it.

string url

The final post-redirect URL the download was served from.



class [BrowserStateChangeDownloadCompleted](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'download\_completed'; $downloadID; $url; /\* 2 more \*/ }

"download\_completed" type

string downloadID

The caller-assigned identifier for this download, stable across the state changes reporting it.

string url

The final post-redirect URL the download was served from.

?string path

Where the executor saved the file, on the executor's filesystem. Only included when another tool in the same environment can read the file at that path.

?int sizeBytes

The completed download's size.



class [BrowserStateChangeDownloadFailed](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'download\_failed'; $downloadID; $url; $error; }

"download\_failed" type

string downloadID

The caller-assigned identifier for this download, stable across the state changes reporting it.

string url

The final post-redirect URL the download was served from.

?string error

The failure or cancellation detail, when known.



class [BrowserStateChangeDownloadCompleted](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'download\_completed'; $downloadID; $url; /\* 2 more \*/ }

"download\_completed" type

string downloadID

The caller-assigned identifier for this download, stable across the state changes reporting it.

string url

The final post-redirect URL the download was served from.

?string path

Where the executor saved the file, on the executor's filesystem. Only included when another tool in the same environment can read the file at that path.

?int sizeBytes

The completed download's size.



class [BrowserStateChangeDownloadFailed](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'download\_failed'; $downloadID; $url; $error; }

"download\_failed" type

string downloadID

The caller-assigned identifier for this download, stable across the state changes reporting it.

string url

The final post-redirect URL the download was served from.

?string error

The failure or cancellation detail, when known.



class [BrowserStateChangeDownloadStarted](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'download\_started'; $downloadID; $url; }

"download\_started" type

string downloadID

The caller-assigned identifier for this download, stable across the state changes reporting it.

string url

The final post-redirect URL the download was served from.



class [BrowserStateChangeTabOpened](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tab\_opened'; $tabID; }

"tab\_opened" type

string tabID

The `tab_id` of the opened tab, present in `tabs`.



class [BrowserStateTabEntry](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $tabID; $title; $url; $active; }

string tabID

The caller-assigned identifier for this tab, unique within the inventory.

string title

The title of the page the tab is showing. May be empty.

string url

The URL of the page the tab is showing. May be empty.

?bool active

Whether this tab is the active tab after this call. Whenever `tabs` is non-empty, exactly one entry is marked `active: true`.



class [BrowserSwitchTabConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserSwitchTabInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $tabID; }

string tabID

The tab to switch to.



class [BrowserSwitchTabToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserSwitchTabInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Make the tab with the given tab\_id the active tab — the tab that actions without
a tab\_id apply to.

"switch\_tab" name

"browser" toolsetName



class [BrowserToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class [BrowserNavigateToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserNavigateInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Navigate to a URL, or go back/forward/reload in history. The protocol may be
omitted (defaults to https://).

"navigate" name

"browser" toolsetName



class [BrowserListTabsToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserListTabsInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

List all open tabs with each tab's tab\_id, title, and URL.

"list\_tabs" name

"browser" toolsetName



class [BrowserNewTabToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserNewTabInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Open a new empty tab and return its tab\_id.

"new\_tab" name

"browser" toolsetName



class [BrowserSwitchTabToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserSwitchTabInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Make the tab with the given tab\_id the active tab — the tab that actions without
a tab\_id apply to.

"switch\_tab" name

"browser" toolsetName



class [BrowserCloseTabToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserCloseTabInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Close the tab with the given tab\_id.

"close\_tab" name

"browser" toolsetName



class [BrowserReadPageToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserReadPageInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Return a structured accessibility tree of the page (or the subtree rooted at
`ref`), with element references like [ref\_7] that can be used as targets on later
actions. Output is capped at 50,000 characters — narrow with `ref` or a smaller
`depth` when exceeded.

"read\_page" name

"browser" toolsetName



class [BrowserGetPageTextToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserGetPageTextInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Return the page's visible text content as plain text, prioritizing article
content. Suited to articles, documentation, and other text-heavy pages.

"get\_page\_text" name

"browser" toolsetName



class [BrowserReadConsoleToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserReadConsoleInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Return console output (log entries, errors, warnings) accumulated since the
driver attached to the tab and since the last read, one line per entry. An empty
result does not mean no traffic for a tab that predates attach.

"read\_console" name

"browser" toolsetName



class [BrowserReadNetworkToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserReadNetworkInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Return the network requests (method, URL, status, MIME type, timing) recorded
since the driver attached to the tab and since the last read, one line per entry.
An empty result does not mean no traffic for a tab that predates attach.

"read\_network" name

"browser" toolsetName



class [BrowserFindToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserFindInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Find elements matching a natural-language description (e.g. "search bar", "add to
cart button") and return up to 20 matches with element references.

"find" name

"browser" toolsetName



class [BrowserFormInputToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserFormInputInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Set the value of a form element (input, textarea, select, checkbox). Use a
boolean for checkboxes, an option value or text for selects.

"form\_input" name

"browser" toolsetName



class [BrowserFileUploadToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserFileUploadInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Set the value of a file-input element to one or more files. The target must be an
element reference; at least one of paths or document\_ids is required.

"file\_upload" name

"browser" toolsetName



class [BrowserScrollToToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserScrollToInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Scroll an element into view.

"scroll\_to" name

"browser" toolsetName



class [BrowserScreenshotToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserScreenshotInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Capture the current browser viewport.

"screenshot" name

"browser" toolsetName



class [BrowserZoomToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserZoomInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Return a cropped screenshot of the given viewport region, scaled up for closer
inspection — useful for small icons, buttons, or text. Coordinates are in the
same viewport-pixel space as a full screenshot.

"zoom" name

"browser" toolsetName



class [BrowserLeftClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserLeftClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Left-click at a viewport coordinate or on an element by reference.

"left\_click" name

"browser" toolsetName



class [BrowserRightClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserRightClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Right-click at a viewport coordinate or on an element by reference.

"right\_click" name

"browser" toolsetName



class [BrowserMiddleClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserMiddleClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Middle-click at a viewport coordinate or on an element by reference.

"middle\_click" name

"browser" toolsetName



class [BrowserDoubleClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserDoubleClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Double left-click at a viewport coordinate or on an element by reference.

"double\_click" name

"browser" toolsetName



class [BrowserTripleClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserTripleClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Triple left-click at a viewport coordinate or on an element by reference
(typically selects a line or paragraph).

"triple\_click" name

"browser" toolsetName



class [BrowserHoverToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserHoverInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Move the cursor to a coordinate or element without clicking.

"hover" name

"browser" toolsetName



class [BrowserLeftClickDragToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserLeftClickDragInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Press at `from`, drag to `target`, release. Both must be coordinate targets.

"left\_click\_drag" name

"browser" toolsetName



class [BrowserLeftMouseDownToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserLeftMouseDownInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Press and hold the left mouse button at a viewport coordinate. Pair with
left\_mouse\_up to perform a custom drag.

"left\_mouse\_down" name

"browser" toolsetName



class [BrowserLeftMouseUpToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserLeftMouseUpInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Release the left mouse button at a viewport coordinate.

"left\_mouse\_up" name

"browser" toolsetName



class [BrowserMouseMoveToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserMouseMoveInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Move the pointer to a viewport coordinate without clicking.

"mouse\_move" name

"browser" toolsetName



class [BrowserScrollToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserScrollInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Scroll at a viewport position. `target` must be a coordinate target.

"scroll" name

"browser" toolsetName



class [BrowserTypeToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserTypeInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Type a literal string at the current focus.

"type" name

"browser" toolsetName



class [BrowserKeyToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserKeyInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Press a key or key chord. Use "+" to combine modifiers with a key (e.g. "ctrl+a",
"cmd+shift+p") and space to sequence presses (e.g. "Backspace Backspace Delete").
Common names like "Return", "Tab", "Escape", "BackSpace" are supported.

"key" name

"browser" toolsetName



class [BrowserHoldKeyToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserHoldKeyInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Hold a key or key chord down for a duration, then release it. Uses the same key
names and "+" chord syntax as the key action.

"hold\_key" name

"browser" toolsetName



class [BrowserWaitToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserWaitInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Pause for the given duration.

"wait" name

"browser" toolsetName



class [BrowserJavascriptExecToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserJavascriptExecInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Execute JavaScript in the page context and return the value of the last
expression. The code runs with access to the DOM, `window`, and page variables.
Write the expression you want evaluated — do NOT use `return`.

"javascript\_exec" name

"browser" toolsetName



class [BrowserToolset20260801](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'browser\_toolset\_20260801'; $cacheControl; $configs; }

"browser\_toolset\_20260801" type

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?[BrowserToolsetConfigs](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) configs

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



class [BrowserToolsetConfigs](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type; $closeTab; $doubleClick; /\* 28 more \*/ }

?[BrowserTypeConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) type

`type`'s config overrides.

?[BrowserCloseTabConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) closeTab

`close_tab`'s config overrides.

?[BrowserDoubleClickConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) doubleClick

`double_click`'s config overrides.

?[BrowserFileUploadConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) fileUpload

`file_upload`'s config overrides.

?[BrowserFindConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) find

`find`'s config overrides.

?[BrowserFormInputConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) formInput

`form_input`'s config overrides.

?[BrowserGetPageTextConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) getPageText

`get_page_text`'s config overrides.

?[BrowserHoldKeyConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) holdKey

`hold_key`'s config overrides.

?[BrowserHoverConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) hover

`hover`'s config overrides.

?[BrowserJavascriptExecConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) javascriptExec

`javascript_exec`'s config overrides.

?[BrowserKeyConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) key

`key`'s config overrides.

?[BrowserLeftClickConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) leftClick

`left_click`'s config overrides.

?[BrowserLeftClickDragConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) leftClickDrag

`left_click_drag`'s config overrides.

?[BrowserLeftMouseDownConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) leftMouseDown

`left_mouse_down`'s config overrides.

?[BrowserLeftMouseUpConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) leftMouseUp

`left_mouse_up`'s config overrides.

?[BrowserListTabsConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) listTabs

`list_tabs`'s config overrides.

?[BrowserMiddleClickConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) middleClick

`middle_click`'s config overrides.

?[BrowserMouseMoveConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) mouseMove

`mouse_move`'s config overrides.

?[BrowserNavigateConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) navigate

`navigate`'s config overrides.

?[BrowserNewTabConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) newTab

`new_tab`'s config overrides.

?[BrowserReadConsoleConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) readConsole

`read_console`'s config overrides.

?[BrowserReadNetworkConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) readNetwork

`read_network`'s config overrides.

?[BrowserReadPageConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) readPage

`read_page`'s config overrides.

?[BrowserRightClickConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) rightClick

`right_click`'s config overrides.

?[BrowserScreenshotConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) screenshot

`screenshot`'s config overrides.

?[BrowserScrollConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) scroll

`scroll`'s config overrides.

?[BrowserScrollToConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) scrollTo

`scroll_to`'s config overrides.

?[BrowserSwitchTabConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) switchTab

`switch_tab`'s config overrides.

?[BrowserTripleClickConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) tripleClick

`triple_click`'s config overrides.

?[BrowserWaitConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) wait

`wait`'s config overrides.

?[BrowserZoomConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) zoom

`zoom`'s config overrides.



class [BrowserTripleClickConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserTripleClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $target; $modifiers; $tabID; }

[BrowserClickTarget](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) target

Where to act: either a viewport coordinate or an element reference.

?string modifiers

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserTripleClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserTripleClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Triple left-click at a viewport coordinate or on an element by reference
(typically selects a line or paragraph).

"triple\_click" name

"browser" toolsetName



class [BrowserTypeConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserTypeInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $text; $tabID; }

string text

The text to type.

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserTypeToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserTypeInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Type a literal string at the current focus.

"type" name

"browser" toolsetName



class [BrowserWaitConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserWaitInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $duration; $tabID; }

float duration

Seconds to wait (maximum 30).

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserWaitToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserWaitInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Pause for the given duration.

"wait" name

"browser" toolsetName



class [BrowserZoomConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [BrowserZoomInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $region; $tabID; }

list<int> region

[x0, y0, x1, y1] in viewport pixels.

?string tabID

Tab to act on. Defaults to the active tab when omitted.



class [BrowserZoomToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserZoomInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Return a cropped screenshot of the given viewport region, scaled up for closer
inspection — useful for small icons, buttons, or text. Coordinates are in the
same viewport-pixel space as a full screenshot.

"zoom" name

"browser" toolsetName



class [CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'ephemeral'; $ttl; }

"ephemeral" type



?TTL ttl

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.



class [CacheCreation](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $ephemeral1hInputTokens; $ephemeral5mInputTokens; }

int ephemeral1hInputTokens

The number of input tokens used to create the 1 hour cache entry.

int ephemeral5mInputTokens

The number of input tokens used to create the 5 minute cache entry.



class [CacheMissMessagesChanged](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'messages\_changed'; $cacheMissedInputTokens; }

"messages\_changed" type

int cacheMissedInputTokens

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class [CacheMissModelChanged](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'model\_changed'; $cacheMissedInputTokens; }

"model\_changed" type

int cacheMissedInputTokens

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class [CacheMissPreviousMessageNotFound](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'previous\_message\_not\_found'; }

"previous\_message\_not\_found" type



class [CacheMissReason](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class [CacheMissModelChanged](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'model\_changed'; $cacheMissedInputTokens; }

"model\_changed" type

int cacheMissedInputTokens

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class [CacheMissSystemChanged](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'system\_changed'; $cacheMissedInputTokens; }

"system\_changed" type

int cacheMissedInputTokens

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class [CacheMissToolsChanged](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tools\_changed'; $cacheMissedInputTokens; }

"tools\_changed" type

int cacheMissedInputTokens

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class [CacheMissMessagesChanged](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'messages\_changed'; $cacheMissedInputTokens; }

"messages\_changed" type

int cacheMissedInputTokens

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class [CacheMissPreviousMessageNotFound](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'previous\_message\_not\_found'; }

"previous\_message\_not\_found" type



class [CacheMissUnavailable](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'unavailable'; }

"unavailable" type



class [CacheMissSystemChanged](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'system\_changed'; $cacheMissedInputTokens; }

"system\_changed" type

int cacheMissedInputTokens

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class [CacheMissToolsChanged](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tools\_changed'; $cacheMissedInputTokens; }

"tools\_changed" type

int cacheMissedInputTokens

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



class [CacheMissUnavailable](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'unavailable'; }

"unavailable" type



class [CitationCharLocation](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'char\_location'; $citedText; $documentIndex; /\* 4 more \*/ }

"char\_location" type

string citedText

int documentIndex

?string documentTitle

int endCharIndex

?string fileID

int startCharIndex



class [CitationCharLocationParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'char\_location'; $citedText; $documentIndex; /\* 3 more \*/ }

"char\_location" type

string citedText

int documentIndex

?string documentTitle

int endCharIndex

int startCharIndex



class [CitationContentBlockLocation](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'content\_block\_location'; $citedText; $documentIndex; /\* 4 more \*/ }

"content\_block\_location" type



string citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.

int documentIndex

?string documentTitle



int endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

?string fileID

int startBlockIndex

0-based index of the first cited block in the source's `content` array.



class [CitationContentBlockLocationParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'content\_block\_location'; $citedText; $documentIndex; /\* 3 more \*/ }

"content\_block\_location" type



string citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.

int documentIndex

?string documentTitle



int endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

int startBlockIndex

0-based index of the first cited block in the source's `content` array.



class [CitationPageLocation](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'page\_location'; $citedText; $documentIndex; /\* 4 more \*/ }

"page\_location" type

string citedText

int documentIndex

?string documentTitle

int endPageNumber

?string fileID

int startPageNumber



class [CitationPageLocationParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'page\_location'; $citedText; $documentIndex; /\* 3 more \*/ }

"page\_location" type

string citedText

int documentIndex

?string documentTitle

int endPageNumber

int startPageNumber



class [CitationSearchResultLocationParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'search\_result\_location'; $citedText; $endBlockIndex; /\* 4 more \*/ }

"search\_result\_location" type



string citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



int endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



int searchResultIndex

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

string source

int startBlockIndex

0-based index of the first cited block in the source's `content` array.

?string title



class [CitationWebSearchResultLocationParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_search\_result\_location'; $citedText; $encryptedIndex; /\* 2 more \*/ }

"web\_search\_result\_location" type

string citedText

string encryptedIndex

?string title

string url



class [CitationsConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $enabled; }

bool enabled



class [CitationsConfigParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $enabled; }

?bool enabled



class [CitationsDelta](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'citations\_delta'; $citation; }

"citations\_delta" type

Citation citation



class [CitationsSearchResultLocation](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'search\_result\_location'; $citedText; $endBlockIndex; /\* 4 more \*/ }

"search\_result\_location" type



string citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



int endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



int searchResultIndex

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

string source

int startBlockIndex

0-based index of the first cited block in the source's `content` array.

?string title



class [CitationsWebSearchResultLocation](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_search\_result\_location'; $citedText; $encryptedIndex; /\* 2 more \*/ }

"web\_search\_result\_location" type

string citedText

string encryptedIndex

?string title

string url



class [CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_output'; $fileID; }

"code\_execution\_output" type

string fileID



class [CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_output'; $fileID; }

"code\_execution\_output" type

string fileID



class [CodeExecutionResultBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_result'; $content; $returnCode; /\* 2 more \*/ }

"code\_execution\_result" type

list<[CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> content

int returnCode

string stderr

string stdout



class [CodeExecutionResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_result'; $content; $returnCode; /\* 2 more \*/ }

"code\_execution\_result" type

list<[CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> content

int returnCode

string stderr

string stdout



class [CodeExecutionTool20250522](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_20250522'; $name; $allowedCallers; /\* 3 more \*/ }

"code\_execution\_20250522" type



"code\_execution" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?bool strict

When true, guarantees schema validation on tool names and inputs



class [CodeExecutionTool20250825](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_20250825'; $name; $allowedCallers; /\* 3 more \*/ }

"code\_execution\_20250825" type



"code\_execution" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?bool strict

When true, guarantees schema validation on tool names and inputs



class [CodeExecutionTool20260120](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_20260120'; $name; $allowedCallers; /\* 3 more \*/ }

"code\_execution\_20260120" type



"code\_execution" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?bool strict

When true, guarantees schema validation on tool names and inputs



class [CodeExecutionTool20260521](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_20260521'; $name; $allowedCallers; /\* 3 more \*/ }

"code\_execution\_20260521" type



"code\_execution" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?bool strict

When true, guarantees schema validation on tool names and inputs



class [CodeExecutionToolResultBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_tool\_result'; $content; $toolUseID; }

"code\_execution\_tool\_result" type

[CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) content

string toolUseID



class [CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class [CodeExecutionToolResultError](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_tool\_result\_error'; $errorCode; }

"code\_execution\_tool\_result\_error" type

[CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) errorCode



class [CodeExecutionResultBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_result'; $content; $returnCode; /\* 2 more \*/ }

"code\_execution\_result" type

list<[CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> content

int returnCode

string stderr

string stdout



class [EncryptedCodeExecutionResultBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'encrypted\_code\_execution\_result'; $content; $encryptedStdout; /\* 2 more \*/ }

"encrypted\_code\_execution\_result" type

list<[CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> content

string encryptedStdout

int returnCode

string stderr



class [CodeExecutionToolResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_tool\_result'; $content; $toolUseID; $cacheControl; }

"code\_execution\_tool\_result" type

[CodeExecutionToolResultBlockParamContent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) content

string toolUseID

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.



class [CodeExecutionToolResultBlockParamContent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class [CodeExecutionToolResultErrorParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_tool\_result\_error'; $errorCode; }

"code\_execution\_tool\_result\_error" type

[CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) errorCode



class [CodeExecutionResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_result'; $content; $returnCode; /\* 2 more \*/ }

"code\_execution\_result" type

list<[CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> content

int returnCode

string stderr

string stdout



class [EncryptedCodeExecutionResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'encrypted\_code\_execution\_result'; $content; $encryptedStdout; /\* 2 more \*/ }

"encrypted\_code\_execution\_result" type

list<[CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> content

string encryptedStdout

int returnCode

string stderr



class [CodeExecutionToolResultError](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_tool\_result\_error'; $errorCode; }

"code\_execution\_tool\_result\_error" type

[CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) errorCode



enum [CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"



class [CodeExecutionToolResultErrorParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_tool\_result\_error'; $errorCode; }

"code\_execution\_tool\_result\_error" type

[CodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) errorCode



class [ComputerCursorPositionConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

[ComputerCursorPositionInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)



class [ComputerCursorPositionToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerCursorPositionInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Get the current (x, y) pixel coordinate of the cursor.

"cursor\_position" name

"computer" toolsetName



class [ComputerDoubleClickConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [ComputerDoubleClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $coordinate; $text; }

?list<int> coordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

?string text

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class [ComputerDoubleClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerDoubleClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Double-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.

"double\_click" name

"computer" toolsetName



class [ComputerHoldKeyConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [ComputerHoldKeyInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $duration; $text; }

int duration

Duration to hold the key, in seconds.

string text

The key or key-combination to hold.



class [ComputerHoldKeyToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerHoldKeyInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Hold down a key or key-combination for a specified duration. Uses the same key
syntax as `key`.

"hold\_key" name

"computer" toolsetName



class [ComputerKeyConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [ComputerKeyInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $text; $repeat; }

string text

The key or key-combination to press.

?int repeat

Number of times to repeat the key press. Default is 1.



class [ComputerKeyToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerKeyInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Press a key or key-combination on the keyboard. Use "+" to combine modifiers with
a key (e.g. "ctrl+s", "alt+Tab", "ctrl+shift+Escape"). Key names are
case-insensitive; common names like "Return", "Tab", "Escape", "Up", "Down",
"Left", "Right", "Home", "End", "Page\_Up", "Page\_Down", "Delete", "BackSpace" are
supported.

"key" name

"computer" toolsetName



class [ComputerLeftClickConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [ComputerLeftClickDragConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [ComputerLeftClickDragInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $coordinate; $startCoordinate; $text; }

list<int> coordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

list<int> startCoordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

?string text

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class [ComputerLeftClickDragToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerLeftClickDragInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Click and drag the cursor from `start_coordinate` to `coordinate`.

"left\_click\_drag" name

"computer" toolsetName



class [ComputerLeftClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $coordinate; $text; }

?list<int> coordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

?string text

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class [ComputerLeftClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerLeftClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Click the left mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.

"left\_click" name

"computer" toolsetName



class [ComputerLeftMouseDownConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

[ComputerLeftMouseDownInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)



class [ComputerLeftMouseDownToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerLeftMouseDownInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Press and hold the left mouse button at the current cursor position.

"left\_mouse\_down" name

"computer" toolsetName



class [ComputerLeftMouseUpConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

[ComputerLeftMouseUpInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)



class [ComputerLeftMouseUpToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerLeftMouseUpInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Release the left mouse button.

"left\_mouse\_up" name

"computer" toolsetName



class [ComputerMiddleClickConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [ComputerMiddleClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $coordinate; $text; }

?list<int> coordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

?string text

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class [ComputerMiddleClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerMiddleClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Click the middle mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.

"middle\_click" name

"computer" toolsetName



class [ComputerMouseMoveConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [ComputerMouseMoveInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $coordinate; }

list<int> coordinate

(x, y): x pixels from the left edge, y pixels from the top edge.



class [ComputerMouseMoveToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerMouseMoveInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Move the cursor to a specified (x, y) pixel coordinate. Use this ONLY to hover
without clicking; otherwise use a click action directly.

"mouse\_move" name

"computer" toolsetName



class [ComputerRightClickConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [ComputerRightClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $coordinate; $text; }

?list<int> coordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

?string text

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class [ComputerRightClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerRightClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Click the right mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.

"right\_click" name

"computer" toolsetName



class [ComputerScreenshotConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

[ComputerScreenshotInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)



class [ComputerScreenshotToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerScreenshotInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Take a screenshot of the screen.

"screenshot" name

"computer" toolsetName



class [ComputerScrollConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



enum [ComputerScrollDirection](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:

"up"

"down"

"left"

"right"



class [ComputerScrollInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $scrollAmount; $scrollDirection; $coordinate; $text; }

int scrollAmount

Number of 'clicks' of the scroll wheel.

[ComputerScrollDirection](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) scrollDirection

?list<int> coordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

?string text

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class [ComputerScrollToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerScrollInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Scroll the screen at the specified (x, y) pixel coordinate, or the current cursor
position if `coordinate` is omitted. Do NOT use PageUp/PageDown to scroll.

"scroll" name

"computer" toolsetName



class [ComputerToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class [ComputerKeyToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerKeyInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Press a key or key-combination on the keyboard. Use "+" to combine modifiers with
a key (e.g. "ctrl+s", "alt+Tab", "ctrl+shift+Escape"). Key names are
case-insensitive; common names like "Return", "Tab", "Escape", "Up", "Down",
"Left", "Right", "Home", "End", "Page\_Up", "Page\_Down", "Delete", "BackSpace" are
supported.

"key" name

"computer" toolsetName



class [ComputerHoldKeyToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerHoldKeyInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Hold down a key or key-combination for a specified duration. Uses the same key
syntax as `key`.

"hold\_key" name

"computer" toolsetName



class [ComputerTypeToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerTypeInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Type a string of text on the keyboard.

"type" name

"computer" toolsetName



class [ComputerCursorPositionToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerCursorPositionInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Get the current (x, y) pixel coordinate of the cursor.

"cursor\_position" name

"computer" toolsetName



class [ComputerMouseMoveToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerMouseMoveInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Move the cursor to a specified (x, y) pixel coordinate. Use this ONLY to hover
without clicking; otherwise use a click action directly.

"mouse\_move" name

"computer" toolsetName



class [ComputerLeftMouseDownToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerLeftMouseDownInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Press and hold the left mouse button at the current cursor position.

"left\_mouse\_down" name

"computer" toolsetName



class [ComputerLeftMouseUpToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerLeftMouseUpInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Release the left mouse button.

"left\_mouse\_up" name

"computer" toolsetName



class [ComputerLeftClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerLeftClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Click the left mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.

"left\_click" name

"computer" toolsetName



class [ComputerLeftClickDragToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerLeftClickDragInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Click and drag the cursor from `start_coordinate` to `coordinate`.

"left\_click\_drag" name

"computer" toolsetName



class [ComputerRightClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerRightClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Click the right mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.

"right\_click" name

"computer" toolsetName



class [ComputerMiddleClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerMiddleClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Click the middle mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.

"middle\_click" name

"computer" toolsetName



class [ComputerDoubleClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerDoubleClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Double-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.

"double\_click" name

"computer" toolsetName



class [ComputerTripleClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerTripleClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Triple-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.

"triple\_click" name

"computer" toolsetName



class [ComputerScrollToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerScrollInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Scroll the screen at the specified (x, y) pixel coordinate, or the current cursor
position if `coordinate` is omitted. Do NOT use PageUp/PageDown to scroll.

"scroll" name

"computer" toolsetName



class [ComputerWaitToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerWaitInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Wait for a specified duration.

"wait" name

"computer" toolsetName



class [ComputerScreenshotToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerScreenshotInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Take a screenshot of the screen.

"screenshot" name

"computer" toolsetName



class [ComputerZoomToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerZoomInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Take a screenshot of a rectangular region. Region coordinates are in the
full-screenshot space (not physical display pixels). The crop is scaled up to
fill the image budget so fine details become legible.

"zoom" name

"computer" toolsetName



class [ComputerToolset20260801](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'computer\_toolset\_20260801'; $cacheControl; $configs; }

"computer\_toolset\_20260801" type

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?[ComputerToolsetConfigs](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) configs

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



class [ComputerToolsetConfigs](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type; $cursorPosition; $doubleClick; /\* 14 more \*/ }

?[ComputerTypeConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) type

`type`'s config overrides.

?[ComputerCursorPositionConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cursorPosition

`cursor_position`'s config overrides.

?[ComputerDoubleClickConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) doubleClick

`double_click`'s config overrides.

?[ComputerHoldKeyConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) holdKey

`hold_key`'s config overrides.

?[ComputerKeyConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) key

`key`'s config overrides.

?[ComputerLeftClickConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) leftClick

`left_click`'s config overrides.

?[ComputerLeftClickDragConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) leftClickDrag

`left_click_drag`'s config overrides.

?[ComputerLeftMouseDownConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) leftMouseDown

`left_mouse_down`'s config overrides.

?[ComputerLeftMouseUpConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) leftMouseUp

`left_mouse_up`'s config overrides.

?[ComputerMiddleClickConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) middleClick

`middle_click`'s config overrides.

?[ComputerMouseMoveConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) mouseMove

`mouse_move`'s config overrides.

?[ComputerRightClickConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) rightClick

`right_click`'s config overrides.

?[ComputerScreenshotConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) screenshot

`screenshot`'s config overrides.

?[ComputerScrollConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) scroll

`scroll`'s config overrides.

?[ComputerTripleClickConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) tripleClick

`triple_click`'s config overrides.

?[ComputerWaitConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) wait

`wait`'s config overrides.

?[ComputerZoomConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) zoom

`zoom`'s config overrides.



class [ComputerTripleClickConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [ComputerTripleClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $coordinate; $text; }

?list<int> coordinate

(x, y): x pixels from the left edge, y pixels from the top edge.

?string text

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



class [ComputerTripleClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerTripleClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Triple-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.

"triple\_click" name

"computer" toolsetName



class [ComputerTypeConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [ComputerTypeInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $text; }

string text

The text to type.



class [ComputerTypeToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerTypeInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Type a string of text on the keyboard.

"type" name

"computer" toolsetName



class [ComputerWaitConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [ComputerWaitInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $duration; }

int duration

Duration to wait, in seconds.



class [ComputerWaitToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerWaitInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Wait for a specified duration.

"wait" name

"computer" toolsetName



class [ComputerZoomConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $deferLoading; $enabled; }

?bool deferLoading

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

?bool enabled

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



class [ComputerZoomInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $region; }

list<int> region

(x0, y0, x1, y1): The region to capture.



class [ComputerZoomToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerZoomInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Take a screenshot of a rectangular region. Region coordinates are in the
full-screenshot space (not physical display pixels). The crop is scaled up to
fill the image budget so fine details become legible.

"zoom" name

"computer" toolsetName



class [Container](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $id; $expiresAt; $skills; }

string id

Identifier for the container used in this request

\Datetime expiresAt

The time at which the container will expire.

?list<[ContainerSkill](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> skills

Skills loaded in the container



class [ContainerParams](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $id; $skills; }

?string id

Container id

?list<[SkillParams](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> skills

List of skills to load in the container



class [ContainerSkill](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type; $skillID; $version; }

Type type

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

string skillID

Skill ID

string version

The resolved version: a skill version ID for custom skills.



class [ContainerUploadBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'container\_upload'; $fileID; }

"container\_upload" type

string fileID



class [ContainerUploadBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'container\_upload'; $fileID; $cacheControl; }

"container\_upload" type

string fileID

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.



class [ContentBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class [TextBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text'; $citations; $text; }

"text" type



?list<[TextCitation](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> citations

Citations supporting the text block.

The type of citation returned will depend on the type of document being cited. Citing a PDF results in `page_location`, plain text results in `char_location`, and content document results in `content_block_location`.

string text



class [ThinkingBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'thinking'; $signature; $thinking; }

"thinking" type



string signature

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

string thinking

The text of Claude's thinking process for this block.



class [RedactedThinkingBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'redacted\_thinking'; $data; }

"redacted\_thinking" type



string data

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



class [ToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

Caller caller

array<string,mixed> input

string name

?string toolsetName

For a toolset member tool\_use, the toolset family.



class [ServerToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'server\_tool\_use'; $id; $caller; /\* 2 more \*/ }

"server\_tool\_use" type

string id

Caller caller

array<string,mixed> input

Name name



class [WebSearchToolResultBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_search\_tool\_result'; $caller; $content; $toolUseID; }

"web\_search\_tool\_result" type

Caller caller

[WebSearchToolResultBlockContent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) content

string toolUseID



class [WebFetchToolResultBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_fetch\_tool\_result'; $caller; $content; $toolUseID; }

"web\_fetch\_tool\_result" type

Caller caller

Content content

string toolUseID



class [CodeExecutionToolResultBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_tool\_result'; $content; $toolUseID; }

"code\_execution\_tool\_result" type

[CodeExecutionToolResultBlockContent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) content

string toolUseID



class [BashCodeExecutionToolResultBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'bash\_code\_execution\_tool\_result'; $content; $toolUseID; }

"bash\_code\_execution\_tool\_result" type

Content content

string toolUseID



class [TextEditorCodeExecutionToolResultBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text\_editor\_code\_execution\_tool\_result'; $content; $toolUseID; }

"text\_editor\_code\_execution\_tool\_result" type

Content content

string toolUseID



class [ToolSearchToolResultBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_search\_tool\_result'; $content; $toolUseID; }

"tool\_search\_tool\_result" type

Content content

string toolUseID



class [ContainerUploadBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'container\_upload'; $fileID; }

"container\_upload" type

string fileID



class [ContentBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class [TextBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text'; $text; $cacheControl; $citations; }

"text" type

string text

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?list<[TextCitationParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> citations



class [ImageBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'image'; $source; $cacheControl; $transformations; }

"image" type

Source source

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?[ImageTransformationsParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) transformations

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



class [DocumentBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'document'; $source; $cacheControl; /\* 3 more \*/ }

"document" type

Source source

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?[CitationsConfigParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) citations

?string context

?string title



class [SearchResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'search\_result'; $content; $source; /\* 3 more \*/ }

"search\_result" type

list<[TextBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> content

string source

string title

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?[CitationsConfigParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) citations



class [ThinkingBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'thinking'; $signature; $thinking; }

"thinking" type



string signature

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

string thinking

The `thinking` text of this block as returned by the API.



class [RedactedThinkingBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'redacted\_thinking'; $data; }

"redacted\_thinking" type

string data

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



class [ToolUseBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $input; /\* 4 more \*/ }

"tool\_use" type

string id

array<string,mixed> input

string name

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?Caller caller

?string toolsetName

For a toolset member tool\_use, the toolset family this member belongs to.



class [ToolResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_result'; $toolUseID; $cacheControl; /\* 3 more \*/ }

"tool\_result" type

string toolUseID

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?Content content

?bool isError

?string toolsetName

For a toolset member tool\_result, the toolset family of the paired tool\_use.



class [ServerToolUseBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'server\_tool\_use'; $id; $input; /\* 3 more \*/ }

"server\_tool\_use" type

string id

array<string,mixed> input

Name name

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?Caller caller



class [WebSearchToolResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_search\_tool\_result'; $content; $toolUseID; /\* 2 more \*/ }

"web\_search\_tool\_result" type

[WebSearchToolResultBlockParamContent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) content

string toolUseID

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?Caller caller



class [WebFetchToolResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_fetch\_tool\_result'; $content; $toolUseID; /\* 2 more \*/ }

"web\_fetch\_tool\_result" type

Content content

string toolUseID

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?Caller caller



class [CodeExecutionToolResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_tool\_result'; $content; $toolUseID; $cacheControl; }

"code\_execution\_tool\_result" type

[CodeExecutionToolResultBlockParamContent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) content

string toolUseID

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.



class [BashCodeExecutionToolResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'bash\_code\_execution\_tool\_result'; $content; $toolUseID; $cacheControl; }

"bash\_code\_execution\_tool\_result" type

Content content

string toolUseID

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.



class [TextEditorCodeExecutionToolResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text\_editor\_code\_execution\_tool\_result'; $content; $toolUseID; $cacheControl; }

"text\_editor\_code\_execution\_tool\_result" type

Content content

string toolUseID

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.



class [ToolSearchToolResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_search\_tool\_result'; $content; $toolUseID; $cacheControl; }

"tool\_search\_tool\_result" type

Content content

string toolUseID

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.



class [ContainerUploadBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'container\_upload'; $fileID; $cacheControl; }

"container\_upload" type

string fileID

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.



class [ContentBlockSource](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'content'; $content; }

"content" type

Content content



class [ContentBlockSourceContent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class [TextBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text'; $text; $cacheControl; $citations; }

"text" type

string text

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?list<[TextCitationParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> citations



class [ImageBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'image'; $source; $cacheControl; $transformations; }

"image" type

Source source

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?[ImageTransformationsParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) transformations

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



class [Diagnostics](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $cacheMissReason; }

?[CacheMissReason](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheMissReason

Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed.



class [DiagnosticsParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $previousMessageID; }

?string previousMessageID

The `id` (`msg_...`) from this client's previous /v1/messages response. The server compares that request's prompt fingerprint against this one and returns `diagnostics.cache_miss_reason` when the prompt-cache prefix could not be reused. Pass `null` on the first turn to opt in without a prior message to compare.



class [DirectCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'direct'; }

"direct" type



class [DocumentBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'document'; $citations; $source; $title; }

"document" type

?[CitationsConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) citations

Citation configuration for the document

Source source

?string title

The title of the document



class [DocumentBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'document'; $source; $cacheControl; /\* 3 more \*/ }

"document" type

Source source

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?[CitationsConfigParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) citations

?string context

?string title



class [EncryptedCodeExecutionResultBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'encrypted\_code\_execution\_result'; $content; $encryptedStdout; /\* 2 more \*/ }

"encrypted\_code\_execution\_result" type

list<[CodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> content

string encryptedStdout

int returnCode

string stderr



class [EncryptedCodeExecutionResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'encrypted\_code\_execution\_result'; $content; $encryptedStdout; /\* 2 more \*/ }

"encrypted\_code\_execution\_result" type

list<[CodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> content

string encryptedStdout

int returnCode

string stderr



class [FileDocumentSource](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'file'; $fileID; }

"file" type

string fileID



class [FileImageSource](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'file'; $fileID; }

"file" type

string fileID



class [ImageBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'image'; $source; $cacheControl; $transformations; }

"image" type

Source source

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?[ImageTransformationsParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) transformations

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



class [ImageTransformationsParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $oversizedImage; }

?OversizedImage oversizedImage

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.



class [InputJSONDelta](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'input\_json\_delta'; $partialJSON; }

"input\_json\_delta" type

string partialJSON



class [JSONOutputFormat](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'json\_schema'; $schema; }

"json\_schema" type

array<string,mixed> schema

The JSON schema of the format



class [MemoryTool20250818](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'memory\_20250818'; $name; $allowedCallers; /\* 4 more \*/ }

"memory\_20250818" type



"memory" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?list<array<string,mixed>> inputExamples

?bool strict

When true, guarantees schema validation on tool names and inputs



class [Message](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'message'; $id; $container; /\* 8 more \*/ }



"message" type

Object type.

For Messages, this is always `"message"`.



string id

Unique object identifier.

The format and length of IDs may change over time.



?[Container](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) container

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.



list<[ContentBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> content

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

?[Diagnostics](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) diagnostics

Request-level diagnostics. `null` when the request did not supply `diagnostics`, or when it did and no prompt-cache divergence was detected.



[Model](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) model

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.



"assistant" role

Conversational role of the generated message.

This will always be `"assistant"`.



?[RefusalStopDetails](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) stopDetails

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.



?[StopReason](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) stopReason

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



?string stopSequence

Which custom stop sequence was generated, if any.

This value will be a non-null string if one of your custom stop sequences was generated.



[Usage](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) usage

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



class [MessageCountTokensTool](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class [Tool](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type; $inputSchema; $name; /\* 7 more \*/ }

?Type type



InputSchema inputSchema

[JSON schema](https://json-schema.org/draft/2020-12) for this tool's input.

This defines the shape of the `input` that your tool accepts and that the model will produce.



string name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



?string description

Description of what this tool does.

Tool descriptions should be as detailed as possible. The more information that the model has about what the tool is and how to use it, the better it will perform. You can use natural language descriptions to reinforce important aspects of the tool input JSON schema.

?bool eagerInputStreaming

Enable eager input streaming for this tool. When true, tool input parameters will be streamed incrementally as they are generated, and types will be inferred on-the-fly rather than buffering the full JSON output. When false, streaming is disabled for this tool even if the fine-grained-tool-streaming beta is active. When null (default), uses the default behavior based on beta headers.

?list<array<string,mixed>> inputExamples

?bool strict

When true, guarantees schema validation on tool names and inputs



class [ToolBash20250124](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'bash\_20250124'; $name; $allowedCallers; /\* 4 more \*/ }

"bash\_20250124" type



"bash" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?list<array<string,mixed>> inputExamples

?bool strict

When true, guarantees schema validation on tool names and inputs



class [CodeExecutionTool20250522](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_20250522'; $name; $allowedCallers; /\* 3 more \*/ }

"code\_execution\_20250522" type



"code\_execution" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?bool strict

When true, guarantees schema validation on tool names and inputs



class [CodeExecutionTool20250825](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_20250825'; $name; $allowedCallers; /\* 3 more \*/ }

"code\_execution\_20250825" type



"code\_execution" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?bool strict

When true, guarantees schema validation on tool names and inputs



class [CodeExecutionTool20260120](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_20260120'; $name; $allowedCallers; /\* 3 more \*/ }

"code\_execution\_20260120" type



"code\_execution" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?bool strict

When true, guarantees schema validation on tool names and inputs



class [CodeExecutionTool20260521](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_20260521'; $name; $allowedCallers; /\* 3 more \*/ }

"code\_execution\_20260521" type



"code\_execution" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?bool strict

When true, guarantees schema validation on tool names and inputs



class [BrowserToolset20260801](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'browser\_toolset\_20260801'; $cacheControl; $configs; }

"browser\_toolset\_20260801" type

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?[BrowserToolsetConfigs](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) configs

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



class [MemoryTool20250818](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'memory\_20250818'; $name; $allowedCallers; /\* 4 more \*/ }

"memory\_20250818" type



"memory" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?list<array<string,mixed>> inputExamples

?bool strict

When true, guarantees schema validation on tool names and inputs



class [ComputerToolset20260801](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'computer\_toolset\_20260801'; $cacheControl; $configs; }

"computer\_toolset\_20260801" type

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?[ComputerToolsetConfigs](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) configs

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



class [ToolTextEditor20250124](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text\_editor\_20250124'; $name; $allowedCallers; /\* 4 more \*/ }

"text\_editor\_20250124" type



"str\_replace\_editor" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?list<array<string,mixed>> inputExamples

?bool strict

When true, guarantees schema validation on tool names and inputs



class [ToolTextEditor20250429](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text\_editor\_20250429'; $name; $allowedCallers; /\* 4 more \*/ }

"text\_editor\_20250429" type



"str\_replace\_based\_edit\_tool" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?list<array<string,mixed>> inputExamples

?bool strict

When true, guarantees schema validation on tool names and inputs



class [ToolTextEditor20250728](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text\_editor\_20250728'; $name; $allowedCallers; /\* 5 more \*/ }

"text\_editor\_20250728" type



"str\_replace\_based\_edit\_tool" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?list<array<string,mixed>> inputExamples

?int maxCharacters

Maximum number of characters to display when viewing a file. If not specified, defaults to displaying the full file.

?bool strict

When true, guarantees schema validation on tool names and inputs



class [WebSearchTool20250305](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_search\_20250305'; $name; $allowedCallers; /\* 7 more \*/ }

"web\_search\_20250305" type



"web\_search" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?list<string> allowedDomains

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

?list<string> blockedDomains

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?int maxUses

Maximum number of times the tool can be used in the API request.

?bool strict

When true, guarantees schema validation on tool names and inputs

?[UserLocation](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) userLocation

Parameters for the user's location. Used to provide more relevant search results.



class [WebFetchTool20250910](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_fetch\_20250910'; $name; $allowedCallers; /\* 9 more \*/ }



class [WebSearchTool20260209](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_search\_20260209'; $name; $allowedCallers; /\* 7 more \*/ }

"web\_search\_20260209" type



"web\_search" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?list<string> allowedDomains

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

?list<string> blockedDomains

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?int maxUses

Maximum number of times the tool can be used in the API request.

?bool strict

When true, guarantees schema validation on tool names and inputs

?[UserLocation](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) userLocation

Parameters for the user's location. Used to provide more relevant search results.



class [WebFetchTool20260209](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_fetch\_20260209'; $name; $allowedCallers; /\* 9 more \*/ }



class [WebFetchTool20260309](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_fetch\_20260309'; $name; $allowedCallers; /\* 10 more \*/ }



class [WebSearchTool20260318](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_search\_20260318'; $name; $allowedCallers; /\* 8 more \*/ }



class [WebFetchTool20260318](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_fetch\_20260318'; $name; $allowedCallers; /\* 11 more \*/ }



class [ToolSearchToolBm25\_20251119](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type; $name; $allowedCallers; /\* 3 more \*/ }

Type type



"tool\_search\_tool\_bm25" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?bool strict

When true, guarantees schema validation on tool names and inputs



class [ToolSearchToolRegex20251119](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type; $name; $allowedCallers; /\* 3 more \*/ }

Type type



"tool\_search\_tool\_regex" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?bool strict

When true, guarantees schema validation on tool names and inputs



class [MessageCreateParamsContainer](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class [ContainerParams](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $id; $skills; }

?string id

Container id

?list<[SkillParams](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> skills

List of skills to load in the container

string



class [MessageDeltaUsage](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $cacheCreationInputTokens; $cacheReadInputTokens; $inputTokens; /\* 3 more \*/ }

?int cacheCreationInputTokens

The cumulative number of input tokens used to create the cache entry.

?int cacheReadInputTokens

The cumulative number of input tokens read from the cache.

?int inputTokens

The cumulative number of input tokens which were used.

int outputTokens

The cumulative number of output tokens which were used.



?[OutputTokensDetails](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) outputTokensDetails

Breakdown of output tokens by category.

`output_tokens` remains the inclusive, authoritative total used for billing.
This object provides a read-only decomposition for observability — for example,
how many of the billed output tokens were spent on internal reasoning that may
have been summarized before being returned to you.

?[ServerToolUsage](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) serverToolUse

The number of server tool requests.



class [MessageParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $content; $role; }

Content content

Role role



class [MessageTokensCount](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $inputTokens; }

int inputTokens

The total number of tokens across the provided list of messages, system prompt, and tools.



class [Metadata](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $userID; }



?string userID

An external identifier for the user who is associated with the request.

This should be a uuid, hash value, or other opaque identifier. Anthropic may use this id to help detect abuse. Do not include any identifying information such as name, email address, or phone number.



enum [Model](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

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

class [OutputConfig](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $effort; $format; }



?Effort effort

How much effort the model should put into its response. Higher effort levels may result in more thorough analysis but take longer.

Valid values are `low`, `medium`, `high`, `xhigh`, or `max`.

?[JSONOutputFormat](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) format

A schema to specify Claude's output format in responses. See [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)



class [OutputTokensDetails](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $thinkingTokens; }



int thinkingTokens

Number of output tokens the model generated as internal reasoning, including
the thinking-block delimiter tokens.

Reflects the raw reasoning the model produced, not the (possibly shorter)
summarized thinking text returned in the response body. Computed by
re-tokenizing the raw reasoning text, so it may differ from the model's exact
generation count by a small number of tokens. Always ≤ `output_tokens`;
`output_tokens - thinking_tokens` approximates the non-reasoning output.



class [PlainTextSource](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text'; $data; $mediaType; }

"text" type

string data

"text/plain" mediaType



class [RawContentBlockDelta](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class [TextDelta](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text\_delta'; $text; }

"text\_delta" type

string text



class [InputJSONDelta](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'input\_json\_delta'; $partialJSON; }

"input\_json\_delta" type

string partialJSON



class [CitationsDelta](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'citations\_delta'; $citation; }

"citations\_delta" type

Citation citation



class [ThinkingDelta](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'thinking\_delta'; $thinking; }

"thinking\_delta" type

string thinking

The incremental `thinking` text for this content block. Concatenate the `thinking` values of successive `thinking_delta` events to assemble the block's full `thinking` value.



class [SignatureDelta](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'signature\_delta'; $signature; }

"signature\_delta" type

string signature

The `signature` for this thinking block: an opaque value used to verify that the block was generated by Claude when it is passed back to the API. Delivered in a `signature_delta` event just before the block's `content_block_stop` event.



class [RawContentBlockDeltaEvent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'content\_block\_delta'; $delta; $index; }

"content\_block\_delta" type

[RawContentBlockDelta](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) delta

int index



class [RawContentBlockStartEvent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'content\_block\_start'; $contentBlock; $index; }

"content\_block\_start" type

ContentBlock contentBlock

int index



class [RawContentBlockStopEvent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'content\_block\_stop'; $index; }

"content\_block\_stop" type

int index



class [RawMessageDeltaEvent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'message\_delta'; $delta; $usage; }

"message\_delta" type

Delta delta



[MessageDeltaUsage](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) usage

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



class [RawMessageStartEvent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'message\_start'; $message; }

"message\_start" type

[Message](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) message



class [RawMessageStopEvent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'message\_stop'; }

"message\_stop" type



class [RawMessageStreamEvent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class [RawMessageStartEvent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'message\_start'; $message; }

"message\_start" type

[Message](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) message



class [RawMessageDeltaEvent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'message\_delta'; $delta; $usage; }

"message\_delta" type

Delta delta



[MessageDeltaUsage](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) usage

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



class [RawMessageStopEvent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'message\_stop'; }

"message\_stop" type



class [RawContentBlockStartEvent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'content\_block\_start'; $contentBlock; $index; }

"content\_block\_start" type

ContentBlock contentBlock

int index



class [RawContentBlockDeltaEvent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'content\_block\_delta'; $delta; $index; }

"content\_block\_delta" type

[RawContentBlockDelta](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) delta

int index



class [RawContentBlockStopEvent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'content\_block\_stop'; $index; }

"content\_block\_stop" type

int index



class [RedactedThinkingBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'redacted\_thinking'; $data; }

"redacted\_thinking" type



string data

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



class [RedactedThinkingBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'redacted\_thinking'; $data; }

"redacted\_thinking" type

string data

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



class [RefusalStopDetails](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'refusal'; $category; $explanation; }

"refusal" type



?Category category

The policy category that triggered the refusal.

`null` when the refusal doesn't map to a named category.



?string explanation

Human-readable explanation of the refusal.

This text is not guaranteed to be stable. `null` when no explanation is available for the category.



class [SearchResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'search\_result'; $content; $source; /\* 3 more \*/ }

"search\_result" type

list<[TextBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> content

string source

string title

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?[CitationsConfigParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) citations



class [ServerToolCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_20250825'; $toolID; }

"code\_execution\_20250825" type

string toolID



class [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_20260120'; $toolID; }

"code\_execution\_20260120" type

string toolID



class [ServerToolUsage](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $webFetchRequests; $webSearchRequests; }

int webFetchRequests

The number of web fetch tool requests.

int webSearchRequests

The number of web search tool requests.



class [ServerToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'server\_tool\_use'; $id; $caller; /\* 2 more \*/ }

"server\_tool\_use" type

string id

Caller caller

array<string,mixed> input

Name name



class [ServerToolUseBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'server\_tool\_use'; $id; $input; /\* 3 more \*/ }

"server\_tool\_use" type

string id

array<string,mixed> input

Name name

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?Caller caller



class [SignatureDelta](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'signature\_delta'; $signature; }

"signature\_delta" type

string signature

The `signature` for this thinking block: an opaque value used to verify that the block was generated by Claude when it is passed back to the API. Delivered in a `signature_delta` event just before the block's `content_block_stop` event.



class [SkillParams](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type; $skillID; $version; }

Type type

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

string skillID

Skill ID

?string version

Skill version or 'latest' for most recent version



enum [StopReason](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:

"end\_turn"

"max\_tokens"

"stop\_sequence"

"tool\_use"

"pause\_turn"

"refusal"

"model\_context\_window\_exceeded"



class [TextBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text'; $citations; $text; }

"text" type



?list<[TextCitation](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> citations

Citations supporting the text block.

The type of citation returned will depend on the type of document being cited. Citing a PDF results in `page_location`, plain text results in `char_location`, and content document results in `content_block_location`.

string text



class [TextBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text'; $text; $cacheControl; $citations; }

"text" type

string text

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?list<[TextCitationParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> citations



class [TextCitation](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class [CitationCharLocation](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'char\_location'; $citedText; $documentIndex; /\* 4 more \*/ }

"char\_location" type

string citedText

int documentIndex

?string documentTitle

int endCharIndex

?string fileID

int startCharIndex



class [CitationPageLocation](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'page\_location'; $citedText; $documentIndex; /\* 4 more \*/ }

"page\_location" type

string citedText

int documentIndex

?string documentTitle

int endPageNumber

?string fileID

int startPageNumber



class [CitationContentBlockLocation](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'content\_block\_location'; $citedText; $documentIndex; /\* 4 more \*/ }

"content\_block\_location" type



string citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.

int documentIndex

?string documentTitle



int endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

?string fileID

int startBlockIndex

0-based index of the first cited block in the source's `content` array.



class [CitationsWebSearchResultLocation](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_search\_result\_location'; $citedText; $encryptedIndex; /\* 2 more \*/ }

"web\_search\_result\_location" type

string citedText

string encryptedIndex

?string title

string url



class [CitationsSearchResultLocation](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'search\_result\_location'; $citedText; $endBlockIndex; /\* 4 more \*/ }

"search\_result\_location" type



string citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



int endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



int searchResultIndex

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

string source

int startBlockIndex

0-based index of the first cited block in the source's `content` array.

?string title



class [TextCitationParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class [CitationCharLocationParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'char\_location'; $citedText; $documentIndex; /\* 3 more \*/ }

"char\_location" type

string citedText

int documentIndex

?string documentTitle

int endCharIndex

int startCharIndex



class [CitationPageLocationParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'page\_location'; $citedText; $documentIndex; /\* 3 more \*/ }

"page\_location" type

string citedText

int documentIndex

?string documentTitle

int endPageNumber

int startPageNumber



class [CitationContentBlockLocationParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'content\_block\_location'; $citedText; $documentIndex; /\* 3 more \*/ }

"content\_block\_location" type



string citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.

int documentIndex

?string documentTitle



int endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

int startBlockIndex

0-based index of the first cited block in the source's `content` array.



class [CitationWebSearchResultLocationParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_search\_result\_location'; $citedText; $encryptedIndex; /\* 2 more \*/ }

"web\_search\_result\_location" type

string citedText

string encryptedIndex

?string title

string url



class [CitationSearchResultLocationParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'search\_result\_location'; $citedText; $endBlockIndex; /\* 4 more \*/ }

"search\_result\_location" type



string citedText

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



int endBlockIndex

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



int searchResultIndex

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

string source

int startBlockIndex

0-based index of the first cited block in the source's `content` array.

?string title



class [TextDelta](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text\_delta'; $text; }

"text\_delta" type

string text



class [TextEditorCodeExecutionCreateResultBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text\_editor\_code\_execution\_create\_result'; $isFileUpdate; }

"text\_editor\_code\_execution\_create\_result" type

bool isFileUpdate



class [TextEditorCodeExecutionCreateResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text\_editor\_code\_execution\_create\_result'; $isFileUpdate; }

"text\_editor\_code\_execution\_create\_result" type

bool isFileUpdate



class [TextEditorCodeExecutionStrReplaceResultBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text\_editor\_code\_execution\_str\_replace\_result'; $lines; $newLines; /\* 3 more \*/ }

"text\_editor\_code\_execution\_str\_replace\_result" type

?list<string> lines

?int newLines

?int newStart

?int oldLines

?int oldStart



class [TextEditorCodeExecutionStrReplaceResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text\_editor\_code\_execution\_str\_replace\_result'; $lines; $newLines; /\* 3 more \*/ }

"text\_editor\_code\_execution\_str\_replace\_result" type

?list<string> lines

?int newLines

?int newStart

?int oldLines

?int oldStart



class [TextEditorCodeExecutionToolResultBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text\_editor\_code\_execution\_tool\_result'; $content; $toolUseID; }

"text\_editor\_code\_execution\_tool\_result" type

Content content

string toolUseID



class [TextEditorCodeExecutionToolResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text\_editor\_code\_execution\_tool\_result'; $content; $toolUseID; $cacheControl; }

"text\_editor\_code\_execution\_tool\_result" type

Content content

string toolUseID

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.



class [TextEditorCodeExecutionToolResultError](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text\_editor\_code\_execution\_tool\_result\_error'; $errorCode; $errorMessage; }

"text\_editor\_code\_execution\_tool\_result\_error" type

[TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) errorCode

?string errorMessage



enum [TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"

"file\_not\_found"



class [TextEditorCodeExecutionToolResultErrorParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text\_editor\_code\_execution\_tool\_result\_error'; $errorCode; $errorMessage; }

"text\_editor\_code\_execution\_tool\_result\_error" type

[TextEditorCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) errorCode

?string errorMessage



class [TextEditorCodeExecutionViewResultBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text\_editor\_code\_execution\_view\_result'; $content; $fileType; /\* 3 more \*/ }

"text\_editor\_code\_execution\_view\_result" type

string content

FileType fileType

?int numLines

?int startLine

?int totalLines



class [TextEditorCodeExecutionViewResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text\_editor\_code\_execution\_view\_result'; $content; $fileType; /\* 3 more \*/ }

"text\_editor\_code\_execution\_view\_result" type

string content

FileType fileType

?int numLines

?int startLine

?int totalLines



class [ThinkingBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'thinking'; $signature; $thinking; }

"thinking" type



string signature

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

string thinking

The text of Claude's thinking process for this block.



class [ThinkingBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'thinking'; $signature; $thinking; }

"thinking" type



string signature

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

string thinking

The `thinking` text of this block as returned by the API.



class [ThinkingConfigAdaptive](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'adaptive'; $display; }

"adaptive" type

?Display display

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).



class [ThinkingConfigBetweenTools](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'between\_tools'; }

"between\_tools" type



class [ThinkingConfigDisabled](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'disabled'; }

"disabled" type



class [ThinkingConfigEnabled](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'enabled'; $budgetTokens; $display; }

"enabled" type



int budgetTokens

Determines how many tokens Claude can use for its internal reasoning process. Larger budgets can enable more thorough analysis for complex problems, improving response quality.

Must be ≥1024 and less than `max_tokens`.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

?Display display

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).



class [ThinkingConfigParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class [ThinkingConfigEnabled](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'enabled'; $budgetTokens; $display; }

"enabled" type



int budgetTokens

Determines how many tokens Claude can use for its internal reasoning process. Larger budgets can enable more thorough analysis for complex problems, improving response quality.

Must be ≥1024 and less than `max_tokens`.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

?Display display

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).



class [ThinkingConfigDisabled](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'disabled'; }

"disabled" type



class [ThinkingConfigBetweenTools](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'between\_tools'; }

"between\_tools" type



class [ThinkingConfigAdaptive](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'adaptive'; $display; }

"adaptive" type

?Display display

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).



class [ThinkingDelta](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'thinking\_delta'; $thinking; }

"thinking\_delta" type

string thinking

The incremental `thinking` text for this content block. Concatenate the `thinking` values of successive `thinking_delta` events to assemble the block's full `thinking` value.



class [Tool](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type; $inputSchema; $name; /\* 7 more \*/ }

?Type type



InputSchema inputSchema

[JSON schema](https://json-schema.org/draft/2020-12) for this tool's input.

This defines the shape of the `input` that your tool accepts and that the model will produce.



string name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



?string description

Description of what this tool does.

Tool descriptions should be as detailed as possible. The more information that the model has about what the tool is and how to use it, the better it will perform. You can use natural language descriptions to reinforce important aspects of the tool input JSON schema.

?bool eagerInputStreaming

Enable eager input streaming for this tool. When true, tool input parameters will be streamed incrementally as they are generated, and types will be inferred on-the-fly rather than buffering the full JSON output. When false, streaming is disabled for this tool even if the fine-grained-tool-streaming beta is active. When null (default), uses the default behavior based on beta headers.

?list<array<string,mixed>> inputExamples

?bool strict

When true, guarantees schema validation on tool names and inputs



class [ToolBash20250124](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'bash\_20250124'; $name; $allowedCallers; /\* 4 more \*/ }

"bash\_20250124" type



"bash" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?list<array<string,mixed>> inputExamples

?bool strict

When true, guarantees schema validation on tool names and inputs



class [ToolChoice](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class [ToolChoiceAuto](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'auto'; $disableParallelToolUse; }

"auto" type



?bool disableParallelToolUse

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output at most one tool use.



class [ToolChoiceAny](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'any'; $disableParallelToolUse; }

"any" type



?bool disableParallelToolUse

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



class [ToolChoiceTool](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool'; $name; $disableParallelToolUse; }

"tool" type

string name

The name of the tool to use.



?bool disableParallelToolUse

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



class [ToolChoiceNone](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'none'; }

"none" type



class [ToolChoiceAny](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'any'; $disableParallelToolUse; }

"any" type



?bool disableParallelToolUse

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



class [ToolChoiceAuto](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'auto'; $disableParallelToolUse; }

"auto" type



?bool disableParallelToolUse

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output at most one tool use.



class [ToolChoiceNone](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'none'; }

"none" type



class [ToolChoiceTool](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool'; $name; $disableParallelToolUse; }

"tool" type

string name

The name of the tool to use.



?bool disableParallelToolUse

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



class [ToolReferenceBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_reference'; $toolName; }

"tool\_reference" type

string toolName



class [ToolReferenceBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_reference'; $toolName; $cacheControl; }

"tool\_reference" type

string toolName

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.



class [ToolResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_result'; $toolUseID; $cacheControl; /\* 3 more \*/ }

"tool\_result" type

string toolUseID

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?Content content

?bool isError

?string toolsetName

For a toolset member tool\_result, the toolset family of the paired tool\_use.



class [ToolSearchToolBm25\_20251119](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type; $name; $allowedCallers; /\* 3 more \*/ }

Type type



"tool\_search\_tool\_bm25" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?bool strict

When true, guarantees schema validation on tool names and inputs



class [ToolSearchToolRegex20251119](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type; $name; $allowedCallers; /\* 3 more \*/ }

Type type



"tool\_search\_tool\_regex" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?bool strict

When true, guarantees schema validation on tool names and inputs



class [ToolSearchToolResultBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_search\_tool\_result'; $content; $toolUseID; }

"tool\_search\_tool\_result" type

Content content

string toolUseID



class [ToolSearchToolResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_search\_tool\_result'; $content; $toolUseID; $cacheControl; }

"tool\_search\_tool\_result" type

Content content

string toolUseID

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.



class [ToolSearchToolResultError](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_search\_tool\_result\_error'; $errorCode; $errorMessage; }

"tool\_search\_tool\_result\_error" type

[ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) errorCode

?string errorMessage



enum [ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"too\_many\_requests"

"execution\_time\_exceeded"



class [ToolSearchToolResultErrorParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_search\_tool\_result\_error'; $errorCode; $errorMessage; }

"tool\_search\_tool\_result\_error" type

[ToolSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) errorCode

?string errorMessage



class [ToolSearchToolSearchResultBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_search\_tool\_search\_result'; $toolReferences; }

"tool\_search\_tool\_search\_result" type

list<[ToolReferenceBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> toolReferences



class [ToolSearchToolSearchResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_search\_tool\_search\_result'; $toolReferences; }

"tool\_search\_tool\_search\_result" type

list<[ToolReferenceBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> toolReferences



class [ToolTextEditor20250124](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text\_editor\_20250124'; $name; $allowedCallers; /\* 4 more \*/ }

"text\_editor\_20250124" type



"str\_replace\_editor" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?list<array<string,mixed>> inputExamples

?bool strict

When true, guarantees schema validation on tool names and inputs



class [ToolTextEditor20250429](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text\_editor\_20250429'; $name; $allowedCallers; /\* 4 more \*/ }

"text\_editor\_20250429" type



"str\_replace\_based\_edit\_tool" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?list<array<string,mixed>> inputExamples

?bool strict

When true, guarantees schema validation on tool names and inputs



class [ToolTextEditor20250728](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text\_editor\_20250728'; $name; $allowedCallers; /\* 5 more \*/ }

"text\_editor\_20250728" type



"str\_replace\_based\_edit\_tool" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?list<array<string,mixed>> inputExamples

?int maxCharacters

Maximum number of characters to display when viewing a file. If not specified, defaults to displaying the full file.

?bool strict

When true, guarantees schema validation on tool names and inputs



class [ToolUnion](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class [Tool](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type; $inputSchema; $name; /\* 7 more \*/ }

?Type type



InputSchema inputSchema

[JSON schema](https://json-schema.org/draft/2020-12) for this tool's input.

This defines the shape of the `input` that your tool accepts and that the model will produce.



string name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



?string description

Description of what this tool does.

Tool descriptions should be as detailed as possible. The more information that the model has about what the tool is and how to use it, the better it will perform. You can use natural language descriptions to reinforce important aspects of the tool input JSON schema.

?bool eagerInputStreaming

Enable eager input streaming for this tool. When true, tool input parameters will be streamed incrementally as they are generated, and types will be inferred on-the-fly rather than buffering the full JSON output. When false, streaming is disabled for this tool even if the fine-grained-tool-streaming beta is active. When null (default), uses the default behavior based on beta headers.

?list<array<string,mixed>> inputExamples

?bool strict

When true, guarantees schema validation on tool names and inputs



class [ToolBash20250124](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'bash\_20250124'; $name; $allowedCallers; /\* 4 more \*/ }

"bash\_20250124" type



"bash" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?list<array<string,mixed>> inputExamples

?bool strict

When true, guarantees schema validation on tool names and inputs



class [CodeExecutionTool20250522](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_20250522'; $name; $allowedCallers; /\* 3 more \*/ }

"code\_execution\_20250522" type



"code\_execution" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?bool strict

When true, guarantees schema validation on tool names and inputs



class [CodeExecutionTool20250825](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_20250825'; $name; $allowedCallers; /\* 3 more \*/ }

"code\_execution\_20250825" type



"code\_execution" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?bool strict

When true, guarantees schema validation on tool names and inputs



class [CodeExecutionTool20260120](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_20260120'; $name; $allowedCallers; /\* 3 more \*/ }

"code\_execution\_20260120" type



"code\_execution" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?bool strict

When true, guarantees schema validation on tool names and inputs



class [CodeExecutionTool20260521](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_20260521'; $name; $allowedCallers; /\* 3 more \*/ }

"code\_execution\_20260521" type



"code\_execution" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?bool strict

When true, guarantees schema validation on tool names and inputs



class [BrowserToolset20260801](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'browser\_toolset\_20260801'; $cacheControl; $configs; }

"browser\_toolset\_20260801" type

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?[BrowserToolsetConfigs](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) configs

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



class [MemoryTool20250818](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'memory\_20250818'; $name; $allowedCallers; /\* 4 more \*/ }

"memory\_20250818" type



"memory" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?list<array<string,mixed>> inputExamples

?bool strict

When true, guarantees schema validation on tool names and inputs



class [ComputerToolset20260801](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'computer\_toolset\_20260801'; $cacheControl; $configs; }

"computer\_toolset\_20260801" type

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?[ComputerToolsetConfigs](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) configs

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



class [ToolTextEditor20250124](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text\_editor\_20250124'; $name; $allowedCallers; /\* 4 more \*/ }

"text\_editor\_20250124" type



"str\_replace\_editor" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?list<array<string,mixed>> inputExamples

?bool strict

When true, guarantees schema validation on tool names and inputs



class [ToolTextEditor20250429](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text\_editor\_20250429'; $name; $allowedCallers; /\* 4 more \*/ }

"text\_editor\_20250429" type



"str\_replace\_based\_edit\_tool" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?list<array<string,mixed>> inputExamples

?bool strict

When true, guarantees schema validation on tool names and inputs



class [ToolTextEditor20250728](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'text\_editor\_20250728'; $name; $allowedCallers; /\* 5 more \*/ }

"text\_editor\_20250728" type



"str\_replace\_based\_edit\_tool" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?list<array<string,mixed>> inputExamples

?int maxCharacters

Maximum number of characters to display when viewing a file. If not specified, defaults to displaying the full file.

?bool strict

When true, guarantees schema validation on tool names and inputs



class [WebSearchTool20250305](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_search\_20250305'; $name; $allowedCallers; /\* 7 more \*/ }

"web\_search\_20250305" type



"web\_search" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?list<string> allowedDomains

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

?list<string> blockedDomains

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?int maxUses

Maximum number of times the tool can be used in the API request.

?bool strict

When true, guarantees schema validation on tool names and inputs

?[UserLocation](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) userLocation

Parameters for the user's location. Used to provide more relevant search results.



class [WebFetchTool20250910](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_fetch\_20250910'; $name; $allowedCallers; /\* 9 more \*/ }



class [WebSearchTool20260209](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_search\_20260209'; $name; $allowedCallers; /\* 7 more \*/ }

"web\_search\_20260209" type



"web\_search" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?list<string> allowedDomains

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

?list<string> blockedDomains

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?int maxUses

Maximum number of times the tool can be used in the API request.

?bool strict

When true, guarantees schema validation on tool names and inputs

?[UserLocation](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) userLocation

Parameters for the user's location. Used to provide more relevant search results.



class [WebFetchTool20260209](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_fetch\_20260209'; $name; $allowedCallers; /\* 9 more \*/ }



class [WebFetchTool20260309](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_fetch\_20260309'; $name; $allowedCallers; /\* 10 more \*/ }



class [WebSearchTool20260318](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_search\_20260318'; $name; $allowedCallers; /\* 8 more \*/ }



class [WebFetchTool20260318](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_fetch\_20260318'; $name; $allowedCallers; /\* 11 more \*/ }



class [ToolSearchToolBm25\_20251119](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type; $name; $allowedCallers; /\* 3 more \*/ }

Type type



"tool\_search\_tool\_bm25" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?bool strict

When true, guarantees schema validation on tool names and inputs



class [ToolSearchToolRegex20251119](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type; $name; $allowedCallers; /\* 3 more \*/ }

Type type



"tool\_search\_tool\_regex" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?bool strict

When true, guarantees schema validation on tool names and inputs



class [ToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

Caller caller

array<string,mixed> input

string name

?string toolsetName

For a toolset member tool\_use, the toolset family.



class [ToolUseBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $input; /\* 4 more \*/ }

"tool\_use" type

string id

array<string,mixed> input

string name

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?Caller caller

?string toolsetName

For a toolset member tool\_use, the toolset family this member belongs to.



class [ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class [DirectCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'direct'; }

"direct" type



class [ServerToolCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_20250825'; $toolID; }

"code\_execution\_20250825" type

string toolID



class [ServerToolCaller20260120](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'code\_execution\_20260120'; $toolID; }

"code\_execution\_20260120" type

string toolID



class [ToolsetToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class [BrowserToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class [BrowserNavigateToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserNavigateInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Navigate to a URL, or go back/forward/reload in history. The protocol may be
omitted (defaults to https://).

"navigate" name

"browser" toolsetName



class [BrowserListTabsToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserListTabsInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

List all open tabs with each tab's tab\_id, title, and URL.

"list\_tabs" name

"browser" toolsetName



class [BrowserNewTabToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserNewTabInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Open a new empty tab and return its tab\_id.

"new\_tab" name

"browser" toolsetName



class [BrowserSwitchTabToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserSwitchTabInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Make the tab with the given tab\_id the active tab — the tab that actions without
a tab\_id apply to.

"switch\_tab" name

"browser" toolsetName



class [BrowserCloseTabToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserCloseTabInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Close the tab with the given tab\_id.

"close\_tab" name

"browser" toolsetName



class [BrowserReadPageToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserReadPageInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Return a structured accessibility tree of the page (or the subtree rooted at
`ref`), with element references like [ref\_7] that can be used as targets on later
actions. Output is capped at 50,000 characters — narrow with `ref` or a smaller
`depth` when exceeded.

"read\_page" name

"browser" toolsetName



class [BrowserGetPageTextToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserGetPageTextInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Return the page's visible text content as plain text, prioritizing article
content. Suited to articles, documentation, and other text-heavy pages.

"get\_page\_text" name

"browser" toolsetName



class [BrowserReadConsoleToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserReadConsoleInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Return console output (log entries, errors, warnings) accumulated since the
driver attached to the tab and since the last read, one line per entry. An empty
result does not mean no traffic for a tab that predates attach.

"read\_console" name

"browser" toolsetName



class [BrowserReadNetworkToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserReadNetworkInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Return the network requests (method, URL, status, MIME type, timing) recorded
since the driver attached to the tab and since the last read, one line per entry.
An empty result does not mean no traffic for a tab that predates attach.

"read\_network" name

"browser" toolsetName



class [BrowserFindToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserFindInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Find elements matching a natural-language description (e.g. "search bar", "add to
cart button") and return up to 20 matches with element references.

"find" name

"browser" toolsetName



class [BrowserFormInputToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserFormInputInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Set the value of a form element (input, textarea, select, checkbox). Use a
boolean for checkboxes, an option value or text for selects.

"form\_input" name

"browser" toolsetName



class [BrowserFileUploadToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserFileUploadInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Set the value of a file-input element to one or more files. The target must be an
element reference; at least one of paths or document\_ids is required.

"file\_upload" name

"browser" toolsetName



class [BrowserScrollToToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserScrollToInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Scroll an element into view.

"scroll\_to" name

"browser" toolsetName



class [BrowserScreenshotToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserScreenshotInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Capture the current browser viewport.

"screenshot" name

"browser" toolsetName



class [BrowserZoomToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserZoomInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Return a cropped screenshot of the given viewport region, scaled up for closer
inspection — useful for small icons, buttons, or text. Coordinates are in the
same viewport-pixel space as a full screenshot.

"zoom" name

"browser" toolsetName



class [BrowserLeftClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserLeftClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Left-click at a viewport coordinate or on an element by reference.

"left\_click" name

"browser" toolsetName



class [BrowserRightClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserRightClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Right-click at a viewport coordinate or on an element by reference.

"right\_click" name

"browser" toolsetName



class [BrowserMiddleClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserMiddleClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Middle-click at a viewport coordinate or on an element by reference.

"middle\_click" name

"browser" toolsetName



class [BrowserDoubleClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserDoubleClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Double left-click at a viewport coordinate or on an element by reference.

"double\_click" name

"browser" toolsetName



class [BrowserTripleClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserTripleClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Triple left-click at a viewport coordinate or on an element by reference
(typically selects a line or paragraph).

"triple\_click" name

"browser" toolsetName



class [BrowserHoverToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserHoverInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Move the cursor to a coordinate or element without clicking.

"hover" name

"browser" toolsetName



class [BrowserLeftClickDragToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserLeftClickDragInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Press at `from`, drag to `target`, release. Both must be coordinate targets.

"left\_click\_drag" name

"browser" toolsetName



class [BrowserLeftMouseDownToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserLeftMouseDownInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Press and hold the left mouse button at a viewport coordinate. Pair with
left\_mouse\_up to perform a custom drag.

"left\_mouse\_down" name

"browser" toolsetName



class [BrowserLeftMouseUpToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserLeftMouseUpInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Release the left mouse button at a viewport coordinate.

"left\_mouse\_up" name

"browser" toolsetName



class [BrowserMouseMoveToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserMouseMoveInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Move the pointer to a viewport coordinate without clicking.

"mouse\_move" name

"browser" toolsetName



class [BrowserScrollToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserScrollInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Scroll at a viewport position. `target` must be a coordinate target.

"scroll" name

"browser" toolsetName



class [BrowserTypeToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserTypeInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Type a literal string at the current focus.

"type" name

"browser" toolsetName



class [BrowserKeyToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserKeyInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Press a key or key chord. Use "+" to combine modifiers with a key (e.g. "ctrl+a",
"cmd+shift+p") and space to sequence presses (e.g. "Backspace Backspace Delete").
Common names like "Return", "Tab", "Escape", "BackSpace" are supported.

"key" name

"browser" toolsetName



class [BrowserHoldKeyToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserHoldKeyInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Hold a key or key chord down for a duration, then release it. Uses the same key
names and "+" chord syntax as the key action.

"hold\_key" name

"browser" toolsetName



class [BrowserWaitToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserWaitInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Pause for the given duration.

"wait" name

"browser" toolsetName



class [BrowserJavascriptExecToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[BrowserJavascriptExecInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Execute JavaScript in the page context and return the value of the last
expression. The code runs with access to the DOM, `window`, and page variables.
Write the expression you want evaluated — do NOT use `return`.

"javascript\_exec" name

"browser" toolsetName



class [ComputerToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class [ComputerKeyToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerKeyInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Press a key or key-combination on the keyboard. Use "+" to combine modifiers with
a key (e.g. "ctrl+s", "alt+Tab", "ctrl+shift+Escape"). Key names are
case-insensitive; common names like "Return", "Tab", "Escape", "Up", "Down",
"Left", "Right", "Home", "End", "Page\_Up", "Page\_Down", "Delete", "BackSpace" are
supported.

"key" name

"computer" toolsetName



class [ComputerHoldKeyToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerHoldKeyInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Hold down a key or key-combination for a specified duration. Uses the same key
syntax as `key`.

"hold\_key" name

"computer" toolsetName



class [ComputerTypeToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerTypeInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Type a string of text on the keyboard.

"type" name

"computer" toolsetName



class [ComputerCursorPositionToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerCursorPositionInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Get the current (x, y) pixel coordinate of the cursor.

"cursor\_position" name

"computer" toolsetName



class [ComputerMouseMoveToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerMouseMoveInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Move the cursor to a specified (x, y) pixel coordinate. Use this ONLY to hover
without clicking; otherwise use a click action directly.

"mouse\_move" name

"computer" toolsetName



class [ComputerLeftMouseDownToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerLeftMouseDownInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Press and hold the left mouse button at the current cursor position.

"left\_mouse\_down" name

"computer" toolsetName



class [ComputerLeftMouseUpToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerLeftMouseUpInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Release the left mouse button.

"left\_mouse\_up" name

"computer" toolsetName



class [ComputerLeftClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerLeftClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Click the left mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.

"left\_click" name

"computer" toolsetName



class [ComputerLeftClickDragToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerLeftClickDragInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Click and drag the cursor from `start_coordinate` to `coordinate`.

"left\_click\_drag" name

"computer" toolsetName



class [ComputerRightClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerRightClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Click the right mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.

"right\_click" name

"computer" toolsetName



class [ComputerMiddleClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerMiddleClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Click the middle mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.

"middle\_click" name

"computer" toolsetName



class [ComputerDoubleClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerDoubleClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Double-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.

"double\_click" name

"computer" toolsetName



class [ComputerTripleClickToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerTripleClickInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Triple-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.

"triple\_click" name

"computer" toolsetName



class [ComputerScrollToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerScrollInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Scroll the screen at the specified (x, y) pixel coordinate, or the current cursor
position if `coordinate` is omitted. Do NOT use PageUp/PageDown to scroll.

"scroll" name

"computer" toolsetName



class [ComputerWaitToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerWaitInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Wait for a specified duration.

"wait" name

"computer" toolsetName



class [ComputerScreenshotToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerScreenshotInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Take a screenshot of the screen.

"screenshot" name

"computer" toolsetName



class [ComputerZoomToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

[ToolUseCaller](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) caller

Which party invoked the tool call: the model directly, or a server tool on its behalf.

[ComputerZoomInput](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) input

Take a screenshot of a rectangular region. Region coordinates are in the
full-screenshot space (not physical display pixels). The crop is scaled up to
fill the image budget so fine details become legible.

"zoom" name

"computer" toolsetName



class [ToolUseBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_use'; $id; $caller; /\* 3 more \*/ }

"tool\_use" type

string id

Caller caller

array<string,mixed> input

string name

?string toolsetName

For a toolset member tool\_use, the toolset family.



class [URLImageSource](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'url'; $url; }

"url" type

string url



class [URLPDFSource](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'url'; $url; }

"url" type

string url



class [Usage](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $cacheCreation; $cacheCreationInputTokens; $cacheReadInputTokens; /\* 7 more \*/ }

?[CacheCreation](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheCreation

Breakdown of cached tokens by TTL

?int cacheCreationInputTokens

The number of input tokens used to create the cache entry.

?int cacheReadInputTokens

The number of input tokens read from the cache.

?string inferenceGeo

The geographic region where inference was performed for this request.

int inputTokens

The number of input tokens which were used.

int outputTokens

The number of output tokens which were used.



?[OutputTokensDetails](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) outputTokensDetails

Breakdown of output tokens by category.

`output_tokens` remains the inclusive, authoritative total used for billing.
This object provides a read-only decomposition for observability — for example,
how many of the billed output tokens were spent on internal reasoning that may
have been summarized before being returned to you.

?[ServerToolUsage](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) serverToolUse

The number of server tool requests.

?ServiceTier serviceTier

If the request used the priority, standard, or batch tier.

?Speed speed

The inference speed mode used for this request.



class [UserLocation](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'approximate'; $city; $country; /\* 2 more \*/ }

"approximate" type

?string city

The city of the user.

?string country

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

?string region

The region of the user.

?string timezone

The [IANA timezone](https://nodatime.org/TimeZones) of the user.



class [WebFetchBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_fetch\_result'; $content; $retrievedAt; $url; }

"web\_fetch\_result" type

[DocumentBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) content

?string retrievedAt

ISO 8601 timestamp when the content was retrieved

string url

Fetched content URL



class [WebFetchBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_fetch\_result'; $content; $url; $retrievedAt; }

"web\_fetch\_result" type

[DocumentBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) content

string url

Fetched content URL

?string retrievedAt

ISO 8601 timestamp when the content was retrieved



class [WebFetchTool20250910](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_fetch\_20250910'; $name; $allowedCallers; /\* 9 more \*/ }

"web\_fetch\_20250910" type



"web\_fetch" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?list<string> allowedDomains

List of domains to allow fetching from

?list<string> blockedDomains

List of domains to block fetching from

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?[CitationsConfigParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) citations

Citations configuration for fetched documents. Citations are disabled by default.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?int maxContentTokens

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

?int maxUses

Maximum number of times the tool can be used in the API request.

?bool strict

When true, guarantees schema validation on tool names and inputs

?[WebFetchURLSources](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) urlSources

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.



class [WebFetchTool20260209](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_fetch\_20260209'; $name; $allowedCallers; /\* 9 more \*/ }

"web\_fetch\_20260209" type



"web\_fetch" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?list<string> allowedDomains

List of domains to allow fetching from

?list<string> blockedDomains

List of domains to block fetching from

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?[CitationsConfigParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) citations

Citations configuration for fetched documents. Citations are disabled by default.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?int maxContentTokens

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

?int maxUses

Maximum number of times the tool can be used in the API request.

?bool strict

When true, guarantees schema validation on tool names and inputs

?[WebFetchURLSources](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) urlSources

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.



class [WebFetchTool20260309](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_fetch\_20260309'; $name; $allowedCallers; /\* 10 more \*/ }

"web\_fetch\_20260309" type



"web\_fetch" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?list<string> allowedDomains

List of domains to allow fetching from

?list<string> blockedDomains

List of domains to block fetching from

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?[CitationsConfigParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) citations

Citations configuration for fetched documents. Citations are disabled by default.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?int maxContentTokens

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

?int maxUses

Maximum number of times the tool can be used in the API request.

?bool strict

When true, guarantees schema validation on tool names and inputs

?[WebFetchURLSources](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) urlSources

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.

?bool useCache

Whether to use cached content. Set to false to bypass the cache and fetch fresh content. Only set to false when the user explicitly requests fresh content or when fetching rapidly-changing sources.



class [WebFetchTool20260318](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_fetch\_20260318'; $name; $allowedCallers; /\* 11 more \*/ }

"web\_fetch\_20260318" type



"web\_fetch" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?list<string> allowedDomains

List of domains to allow fetching from

?list<string> blockedDomains

List of domains to block fetching from

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?[CitationsConfigParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) citations

Citations configuration for fetched documents. Citations are disabled by default.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?int maxContentTokens

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

?int maxUses

Maximum number of times the tool can be used in the API request.

?ResponseInclusion responseInclusion

How this tool's result blocks appear in the API response when the result was consumed by a completed code\_execution call in the same turn. 'full' returns the complete content (default). 'excluded' drops the nested server\_tool\_use and result block pair entirely. Results from direct calls, or from code\_execution calls that paused before completing, are always returned in full so they can be sent back on the next turn.

?bool strict

When true, guarantees schema validation on tool names and inputs

?[WebFetchURLSources](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) urlSources

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.

?bool useCache

Whether to use cached content. Set to false to bypass the cache and fetch fresh content. Only set to false when the user explicitly requests fresh content or when fetching rapidly-changing sources.



class [WebFetchToolResultBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_fetch\_tool\_result'; $caller; $content; $toolUseID; }

"web\_fetch\_tool\_result" type

Caller caller

Content content

string toolUseID



class [WebFetchToolResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_fetch\_tool\_result'; $content; $toolUseID; /\* 2 more \*/ }

"web\_fetch\_tool\_result" type

Content content

string toolUseID

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?Caller caller



class [WebFetchToolResultErrorBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_fetch\_tool\_result\_error'; $errorCode; }

"web\_fetch\_tool\_result\_error" type

[WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) errorCode



class [WebFetchToolResultErrorBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_fetch\_tool\_result\_error'; $errorCode; }

"web\_fetch\_tool\_result\_error" type

[WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) errorCode



enum [WebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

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

class [WebFetchURLSourceAll](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'all'; }

"all" type



class [WebFetchURLSourceExcept](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'except'; $tools; }

"except" type

list<[WebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> tools



class [WebFetchURLSourceNone](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'none'; }

"none" type



class [WebFetchURLSourceOnly](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'only'; $tools; }

"only" type

list<[WebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> tools



class [WebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'tool\_reference'; $name; }

"tool\_reference" type

string name



class [WebFetchURLSources](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $clientToolResults; $serverToolResults; $userInput; }

?ClientToolResults clientToolResults

Which client tools' results contribute fetchable URLs: "all", "none", or an only or except list of client tool names from tools[].

?ServerToolResults serverToolResults

Which server tools' results contribute fetchable URLs: "all", "none", or an only or except list of server tool names from tools[]; only web\_search and web\_fetch results ever contribute.

?UserInput userInput

Whether URLs in user messages are fetchable: "all" or "none".



class [WebSearchResultBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_search\_result'; $encryptedContent; $pageAge; /\* 2 more \*/ }

"web\_search\_result" type

string encryptedContent

?string pageAge

string title

string url



class [WebSearchResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_search\_result'; $encryptedContent; $title; /\* 2 more \*/ }

"web\_search\_result" type

string encryptedContent

string title

string url

?string pageAge



class [WebSearchTool20250305](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_search\_20250305'; $name; $allowedCallers; /\* 7 more \*/ }

"web\_search\_20250305" type



"web\_search" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?list<string> allowedDomains

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

?list<string> blockedDomains

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?int maxUses

Maximum number of times the tool can be used in the API request.

?bool strict

When true, guarantees schema validation on tool names and inputs

?[UserLocation](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) userLocation

Parameters for the user's location. Used to provide more relevant search results.



class [WebSearchTool20260209](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_search\_20260209'; $name; $allowedCallers; /\* 7 more \*/ }

"web\_search\_20260209" type



"web\_search" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?list<string> allowedDomains

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

?list<string> blockedDomains

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?int maxUses

Maximum number of times the tool can be used in the API request.

?bool strict

When true, guarantees schema validation on tool names and inputs

?[UserLocation](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) userLocation

Parameters for the user's location. Used to provide more relevant search results.



class [WebSearchTool20260318](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_search\_20260318'; $name; $allowedCallers; /\* 8 more \*/ }

"web\_search\_20260318" type



"web\_search" name

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

?list<AllowedCaller> allowedCallers

?list<string> allowedDomains

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

?list<string> blockedDomains

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?bool deferLoading

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

?int maxUses

Maximum number of times the tool can be used in the API request.

?ResponseInclusion responseInclusion

How this tool's result blocks appear in the API response when the result was consumed by a completed code\_execution call in the same turn. 'full' returns the complete content (default). 'excluded' drops the nested server\_tool\_use and result block pair entirely. Results from direct calls, or from code\_execution calls that paused before completing, are always returned in full so they can be sent back on the next turn.

?bool strict

When true, guarantees schema validation on tool names and inputs

?[UserLocation](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) userLocation

Parameters for the user's location. Used to provide more relevant search results.



class [WebSearchToolRequestError](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_search\_tool\_result\_error'; $errorCode; }

"web\_search\_tool\_result\_error" type

[WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) errorCode



class [WebSearchToolResultBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_search\_tool\_result'; $caller; $content; $toolUseID; }

"web\_search\_tool\_result" type

Caller caller

[WebSearchToolResultBlockContent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) content

string toolUseID



class [WebSearchToolResultBlockContent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class [WebSearchToolResultError](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_search\_tool\_result\_error'; $errorCode; }

"web\_search\_tool\_result\_error" type

[WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) errorCode



class list<[WebSearchResultBlock](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> { $type = 'web\_search\_result'; $encryptedContent; $pageAge; /\* 2 more \*/ }

"web\_search\_result" type

string encryptedContent

?string pageAge

string title

string url



class [WebSearchToolResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_search\_tool\_result'; $content; $toolUseID; /\* 2 more \*/ }

"web\_search\_tool\_result" type

[WebSearchToolResultBlockParamContent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) content

string toolUseID

?[CacheControlEphemeral](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) cacheControl

Create a cache control breakpoint at this content block.

?Caller caller



class [WebSearchToolResultBlockParamContent](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:



class list<[WebSearchResultBlockParam](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)> { $type = 'web\_search\_result'; $encryptedContent; $title; /\* 2 more \*/ }

"web\_search\_result" type

string encryptedContent

string title

string url

?string pageAge



class [WebSearchToolRequestError](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_search\_tool\_result\_error'; $errorCode; }

"web\_search\_tool\_result\_error" type

[WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) errorCode



class [WebSearchToolResultError](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) { $type = 'web\_search\_tool\_result\_error'; $errorCode; }

"web\_search\_tool\_result\_error" type

[WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01) errorCode



enum [WebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/php/messages?version=2023-06-01)

One of the following:

"invalid\_tool\_input"

"unavailable"

"max\_uses\_exceeded"

"too\_many\_requests"

"query\_too\_long"

"request\_too\_large"

#### Messages[Batches](https://platform.claude.com/docs/en/api/php/messages/batches?version=2023-06-01)

##### [Create a Message Batch](https://platform.claude.com/docs/en/api/php/messages/batches/create?version=2023-06-01)

$client->messages->batches->create(list<Request> requests, ?string userProfileID, ?string workspaceID): [MessageBatch](https://platform.claude.com/docs/en/api/php/messages/batches?version=2023-06-01)

POST/v1/messages/batches

Send a batch of Message creation requests.

##### [Retrieve a Message Batch](https://platform.claude.com/docs/en/api/php/messages/batches/retrieve?version=2023-06-01)

$client->messages->batches->retrieve(string messageBatchID, ?string workspaceID): [MessageBatch](https://platform.claude.com/docs/en/api/php/messages/batches?version=2023-06-01)

GET/v1/messages/batches/{message\_batch\_id}

This endpoint is idempotent and can be used to poll for Message Batch completion. To access the results of a Message Batch, make a request to the `results_url` field in the response.

##### [List Message Batches](https://platform.claude.com/docs/en/api/php/messages/batches/list?version=2023-06-01)

$client->messages->batches->list(?string afterID, ?string beforeID, ?int limit, ?string workspaceID): Page<[MessageBatch](https://platform.claude.com/docs/en/api/php/messages/batches?version=2023-06-01)>

GET/v1/messages/batches

List all Message Batches within a Workspace. Most recently created batches are returned first.

##### [Cancel a Message Batch](https://platform.claude.com/docs/en/api/php/messages/batches/cancel?version=2023-06-01)

$client->messages->batches->cancel(string messageBatchID, ?string workspaceID): [MessageBatch](https://platform.claude.com/docs/en/api/php/messages/batches?version=2023-06-01)

POST/v1/messages/batches/{message\_batch\_id}/cancel

Batches may be canceled any time before processing ends. Once cancellation is initiated, the batch enters a `canceling` state, at which time the system may complete any in-progress, non-interruptible requests before finalizing cancellation.

##### [Delete a Message Batch](https://platform.claude.com/docs/en/api/php/messages/batches/delete?version=2023-06-01)

$client->messages->batches->delete(string messageBatchID, ?string workspaceID): [DeletedMessageBatch](https://platform.claude.com/docs/en/api/php/messages/batches?version=2023-06-01)

DELETE/v1/messages/batches/{message\_batch\_id}

##### [Retrieve Message Batch results](https://platform.claude.com/docs/en/api/php/messages/batches/results?version=2023-06-01)

$client->messages->batches->resultsStream(string messageBatchID, ?string workspaceID): BaseStream<[MessageBatchIndividualResponse](https://platform.claude.com/docs/en/api/php/messages/batches?version=2023-06-01)>

GET/v1/messages/batches/{message\_batch\_id}/results

Streams the results of a Message Batch as a `.jsonl` file.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fphp%2Fmessages+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
