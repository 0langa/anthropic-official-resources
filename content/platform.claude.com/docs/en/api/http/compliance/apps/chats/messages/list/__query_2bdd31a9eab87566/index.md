

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Get chat messages

Retrieves message history and file metadata for a specific chat.

GET/v1/compliance/apps/chats/{claude\_chat\_id}/messages

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/messages/list).

Retrieves message history and file metadata for a specific chat.

##### Path parameters

claude\_chat\_id: string

The chat ID (tagged ID, e.g., claude\_chat\_abc123)

##### Query parameters

after\_id: optional string

Pagination cursor for retrieving the next page of results. To paginate, pass the `last_id` value from the most recent response. Clients should treat this value as an opaque string and not attempt to parse or interpret its contents, as the format may change without notice.

before\_id: optional string

Pagination cursor for retrieving the previous page of results. To paginate, pass the `first_id` value from the most recent response. Clients should treat this value as an opaque string and not attempt to parse or interpret its contents, as the format may change without notice.



created\_at: optional object{ gt, gte, lt, lte }



gt: optional string

Filter messages created after this time (RFC 3339 format)

formatdate-time



gte: optional string

Filter messages created at or after this time (RFC 3339 format)

formatdate-time



lt: optional string

Filter messages created before this time (RFC 3339 format)

formatdate-time



lte: optional string

Filter messages created at or before this time (RFC 3339 format)

formatdate-time



limit: optional number

Maximum results (max: 1000). When omitted, the full result set is returned in one response.

minimum1

maximum1000



order: optional "asc" or "desc"

Sort direction for messages within the response. `asc` (the default) returns oldest-first; `desc` returns newest-first.

defaultasc

One of the following:

"asc"

"desc"



tool\_result\_max\_chars: optional number

Maximum characters returned per tool-result text item. Items longer than this are shortened and the block's `truncated` field is set. Pass -1 to disable the limit.

default10000

minimum-1



tool\_use\_input\_max\_chars: optional number

Maximum characters of JSON-encoded tool input returned per tool\_use block. Inputs longer than this are shortened and the block's `truncated` field is set. Pass -1 to disable the limit.

default10000

minimum-1



updated\_at: optional object{ gt, gte, lt, lte }



gt: optional string

Filter messages updated after this time (RFC 3339 format)

formatdate-time



gte: optional string

Filter messages updated at or after this time (RFC 3339 format)

formatdate-time



lt: optional string

Filter messages updated before this time (RFC 3339 format)

formatdate-time



lte: optional string

Filter messages updated at or before this time (RFC 3339 format)

formatdate-time

##### Headers



"anthropic-version": string

The version of the Claude API to use. Send an available version on every request. A request that sends any other value, including an empty one, returns a 400 error. This endpoint treats a request that omits this header as version `2023-06-01`; some other Compliance API endpoints return a 400 error instead.

See [API versions](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01) for the available versions.

"x-api-key": optional string

##### Returns

id: string

Chat ID



chat\_messages: array of object{ id, artifacts, content, 4 more }

Array of chat messages in order of created\_at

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



created\_at: string

Creation timestamp

formatdate-time



deleted\_at: string or null

Deletion timestamp if deleted

formatdate-time

first\_id: string or null

Opaque pagination cursor for the first message in the current result set. Pass as `before_id` on the next request to page backwards. Clients should treat this value as an opaque string and not attempt to parse or interpret its contents, as the format may change without notice.



has\_more: boolean

Whether more chat messages exist beyond the current result set. Use `last_id` as `after_id` in a follow-up request to page forward.

defaultfalse

href: string

URL to view this chat in claude.ai

last\_id: string or null

Opaque pagination cursor for the last message in the current result set. Pass as `after_id` on the next request to page forwards. Clients should treat this value as an opaque string and not attempt to parse or interpret its contents, as the format may change without notice.

model: string or null

Model selected for this chat (e.g. 'claude-opus-5'). May be null for legacy chats that never had a model recorded.

name: string

Chat name. Empty when `deleted_at` is set.

organization\_uuid: string

Organization UUID this chat belongs to

project\_id: string or null

Project ID this chat belongs to

tags: map[string]

