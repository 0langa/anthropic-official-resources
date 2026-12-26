

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Messages

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/messages).

##### Endpoints

##### [Get chat messages](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/messages/list?version=2023-06-01)

GET/v1/compliance/apps/chats/{claude\_chat\_id}/messages

Retrieves message history and file metadata for a specific chat.

##### Models



MessageListResponse object{ id, artifacts, content, 4 more }

A single message in a chat conversation.

When the chat's `deleted_at` is set, `content` is an empty list and `files`,
`generated_files` and `artifacts` are null.

id: string

Unique identifier for the message e.g. 'claude\_chat\_msg\_abcd1234'



artifacts: array of object{ id, artifact\_type, title, version\_id } or null

Versioned documents generated or updated by the assistant in this message. Download via `GET /v1/compliance/apps/artifacts/{artifact_version_id}/content`.

id: string

Artifact ID e.g. 'claude\_artifact\_abc123'

artifact\_type: string or null

MIME-like artifact type e.g. 'application/vnd.ant.code'

title: string or null

Artifact title

version\_id: string

Artifact version ID e.g. 'claude\_artifact\_version\_abc123'



content: array of Text or ToolUse or ToolResult

Content blocks within the message

One of the following:



Text object{ type: "text", added\_as\_context, text, 2 more }

Text content block.



type: "text"

defaulttext



added\_as\_context: boolean

True when this text block was added to a human message as context for the assistant: the user did not type it in the message box. The wording of the app's own notes for the assistant is not exported: such a block has an empty `text`. Other added text is exported and can include content that the user or their app chose. False does not mean that the user typed the text. Always false on the last text block of a message, on assistant messages, and on messages sent before 2026-10-09, whose notes are exported in full.

defaultfalse

text: string

Text content from human or assistant



thinking\_redacted: boolean

True when content enclosed in the assistant's internal-reasoning tags (or the tag markup itself) was removed from `text` during export. Removal never occurs with this field false. Always false on human messages.

defaultfalse



truncated: boolean

True when `text` was shortened by the server's fixed per-string bound (1 MiB). Always false on chat text blocks.

defaultfalse



ToolUse object{ type: "tool\_use", id, input, 4 more }

Tool invocation requested by the assistant.



type: "tool\_use"

defaulttool\_use

id: string or null

Tool-use ID, e.g. 'toolu\_01AbC...'

input: string

Arguments passed to the tool, as a JSON-encoded string. May be shortened — see the `truncated` field

integration\_name: string or null

Name of the integration that provides this tool, when applicable

mcp\_server\_url: string or null

Base URL (scheme, host, and path only) of the MCP server that provides this tool, when applicable

name: string

Name of the tool invoked



truncated: boolean

True when `input` was shortened. Pass the endpoint's tool-use input max parameter as -1 to request full content, subject to any server-side maximum the endpoint enforces.

defaultfalse



ToolResult object{ type: "tool\_result", content, integration\_name, 5 more }

Result returned by a tool invocation.



type: "tool\_result"

defaulttool\_result



content: array of object{ type: "text", text }

Text content returned by the tool. Generated files are surfaced via the message's `generated_files` list; other non-text item types (including images and links) are omitted.



type: "text"

defaulttext

text: string

Text returned by the tool

integration\_name: string or null

Name of the integration that provides this tool, when applicable

is\_error: boolean

True when the tool reported an error

mcp\_server\_url: string or null

Base URL (scheme, host, and path only) of the MCP server that provides this tool, when applicable

name: string

Name of the tool that produced this result

tool\_use\_id: string or null

ID of the tool\_use block this result responds to



truncated: boolean

True when one or more text items in `content` were shortened. Pass the endpoint's tool-result max parameter as -1 to request full content, subject to any server-side maximum the endpoint enforces.

defaultfalse



created\_at: string

Message creation timestamp - For human: when they sent the message, For assistant: when it completed the last content block

formatdate-time



files: array of object{ id, created\_at, filename, 4 more } or null

