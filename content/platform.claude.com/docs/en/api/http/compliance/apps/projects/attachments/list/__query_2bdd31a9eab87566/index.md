

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# List project attachments

List files and documents attached to a project.

GET/v1/compliance/apps/projects/{project\_id}/attachments

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/attachments/list).

List files and documents attached to a project.

List files and project documents attached to the project referenced by project\_id.
This includes the IDs of attached files, and attached project documents.

The raw binary content of attached files can be downloaded using the
GET /v1/compliance/apps/chats/files/{claude\_file\_id}/content endpoint.

The text content of attached project documents can be fetched using the
GET /v1/compliance/apps/projects/documents/{claude\_proj\_doc\_id} endpoint.

##### Path parameters

project\_id: string

The project ID, as the list endpoint returns it (e.g., claude\_proj\_abc123)

##### Query parameters



limit: optional number

Maximum results (default: 20, max: 100)

default20

minimum1

maximum100

page: optional string

Opaque pagination token from a previous response's `next_page` field. Pass this to retrieve the next page of results. Clients should treat this value as an opaque string and not attempt to parse or interpret its contents, as the format may change without notice.

##### Headers



"anthropic-version": string

The version of the Claude API to use. Send an available version on every request. A request that sends any other value, including an empty one, returns a 400 error. This endpoint treats a request that omits this header as version `2023-06-01`; some other Compliance API endpoints return a 400 error instead.

See [API versions](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01) for the available versions.

"x-api-key": optional string

##### Returns



data: array of ProjectFile or ProjectDoc

List of attachments sorted chronologically by created\_at, tie break by id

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

has\_more: boolean

Whether more records exist beyond the current result set

next\_page: string or null

To get the next page, use the 'next\_page' from the current response as the 'page' in your next request

List project attachments

cURL

```
curl https://api.anthropic.com/v1/compliance/apps/projects/$PROJECT_ID/attachments \
    -H 'anthropic-version: 2026-10-21' \
    -H "Authorization: Bearer $ANTHROPIC_COMPLIANCE_API_KEY"
```

Response 200



```
{
  "data": [
    {
      "id": "id",
      "created_at": "2019-12-27T18:11:19.117Z",
      "filename": "filename",
      "md5": "md5",
      "mime_type": "mime_type",
      "size_bytes": 0,
      "type": "project_file"
    }
  ],
  "has_more": true,
  "next_page": "next_page"
}
```

##### Response examples

Response 200



```
{
  "data": [
    {
      "id": "id",
      "created_at": "2019-12-27T18:11:19.117Z",
      "filename": "filename",
      "md5": "md5",
      "mime_type": "mime_type",
      "size_bytes": 0,
      "type": "project_file"
    }
  ],
  "has_more": true,
  "next_page": "next_page"
}
```

List project attachments/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Fapps%2Fprojects%2Fattachments%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