The tags set on the chat itself, as each tag key's text mapped to its value's text. A project's tags aren't included. Empty when the chat has no tags, when `deleted_at` is set, while the chat is in a project, or when its tags aren't served, so empty doesn't always mean that the chat has none.



updated\_at: string

Last update timestamp. Updated when the chat receives a new message, is moved into or out of a project, or is deleted in claude.ai. Other edits, such as renaming the chat, are not guaranteed to change it.

formatdate-time



user: object{ id, email\_address } or null

The user who created the chat. Null when the API key is restricted to one organization and the creator is no longer a member of it.

id: string

User identifier

email\_address: string

User's email address

organization\_id: string⁠Deprecated

Organization ID this chat belongs to

Get chat messages

cURL

```
curl https://api.anthropic.com/v1/compliance/apps/chats/$CLAUDE_CHAT_ID/messages \
    -H 'anthropic-version: 2026-10-21' \
    -H "Authorization: Bearer $ANTHROPIC_COMPLIANCE_API_KEY"
```

Response 200



```
{
  "id": "claude_chat_abc123",
  "name": "Product Requirements Discussion",
  "created_at": "2025-06-07T08:09:10Z",
  "updated_at": "2025-06-07T08:10:05Z",
  "organization_id": "org_abc123",
  "organization_uuid": "abcdef01-2345-6789-abcd-ef0123456789",
  "project_id": "claude_proj_xyz789",
  "model": "claude-opus-5",
  "user": {
    "id": "user_xyz456",
    "email_address": "user@example.com"
  },
  "tags": {},
  "href": "https://claude.ai/chat/abcdef01-2345-6789-abcd-ef0123456789",
  "chat_messages": [
    {
      "id": "claude_chat_msg_abc123",
      "role": "user",
      "created_at": "2025-06-07T08:09:10Z",
      "content": [
        {
          "type": "text",
          "text": "Can you help me draft requirements for our new dashboard feature?",
          "truncated": false,
          "thinking_redacted": false,
          "added_as_context": false
        }
      ],
      "files": [
        {
          "id": "claude_file_xyz789",
          "filename": "dashboard_mockup_v1.pdf",
          "mime_type": "application/pdf",
          "size_bytes": 12345,
          "md5": "5d41402abc4b2a76b9719d911017c592",
          "created_at": "2025-06-07T08:09:10Z"
        }
      ]
    },
    {
      "id": "claude_chat_msg_def456",
      "role": "assistant",
      "created_at": "2025-06-07T08:09:11Z",
      "content": [
        {
          "type": "text",
          "text": "I'd be happy to help you draft requirements for your dashboard feature...",
          "truncated": false,
          "thinking_redacted": false,
          "added_as_context": false
        }
      ],
      "artifacts": [
        {
          "id": "claude_artifact_abc123",
          "version_id": "claude_artifact_version_xyz789",
          "title": "Dashboard Requirements Draft",
          "artifact_type": "text/markdown"
        }
      ]
    },
    {
      "id": "claude_chat_msg_ghi789",
      "role": "user",
      "created_at": "2025-06-07T08:10:00Z",
      "content": [
        {
          "type": "text",
          "text": "Are there any open support tickets about the dashboard?",
          "truncated": false,
          "thinking_redacted": false,
          "added_as_context": false
        }
      ]
    },
    {
      "id": "claude_chat_msg_jkl012",
      "role": "assistant",
      "created_at": "2025-06-07T08:10:05Z",
      "content": [
        {
          "type": "tool_use",
          "id": "toolu_01Abc",
          "name": "search_tickets",
          "input": "{\"query\":\"dashboard\",\"status\":\"open\"}",
          "truncated": false,
          "integration_name": "Example Integration",
          "mcp_server_url": "https://mcp.example.com"
        },
        {
          "type": "tool_result",
          "tool_use_id": "toolu_01Abc",
          "name": "search_tickets",
          "is_error": false,
          "integration_name": "Example Integration",
          "mcp_server_url": "https://mcp.example.com",
          "content": [
            {
              "type": "text",
              "text": "2 open tickets: #1042 Dashboard loads slowly; #1057 Export button missing"
            }
          ],
          "truncated": false
        },
        {
          "type": "text",
          "text": "There are two open tickets: one about slow loading and one about a missing export button.",
          "truncated": false,
          "thinking_redacted": false,
          "added_as_context": false
        }
      ]
    }
  ],
  "has_more": false,
  "first_id": "eyJtc2dfdXVpZCI6ICIwZjcwYjA2Ni0uLi4ifQ==",
  "last_id": "eyJtc2dfdXVpZCI6ICI3YzFlOWQ0Yi0uLi4ifQ=="
}
```

