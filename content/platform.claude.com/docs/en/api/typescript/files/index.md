---
title: Files
url: https://platform.claude.com/docs/en/api/typescript/files
---

# Files

## Upload File

- Signature: `client.files.upload(params: FileUploadParams, options?: RequestOptions): FileMetadata`
- Endpoint: `POST /v1/files`

### Example request

```ts
import fs from "fs";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const fileMetadata = await client.files.upload({ file: fs.createReadStream("path/to/file") });

console.log(fileMetadata.id);
```

### Example request (Claude Platform on AWS)

```ts
import fs from "fs";
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const fileMetadata = await client.files.upload({ file: fs.createReadStream("path/to/file") });

console.log(fileMetadata.id);
```

### Example request (Google Cloud, Anthropic managed)

```ts
import fs from "fs";
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const fileMetadata = await client.files.upload({ file: fs.createReadStream("path/to/file") });

console.log(fileMetadata.id);
```

### Example request (Microsoft Foundry)

```ts
import fs from "fs";
import { AnthropicFoundry } from "@anthropic-ai/foundry-sdk";

const client = new AnthropicFoundry();

const fileMetadata = await client.files.upload({ file: fs.createReadStream("path/to/file") });

console.log(fileMetadata.id);
```

### Example response (200)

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

### Parameters

```ts
// This page declares each type one time, in the first method that uses it.

interface FileUploadParams {
  /** The file to upload. Only the final path component of the part's `filename` is kept; an absent or empty `filename` is replaced with `unnamed` plus the extension for the file's stored `mime_type`, when known. */
  file: Uploadable; // format: binary
  /** Seconds from upload until the file expires and its bytes become permanently unavailable. Must be between 3600 (one hour) and 7776000 (ninety days). */
  expires_in_seconds?: number; // minimum: 3600, maximum: 7776000
  /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`). Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
  workspace_id?: string; // header parameter
}
```

### Returns

```ts
interface FileMetadata {
  /** Object type. For files, this is always `"file"`. */
  type: "file";
  /** Unique object identifier. The format and length of IDs may change over time. */
  id: string;
  /** RFC 3339 datetime string representing when the file was created. */
  created_at: string; // format: date-time
  /** Original filename of the uploaded file. */
  filename: string; // minLength: 1, maxLength: 500
  /** MIME type of the file. */
  mime_type: string; // minLength: 1, maxLength: 255
  /** Size of the file in bytes. */
  size_bytes: number; // minimum: 0
  /** Whether the file can be downloaded. */
  downloadable?: boolean; // default: false
  /** RFC 3339 datetime string representing when the file will expire and become unavailable for download. Null if the file does not expire. For files uploaded with `expires_in_seconds`, this is the upload time plus that value. */
  expires_at?: string | null; // format: date-time
}
```

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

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

## List Files

- Signature: `client.files.list(params?: FileListParams, options?: RequestOptions): PageCursor<FileMetadata>`
- Endpoint: `GET /v1/files`

### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const fileMetadata of client.files.list()) {
  console.log(fileMetadata.id);
}
```

### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

// Automatically fetches more pages as needed.
for await (const fileMetadata of client.files.list()) {
  console.log(fileMetadata.id);
}
```

### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

// Automatically fetches more pages as needed.
for await (const fileMetadata of client.files.list()) {
  console.log(fileMetadata.id);
}
```

### Example request (Microsoft Foundry)

```ts
import { AnthropicFoundry } from "@anthropic-ai/foundry-sdk";

const client = new AnthropicFoundry();

// Automatically fetches more pages as needed.
for await (const fileMetadata of client.files.list()) {
  console.log(fileMetadata.id);
}
```

### Example response (200)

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

### Parameters

```ts
interface FileListParams {
  /** Restrict the result set to Files whose `id` is in this list. At most 100 entries (after de-duplication). Mutually exclusive with `page` and `limit`. When supplied, the response is always a single page (`next_page` is null). IDs that do not resolve to a visible File — including deleted Files — are silently omitted. */
  ids?: Array<string> | null; // query parameter
  /** Number of items to return per page. Defaults to `20`. Ranges from `1` to `1000`. */
  limit?: number; // query parameter, minimum: 1, maximum: 1000
  /** Opaque page cursor returned in a prior list response's `next_page`. Prefixed `page_`. */
  page?: string | null; // query parameter
  /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`). Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
  workspace_id?: string; // header parameter
}
```

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `ClaudeCodeKeyCreatorNotMemberError` (HTTP status 400, error code `claude_code_key_creator_not_member`)

  The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

- `CMEKKeyDisabledError` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `CMEKKeyNetworkBlockedError` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `OrganizationOnHoldError` (HTTP status 400, error code `organization_on_hold`)

  Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

## Download File

- Signature: `client.files.download(fileID: string, params?: FileDownloadParams, options?: RequestOptions): Response`
- Endpoint: `GET /v1/files/{file_id}/content`

### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const response = await client.files.download("file_id");

console.log(response);

const content = await response.blob();
console.log(content);
```

### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const response = await client.files.download("file_id");

console.log(response);

const content = await response.blob();
console.log(content);
```

### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const response = await client.files.download("file_id");

console.log(response);

const content = await response.blob();
console.log(content);
```

### Example request (Microsoft Foundry)