Binary file attachments uploaded by the user. Download via `GET /v1/compliance/apps/chats/files/{claude_file_id}/content`.

id: string

File ID



created\_at: string

File creation timestamp

formatdate-time

filename: string

Display name of the file

md5: string or null

Lowercase hex MD5 of the file's preferred downloadable variant, as recorded at upload time. Null when no stored hash is available.

mime\_type: string or null

MIME type of the file's preferred downloadable variant (e.g. 'application/pdf')



purview\_sensitivity\_labels: Found or NotApplicable or Unreadable or NotChecked or null

The Microsoft Purview sensitivity labels that the file had when it was uploaded. Null when no answer is available, for example because Anthropic had not enabled this field for the organization when the file was uploaded, and always for a project file. Only `found` with an empty `labels` means that the file had no label. `found` alone does not mean that the file had one, so a rule that looks for labeled files must test the entries of `labels` and not only `type`. Treat a `type` that you do not recognize as an answer that is not known. The values come from unsigned text inside the file, so they are a signal to alert on and not proof of how the file is classified.

One of the following:



Found object{ type: "found", labels }

The file's labels were read. If `labels` is empty, every place where a file of this type can store a label was read, and the file has no label other than ones marked disabled or removed.



type: optional "found"

defaultfound



labels: optional array of object{ label\_id, entra\_tenant\_id, has\_protection, 2 more }

The labels that the file applies, in no particular order: at most 16, and no two with the same `label_id` and `entra_tenant_id`. If there is at least one, others may exist, because part of the file could not be read, the file names more than 16, or an ID in it is not a GUID.

label\_id: string

ID of the label in Microsoft Purview, a lowercase GUID.

entra\_tenant\_id: optional string or null

Directory (tenant) ID of the Microsoft Entra tenant that the label belongs to, a lowercase GUID. Null or absent when the file does not name exactly one tenant for the label, or names something that is not a GUID.

has\_protection: optional boolean or null

Whether the file says that the label encrypts it. Null or absent when the file does not say.

label\_name: optional string or null

The name that the file gives the label, at most 256 characters. Returned only in file metadata and on the files of chat messages, not in the Activity Feed. It can differ from the label's display name in Microsoft Purview, so use `label_id` to look that up. Null or absent when no name was recorded, for example because the file stores no usable name or was uploaded before Anthropic began recording names.



set\_at: optional string or null

When the file says the label was applied, in UTC and whole seconds. Null or absent when it gives no time that can be read.

formatdate-time



NotApplicable object{ type: "not\_applicable" }

Labels are not read from files of this type, whether or not such a file could hold one.



type: optional "not\_applicable"

defaultnot\_applicable



Unreadable object{ type: "unreadable" }

No label could be read because of the file itself, for example because it is damaged or in an older Office format such as .doc.



type: optional "unreadable"

defaultunreadable



NotChecked object{ type: "not\_checked" }

The read was not made or not completed for a reason that has nothing to do with the file's content, such as a timeout.



type: optional "not\_checked"

defaultnot\_checked

size\_bytes: number or null

Size in bytes of the file's preferred downloadable variant, if known. Null for older files uploaded before size was recorded.



generated\_files: array of object{ id, filename, md5, 2 more } or null

Downloadable files the assistant created via tool use (e.g. PDF, spreadsheet, slide deck). Distinct from `files`, which are uploads attached to the message. Download via `GET /v1/compliance/apps/chats/generated-files/{claude_gen_file_id}/content`.

id: string

Generated-file id, e.g. 'claude\_gen\_file\_abc123'. Treat the whole id as an opaque string; the encoding may change without notice.

filename: string

Display name of the generated file

md5: string or null

Lowercase hex MD5 of the generated file, when available. Null when no stored hash is available.

mime\_type: string or null

MIME type of the file, when known

size\_bytes: number or null

Size in bytes of the generated file, when available. Null when the file has expired or size is not recorded.



role: "assistant" or "user"

Message sender (user or assistant)

One of the following:

"assistant"

"user"

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Fapps%2Fchats%2Fmessages+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
