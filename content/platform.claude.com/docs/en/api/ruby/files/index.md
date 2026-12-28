---
title: Files
url: https://platform.claude.com/docs/en/api/ruby/files
---

# Files

## Upload File

`files.upload(**kwargs) -> FileMetadata`

**POST** `/v1/files`

Upload File

### Parameters

- `file: FileInput`

  The file to upload. Only the final path component of the part's `filename` is kept; an absent or empty `filename` is replaced with `unnamed` plus the extension for the file's stored `mime_type`, when known.

  format: binary

- `expires_in_seconds: optional Integer`

  Seconds from upload until the file expires and its bytes become permanently unavailable. Must be between 3600 (one hour) and 7776000 (ninety days).

  minimum: 3600, maximum: 7776000

- `workspace_id: optional String` (header parameter)

  Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

### Returns

- `class FileMetadata`

  - `type: :file`

    Object type.

    For files, this is always `"file"`.

  - `id: String`

    Unique object identifier.

    The format and length of IDs may change over time.

  - `created_at: Time`

    RFC 3339 datetime string representing when the file was created.

    format: date-time

  - `filename: String`

    Original filename of the uploaded file.

    minLength: 1, maxLength: 500

  - `mime_type: String`

    MIME type of the file.

    minLength: 1, maxLength: 255

  - `size_bytes: Integer`

    Size of the file in bytes.

    minimum: 0

  - `downloadable: optional bool`

    Whether the file can be downloaded.

  - `expires_at: optional Time | nil`

    RFC 3339 datetime string representing when the file will expire and become unavailable for download. Null if the file does not expire. For files uploaded with `expires_in_seconds`, this is the upload time plus that value.

    format: date-time

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=ruby).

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

```ruby
require "anthropic"

anthropic = Anthropic::Client.new(api_key: "my-anthropic-api-key")

file_metadata = anthropic.files.upload(file: StringIO.new("Example data"))

puts(file_metadata)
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

```ruby
require "anthropic"

anthropic = Anthropic::AWSClient.new

file_metadata = anthropic.files.upload(file: StringIO.new("Example data"))

puts(file_metadata)
```

### Example (Google Cloud, Anthropic managed)

```ruby
require "anthropic"

anthropic = Anthropic::GoogleCloudClient.new

file_metadata = anthropic.files.upload(file: StringIO.new("Example data"))

puts(file_metadata)
```

### Example (Microsoft Foundry)

```ruby
require "anthropic"

anthropic = Anthropic::FoundryClient.new

file_metadata = anthropic.files.upload(file: StringIO.new("Example data"))

puts(file_metadata)
```

## List Files

`files.list(**kwargs) -> PageCursor<FileMetadata>`

**GET** `/v1/files`

List Files

### Parameters

- `ids: optional Array[String] | nil` (query parameter)

  Restrict the result set to Files whose `id` is in this list. At most 100 entries (after de-duplication). Mutually exclusive with `page` and `limit`. When supplied, the response is always a single page (`next_page` is null). IDs that do not resolve to a visible File — including deleted Files — are silently omitted.

- `limit: optional Integer` (query parameter)

  Number of items to return per page.

  Defaults to `20`. Ranges from `1` to `1000`.

  minimum: 1, maximum: 1000

- `page: optional String | nil` (query parameter)

  Opaque page cursor returned in a prior list response's `next_page`. Prefixed `page_`.

- `workspace_id: optional String` (header parameter)

  Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

### Returns

- `class FileMetadata`

  - `type: :file`

    Object type.

    For files, this is always `"file"`.

  - `id: String`

    Unique object identifier.

    The format and length of IDs may change over time.

  - `created_at: Time`

    RFC 3339 datetime string representing when the file was created.

    format: date-time

  - `filename: String`

    Original filename of the uploaded file.

    minLength: 1, maxLength: 500

  - `mime_type: String`

    MIME type of the file.

    minLength: 1, maxLength: 255

  - `size_bytes: Integer`

    Size of the file in bytes.

    minimum: 0

  - `downloadable: optional bool`

    Whether the file can be downloaded.

  - `expires_at: optional Time | nil`

    RFC 3339 datetime string representing when the file will expire and become unavailable for download. Null if the file does not expire. For files uploaded with `expires_in_seconds`, this is the upload time plus that value.

    format: date-time

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=ruby).

- `ClaudeCodeKeyCreatorNotMemberError` (HTTP status 400, error code `claude_code_key_creator_not_member`)

  The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

- `CMEKKeyDisabledError` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `CMEKKeyNetworkBlockedError` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `OrganizationOnHoldError` (HTTP status 400, error code `organization_on_hold`)

  Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

### Example

```ruby
require "anthropic"