##### Response examples

Response 200



```
{
  "id": "claude_chat_abc123",
  "name": "Product Requirements Discussion",
  "created_at": "2025-06-07T08:09:10Z",
  "updated_at": "2025-06-07T08:10:05Z",
  "organization_id": "org_abc123",
  "organization_uuid": "abcdef01-2345-6789-abcd-ef0123456789",
  "project_id": "claude_proj_xyz789",
  "model": "claude-opus-5",
  "user": {
    "id": "user_xyz456",
    "email_address": "user@example.com"
  },
  "tags": {},
  "href": "https://claude.ai/chat/abcdef01-2345-6789-abcd-ef0123456789",
  "chat_messages": [
    {
      "id": "claude_chat_msg_abc123",
      "role": "user",
      "created_at": "2025-06-07T08:09:10Z",
      "content": [
        {
          "type": "text",
          "text": "Can you help me draft requirements for our new dashboard feature?",
          "truncated": false,
          "thinking_redacted": false,
          "added_as_context": false
        }
      ],
      "files": [
        {
          "id": "claude_file_xyz789",
          "filename": "dashboard_mockup_v1.pdf",
          "mime_type": "application/pdf",
          "size_bytes": 12345,
          "md5": "5d41402abc4b2a76b9719d911017c592",
          "created_at": "2025-06-07T08:09:10Z"
        }
      ]
    },
    {
      "id": "claude_chat_msg_def456",
      "role": "assistant",
      "created_at": "2025-06-07T08:09:11Z",
      "content": [
        {
          "type": "text",
          "text": "I'd be happy to help you draft requirements for your dashboard feature...",
          "truncated": false,
          "thinking_redacted": false,
          "added_as_context": false
        }
      ],
      "artifacts": [
        {
          "id": "claude_artifact_abc123",
          "version_id": "claude_artifact_version_xyz789",
          "title": "Dashboard Requirements Draft",
          "artifact_type": "text/markdown"
        }
      ]
    },
    {
      "id": "claude_chat_msg_ghi789",
      "role": "user",
      "created_at": "2025-06-07T08:10:00Z",
      "content": [
        {
          "type": "text",
          "text": "Are there any open support tickets about the dashboard?",
          "truncated": false,
          "thinking_redacted": false,
          "added_as_context": false
        }
      ]
    },
    {
      "id": "claude_chat_msg_jkl012",
      "role": "assistant",
      "created_at": "2025-06-07T08:10:05Z",
      "content": [
        {
          "type": "tool_use",
          "id": "toolu_01Abc",
          "name": "search_tickets",
          "input": "{\"query\":\"dashboard\",\"status\":\"open\"}",
          "truncated": false,
          "integration_name": "Example Integration",
          "mcp_server_url": "https://mcp.example.com"
        },
        {
          "type": "tool_result",
          "tool_use_id": "toolu_01Abc",
          "name": "search_tickets",
          "is_error": false,
          "integration_name": "Example Integration",
          "mcp_server_url": "https://mcp.example.com",
          "content": [
            {
              "type": "text",
              "text": "2 open tickets: #1042 Dashboard loads slowly; #1057 Export button missing"
            }
          ],
          "truncated": false
        },
        {
          "type": "text",
          "text": "There are two open tickets: one about slow loading and one about a missing export button.",
          "truncated": false,
          "thinking_redacted": false,
          "added_as_context": false
        }
      ]
    }
  ],
  "has_more": false,
  "first_id": "eyJtc2dfdXVpZCI6ICIwZjcwYjA2Ni0uLi4ifQ==",
  "last_id": "eyJtc2dfdXVpZCI6ICI3YzFlOWQ0Yi0uLi4ifQ=="
}
```

Get chat messages/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Fapps%2Fchats%2Fmessages%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
