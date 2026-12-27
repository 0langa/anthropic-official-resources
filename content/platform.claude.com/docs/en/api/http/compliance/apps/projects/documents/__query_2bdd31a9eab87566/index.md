

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Documents

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/documents).

##### Endpoints

##### [Get project document content](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/documents/retrieve?version=2023-06-01)

GET/v1/compliance/apps/projects/documents/{document\_id}

Get detailed information for a specific project document.

##### [Get project document metadata](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/documents/metadata?version=2023-06-01)

GET/v1/compliance/apps/projects/documents/{document\_id}/metadata

Returns metadata for a project document, without the content body.

##### [Delete project document](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/documents/delete?version=2023-06-01)

DELETE/v1/compliance/apps/projects/documents/{document\_id}

Delete a project document for compliance purposes.

##### Models



DocumentRetrieveResponse object{ id, content, created\_at, 2 more }

Project document information for compliance responses.

id: string

Project document identifier (tagged ID)

content: string

Document text content



created\_at: string

Document creation timestamp

formatdate-time

filename: string

Document filename



user: object{ id, email\_address } or null

Document creator information, or null if the creator's account has been deleted or the creator is no longer a member of an organization the key may read

id: string

User identifier (tagged ID)

email\_address: string

User's email address



DocumentDeleteResponse object{ type: "claude\_project\_document\_deleted", id, claude\_project\_document\_id }

Response for deleting a project document.



type: "claude\_project\_document\_deleted"

Constant string confirming deletion.

defaultclaude\_project\_document\_deleted

claude\_project\_document\_id: string

The ID of the project document that was deleted



id: string⁠Deprecated

Use `claude_project_document_id` instead; it has the same value.

Use `claude_project_document_id` instead; `id` always has the same value.



DocumentMetadataResponse object{ id, claude\_project\_id, created\_at, 5 more }

Project document metadata for GET /v1/compliance/apps/projects/documents/{document\_id}/metadata.

Returns metadata only. Use the sibling endpoint (without `/metadata`)
to fetch the document text content.

id: string

Project document identifier (tagged ID)

claude\_project\_id: string

The project this document belongs to



created\_at: string

Document creation timestamp

formatdate-time

filename: string

Document filename

md5: string

Lowercase hex MD5 of the document content (UTF-8 encoded). Matches the `content` field returned by the sibling content endpoint.



mime\_type: "text/plain"

MIME type of the document content, always plain text

defaulttext/plain

size\_bytes: number

Size in bytes of the document content (UTF-8 encoded)



user: object{ id, email\_address } or null

Document creator information, or null if the creator's account has been deleted or the creator is no longer a member of an organization the key may read

id: string

User identifier (tagged ID)

email\_address: string

User's email address

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Fapps%2Fprojects%2Fdocuments+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
