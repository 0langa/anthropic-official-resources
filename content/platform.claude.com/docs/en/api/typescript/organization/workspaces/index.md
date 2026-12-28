---
title: Workspaces
url: https://platform.claude.com/docs/en/api/typescript/organization/workspaces
---

# Workspaces

## List Workspaces

- Signature: `client.organization.workspaces.list(query?: WorkspaceListParams, options?: RequestOptions): Page<Workspace>`
- Endpoint: `GET /v1/organizations/workspaces`

### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const workspace of client.organization.workspaces.list()) {
  console.log(workspace.id);
}
```

### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

// Automatically fetches more pages as needed.
for await (const workspace of client.organization.workspaces.list()) {
  console.log(workspace.id);
}
```

### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

// Automatically fetches more pages as needed.
for await (const workspace of client.organization.workspaces.list()) {
  console.log(workspace.id);
}
```

### Example response (200)

```json
{
  "data": [
    {
      "id": "wrkspc_01AbCdEfGhJkLmNpQrStUvWx",
      "archived_at": "2024-11-01T23:59:27.427722Z",
      "compartment_id": "f8a7b6c5-4d3e-4f1a-8b9c-0d1e2f3a4b5c",
      "created_at": "2024-10-30T23:58:27.427722Z",
      "data_residency": {
        "allowed_inference_geos": "unrestricted",
        "default_inference_geo": "global",
        "workspace_geo": "us"
      },
      "display_color": "#6C5BB9",
      "external_key_id": "ekey_01SDCCSbTxrXDpWc1phhtcfK",
      "name": "Workspace Name",
      "tags": {
        "env": "prod",
        "team": "platform"
      },
      "type": "workspace",
      "user_profile_id": "uprof_01SDCCSbTxrXDpWc1phhtcfK"
    }
  ],
  "first_id": "first_id",
  "has_more": true,
  "last_id": "last_id"
}
```

### Parameters

```ts
// This page declares each type one time, in the first method that uses it.

interface WorkspaceListParams {
  /** ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately after this object. */
  after_id?: string; // query parameter
  /** ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately before this object. */
  before_id?: string; // query parameter
  /** Only the Workspaces with these IDs, at most 100. `include_archived` and `include_default` still apply, and IDs of Workspaces the caller can't list are left out. */
  ids?: Array<string>; // query parameter
  /** Whether to include Workspaces that have been archived in the response */
  include_archived?: boolean; // query parameter
  /** Whether to include the organization's default Workspace in the response */
  include_default?: boolean; // query parameter
  /** Number of items to return per page. Defaults to `20`. Ranges from `1` to `1000`. */
  limit?: number; // query parameter, minimum: 1, maximum: 1000
  /** Only the Workspaces with one of these user profiles (`uprof_...`) attached. At most 10 IDs. `before_id` isn't accepted with this filter; page forward with `after_id`. */
  user_profile_ids?: Array<string>; // query parameter, maxItems: 10
}
```

### Returns

```ts
interface Workspace {
  /** Object type. For Workspaces, this is always `"workspace"`. */
  type: "workspace";
  /** ID of the Workspace. */
  id: string;
  /** RFC 3339 datetime string indicating when the Workspace was archived, or `null` if the Workspace is not archived. */
  archived_at: string | null; // format: date-time
  /** Identifier for this Workspace's encryption compartment. When you configure an AWS KMS customer-managed encryption key (CMEK) that isn't bound to a user profile, reference this value in your KMS key-policy condition so the key is scoped to this compartment. On GCP and Azure, Anthropic enforces the compartment binding automatically; you do not need to reference this value in your key configuration. See the CMEK integration guide for the required key configuration; unless your organization is on Claude Platform on AWS, it includes a separate value used during key validation. On Claude Platform on AWS there is no separate validation value: your organization's own key is validated against this Workspace's own value when it is attached, so if its key policy uses the compartment condition, add this value to it before attaching the key. */
  compartment_id: string;
  /** RFC 3339 datetime string indicating when the Workspace was created. */
  created_at: string; // format: date-time
  /** Data residency configuration. */
  data_residency: DataResidency;
  /** Hex color code representing the Workspace in the Anthropic Console. */
  display_color: string;
  /** ID of the customer-managed encryption key (CMEK) configuration to use for this Workspace. Setting this field requires CMEK to be enabled for your organization. When set, data stored for this Workspace is encrypted with the referenced key. Create key configurations with the External Keys API. On Claude Platform on AWS the value for an AWS KMS key is the key's ARN, and your organization's own key must be a single-Region key in the same Region as the Workspace. If that key is outside the Workspace's AWS account, it can be attached only by updating an active Workspace. On that platform the key is validated against this Workspace when it is attached, so a key-policy problem is reported as an error on this request. This field is write-once: once a key is attached to a Workspace it cannot be detached or replaced. To rotate key material, rotate the underlying key on your cloud KMS; the `external_key_id` stays the same. */
  external_key_id: string | null;
  /** Name of the Workspace. */
  name: string;
  /** User-defined tags as string key-value pairs. Keys may not begin with `anthropic`. */
  tags: Record<string, string>;
  /** ID of the user profile attached to the Workspace, or null if it has none. Every inference request through a Workspace that has a user profile must name that profile. */
  user_profile_id: string | null;
}
```

### Types

```ts
interface DataResidency {
  /** Permitted inference geo values. 'unrestricted' means all geos are allowed. */
  allowed_inference_geos: Array<AllowedInferenceGeo> | "unrestricted";
  /** Default inference geo applied when requests omit the parameter. */
  default_inference_geo: "global" | "us";
  /** Geographic region for workspace data storage. Immutable after creation. */
  workspace_geo: "us";
}

type AllowedInferenceGeo = "global" | "us";
```

## Create Workspace

- Signature: `client.organization.workspaces.create(body: WorkspaceCreateParams, options?: RequestOptions): Workspace`
- Endpoint: `POST /v1/organizations/workspaces`

### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const workspace = await client.organization.workspaces.create({ name: "Workspace Name" });

console.log(workspace.id);
```

### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const workspace = await client.organization.workspaces.create({ name: "Workspace Name" });

console.log(workspace.id);
```

### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const workspace = await client.organization.workspaces.create({ name: "Workspace Name" });

console.log(workspace.id);
```

### Example response (200)

