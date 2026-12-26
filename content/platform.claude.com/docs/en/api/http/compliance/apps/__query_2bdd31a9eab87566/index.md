

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Apps

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/apps).

#### Apps[Chats](https://platform.claude.com/docs/en/api/http/compliance/apps/chats?version=2023-06-01)

##### [List chats](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/list?version=2023-06-01)

GET/v1/compliance/apps/chats

Lists chat metadata with filtering capabilities for targeted
compliance review. Results are sorted chronologically (time ascending)
by the `order_by` key, with ties broken by id.

##### [Delete chat](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/delete?version=2023-06-01)

DELETE/v1/compliance/apps/chats/{claude\_chat\_id}

Permanently deletes a chat and all associated messages and
files. This is a destructive operation that cannot be undone.

#### AppsChats[Messages](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/messages?version=2023-06-01)

##### [Get chat messages](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/messages/list?version=2023-06-01)

GET/v1/compliance/apps/chats/{claude\_chat\_id}/messages

Retrieves message history and file metadata for a specific chat.

#### AppsChats[Files](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/files?version=2023-06-01)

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

#### AppsChats[Generated Files](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/generated_files?version=2023-06-01)

##### [Get Claude-generated file metadata](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/generated_files/retrieve?version=2023-06-01)

GET/v1/compliance/apps/chats/generated-files/{claude\_gen\_file\_id}

Returns metadata for a file the assistant created via tool use.

##### [Download a Claude-generated file](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/generated_files/download?version=2023-06-01)

GET/v1/compliance/apps/chats/generated-files/{claude\_gen\_file\_id}/content

Downloads the binary content of a file the assistant created via tool use.

#### Apps[Projects](https://platform.claude.com/docs/en/api/http/compliance/apps/projects?version=2023-06-01)

##### [List projects](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/list?version=2023-06-01)

GET/v1/compliance/apps/projects

Lists project metadata with filtering capabilities. Results
are sorted chronologically (time ascending) by created\_at.

##### [Get project details](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/retrieve?version=2023-06-01)

GET/v1/compliance/apps/projects/{project\_id}

Get detailed information for a specific project.

##### [Delete project](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/delete?version=2023-06-01)

DELETE/v1/compliance/apps/projects/{project\_id}

Delete a project for compliance purposes.

#### AppsProjects[Attachments](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/attachments?version=2023-06-01)

##### [List project attachments](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/attachments/list?version=2023-06-01)

GET/v1/compliance/apps/projects/{project\_id}/attachments

List files and documents attached to a project.

#### AppsProjects[Collaborators](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/collaborators?version=2023-06-01)

##### [List project collaborators](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/collaborators/list?version=2023-06-01)

GET/v1/compliance/apps/projects/{project\_id}/collaborators

List the users, groups, and organization-wide grants on a project.

#### AppsProjects[Documents](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/documents?version=2023-06-01)

##### [Get project document content](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/documents/retrieve?version=2023-06-01)

GET/v1/compliance/apps/projects/documents/{document\_id}

Get detailed information for a specific project document.

##### [Get project document metadata](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/documents/metadata?version=2023-06-01)

GET/v1/compliance/apps/projects/documents/{document\_id}/metadata

Returns metadata for a project document, without the content body.

##### [Delete project document](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/documents/delete?version=2023-06-01)

DELETE/v1/compliance/apps/projects/documents/{document\_id}

Delete a project document for compliance purposes.

#### Apps[Artifacts](https://platform.claude.com/docs/en/api/http/compliance/apps/artifacts?version=2023-06-01)

##### [Get artifact metadata](https://platform.claude.com/docs/en/api/http/compliance/apps/artifacts/retrieve?version=2023-06-01)

GET/v1/compliance/apps/artifacts/{artifact\_version\_id}

Returns metadata for an artifact version, without the content body.

##### [Download artifact content](https://platform.claude.com/docs/en/api/http/compliance/apps/artifacts/download?version=2023-06-01)

GET/v1/compliance/apps/artifacts/{artifact\_version\_id}/content

Download the content of an artifact version for compliance purposes.

#### AppsSessions[Local](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/local?version=2023-06-01)

##### [List local sessions](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/local/list?version=2023-06-01)

GET/v1/compliance/apps/sessions/local

List local sessions across the organizations the key may read.

##### [Retrieve a local session](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/local/retrieve?version=2023-06-01)

GET/v1/compliance/apps/sessions/local/{local\_session\_id}

Retrieve one local session.

#### AppsSessionsLocal[Messages](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/local/messages?version=2023-06-01)

##### [Retrieve local session messages](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/local/messages/list?version=2023-06-01)

GET/v1/compliance/apps/sessions/local/{local\_session\_id}/messages

Read one local session's transcript, oldest-first by default.

#### AppsSessions[Remote](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/remote?version=2023-06-01)

##### [List remote sessions](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/remote/list?version=2023-06-01)

GET/v1/compliance/apps/sessions/remote

List remote sessions (Cowork sessions that run in Anthropic-managed
cloud environments) across the organizations the key may read.

#### AppsSessionsRemote[Messages](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/remote/messages?version=2023-06-01)

##### [Retrieve remote session messages](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/remote/messages/list?version=2023-06-01)

GET/v1/compliance/apps/sessions/remote/{claude\_remote\_session\_id}/messages

Retrieve one remote session's transcript: user prompts, assistant
responses, and tool calls and results. Thinking blocks and images are
not included. Some notes for the assistant that Claude's apps add to a user's
message, without showing them to the user, are withheld: such a `text` block
is returned empty with `added_as_context: true`. Other added text is returned
in full.

#### AppsCode[Artifacts](https://platform.claude.com/docs/en/api/http/compliance/apps/code/artifacts?version=2023-06-01)

##### [List Code Artifacts](https://platform.claude.com/docs/en/api/http/compliance/apps/code/artifacts/list?version=2023-06-01)

GET/v1/compliance/apps/code/artifacts

List Artifacts owned by organizations under the parent organization.

##### [Download Code Artifact Version Content](https://platform.claude.com/docs/en/api/http/compliance/apps/code/artifacts/retrieve_version?version=2023-06-01)

GET/v1/compliance/apps/code/artifacts/{artifact\_id}/versions/{version\_id}

Streams the content of one version of an Artifact as the response body, in chunks with no `Content-Length`. With `multi_file_format=zip`, a version with more than one file, other than a Claude Doc's or a Claude Sheet's (an Artifact whose `artifact_type` is `claude_docs` or `claude_sheets`), comes back as a ZIP archive of its files.

##### [Download Code Artifact Content](https://platform.claude.com/docs/en/api/http/compliance/apps/code/artifacts/download?version=2023-06-01)

GET/v1/compliance/apps/code/artifacts/{artifact\_id}/content

Streams an Artifact's current content as the response body, in chunks with no `Content-Length`.

##### [Delete Code Artifact](https://platform.claude.com/docs/en/api/http/compliance/apps/code/artifacts/delete?version=2023-06-01)

DELETE/v1/compliance/apps/code/artifacts/{artifact\_id}

Permanently deletes a Code Artifact and all its versions. This is a
destructive operation that cannot be undone. A 200 response means the
deletion is initiated and the Artifact is claimed; content removal
completes asynchronously.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Fapps+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
