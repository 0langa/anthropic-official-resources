---
title: Files
url: https://platform.claude.com/docs/en/api/python/files
---

# Files

## Upload File

`files.upload(**kwargs) -> FileMetadata`

**POST** `/v1/files`

Upload File

### Parameters

- `file: FileTypes`

  The file to upload. Only the final path component of the part's `filename` is kept; an absent or empty `filename` is replaced with `unnamed` plus the extension for the file's stored `mime_type`, when known.

  format: binary

- `expires_in_seconds: Optional[int]`

  Seconds from upload until the file expires and its bytes become permanently unavailable. Must be between 3600 (one hour) and 7776000 (ninety days).

  minimum: 3600, maximum: 7776000

- `workspace_id: Optional[str]` (header parameter)

  Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

### Returns

- `class FileMetadata`

  - `type: Literal["file"]`

    Object type.

    For files, this is always `"file"`.

  - `id: str`

    Unique object identifier.

    The format and length of IDs may change over time.

  - `created_at: datetime`

    RFC 3339 datetime string representing when the file was created.

    format: date-time

  - `filename: str`

    Original filename of the uploaded file.

    minLength: 1, maxLength: 500

  - `mime_type: str`

    MIME type of the file.

    minLength: 1, maxLength: 255

  - `size_bytes: int`

    Size of the file in bytes.

    minimum: 0

  - `downloadable: Optional[bool]`

    Whether the file can be downloaded.

    default: false

  - `expires_at: Optional[datetime]`

    RFC 3339 datetime string representing when the file will expire and become unavailable for download. Null if the file does not expire. For files uploaded with `expires_in_seconds`, this is the upload time plus that value.

    format: date-time

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=python).

- `ClaudeCodeKeyCreatorNotMemberError` (HTTP status 400, error code `claude_code_key_creator_not_member`)

  The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

- `CMEKKeyDisabledError` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `CMEKKeyNetworkBlockedError` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `OrganizationOnHoldError` (HTTP status 400, error code `organization_on_hold`)

  Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

- `StorageQuotaExceededError` (HTTP status 400, error code `storage_quota_exceeded`)

  The organization's file storage quota is exhausted. Delete files to free up space, then retry the upload.

### Example

```python
import os
from anthropic import Anthropic

client = Anthropic(
    api_key=os.environ.get(
        "ANTHROPIC_API_KEY"
    ),  # This is the default and can be omitted
)
file_metadata = client.files.upload(
    file=b"Example data",
)
print(file_metadata.id)
```

#### Response (200)

```json
{
  "id": "file_011CNha8iCJcU1wXNR6q4V8w",
  "created_at": "2025-04-15T18:37:24.100435Z",
  "filename": "document.pdf",
  "mime_type": "application/pdf",
  "size_bytes": 102400,
  "type": "file",
  "downloadable": false,
  "expires_at": "2025-05-15T18:37:24.100435Z"
}
```

### Example (Claude Platform on AWS)

```python
from anthropic import AnthropicAWS

client = AnthropicAWS()
file_metadata = client.files.upload(
    file=b"Example data",
)
print(file_metadata.id)
```

### Example (Google Cloud, Anthropic managed)

```python
from anthropic import AnthropicGoogleCloud

client = AnthropicGoogleCloud()
file_metadata = client.files.upload(
    file=b"Example data",
)
print(file_metadata.id)
```

### Example (Microsoft Foundry)

```python
from anthropic import AnthropicFoundry

client = AnthropicFoundry()
file_metadata = client.files.upload(
    file=b"Example data",
)
print(file_metadata.id)
```

## List Files

`files.list(**kwargs) -> SyncPageCursor[FileMetadata]`

**GET** `/v1/files`

List Files

### Parameters

- `ids: Optional[Sequence[str]]` (query parameter)

  Restrict the result set to Files whose `id` is in this list. At most 100 entries (after de-duplication). Mutually exclusive with `page` and `limit`. When supplied, the response is always a single page (`next_page` is null). IDs that do not resolve to a visible File — including deleted Files — are silently omitted.

- `limit: Optional[int]` (query parameter)

  Number of items to return per page.

  Defaults to `20`. Ranges from `1` to `1000`.

  default: 20, minimum: 1, maximum: 1000