```json
{
  "id": "wrkspc_01AbCdEfGhJkLmNpQrStUvWx",
  "archived_at": "2024-11-01T23:59:27.427722Z",
  "compartment_id": "f8a7b6c5-4d3e-4f1a-8b9c-0d1e2f3a4b5c",
  "created_at": "2024-10-30T23:58:27.427722Z",
  "data_residency": {
    "allowed_inference_geos": "unrestricted",
    "default_inference_geo": "global",
    "workspace_geo": "us"
  },
  "display_color": "#6C5BB9",
  "external_key_id": "ekey_01SDCCSbTxrXDpWc1phhtcfK",
  "name": "Workspace Name",
  "tags": {
    "env": "prod",
    "team": "platform"
  },
  "type": "workspace",
  "user_profile_id": "uprof_01SDCCSbTxrXDpWc1phhtcfK"
}
```

### Parameters

```ts
interface WorkspaceCreateParams {
  /** Name of the Workspace. */
  name: string; // minLength: 1, maxLength: 255
  /** Data residency configuration for the workspace. If omitted, defaults to `workspace_geo: "us"`, `allowed_inference_geos: "unrestricted"`, and `default_inference_geo: "global"`. */
  data_residency?: DataResidencyCreateConfig | null;
  /** Hex color code representing the Workspace in the Anthropic Console. */
  display_color?: string | null; // maxLength: 7, pattern: ^#[0-9A-Fa-f]{6}$
  /** ID of the customer-managed encryption key (CMEK) configuration to use for this Workspace. Setting this field requires CMEK to be enabled for your organization. When set, data stored for this Workspace is encrypted with the referenced key. Create key configurations with the External Keys API. On Claude Platform on AWS the value for an AWS KMS key is the key's ARN, and your organization's own key must be a single-Region key in the same Region as the Workspace. If that key is outside the Workspace's AWS account, it can be attached only by updating an active Workspace. On that platform the key is validated against this Workspace when it is attached, so a key-policy problem is reported as an error on this request. This field is write-once: once a key is attached to a Workspace it cannot be detached or replaced. To rotate key material, rotate the underlying key on your cloud KMS; the `external_key_id` stays the same. */
  external_key_id?: string | null;
  /** User-defined tags as string key-value pairs. Keys may not begin with `anthropic`. */
  tags?: Record<string, string> | null;
  /** ID of a user profile to attach to the Workspace. Every inference request through the Workspace must then name this user profile; the API rejects a request that names none or a different one. The user profile can't be replaced or removed later, and it can't be deleted until every Workspace that has it is archived. */
  user_profile_id?: string | null;
}
```

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `AccessTransparencyRequiredError` (HTTP status 400, error code `access_transparency_required`)

  The request needs Access Transparency, which is off, and can't turn it on. The error's `message` says what to do next.

- `ExternalKeyValidationFailedError` (HTTP status 400, error code `external_key_validation_failed`)

  The External Key failed Anthropic's validation, so the request was refused. The message gives the reason, if there is one.

- `ExternalKeyValidationTimedOutError` (HTTP status 400, error code `external_key_validation_timed_out`)

  Anthropic's validation of the External Key did not finish in time, so the request was refused. Wait a moment, then send the request again.

- `KeyProfileMismatchError` (HTTP status 400, error code `key_profile_mismatch`)

  After this request, the External Key and the Workspace would not have the same user profile. A key and its Workspace must have the same user profile, or both have none.

- `UserProfileNotFoundError` (HTTP status 400, error code `user_profile_not_found`)

  The request depends on a user profile that does not exist in the organization or is no longer active. The request either names this user profile by ID, or names a resource, such as an External Key, that is bound to it.

- `WorkspacePolicyViolationError` (HTTP status 400, error code `workspace_policy_violation`)

  The request breaks the organization's Workspace Policy. The message says which rule it broke; an organization admin can see and change the policy in the Console.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

- `ExternalKeyChangedError` (HTTP status 409, error code `external_key_changed`)

  The external key changed while the request was validating it. Send the request again.

- `WorkspaceCreatedIncompleteError` (HTTP status 503, error code `workspace_created_incomplete`)

  The Workspace was created, but some of what the request asked for did not take effect, or may not have. Don't send the create again. The error's `message` says what to do with the Workspace at `workspace_id`.

### Types

```ts
interface DataResidencyCreateConfig {
  /** Permitted inference geo values. Defaults to 'unrestricted' if omitted, which allows all geos. Use the string 'unrestricted' to allow all geos, or a list of specific geos. */
  allowed_inference_geos?: Array<AllowedInferenceGeo> | "unrestricted" | null;
  /** Default inference geo applied when requests omit the parameter. Defaults to 'global' if omitted. Must be a member of `allowed_inference_geos` unless `allowed_inference_geos` is `"unrestricted"`. */
  default_inference_geo?: "global" | "us" | null;
  /** Geographic region for workspace data storage. Immutable after creation. Defaults to 'us' if omitted. */
  workspace_geo?: "us" | null;
}
```

## Get Workspace

- Signature: `client.organization.workspaces.retrieve(workspaceID: string, options?: RequestOptions): Workspace`
- Endpoint: `GET /v1/organizations/workspaces/{workspace_id}`

### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const workspace = await client.organization.workspaces.retrieve("workspace_id");

console.log(workspace.id);
```

### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const workspace = await client.organization.workspaces.retrieve("workspace_id");

console.log(workspace.id);
```

### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const workspace = await client.organization.workspaces.retrieve("workspace_id");

console.log(workspace.id);
```

### Example response (200)

```json
{
  "id": "wrkspc_01AbCdEfGhJkLmNpQrStUvWx",
  "archived_at": "2024-11-01T23:59:27.427722Z",
  "compartment_id": "f8a7b6c5-4d3e-4f1a-8b9c-0d1e2f3a4b5c",
  "created_at": "2024-10-30T23:58:27.427722Z",
  "data_residency": {
    "allowed_inference_geos": "unrestricted",
    "default_inference_geo": "global",
    "workspace_geo": "us"
  },
  "display_color": "#6C5BB9",
  "external_key_id": "ekey_01SDCCSbTxrXDpWc1phhtcfK",
  "name": "Workspace Name",
  "tags": {
    "env": "prod",
    "team": "platform"
  },
  "type": "workspace",
  "user_profile_id": "uprof_01SDCCSbTxrXDpWc1phhtcfK"
}
```

### Parameters

```ts
/** ID of the Workspace. */
workspaceID: string; // path parameter
```

## Update Workspace

- Signature: `client.organization.workspaces.update(workspaceID: string, body: WorkspaceUpdateParams, options?: RequestOptions): Workspace`
- Endpoint: `POST /v1/organizations/workspaces/{workspace_id}`

### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const workspace = await client.organization.workspaces.update("workspace_id", {});

console.log(workspace.id);
```

### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const workspace = await client.organization.workspaces.update("workspace_id", {});

console.log(workspace.id);
```

### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const workspace = await client.organization.workspaces.update("workspace_id", {});

console.log(workspace.id);
```

### Example response (200)

```json
{
  "id": "wrkspc_01AbCdEfGhJkLmNpQrStUvWx",
  "archived_at": "2024-11-01T23:59:27.427722Z",
  "compartment_id": "f8a7b6c5-4d3e-4f1a-8b9c-0d1e2f3a4b5c",
  "created_at": "2024-10-30T23:58:27.427722Z",
  "data_residency": {
    "allowed_inference_geos": "unrestricted",
    "default_inference_geo": "global",
    "workspace_geo": "us"
  },
  "display_color": "#6C5BB9",
  "external_key_id": "ekey_01SDCCSbTxrXDpWc1phhtcfK",
  "name": "Workspace Name",
  "tags": {
    "env": "prod",
    "team": "platform"
  },
  "type": "workspace",
  "user_profile_id": "uprof_01SDCCSbTxrXDpWc1phhtcfK"
}
```

### Parameters

```ts
workspaceID: string; // path parameter

interface WorkspaceUpdateParams {
  /** Data residency configuration for the workspace. */
  data_residency?: DataResidencyUpdateConfig | null;
  /** Hex color code representing the Workspace in the Anthropic Console. */
  display_color?: string; // maxLength: 7, pattern: ^#[0-9A-Fa-f]{6}$
  /** ID of the customer-managed encryption key (CMEK) configuration to use for this Workspace. Setting this field requires CMEK to be enabled for your organization. When set, data stored for this Workspace is encrypted with the referenced key. Create key configurations with the External Keys API. On Claude Platform on AWS the value for an AWS KMS key is the key's ARN, and your organization's own key must be a single-Region key in the same Region as the Workspace. If that key is outside the Workspace's AWS account, it can be attached only by updating an active Workspace. On that platform the key is validated against this Workspace when it is attached, so a key-policy problem is reported as an error on this request. This field is write-once: once a key is attached to a Workspace it cannot be detached or replaced. To rotate key material, rotate the underlying key on your cloud KMS; the `external_key_id` stays the same. */
  external_key_id?: string;
  /** Name of the Workspace. */
  name?: string; // minLength: 1, maxLength: 255
  /** User-defined tags as string key-value pairs. Keys may not begin with `anthropic`. */
  tags?: Record<string, string | null> | null;
  /** ID of a user profile to attach to the Workspace. Every inference request through the Workspace must then name this user profile; the API rejects a request that names none or a different one. Once set, it can't be replaced or removed (sending the same ID again changes nothing), and the user profile can't be deleted until every Workspace that has it is archived. It can't be set on a Workspace whose External Key isn't bound to this user profile. The default Workspace can't have a user profile. */
  user_profile_id?: string;
}
```

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `AccessTransparencyRequiredError` (HTTP status 400, error code `access_transparency_required`)

  The request needs Access Transparency, which is off, and can't turn it on. The error's `message` says what to do next.

- `BAAConfirmationRequiredError` (HTTP status 400, error code `baa_confirmation_required`)

  The organization has a Business Associate Agreement (BAA), which does not cover Enterprise Frontier Safeguards, so the request changed nothing. Make the change in the Claude Console and confirm that no protected health information (PHI) will be sent to the Workspace.

- `ExternalKeyValidationFailedError` (HTTP status 400, error code `external_key_validation_failed`)

  The External Key failed Anthropic's validation, so the request was refused. The message gives the reason, if there is one.

- `ExternalKeyValidationTimedOutError` (HTTP status 400, error code `external_key_validation_timed_out`)

  Anthropic's validation of the External Key did not finish in time, so the request was refused. Wait a moment, then send the request again.

- `KeyProfileMismatchError` (HTTP status 400, error code `key_profile_mismatch`)

  After this request, the External Key and the Workspace would not have the same user profile. A key and its Workspace must have the same user profile, or both have none.

- `StorageProfileMismatchError` (HTTP status 400, error code `storage_profile_mismatch`)

  The Workspace's storage and its user profile don't match: the Workspace and its storage must have the same user profile, or both have none.

- `UserProfileClearedError` (HTTP status 400, error code `user_profile_cleared`)

  An earlier delete of a user profile removed it from the Workspace, and a user profile can't be attached to that Workspace again. Create a new Workspace for the user profile.

- `UserProfileNotFoundError` (HTTP status 400, error code `user_profile_not_found`)

  The request depends on a user profile that does not exist in the organization or is no longer active. The request either names this user profile by ID, or names a resource, such as an External Key, that is bound to it.

- `WorkspacePolicyViolationError` (HTTP status 400, error code `workspace_policy_violation`)

  The request breaks the organization's Workspace Policy. The message says which rule it broke; an organization admin can see and change the policy in the Console.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

- `ExternalKeyChangedError` (HTTP status 409, error code `external_key_changed`)

  The external key changed while the request was validating it. Send the request again.

- `ChangeOutcomeUnknownError` (HTTP status 503, error code `change_outcome_unknown`)

  Some of the request's changes may have been saved and others not. Send the same request again to finish it; changes already saved aren't repeated.

### Types

```ts
interface DataResidencyUpdateConfig {
  /** Permitted inference geo values. Use 'unrestricted' to allow all geos, or a list of specific geos. */
  allowed_inference_geos?: Array<AllowedInferenceGeo> | "unrestricted" | null;
  /** Default inference geo applied when requests omit the parameter. Must be a member of `allowed_inference_geos` unless `allowed_inference_geos` is `"unrestricted"`. */
  default_inference_geo?: "global" | "us" | null;
}
```

## Archive Workspace