```ts
import { AnthropicFoundry } from "@anthropic-ai/foundry-sdk";

const client = new AnthropicFoundry();

const response = await client.files.download("file_id");

console.log(response);

const content = await response.blob();
console.log(content);
```

### Parameters

```ts
/** ID of the File. */
fileID: string; // path parameter

interface FileDownloadParams {
  /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`). Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
  workspace_id?: string; // header parameter
}
```

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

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

## Get File Metadata

- Signature: `client.files.retrieveMetadata(fileID: string, params?: FileRetrieveMetadataParams, options?: RequestOptions): FileMetadata`
- Endpoint: `GET /v1/files/{file_id}`

### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const fileMetadata = await client.files.retrieveMetadata("file_id");

console.log(fileMetadata.id);
```

### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const fileMetadata = await client.files.retrieveMetadata("file_id");

console.log(fileMetadata.id);
```

### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const fileMetadata = await client.files.retrieveMetadata("file_id");

console.log(fileMetadata.id);
```

### Example request (Microsoft Foundry)

```ts
import { AnthropicFoundry } from "@anthropic-ai/foundry-sdk";

const client = new AnthropicFoundry();

const fileMetadata = await client.files.retrieveMetadata("file_id");

console.log(fileMetadata.id);
```

### Example response (200)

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

### Parameters

```ts
/** ID of the File. */
fileID: string; // path parameter

interface FileRetrieveMetadataParams {
  /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`). Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
  workspace_id?: string; // header parameter
}
```

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `ClaudeCodeKeyCreatorNotMemberError` (HTTP status 400, error code `claude_code_key_creator_not_member`)

  The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

- `CMEKKeyDisabledError` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `CMEKKeyNetworkBlockedError` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `OrganizationOnHoldError` (HTTP status 400, error code `organization_on_hold`)

  Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

## Delete File

- Signature: `client.files.delete(fileID: string, params?: FileDeleteParams, options?: RequestOptions): DeletedFile`
- Endpoint: `DELETE /v1/files/{file_id}`

### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const deletedFile = await client.files.delete("file_id");

console.log(deletedFile.id);
```

### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const deletedFile = await client.files.delete("file_id");

console.log(deletedFile.id);
```

### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const deletedFile = await client.files.delete("file_id");

console.log(deletedFile.id);
```

### Example request (Microsoft Foundry)

```ts
import { AnthropicFoundry } from "@anthropic-ai/foundry-sdk";

const client = new AnthropicFoundry();

const deletedFile = await client.files.delete("file_id");

console.log(deletedFile.id);
```

### Example response (200)

```json
{
  "id": "file_011CNha8iCJcU1wXNR6q4V8w",
  "type": "file_deleted"
}
```

### Parameters

```ts
/** ID of the File. */
fileID: string; // path parameter

interface FileDeleteParams {
  /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`). Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
  workspace_id?: string; // header parameter
}
```

### Returns

```ts
interface DeletedFile {
  /** Deleted object type. For file deletion, this is always `"file_deleted"`. */
  type?: "file_deleted"; // default: file_deleted
  /** ID of the deleted file. */
  id: string;
}
```

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `ClaudeCodeKeyCreatorNotMemberError` (HTTP status 400, error code `claude_code_key_creator_not_member`)

  The API key belongs to the Claude Code workspace, and the user who created it is no longer a member of the organization or of that workspace.

- `CMEKKeyDisabledError` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `CMEKKeyNetworkBlockedError` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `OrganizationOnHoldError` (HTTP status 400, error code `organization_on_hold`)

  Anthropic has disabled the organization for trust and safety reasons. An organization disabled for any other reason, such as billing, does not get this code. `appeal_url`, when present, is where the organization can appeal.

## Errors

### FileNotDownloadableError

HTTP status 400, error code `file_not_downloadable`

- `class FileNotDownloadableError extends BadRequestError`

  The file has `downloadable: false`. Only files generated by a tool, such as the code execution tool, can be downloaded.

  - `errorCode: "file_not_downloadable"`

  - `details: FileNotDownloadableErrorDetails`

    - `error_code: "file_not_downloadable"`

### StorageQuotaExceededError

HTTP status 400, error code `storage_quota_exceeded`

- `class StorageQuotaExceededError extends BadRequestError`

  The organization's file storage quota is exhausted. Delete files to free up space, then retry the upload.

  - `errorCode: "storage_quota_exceeded"`

  - `details: StorageQuotaExceededErrorDetails`

    - `error_code: "storage_quota_exceeded"`

### FileExpiredError

HTTP status 404, error code `file_expired`

- `class FileExpiredError extends NotFoundError`

  The file's `expires_at` has passed, so its content is no longer available.

  - `errorCode: "file_expired"`

  - `details: FileExpiredErrorDetails`

    - `error_code: "file_expired"`

## Types

```ts
/** The file's `expires_at` has passed, so its content is no longer available. */
interface FileExpiredErrorDetails {
  error_code: "file_expired";
}

/** The file has `downloadable: false`. Only files generated by a tool, such as the code execution tool, can be downloaded. */
interface FileNotDownloadableErrorDetails {
  error_code: "file_not_downloadable";
}

/** The organization's file storage quota is exhausted. Delete files to free up space, then retry the upload. */
interface StorageQuotaExceededErrorDetails {
  error_code: "storage_quota_exceeded";
}
```