- `page: Optional[str]` (query parameter)

  Opaque page cursor returned in a prior list response's `next_page`. Prefixed `page_`.

- `workspace_id: Optional[str]` (header parameter)

  Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

### Returns

- `class FileMetadata`

  - `type: Literal["file"]`

    Object type.

    For files, this is always `"file"`.

  - `id: str`

    Unique object identifier.

    The format and length of IDs may change over time.

  - `created_at: datetime`

    RFC 3339 datetime string representing when the file was created.

    format: date-time

  - `filename: str`

    Original filename of the uploaded file.

    minLength: 1, maxLength: 500

  - `mime_type: str`

    MIME type of the file.

    minLength: 1, maxLength: 255

  - `size_bytes: int`

    Size of the file in bytes.

    minimum: 0

  - `downloadable: Optional[bool]`

    Whether the file can be downloaded.

    default: false

  - `expires_at: Optional[datetime]`

    RFC 3339 datetime string representing when the file will expire and become unavailable for download. Null if the file does not expire. For files uploaded with `expires_in_seconds`, this is the upload time plus that value.

    format: date-time

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=python).

- `ClaudeCodeKeyCreatorNotMemberError` (HTTP status 400, error code `claude_code_key_creator_not_member`)

  The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

- `CMEKKeyDisabledError` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `CMEKKeyNetworkBlockedError` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `OrganizationOnHoldError` (HTTP status 400, error code `organization_on_hold`)

  Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

### Example

```python
import os
from anthropic import Anthropic

client = Anthropic(
    api_key=os.environ.get(
        "ANTHROPIC_API_KEY"
    ),  # This is the default and can be omitted
)
page = client.files.list()
page = page.data[0]
print(page.id)
```

#### Response (200)

```json
{
  "data": [
    {
      "id": "file_011CNha8iCJcU1wXNR6q4V8w",
      "created_at": "2025-04-15T18:37:24.100435Z",
      "filename": "document.pdf",
      "mime_type": "application/pdf",
      "size_bytes": 102400,
      "type": "file",
      "downloadable": false,
      "expires_at": "2025-05-15T18:37:24.100435Z"
    }
  ],
  "next_page": "next_page"
}
```

### Example (Claude Platform on AWS)

```python
from anthropic import AnthropicAWS

client = AnthropicAWS()
page = client.files.list()
page = page.data[0]
print(page.id)
```

### Example (Google Cloud, Anthropic managed)

```python
from anthropic import AnthropicGoogleCloud

client = AnthropicGoogleCloud()
page = client.files.list()
page = page.data[0]
print(page.id)
```

### Example (Microsoft Foundry)

```python
from anthropic import AnthropicFoundry

client = AnthropicFoundry()
page = client.files.list()
page = page.data[0]
print(page.id)
```

## Download File

`files.download(file_id, **kwargs) -> BinaryResponseContent`

**GET** `/v1/files/{file_id}/content`

Download File

### Parameters

- `file_id: str` (path parameter)

  ID of the File.

- `workspace_id: Optional[str]` (header parameter)

  Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

### Returns

- `BinaryResponseContent`

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=python).

- `ClaudeCodeKeyCreatorNotMemberError` (HTTP status 400, error code `claude_code_key_creator_not_member`)

  The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

- `CMEKKeyDisabledError` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `CMEKKeyNetworkBlockedError` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `FileNotDownloadableError` (HTTP status 400, error code `file_not_downloadable`)

  The file has `downloadable: false`. Only files generated by a tool, such as the code execution tool, can be downloaded.

- `OrganizationOnHoldError` (HTTP status 400, error code `organization_on_hold`)

  Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

- `FileExpiredError` (HTTP status 404, error code `file_expired`)

  The file's `expires_at` has passed, so its content is no longer available.

### Example

```python
import os
from anthropic import Anthropic

client = Anthropic(
    api_key=os.environ.get(
        "ANTHROPIC_API_KEY"
    ),  # This is the default and can be omitted
)
response = client.files.download(
    file_id="file_id",
)
print(response)
content = response.read()
print(content)
```

### Example (Claude Platform on AWS)

