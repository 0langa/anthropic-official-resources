

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Attachments

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/attachments).

##### Endpoints

##### [List project attachments](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/attachments/list?version=2023-06-01)

GET/v1/compliance/apps/projects/{project\_id}/attachments

List files and documents attached to a project.

##### Models



AttachmentListResponse = ProjectFile or ProjectDoc

One of the following:



ProjectFile object{ type: "project\_file", id, created\_at, 4 more }

File attachment reference for compliance responses.



type: "project\_file"

Discriminator marking this as a binary file

defaultproject\_file

id: string

File identifier (e.g., 'claude\_file\_abcd'). Opaque: in a project whose `is_coordinated` is true it starts with `claude_proj_file_`, and each save of the file gives it a new `id` and `created_at`, after which the old `id` is not found.



created\_at: string

Creation timestamp (RFC 3339 format)

formatdate-time

filename: string

Display name of the file (e.g., 'document.pdf'). In a project whose `is_coordinated` is true, its path from the project's root.

md5: string or null

Lowercase hex MD5 of the file's preferred downloadable variant, when recorded. Null otherwise. Use the per-file `/metadata` endpoint for the authoritative value.

mime\_type: string

MIME type of the file's preferred downloadable variant when one is recorded, else 'application/octet-stream'. Use the per-file `/metadata` endpoint for the authoritative value.

size\_bytes: number or null

Size in bytes of the file's preferred downloadable variant, when recorded. Null otherwise. Use the per-file `/metadata` endpoint for the authoritative value.



ProjectDoc object{ type: "project\_doc", id, created\_at, 3 more }

Project document attachment reference for compliance responses.



type: "project\_doc"

Discriminator marking this as a plain text document

defaultproject\_doc

id: string

Project document identifier (e.g., 'claude\_proj\_doc\_abcd')



created\_at: string

Creation timestamp (RFC 3339 format)

formatdate-time

filename: string

Display name of the document (e.g., 'document.txt')



mime\_type: "text/plain"

MIME type of the project document, always set to plain text

defaulttext/plain



updated\_at: string or null

Last-modified timestamp of the document. Reserved for future use — currently always null.

formatdate-time

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Fapps%2Fprojects%2Fattachments+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