anthropic = Anthropic::Client.new(api_key: "my-anthropic-api-key")

page = anthropic.files.list

puts(page)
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

```ruby
require "anthropic"

anthropic = Anthropic::AWSClient.new

page = anthropic.files.list

puts(page)
```

### Example (Google Cloud, Anthropic managed)

```ruby
require "anthropic"

anthropic = Anthropic::GoogleCloudClient.new

page = anthropic.files.list

puts(page)
```

### Example (Microsoft Foundry)

```ruby
require "anthropic"

anthropic = Anthropic::FoundryClient.new

page = anthropic.files.list

puts(page)
```

## Download File

`files.download(file_id, **kwargs) -> StringIO`

**GET** `/v1/files/{file_id}/content`

Download File

### Parameters

- `file_id: String` (path parameter)

  ID of the File.

- `workspace_id: optional String` (header parameter)

  Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

### Returns

- `StringIO`

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=ruby).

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

```ruby
require "anthropic"

anthropic = Anthropic::Client.new(api_key: "my-anthropic-api-key")

response = anthropic.files.download("file_id")

puts(response)
```

### Example (Claude Platform on AWS)

```ruby
require "anthropic"

anthropic = Anthropic::AWSClient.new

response = anthropic.files.download("file_id")

puts(response)
```

### Example (Google Cloud, Anthropic managed)

```ruby
require "anthropic"

anthropic = Anthropic::GoogleCloudClient.new

response = anthropic.files.download("file_id")

puts(response)
```

### Example (Microsoft Foundry)

```ruby
require "anthropic"

anthropic = Anthropic::FoundryClient.new

response = anthropic.files.download("file_id")

puts(response)
```

## Get File Metadata

`files.retrieve_metadata(file_id, **kwargs) -> FileMetadata`

**GET** `/v1/files/{file_id}`

Get File Metadata

### Parameters

- `file_id: String` (path parameter)

  ID of the File.

- `workspace_id: optional String` (header parameter)

  Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

### Returns

- `class FileMetadata`

  - `type: :file`

    Object type.

    For files, this is always `"file"`.

  - `id: String`

    Unique object identifier.

    The format and length of IDs may change over time.

  - `created_at: Time`

    RFC 3339 datetime string representing when the file was created.

    format: date-time

  - `filename: String`

    Original filename of the uploaded file.

    minLength: 1, maxLength: 500

  - `mime_type: String`

    MIME type of the file.

    minLength: 1, maxLength: 255

  - `size_bytes: Integer`

    Size of the file in bytes.

    minimum: 0

  - `downloadable: optional bool`

    Whether the file can be downloaded.

  - `expires_at: optional Time | nil`

    RFC 3339 datetime string representing when the file will expire and become unavailable for download. Null if the file does not expire. For files uploaded with `expires_in_seconds`, this is the upload time plus that value.

    format: date-time

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=ruby).

- `ClaudeCodeKeyCreatorNotMemberError` (HTTP status 400, error code `claude_code_key_creator_not_member`)

  The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

- `CMEKKeyDisabledError` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `CMEKKeyNetworkBlockedError` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `OrganizationOnHoldError` (HTTP status 400, error code `organization_on_hold`)

  Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

### Example

```ruby
require "anthropic"

anthropic = Anthropic::Client.new(api_key: "my-anthropic-api-key")

file_metadata = anthropic.files.retrieve_metadata("file_id")

puts(file_metadata)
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

```ruby
require "anthropic"

anthropic = Anthropic::AWSClient.new

file_metadata = anthropic.files.retrieve_metadata("file_id")

puts(file_metadata)
```

### Example (Google Cloud, Anthropic managed)

```ruby
require "anthropic"

anthropic = Anthropic::GoogleCloudClient.new

file_metadata = anthropic.files.retrieve_metadata("file_id")

puts(file_metadata)
```

### Example (Microsoft Foundry)

```ruby
require "anthropic"

anthropic = Anthropic::FoundryClient.new

file_metadata = anthropic.files.retrieve_metadata("file_id")

