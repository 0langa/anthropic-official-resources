

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Get project document metadata

Returns metadata for a project document, without the content body.

GET/v1/compliance/apps/projects/documents/{document\_id}/metadata

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/documents/metadata).

Returns metadata for a project document, without the content body.

Use the sibling `GET /v1/compliance/apps/projects/documents/{document_id}`
endpoint to fetch the document text. The `md5` and `size_bytes`
fields here are computed over the UTF-8 encoding of that text, so a DLP
consumer can dedupe or match hashes without downloading every document.

##### Path parameters

document\_id: string

The document ID (tagged ID, e.g., claude\_proj\_doc\_abc123)

##### Headers



"anthropic-version": string

The version of the Claude API to use. Send an available version on every request. A request that sends any other value, including an empty one, returns a 400 error. This endpoint treats a request that omits this header as version `2023-06-01`; some other Compliance API endpoints return a 400 error instead.

See [API versions](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01) for the available versions.

"x-api-key": optional string

##### Returns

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

Get project document metadata

cURL

```
curl https://api.anthropic.com/v1/compliance/apps/projects/documents/$DOCUMENT_ID/metadata \
    -H 'anthropic-version: 2026-10-21' \
    -H "Authorization: Bearer $ANTHROPIC_COMPLIANCE_API_KEY"
```

Response 200



```
{
  "id": "id",
  "claude_project_id": "claude_project_id",
  "created_at": "2019-12-27T18:11:19.117Z",
  "filename": "filename",
  "md5": "md5",
  "mime_type": "text/plain",
  "size_bytes": 0,
  "user": {
    "id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
    "email_address": "jane.doe@example.com"
  }
}
```

##### Response examples

Response 200



```
{
  "id": "id",
  "claude_project_id": "claude_project_id",
  "created_at": "2019-12-27T18:11:19.117Z",
  "filename": "filename",
  "md5": "md5",
  "mime_type": "text/plain",
  "size_bytes": 0,
  "user": {
    "id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
    "email_address": "jane.doe@example.com"
  }
}
```

Get project document metadata/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Fapps%2Fprojects%2Fdocuments%2Fmetadata+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