- Signature: `client.organization.workspaces.archive(workspaceID: string, options?: RequestOptions): Workspace`
- Endpoint: `POST /v1/organizations/workspaces/{workspace_id}/archive`

### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const workspace = await client.organization.workspaces.archive("workspace_id");

console.log(workspace.id);
```

### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const workspace = await client.organization.workspaces.archive("workspace_id");

console.log(workspace.id);
```

### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const workspace = await client.organization.workspaces.archive("workspace_id");

console.log(workspace.id);
```

### Example response (200)

```json
{
  "id": "wrkspc_01AbCdEfGhJkLmNpQrStUvWx",
  "archived_at": "2024-11-01T23:59:27.427722Z",
  "compartment_id": "f8a7b6c5-4d3e-4f1a-8b9c-0d1e2f3a4b5c",
  "created_at": "2024-10-30T23:58:27.427722Z",
  "data_residency": {
    "allowed_inference_geos": "unrestricted",
    "default_inference_geo": "global",
    "workspace_geo": "us"
  },
  "display_color": "#6C5BB9",
  "external_key_id": "ekey_01SDCCSbTxrXDpWc1phhtcfK",
  "name": "Workspace Name",
  "tags": {
    "env": "prod",
    "team": "platform"
  },
  "type": "workspace",
  "user_profile_id": "uprof_01SDCCSbTxrXDpWc1phhtcfK"
}
```

### Parameters

```ts
workspaceID: string; // path parameter
```

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

- `StorageAttachedDuringArchiveError` (HTTP status 409, error code `storage_attached_during_archive`)

  The Workspace was archived, but External Storage was attached to it during the archive and is still attached. To detach it, archive the Workspace again as a caller with the `data-controls:external-storage:attach` permission.

## Errors

### BAAConfirmationRequiredError

HTTP status 400, error code `baa_confirmation_required`

- `class BAAConfirmationRequiredError extends BadRequestError`

  The organization has a Business Associate Agreement (BAA), which does not cover Enterprise Frontier Safeguards, so the request changed nothing. Make the change in the Claude Console and confirm that no protected health information (PHI) will be sent to the Workspace.

  - `errorCode: "baa_confirmation_required"`

  - `details: BAAConfirmationRequiredErrorDetails`

    - `error_code: "baa_confirmation_required"`

### KeyProfileMismatchError

HTTP status 400, error code `key_profile_mismatch`

- `class KeyProfileMismatchError extends BadRequestError`

  After this request, the External Key and the Workspace would not have the same user profile. A key and its Workspace must have the same user profile, or both have none.

  - `errorCode: "key_profile_mismatch"`

  - `details: KeyProfileMismatchErrorDetails`

    - `error_code: "key_profile_mismatch"`

### StorageProfileMismatchError

HTTP status 400, error code `storage_profile_mismatch`

- `class StorageProfileMismatchError extends BadRequestError`

  The Workspace's storage and its user profile don't match: the Workspace and its storage must have the same user profile, or both have none.

  - `errorCode: "storage_profile_mismatch"`

  - `details: StorageProfileMismatchErrorDetails`

    - `error_code: "storage_profile_mismatch"`

    - `field: string`

      The storage setting that doesn't match the Workspace's user profile.

### UserProfileClearedError

HTTP status 400, error code `user_profile_cleared`

- `class UserProfileClearedError extends BadRequestError`

  An earlier delete of a user profile removed it from the Workspace, and a user profile can't be attached to that Workspace again. Create a new Workspace for the user profile.

  - `errorCode: "user_profile_cleared"`

  - `details: UserProfileClearedErrorDetails`

    - `error_code: "user_profile_cleared"`

### WorkspaceMemberLimitExceededError

HTTP status 400, error code `workspace_member_limit_exceeded`

- `class WorkspaceMemberLimitExceededError extends BadRequestError`

  The workspace has reached the member limit that Anthropic set for it.

  - `errorCode: "workspace_member_limit_exceeded"`

  - `details: WorkspaceMemberLimitExceededErrorDetails`

    - `error_code: "workspace_member_limit_exceeded"`

### WorkspacePolicyViolationError

HTTP status 400, error code `workspace_policy_violation`

- `class WorkspacePolicyViolationError extends BadRequestError`

  The request breaks the organization's Workspace Policy. The message says which rule it broke; an organization admin can see and change the policy in the Console.

  - `errorCode: "workspace_policy_violation"`

  - `details: WorkspacePolicyViolationErrorDetails`

    - `error_code: "workspace_policy_violation"`

    - `field: WorkspacePolicyField`

      The request field the broken rule applies to. Other values may be returned.

### StorageAttachedDuringArchiveError

HTTP status 409, error code `storage_attached_during_archive`

- `class StorageAttachedDuringArchiveError extends ConflictError`

  The Workspace was archived, but External Storage was attached to it during the archive and is still attached. To detach it, archive the Workspace again as a caller with the `data-controls:external-storage:attach` permission.

  - `errorCode: "storage_attached_during_archive"`

  - `details: StorageAttachedDuringArchiveErrorDetails`

    - `error_code: "storage_attached_during_archive"`

### WorkspaceCreatedIncompleteError

HTTP status 503, error code `workspace_created_incomplete`

- `class WorkspaceCreatedIncompleteError extends ServiceUnavailableError`

  The Workspace was created, but some of what the request asked for did not take effect, or may not have. Don't send the create again. The error's `message` says what to do with the Workspace at `workspace_id`.

  - `errorCode: "workspace_created_incomplete"`

  - `details: WorkspaceCreatedIncompleteErrorDetails`

    - `error_code: "workspace_created_incomplete"`

    - `workspace_id: string`

      ID of the Workspace the request created.

## Workspaces › Rate Limits

### List Workspace Rate Limits

- Signature: `client.organization.workspaces.rateLimits.list(workspaceID: string, query?: RateLimitListParams, options?: RequestOptions): PageCursor<WorkspaceRateLimit>`
- Endpoint: `GET /v1/organizations/workspaces/{workspace_id}/rate_limits`

List a workspace's rate limits.

By default, returns only the groups and limiter types that have a
workspace-level override. With `include_inherited=true`, returns every
group with organization-level limits the workspace can see, listing for
each the values it inherits from the organization as well as its own
overrides. Each value's `source` says which it is.

When `limit` is omitted, every matching entry is returned in a single
page; when `limit` truncates the result, follow `next_page` to fetch
the remaining entries.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const workspaceRateLimit of client.organization.workspaces.rateLimits.list(
  "workspace_id"
)) {
  console.log(workspaceRateLimit.rate_limit_id);
}
```

#### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

// Automatically fetches more pages as needed.
for await (const workspaceRateLimit of client.organization.workspaces.rateLimits.list(
  "workspace_id"
)) {
  console.log(workspaceRateLimit.rate_limit_id);
}
```

#### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

// Automatically fetches more pages as needed.
for await (const workspaceRateLimit of client.organization.workspaces.rateLimits.list(
  "workspace_id"
)) {
  console.log(workspaceRateLimit.rate_limit_id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "group": {
        "id": "id",
        "display_name": "display_name",
        "type": "model_group"
      },
      "limits": [
        {
          "org_limit": 0,
          "source": {
            "type": "workspace"
          },
          "type": "type",
          "value": 0
        }
      ],
      "models": [
        "string"
      ],
      "rate_limit_id": "rate_limit_id",
      "type": "workspace_rate_limit",
      "workspace_id": "workspace_id"
    }
  ],
  "next_page": "next_page"
}
```

#### Parameters

```ts
/** The ID of the workspace. */
workspaceID: string; // path parameter

interface RateLimitListParams {
  /** Filter by group type. */
  group_type?: "batch" | "files" | "model_group" | "skills" | "token_count" | "web_search" | null; // query parameter
  /** Also list the limiter values the workspace inherits from the organization, including groups with no workspace-level override. */
  include_inherited?: boolean; // query parameter
  /** Maximum number of items to return per page. Ranges from `1` to `1000`. When omitted, every remaining entry is returned in a single page and `next_page` is `null`. */
  limit?: number | null; // query parameter, minimum: 1, maximum: 1000
  /** Opaque cursor from a previous response's `next_page`. */
  page?: string | null; // query parameter
}
```

#### Returns

```ts
interface WorkspaceRateLimit {
  /** Object type. Always `workspace_rate_limit` for workspace rate-limit entries. */
  type: "workspace_rate_limit";
  /** The rate-limit group this entry's limits apply to. */
  group: OrganizationRateLimitModelGroup | OrganizationRateLimitBatchGroup | OrganizationRateLimitTokenCountGroup | OrganizationRateLimitFilesGroup | OrganizationRateLimitSkillsGroup | OrganizationRateLimitWebSearchGroup;
  /** The workspace's limiter values for this group. By default only the limiter types with a workspace-level override are listed. With `include_inherited` set to `true`, the limiter types the workspace inherits from the organization are listed too, each marked by `source`. */
  limits: Array<WorkspaceRateLimitValue>;
  /** Model names this entry's limits apply to, including aliases. `null` when `group.type` is not `"model_group"`. The list covers the models this workspace has access to, so it can differ between workspaces. */
  models: Array<string> | null;
  /** The `id` of the organization's RateLimit entry this entry applies to. */
  rate_limit_id: string;
  /** ID of the Workspace this entry applies to. */
  workspace_id: string;
}
```

#### Types

```ts
interface OrganizationRateLimitModelGroup {
  /** Always `model_group`: a family of models. */
  type: "model_group";
  /** Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization. */
  id: string;
  /** Human-readable name of the model group (for example, `Claude Sonnet 4.x`). For display only; it may change. */
  display_name: string;
}

interface OrganizationRateLimitBatchGroup {
  /** Always `batch`: the Message Batches API. */
  type: "batch";
  /** Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization. */
  id: string;
}

interface OrganizationRateLimitTokenCountGroup {
  /** Always `token_count`: the Token Count API. */
  type: "token_count";
  /** Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization. */
  id: string;
}

interface OrganizationRateLimitFilesGroup {
  /** Always `files`: the Files API. */
  type: "files";
  /** Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization. */
  id: string;
}

interface OrganizationRateLimitSkillsGroup {
  /** Always `skills`: the Skills API. */
  type: "skills";
  /** Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization. */
  id: string;
}

interface OrganizationRateLimitWebSearchGroup {
  /** Always `web_search`: the Messages API web search tool. */
  type: "web_search";
  /** Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization. */
  id: string;
}

interface WorkspaceRateLimitValue {
  /** The limiter type (for example, `requests_per_minute` or `input_tokens_per_minute_cache_aware`). */
  type: string;
  /** The organization-level value for the same limiter type, for reference. `null` when the organization has no limit configured for this limiter type. */
  org_limit: number | null;
  /** Where `value` comes from. `organization` values are listed only when `include_inherited` is `true`, and then `value` equals `org_limit`. */
  source: WorkspaceRateLimitWorkspaceSource | WorkspaceRateLimitOrganizationSource;
  /** The workspace's value for this limiter type: the workspace-level override when `source.type` is `workspace`, otherwise the organization's value. */
  value: number;
}

interface WorkspaceRateLimitWorkspaceSource {
  /** Always `workspace`: a workspace-level override is stored. */
  type: "workspace";
}

interface WorkspaceRateLimitOrganizationSource {
  /** Always `organization`: no workspace-level override is stored, so the organization's value applies. */
  type: "organization";
}
```

### Set Workspace Rate Limits

- Signature: `client.organization.workspaces.rateLimits.update(rateLimitID: string, params: RateLimitUpdateParams, options?: RequestOptions): WorkspaceRateLimit`
- Endpoint: `POST /v1/organizations/workspaces/{workspace_id}/rate_limits/{rate_limit_id}`

Set or clear rate-limit overrides for one rate-limit group in a workspace.

Only the limiter types named in `limits` change: an integer `value` sets
that type's override and `null` clears it. Types not named keep their
current value. A value above the organization's own limit is stored, but
the organization limit still applies, so the lower of the two is
enforced.

Returns the targeted group's entry with this request applied, in the shape
`GET /v1/organizations/workspaces/{workspace_id}/rate_limits` returns.
Changes take effect within about an hour.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const workspaceRateLimit = await client.organization.workspaces.rateLimits.update(
  "rate_limit_id",
  { workspace_id: "workspace_id", limits: [{ type: "fast_itpmca", value: 0 }] }
);

console.log(workspaceRateLimit.rate_limit_id);
```

#### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const workspaceRateLimit = await client.organization.workspaces.rateLimits.update(
  "rate_limit_id",
  { workspace_id: "workspace_id", limits: [{ type: "fast_itpmca", value: 0 }] }
);

console.log(workspaceRateLimit.rate_limit_id);
```