puts(file_metadata)
```

## Delete File

`files.delete(file_id, **kwargs) -> DeletedFile`

**DELETE** `/v1/files/{file_id}`

Delete File

### Parameters

- `file_id: String` (path parameter)

  ID of the File.

- `workspace_id: optional String` (header parameter)

  Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

### Returns

- `class DeletedFile`

  - `type: optional :file_deleted`

    Deleted object type.

    For file deletion, this is always `"file_deleted"`.

  - `id: String`

    ID of the deleted file.

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=ruby).

- `ClaudeCodeKeyCreatorNotMemberError` (HTTP status 400, error code `claude_code_key_creator_not_member`)

  The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

- `CMEKKeyDisabledError` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `CMEKKeyNetworkBlockedError` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `OrganizationOnHoldError` (HTTP status 400, error code `organization_on_hold`)

  Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

### Example

```ruby
require "anthropic"

anthropic = Anthropic::Client.new(api_key: "my-anthropic-api-key")

deleted_file = anthropic.files.delete("file_id")

puts(deleted_file)
```

#### Response (200)

```json
{
  "id": "file_011CNha8iCJcU1wXNR6q4V8w",
  "type": "file_deleted"
}
```

### Example (Claude Platform on AWS)

```ruby
require "anthropic"

anthropic = Anthropic::AWSClient.new

deleted_file = anthropic.files.delete("file_id")

puts(deleted_file)
```

### Example (Google Cloud, Anthropic managed)

```ruby
require "anthropic"

anthropic = Anthropic::GoogleCloudClient.new

deleted_file = anthropic.files.delete("file_id")

puts(deleted_file)
```

### Example (Microsoft Foundry)

```ruby
require "anthropic"

anthropic = Anthropic::FoundryClient.new

deleted_file = anthropic.files.delete("file_id")

puts(deleted_file)
```

## Domain types

### Deleted File

- `class DeletedFile`

  - `type: optional :file_deleted`

    Deleted object type.

    For file deletion, this is always `"file_deleted"`.

  - `id: String`

    ID of the deleted file.

### File Expired Error Details

- `class FileExpiredErrorDetails`

  - `error_code: :file_expired`

### File Metadata

- `class FileMetadata`

  - `type: :file`

    Object type.

    For files, this is always `"file"`.

  - `id: String`

    Unique object identifier.

    The format and length of IDs may change over time.

  - `created_at: Time`

    RFC 3339 datetime string representing when the file was created.

    format: date-time

  - `filename: String`

    Original filename of the uploaded file.

    minLength: 1, maxLength: 500

  - `mime_type: String`

    MIME type of the file.

    minLength: 1, maxLength: 255

  - `size_bytes: Integer`

    Size of the file in bytes.

    minimum: 0

  - `downloadable: optional bool`

    Whether the file can be downloaded.

  - `expires_at: optional Time | nil`

    RFC 3339 datetime string representing when the file will expire and become unavailable for download. Null if the file does not expire. For files uploaded with `expires_in_seconds`, this is the upload time plus that value.

    format: date-time

### File Not Downloadable Error Details

- `class FileNotDownloadableErrorDetails`

  - `error_code: :file_not_downloadable`

### Storage Quota Exceeded Error Details

- `class StorageQuotaExceededErrorDetails`

  - `error_code: :storage_quota_exceeded`

## Errors

### FileNotDownloadableError

HTTP status 400, error code `file_not_downloadable`

- `class FileNotDownloadableError < Anthropic::Errors::BadRequestError`

  The file has `downloadable: false`. Only files generated by a tool, such as the code execution tool, can be downloaded.

  - `error_code: :file_not_downloadable`

  - `details: FileNotDownloadableErrorDetails`

    - `error_code: :file_not_downloadable`

### StorageQuotaExceededError

HTTP status 400, error code `storage_quota_exceeded`

- `class StorageQuotaExceededError < Anthropic::Errors::BadRequestError`

  The organization's file storage quota is exhausted. Delete files to free up space, then retry the upload.

  - `error_code: :storage_quota_exceeded`

  - `details: StorageQuotaExceededErrorDetails`

    - `error_code: :storage_quota_exceeded`

### FileExpiredError

HTTP status 404, error code `file_expired`

- `class FileExpiredError < Anthropic::Errors::NotFoundError`

  The file's `expires_at` has passed, so its content is no longer available.

  - `error_code: :file_expired`

  - `details: FileExpiredErrorDetails`

    - `error_code: :file_expired`
