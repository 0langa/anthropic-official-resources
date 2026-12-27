

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Projects

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/apps/projects).

##### Endpoints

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

##### Models



ProjectRetrieveResponse object{ id, attachments\_count, chats\_count, 13 more }

Detailed project information for compliance responses.

id: string

Project identifier. Opaque: more than one prefix is in use (`claude_proj_`, `chan_`), so compare identifiers as whole strings and read a project's kind from `is_coordinated`.

attachments\_count: number

Number of attachments contained within this project

chats\_count: number

Number of conversations contained within this project: its chats or, when `is_coordinated` is true, its remote sessions, counted up to 5,000



created\_at: string

Project creation timestamp

formatdate-time



deleted\_at: string or null

Timestamp when the project was deleted by an end user, or null otherwise. Always null when `is_coordinated` is true.

formatdate-time

description: string

Project description

href: string or null

URL to view this project in claude.ai

instructions: string

Project's custom instructions / prompt

is\_coordinated: boolean

If true, the project's conversations are remote sessions; if false, they are chats

is\_private: boolean

If false, the project is visible to all organization members; if true the project is accessible only to the creator and specified collaborators. Always true when `is_coordinated` is true.

name: string

Project name

organization\_uuid: string

Organization UUID this project belongs to

tags: map[string]

The project's tags, as each tag key's text mapped to its value's text. Empty when tags aren't served for the project, so empty doesn't always mean that it has none.



updated\_at: string

Project last update timestamp. When `is_coordinated` is true, it moves only when the project's own record changes: a message in one of its sessions does not move it.

formatdate-time



user: object{ id, email\_address } or null

Project creator information, or null if the creator's account has been deleted or the creator is no longer a member of an organization the key may read

id: string

User identifier (tagged ID)

email\_address: string

User's email address

organization\_id: string⁠Deprecated

Organization identifier (tagged ID)



ProjectListResponse object{ id, created\_at, deleted\_at, 8 more }

Project information for compliance responses.

id: string

Project identifier. Opaque: more than one prefix is in use (`claude_proj_`, `chan_`), so compare identifiers as whole strings and read a project's kind from `is_coordinated`.



created\_at: string

Project creation timestamp

formatdate-time



deleted\_at: string or null

Timestamp when the project was deleted by an end user, or null otherwise. Always null when `is_coordinated` is true.

formatdate-time

href: string or null

URL to view this project in claude.ai

is\_coordinated: boolean

If true, the project's conversations are remote sessions; if false, they are chats

is\_private: boolean

If false, the project is visible to all organization members; if true the project is accessible only to the creator and specified collaborators. Always true when `is_coordinated` is true.

name: string

Project name

organization\_uuid: string

Organization UUID this project belongs to



updated\_at: string

Project last update timestamp. When `is_coordinated` is true, it moves only when the project's own record changes: a message in one of its sessions does not move it.

formatdate-time



user: object{ id, email\_address } or null

Project creator information, or null if the creator's account has been deleted or the creator is no longer a member of an organization the key may read

id: string

User identifier (tagged ID)

email\_address: string

User's email address

organization\_id: string⁠Deprecated

Organization identifier (tagged ID)



ProjectDeleteResponse object{ type: "claude\_project\_deleted", id, claude\_project\_id }

Response for deleting a Claude project.



type: optional "claude\_project\_deleted"

Constant string confirming deletion.

defaultclaude\_project\_deleted

claude\_project\_id: string

The ID of the Claude project that was deleted



id: string⁠Deprecated

Use `claude_project_id` instead; it has the same value.

Use `claude_project_id` instead; `id` always has the same value.

#### Projects[Attachments](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/attachments?version=2023-06-01)

##### [List project attachments](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/attachments/list?version=2023-06-01)

GET/v1/compliance/apps/projects/{project\_id}/attachments

List files and documents attached to a project.

#### Projects[Collaborators](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/collaborators?version=2023-06-01)

##### [List project collaborators](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/collaborators/list?version=2023-06-01)

GET/v1/compliance/apps/projects/{project\_id}/collaborators

List the users, groups, and organization-wide grants on a project.

#### Projects[Documents](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/documents?version=2023-06-01)

##### [Get project document content](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/documents/retrieve?version=2023-06-01)

GET/v1/compliance/apps/projects/documents/{document\_id}

Get detailed information for a specific project document.

##### [Get project document metadata](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/documents/metadata?version=2023-06-01)

GET/v1/compliance/apps/projects/documents/{document\_id}/metadata

Returns metadata for a project document, without the content body.

##### [Delete project document](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/documents/delete?version=2023-06-01)

DELETE/v1/compliance/apps/projects/documents/{document\_id}

Delete a project document for compliance purposes.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Fapps%2Fprojects+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