#### Example response (200)

```json
{
  "group": {
    "id": "id",
    "display_name": "display_name",
    "type": "model_group"
  },
  "limits": [
    {
      "org_limit": 0,
      "source": {
        "type": "workspace"
      },
      "type": "type",
      "value": 0
    }
  ],
  "models": [
    "string"
  ],
  "rate_limit_id": "rate_limit_id",
  "type": "workspace_rate_limit",
  "workspace_id": "workspace_id"
}
```

#### Parameters

```ts
/** The `id` of the organization's rate-limit entry to set overrides for. */
rateLimitID: string; // path parameter

interface RateLimitUpdateParams {
  /** The ID of the workspace. */
  workspace_id: string; // path parameter
  /** Limits to set or clear. Unspecified limit types are unchanged. */
  limits: Array<WorkspaceRateLimitUpdateValue>; // minItems: 1, maxItems: 16
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Types

```ts
interface WorkspaceRateLimitUpdateValue {
  /** Rate limiter type. `input_tokens_per_minute` counts every input token, cache reads included. `input_tokens_per_minute_cache_aware` does not count cache reads, and on current models the organization's input-token limit usually has this type. A workspace limit of either type applies alongside the organization's limit, not in place of it. Because cache reads count toward an `input_tokens_per_minute` limit, it can reject requests that read mostly from the cache while the organization's limit still has room. */
  type: WorkspaceRateLimitType;
  /** New limit value. Set to null to clear the workspace override and fall back to the organization limit. */
  value: number | null; // minimum: 0, maximum: 9007199254740991
}

type WorkspaceRateLimitType = "fast_itpmca" | "fast_otpm" | "input_tokens_per_minute" | "input_tokens_per_minute_cache_aware" | "output_tokens_per_minute" | "requests_per_minute" | "tokens_per_day" | "tokens_per_minute" | "tool_uses_per_second";
```

## Workspaces › Members

### List Workspace Members

- Signature: `client.organization.workspaces.members.list(workspaceID: string, query?: MemberListParams, options?: RequestOptions): Page<WorkspaceMember>`
- Endpoint: `GET /v1/organizations/workspaces/{workspace_id}/members`

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const workspaceMember of client.organization.workspaces.members.list(
  "workspace_id"
)) {
  console.log(workspaceMember.user_id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "type": "workspace_member",
      "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
      "workspace_id": "wrkspc_01AbCdEfGhJkLmNpQrStUvWx",
      "workspace_role": "workspace_admin"
    }
  ],
  "first_id": "first_id",
  "has_more": true,
  "last_id": "last_id"
}
```

#### Parameters

```ts
/** ID of the Workspace. */
workspaceID: string; // path parameter

interface MemberListParams {
  /** ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately after this object. */
  after_id?: string; // query parameter
  /** ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately before this object. */
  before_id?: string; // query parameter
  /** Number of items to return per page. Defaults to `20`. Ranges from `1` to `1000`. */
  limit?: number; // query parameter, minimum: 1, maximum: 1000
}
```

#### Returns

```ts
interface WorkspaceMember {
  /** Object type. For Workspace Members, this is always `"workspace_member"`. */
  type: "workspace_member";
  /** ID of the User. */
  user_id: string;
  /** ID of the Workspace. */
  workspace_id: string;
  /** Role of the Workspace Member. */
  workspace_role: WorkspaceRole;
}
```

#### Types

```ts
type WorkspaceRole = "workspace_admin" | "workspace_billing" | "workspace_developer" | "workspace_restricted_developer" | "workspace_user";
```

### Create Workspace Member

- Signature: `client.organization.workspaces.members.add(workspaceID: string, body: MemberAddParams, options?: RequestOptions): WorkspaceMember`
- Endpoint: `POST /v1/organizations/workspaces/{workspace_id}/members`

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const workspaceMember = await client.organization.workspaces.members.add("workspace_id", {
  user_id: "user_01WxYzAbCdEfGhJkMnPqRsTu",
  workspace_role: "workspace_admin"
});

console.log(workspaceMember.user_id);
```

#### Example response (200)

```json
{
  "type": "workspace_member",
  "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
  "workspace_id": "wrkspc_01AbCdEfGhJkLmNpQrStUvWx",
  "workspace_role": "workspace_admin"
}
```

#### Parameters

```ts
/** ID of the Workspace. */
workspaceID: string; // path parameter

interface MemberAddParams {
  /** ID of the User. */
  user_id: string;
  /** Role of the new Workspace Member. Cannot be `workspace_billing`. */
  workspace_role: NoBillingWorkspaceRole;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `WorkspaceMemberLimitExceededError` (HTTP status 400, error code `workspace_member_limit_exceeded`)