```python
from anthropic import AnthropicAWS

client = AnthropicAWS()
response = client.files.download(
    file_id="file_id",
)
print(response)
content = response.read()
print(content)
```

### Example (Google Cloud, Anthropic managed)

```python
from anthropic import AnthropicGoogleCloud

client = AnthropicGoogleCloud()
response = client.files.download(
    file_id="file_id",
)
print(response)
content = response.read()
print(content)
```

### Example (Microsoft Foundry)

```python
from anthropic import AnthropicFoundry

client = AnthropicFoundry()
response = client.files.download(
    file_id="file_id",
)
print(response)
content = response.read()
print(content)
```

## Get File Metadata

`files.retrieve_metadata(file_id, **kwargs) -> FileMetadata`

**GET** `/v1/files/{file_id}`

Get File Metadata

### Parameters

- `file_id: str` (path parameter)

  ID of the File.

- `workspace_id: Optional[str]` (header parameter)

  Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

### Returns

- `class FileMetadata`

  - `type: Literal["file"]`

    Object type.

    For files, this is always `"file"`.

  - `id: str`

    Unique object identifier.

    The format and length of IDs may change over time.

  - `created_at: datetime`

    RFC 3339 datetime string representing when the file was created.

    format: date-time

  - `filename: str`

    Original filename of the uploaded file.

    minLength: 1, maxLength: 500

  - `mime_type: str`

    MIME type of the file.

    minLength: 1, maxLength: 255

  - `size_bytes: int`

    Size of the file in bytes.

    minimum: 0

  - `downloadable: Optional[bool]`

    Whether the file can be downloaded.

    default: false

  - `expires_at: Optional[datetime]`

    RFC 3339 datetime string representing when the file will expire and become unavailable for download. Null if the file does not expire. For files uploaded with `expires_in_seconds`, this is the upload time plus that value.

    format: date-time

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=python).

- `ClaudeCodeKeyCreatorNotMemberError` (HTTP status 400, error code `claude_code_key_creator_not_member`)

  The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

- `CMEKKeyDisabledError` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `CMEKKeyNetworkBlockedError` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `OrganizationOnHoldError` (HTTP status 400, error code `organization_on_hold`)

  Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

### Example

```python
import os
from anthropic import Anthropic

client = Anthropic(
    api_key=os.environ.get(
        "ANTHROPIC_API_KEY"
    ),  # This is the default and can be omitted
)
file_metadata = client.files.retrieve_metadata(
    file_id="file_id",
)
print(file_metadata.id)
```

#### Response (200)

```json
{
  "id": "file_011CNha8iCJcU1wXNR6q4V8w",
  "created_at": "2025-04-15T18:37:24.100435Z",
  "filename": "document.pdf",
  "mime_type": "application/pdf",
  "size_bytes": 102400,
  "type": "file",
  "downloadable": false,
  "expires_at": "2025-05-15T18:37:24.100435Z"
}
```

### Example (Claude Platform on AWS)

```python
from anthropic import AnthropicAWS

client = AnthropicAWS()
file_metadata = client.files.retrieve_metadata(
    file_id="file_id",
)
print(file_metadata.id)
```

### Example (Google Cloud, Anthropic managed)

```python
from anthropic import AnthropicGoogleCloud

client = AnthropicGoogleCloud()
file_metadata = client.files.retrieve_metadata(
    file_id="file_id",
)
print(file_metadata.id)
```

### Example (Microsoft Foundry)

```python
from anthropic import AnthropicFoundry

client = AnthropicFoundry()
file_metadata = client.files.retrieve_metadata(
    file_id="file_id",
)
print(file_metadata.id)
```

## Delete File

`files.delete(file_id, **kwargs) -> DeletedFile`

**DELETE** `/v1/files/{file_id}`

Delete File

### Parameters

- `file_id: str` (path parameter)

  ID of the File.

- `workspace_id: Optional[str]` (header parameter)

  Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

### Returns

- `class DeletedFile`

  - `type: Optional[Literal["file_deleted"]]`

    Deleted object type.

    For file deletion, this is always `"file_deleted"`.

    default: file_deleted

  - `id: str`

    ID of the deleted file.

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=python).

