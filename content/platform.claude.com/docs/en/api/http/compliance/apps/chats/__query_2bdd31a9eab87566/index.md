

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Chats

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/apps/chats).

##### Endpoints

##### [List chats](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/list?version=2023-06-01)

GET/v1/compliance/apps/chats

Lists chat metadata with filtering capabilities for targeted
compliance review. Results are sorted chronologically (time ascending)
by the `order_by` key, with ties broken by id.

##### [Delete chat](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/delete?version=2023-06-01)

DELETE/v1/compliance/apps/chats/{claude\_chat\_id}

Permanently deletes a chat and all associated messages and
files. This is a destructive operation that cannot be undone.

##### Models



ChatListResponse object{ id, created\_at, deleted\_at, 9 more }

Chat metadata for listing chats (without messages).

id: string

Chat ID



created\_at: string

Creation timestamp

formatdate-time



deleted\_at: string or null

Deletion timestamp if deleted

formatdate-time

href: string

URL to view this chat in claude.ai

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



ChatDeleteResponse object{ type: "claude\_chat\_deleted", id, claude\_chat\_id }

Response for deleting a Claude chat.



type: optional "claude\_chat\_deleted"

Constant string confirming deletion

defaultclaude\_chat\_deleted

claude\_chat\_id: string

The ID of the Claude chat that was deleted



id: string⁠Deprecated

Use `claude_chat_id` instead; it has the same value.

Use `claude_chat_id` instead; `id` always has the same value.

#### Chats[Messages](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/messages?version=2023-06-01)

##### [Get chat messages](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/messages/list?version=2023-06-01)

GET/v1/compliance/apps/chats/{claude\_chat\_id}/messages

Retrieves message history and file metadata for a specific chat.

#### Chats[Files](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/files?version=2023-06-01)

##### [Get file metadata](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/files/retrieve?version=2023-06-01)

GET/v1/compliance/apps/chats/files/{claude\_file\_id}

Retrieves metadata for a file referenced in chat messages, without
downloading the file content. Use the sibling `/content` endpoint to
download the bytes.

##### [Delete file](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/files/delete?version=2023-06-01)

DELETE/v1/compliance/apps/chats/files/{claude\_file\_id}

Permanently deletes a specific file. This is a destructive
operation that cannot be undone.

##### [Download file content](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/files/download?version=2023-06-01)

GET/v1/compliance/apps/chats/files/{claude\_file\_id}/content

Downloads the binary content of a file referenced in chat messages.

#### Chats[Generated Files](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/generated_files?version=2023-06-01)

##### [Get Claude-generated file metadata](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/generated_files/retrieve?version=2023-06-01)

GET/v1/compliance/apps/chats/generated-files/{claude\_gen\_file\_id}

Returns metadata for a file the assistant created via tool use.

##### [Download a Claude-generated file](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/generated_files/download?version=2023-06-01)

GET/v1/compliance/apps/chats/generated-files/{claude\_gen\_file\_id}/content

Downloads the binary content of a file the assistant created via tool use.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Fapps%2Fchats+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