  The workspace has reached the member limit that Anthropic set for it.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Types

```ts
type NoBillingWorkspaceRole = "workspace_admin" | "workspace_developer" | "workspace_restricted_developer" | "workspace_user";
```

### Get Workspace Member

- Signature: `client.organization.workspaces.members.retrieve(userID: string, params: MemberRetrieveParams, options?: RequestOptions): WorkspaceMember`
- Endpoint: `GET /v1/organizations/workspaces/{workspace_id}/members/{user_id}`

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const workspaceMember = await client.organization.workspaces.members.retrieve("user_id", {
  workspace_id: "workspace_id"
});

console.log(workspaceMember.user_id);
```

#### Example response (200)

```json
{
  "type": "workspace_member",
  "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
  "workspace_id": "wrkspc_01AbCdEfGhJkLmNpQrStUvWx",
  "workspace_role": "workspace_admin"
}
```

#### Parameters

```ts
/** ID of the User. */
userID: string; // path parameter

interface MemberRetrieveParams {
  /** ID of the Workspace. */
  workspace_id: string; // path parameter
}
```

### Update Workspace Member

- Signature: `client.organization.workspaces.members.update(userID: string, params: MemberUpdateParams, options?: RequestOptions): WorkspaceMember`
- Endpoint: `POST /v1/organizations/workspaces/{workspace_id}/members/{user_id}`

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const workspaceMember = await client.organization.workspaces.members.update("user_id", {
  workspace_id: "workspace_id",
  workspace_role: "workspace_admin"
});

console.log(workspaceMember.user_id);
```

#### Example response (200)

```json
{
  "type": "workspace_member",
  "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
  "workspace_id": "wrkspc_01AbCdEfGhJkLmNpQrStUvWx",
  "workspace_role": "workspace_admin"
}
```

#### Parameters

```ts
/** ID of the User. */
userID: string; // path parameter

interface MemberUpdateParams {
  /** ID of the Workspace. */
  workspace_id: string; // path parameter
  /** New workspace role for the User. */
  workspace_role: WorkspaceRole;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `WorkspaceMemberLimitExceededError` (HTTP status 400, error code `workspace_member_limit_exceeded`)

  The workspace has reached the member limit that Anthropic set for it.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### Delete Workspace Member

- Signature: `client.organization.workspaces.members.remove(userID: string, params: MemberRemoveParams, options?: RequestOptions): MemberRemoveResponse`
- Endpoint: `DELETE /v1/organizations/workspaces/{workspace_id}/members/{user_id}`

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const member = await client.organization.workspaces.members.remove("user_id", {
  workspace_id: "workspace_id"
});

console.log(member.user_id);
```

#### Example response (200)

```json
{
  "type": "workspace_member_deleted",
  "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
  "workspace_id": "wrkspc_01AbCdEfGhJkLmNpQrStUvWx"
}
```

#### Parameters

```ts
/** ID of the User. */
userID: string; // path parameter

interface MemberRemoveParams {
  /** ID of the Workspace. */
  workspace_id: string; // path parameter
}
```

#### Returns

```ts
interface MemberRemoveResponse {
  /** Deleted object type. For Workspace Members, this is always `"workspace_member_deleted"`. */
  type: "workspace_member_deleted";
  /** ID of the User. */
  user_id: string;
  /** ID of the Workspace. */
  workspace_id: string;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

## Workspaces › Service Accounts

### List Service Account Workspace Members

- Signature: `client.organization.workspaces.serviceAccounts.list(workspaceID: string, query?: ServiceAccountListParams, options?: RequestOptions): PageCursor<ServiceAccountWorkspaceMember>`
- Endpoint: `GET /v1/organizations/workspaces/{workspace_id}/service_accounts`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

List the service accounts that are members of a workspace.

Each entry includes the service account's `workspace_role`. Use `limit`
and the `next_page` cursor to paginate. Archived workspaces return 400;
use `GET /service_accounts/{id}/workspaces` to audit memberships of an
archived workspace. The implicit default-workspace membership is not
included in this list. Memberships of archived service accounts are
omitted from the results.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const serviceAccountWorkspaceMember of client.organization.workspaces.serviceAccounts.list(
  "workspace_id"
)) {
  console.log(serviceAccountWorkspaceMember.created_by_actor_id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "created_by_actor_id": "created_by_actor_id",
      "implicit": true,
      "service_account_id": "service_account_id",
      "type": "service_account_workspace_member",
      "workspace_id": "workspace_id",
      "workspace_role": "workspace_admin"
    }
  ],
  "next_page": "next_page"
}
```

#### Parameters

```ts
/** ID of the workspace. */
workspaceID: string; // path parameter

interface ServiceAccountListParams {
  /** Number of results per page. */
  limit?: number; // query parameter, minimum: 1, maximum: 100
  /** Opaque cursor from a previous response's `next_page`. */
  page?: string | null; // query parameter
}
```

#### Returns

```ts
interface ServiceAccountWorkspaceMember {
  type: "service_account_workspace_member";
  /** Tagged ID (`user_...`/`svac_...`) of the actor who created this membership. */
  created_by_actor_id: string | null;
  /** True when this is the implicit default-workspace membership every service account has when no explicit membership exists. Implicit memberships have role `workspace_user` and cannot be removed. */
  implicit: boolean | null;
  /** Tagged service account ID (`svac_...`). */
  service_account_id: string;
  /** Tagged workspace ID (`wrkspc_...`). */
  workspace_id: string;
  /** Role of the service account in this workspace. Service accounts cannot hold the `workspace_billing` role. */
  workspace_role: WorkspaceRole;
}
```

### Create Service Account Workspace Member

- Signature: `client.organization.workspaces.serviceAccounts.add(workspaceID: string, body: ServiceAccountAddParams, options?: RequestOptions): ServiceAccountWorkspaceMember`
- Endpoint: `POST /v1/organizations/workspaces/{workspace_id}/service_accounts`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

Add a service account to a workspace with the given `workspace_role`.

The role determines what the service account can do in the workspace and
which workspace-scoped permissions it can be granted when authenticating
through federation. Every service account is already an implicit
`workspace_user` member of the default workspace; adding it explicitly
assigns a chosen role. If the service account is already an explicit
member of the workspace, its `workspace_role` is replaced with the
value supplied here. Archived workspaces return 400. Archived service
accounts cannot be added and are rejected.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const serviceAccountWorkspaceMember = await client.organization.workspaces.serviceAccounts.add(
  "workspace_id",
  { service_account_id: "svac_01SDCCSbTxrXDpWc1phhtcfK", workspace_role: "workspace_admin" }
);

console.log(serviceAccountWorkspaceMember.created_by_actor_id);
```

#### Example response (200)

```json
{
  "created_by_actor_id": "created_by_actor_id",
  "implicit": true,
  "service_account_id": "service_account_id",
  "type": "service_account_workspace_member",
  "workspace_id": "workspace_id",
  "workspace_role": "workspace_admin"
}
```

#### Parameters

```ts
/** ID of the workspace. */
workspaceID: string; // path parameter

interface ServiceAccountAddParams {
  /** Tagged service account ID to add. */
  service_account_id: string;
  /** Role to assign to the service account in this workspace. */
  workspace_role: NoBillingWorkspaceRole;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### Get Service Account Workspace Member

- Signature: `client.organization.workspaces.serviceAccounts.retrieve(serviceAccountID: string, params: ServiceAccountRetrieveParams, options?: RequestOptions): ServiceAccountWorkspaceMember`
- Endpoint: `GET /v1/organizations/workspaces/{workspace_id}/service_accounts/{service_account_id}`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

Retrieve a service account's membership in a workspace.

Returns the membership record, including the service account's
`workspace_role` in this workspace. Archived workspaces return 400. For
the default workspace, returns the implicit (`implicit: true`)
membership when no explicit membership exists; an explicitly added
membership is returned with its assigned role. An archived service
account returns 404.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const serviceAccountWorkspaceMember =
  await client.organization.workspaces.serviceAccounts.retrieve("service_account_id", {
    workspace_id: "workspace_id"
  });

console.log(serviceAccountWorkspaceMember.created_by_actor_id);
```

#### Example response (200)

```json
{
  "created_by_actor_id": "created_by_actor_id",
  "implicit": true,
  "service_account_id": "service_account_id",
  "type": "service_account_workspace_member",
  "workspace_id": "workspace_id",
  "workspace_role": "workspace_admin"
}
```

#### Parameters

```ts
/** ID of the service account. */
serviceAccountID: string; // path parameter

interface ServiceAccountRetrieveParams {
  /** ID of the workspace. */
  workspace_id: string; // path parameter
}
```

### Update Service Account Workspace Member

- Signature: `client.organization.workspaces.serviceAccounts.update(serviceAccountID: string, params: ServiceAccountUpdateParams, options?: RequestOptions): ServiceAccountWorkspaceMember`
- Endpoint: `POST /v1/organizations/workspaces/{workspace_id}/service_accounts/{service_account_id}`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

Change a service account's role in a workspace.

The new `workspace_role` replaces the current one. Only explicit
memberships can be updated; to set a role on the implicit
default-workspace membership, add the service account explicitly with
`POST /workspaces/{workspace_id}/service_accounts`. Archived workspaces
return 400. Archived service accounts cannot be updated and are
rejected.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const serviceAccountWorkspaceMember =
  await client.organization.workspaces.serviceAccounts.update("service_account_id", {
    workspace_id: "workspace_id",
    workspace_role: "workspace_admin"
  });

console.log(serviceAccountWorkspaceMember.created_by_actor_id);
```

#### Example response (200)

```json
{
  "created_by_actor_id": "created_by_actor_id",
  "implicit": true,
  "service_account_id": "service_account_id",
  "type": "service_account_workspace_member",
  "workspace_id": "workspace_id",
  "workspace_role": "workspace_admin"
}
```

#### Parameters

```ts
/** ID of the service account. */
serviceAccountID: string; // path parameter

interface ServiceAccountUpdateParams {
  /** ID of the workspace. */
  workspace_id: string; // path parameter
  /** New role for the service account in this workspace. */
  workspace_role: NoBillingWorkspaceRole;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### Delete Service Account Workspace Member

- Signature: `client.organization.workspaces.serviceAccounts.remove(serviceAccountID: string, params: ServiceAccountRemoveParams, options?: RequestOptions): ServiceAccountRemoveResponse`
- Endpoint: `DELETE /v1/organizations/workspaces/{workspace_id}/service_accounts/{service_account_id}`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

Remove a service account from a workspace.

Removal is idempotent (returns 200 even if the membership was already
removed). A DELETE against the implicit default-workspace membership
returns 200 but is a no-op and the membership persists; deleting an
explicit default-workspace row reverts to the implicit `workspace_user`
membership. Archived workspaces return 400.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const serviceAccount = await client.organization.workspaces.serviceAccounts.remove(
  "service_account_id",
  { workspace_id: "workspace_id" }
);

console.log(serviceAccount.service_account_id);
```

#### Example response (200)

```json
{
  "service_account_id": "service_account_id",
  "type": "service_account_workspace_member_deleted",
  "workspace_id": "workspace_id"
}
```

#### Parameters

```ts
/** ID of the service account. */
serviceAccountID: string; // path parameter

interface ServiceAccountRemoveParams {
  /** ID of the workspace. */
  workspace_id: string; // path parameter
}
```

#### Returns

```ts
interface ServiceAccountRemoveResponse {
  type: "service_account_workspace_member_deleted";
  /** Tagged service account ID (`svac_...`) named in the delete request. Removal is idempotent; see the endpoint description for the implicit-membership no-op. */
  service_account_id: string;
  /** Tagged workspace ID (`wrkspc_...`) named in the delete request. */
  workspace_id: string;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

## Types

```ts
/** The organization has a Business Associate Agreement (BAA), which does not cover Enterprise Frontier Safeguards, so the request changed nothing. Make the change in the Claude Console and confirm that no protected health information (PHI) will be sent to the Workspace. */
interface BAAConfirmationRequiredErrorDetails {
  error_code: "baa_confirmation_required";
}

/** After this request, the External Key and the Workspace would not have the same user profile. A key and its Workspace must have the same user profile, or both have none. */
interface KeyProfileMismatchErrorDetails {
  error_code: "key_profile_mismatch";
}

/** The Workspace was archived, but External Storage was attached to it during the archive and is still attached. To detach it, archive the Workspace again as a caller with the `data-controls:external-storage:attach` permission. */
interface StorageAttachedDuringArchiveErrorDetails {
  error_code: "storage_attached_during_archive";
}

/** The Workspace's storage and its user profile don't match: the Workspace and its storage must have the same user profile, or both have none. */
interface StorageProfileMismatchErrorDetails {
  error_code: "storage_profile_mismatch";
  /** The storage setting that doesn't match the Workspace's user profile. */
  field: string;
}

/** An earlier delete of a user profile removed it from the Workspace, and a user profile can't be attached to that Workspace again. Create a new Workspace for the user profile. */
interface UserProfileClearedErrorDetails {
  error_code: "user_profile_cleared";
}

/** The Workspace was created, but some of what the request asked for did not take effect, or may not have. Don't send the create again. The error's `message` says what to do with the Workspace at `workspace_id`. */
interface WorkspaceCreatedIncompleteErrorDetails {
  error_code: "workspace_created_incomplete";
  /** ID of the Workspace the request created. */
  workspace_id: string;
}

/** The workspace has reached the member limit that Anthropic set for it. */
interface WorkspaceMemberLimitExceededErrorDetails {
  error_code: "workspace_member_limit_exceeded";
}

type WorkspacePolicyField = "external_key_id";

/** The request breaks the organization's Workspace Policy. The message says which rule it broke; an organization admin can see and change the policy in the Console. */
interface WorkspacePolicyViolationErrorDetails {
  error_code: "workspace_policy_violation";
  /** The request field the broken rule applies to. Other values may be returned. */
  field: WorkspacePolicyField;
}
```