- `ClaudeCodeKeyCreatorNotMemberError` (HTTP status 400, error code `claude_code_key_creator_not_member`)

  The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

- `CMEKKeyDisabledError` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `CMEKKeyNetworkBlockedError` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `OrganizationOnHoldError` (HTTP status 400, error code `organization_on_hold`)

  Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

### Example

```python
import os
from anthropic import Anthropic

client = Anthropic(
    api_key=os.environ.get(
        "ANTHROPIC_API_KEY"
    ),  # This is the default and can be omitted
)
deleted_file = client.files.delete(
    file_id="file_id",
)
print(deleted_file.id)
```

#### Response (200)

```json
{
  "id": "file_011CNha8iCJcU1wXNR6q4V8w",
  "type": "file_deleted"
}
```

### Example (Claude Platform on AWS)

```python
from anthropic import AnthropicAWS

client = AnthropicAWS()
deleted_file = client.files.delete(
    file_id="file_id",
)
print(deleted_file.id)
```

### Example (Google Cloud, Anthropic managed)

```python
from anthropic import AnthropicGoogleCloud

client = AnthropicGoogleCloud()
deleted_file = client.files.delete(
    file_id="file_id",
)
print(deleted_file.id)
```

### Example (Microsoft Foundry)

```python
from anthropic import AnthropicFoundry

client = AnthropicFoundry()
deleted_file = client.files.delete(
    file_id="file_id",
)
print(deleted_file.id)
```

## Domain types

### Deleted File

- `class DeletedFile`

  - `type: Optional[Literal["file_deleted"]]`

    Deleted object type.

    For file deletion, this is always `"file_deleted"`.

    default: file_deleted

  - `id: str`

    ID of the deleted file.

### File Expired Error Details

- `class FileExpiredErrorDetails`

  - `error_code: Literal["file_expired"]`

### File Metadata

- `class FileMetadata`

  - `type: Literal["file"]`

    Object type.

    For files, this is always `"file"`.

  - `id: str`

    Unique object identifier.

    The format and length of IDs may change over time.

  - `created_at: datetime`

    RFC 3339 datetime string representing when the file was created.

    format: date-time

  - `filename: str`

    Original filename of the uploaded file.

    minLength: 1, maxLength: 500

  - `mime_type: str`

    MIME type of the file.

    minLength: 1, maxLength: 255

  - `size_bytes: int`

    Size of the file in bytes.

    minimum: 0

  - `downloadable: Optional[bool]`

    Whether the file can be downloaded.

    default: false

  - `expires_at: Optional[datetime]`

    RFC 3339 datetime string representing when the file will expire and become unavailable for download. Null if the file does not expire. For files uploaded with `expires_in_seconds`, this is the upload time plus that value.

    format: date-time

### File Not Downloadable Error Details

- `class FileNotDownloadableErrorDetails`

  - `error_code: Literal["file_not_downloadable"]`

### Storage Quota Exceeded Error Details

- `class StorageQuotaExceededErrorDetails`

  - `error_code: Literal["storage_quota_exceeded"]`

## Errors

### FileNotDownloadableError

HTTP status 400, error code `file_not_downloadable`

- `class FileNotDownloadableError(BadRequestError)`

  The file has `downloadable: false`. Only files generated by a tool, such as the code execution tool, can be downloaded.

  - `error_code: Literal["file_not_downloadable"]`

  - `details: FileNotDownloadableErrorDetails`

    - `error_code: Literal["file_not_downloadable"]`

### StorageQuotaExceededError

HTTP status 400, error code `storage_quota_exceeded`

- `class StorageQuotaExceededError(BadRequestError)`

  The organization's file storage quota is exhausted. Delete files to free up space, then retry the upload.

  - `error_code: Literal["storage_quota_exceeded"]`

  - `details: StorageQuotaExceededErrorDetails`

    - `error_code: Literal["storage_quota_exceeded"]`

### FileExpiredError

HTTP status 404, error code `file_expired`

- `class FileExpiredError(NotFoundError)`

  The file's `expires_at` has passed, so its content is no longer available.

  - `error_code: Literal["file_expired"]`

  - `details: FileExpiredErrorDetails`

    - `error_code: Literal["file_expired"]`
