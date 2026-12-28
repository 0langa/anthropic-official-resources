---
title: External Keys
url: https://platform.claude.com/docs/en/api/typescript/organization/external_keys
---

# External Keys

## Create External Key

- Signature: `client.organization.externalKeys.create(body: ExternalKeyCreateParams, options?: RequestOptions): ExternalKey`
- Endpoint: `POST /v1/organizations/external_keys`

Create an external key config owned by the caller's organization.

### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const externalKey = await client.organization.externalKeys.create({
  provider_config: {
    kms_arn: "arn:aws:kms:us-east-1:111122223333:key/abcd1234-5678-90ab-cdef-000011112222",
    type: "aws"
  }
});

console.log(externalKey.id);
```

### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const externalKey = await client.organization.externalKeys.create({
  provider_config: {
    kms_arn: "arn:aws:kms:us-east-1:111122223333:key/abcd1234-5678-90ab-cdef-000011112222",
    type: "aws"
  }
});

console.log(externalKey.id);
```

### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const externalKey = await client.organization.externalKeys.create({
  provider_config: {
    kms_arn: "arn:aws:kms:us-east-1:111122223333:key/abcd1234-5678-90ab-cdef-000011112222",
    type: "aws"
  }
});

console.log(externalKey.id);
```

### Example response (200)

```json
{
  "id": "ekey_01SDCCSbTxrXDpWc1phhtcfK",
  "attachment": {
    "type": "attached"
  },
  "created_at": "2024-10-30T23:58:27.427722Z",
  "display_name": "prod-us-key",
  "geo": "us",
  "provider_config": {
    "kms_arn": "arn:aws:kms:us-east-1:111122223333:key/abcd1234-5678-90ab-cdef-000011112222",
    "type": "aws",
    "region": "us-east-1",
    "role_arn": "arn:aws:iam::111122223333:role/anthropic-cmek"
  },
  "type": "external_key",
  "updated_at": "2024-10-30T23:58:27.427722Z",
  "user_profile_id": "uprof_01SDCCSbTxrXDpWc1phhtcfK"
}
```

### Parameters

```ts
// This page declares each type one time, in the first method that uses it.

interface ExternalKeyCreateParams {
  /** KMS provider identity and auth coordinates. */
  provider_config: AWSExternalKeyConfig | GCPExternalKeyConfig | AzureExternalKeyConfigParam;
  /** Human-friendly display name. */
  display_name?: string | null; // minLength: 1, maxLength: 255
  /** Data residency geo. Only `us` is supported. */
  geo?: "us";
  /** ID of a user profile to bind the key to. A user profile represents one of your customers: bind a customer's key to that customer's user profile. A key bound to a user profile can only be attached to a Workspace that has the same user profile, and the binding cannot be changed later. Omit this field only for your organization's own key, never a customer's. A key created without a user profile ID can't be attached to a Workspace that has a user profile, and you can't add one to the key later. */
  user_profile_id?: string | null;
}
```

### Returns

```ts
/** CMEK external key config belonging to the caller's organization. Configs are organization-scoped. Workspaces attach to a config; once any workspace references it, the provider fields become effectively immutable (existing encrypted data needs the config for decrypt). */
interface ExternalKey {
  type: "external_key";
  /** Identifier of the external key config: a tagged ID prefixed `ekey_`, or, on Claude Platform on AWS, an AWS KMS key's ARN. */
  id: string;
  /** Whether any workspace uses this config to encrypt its data — counting live and archived workspaces (an archived workspace's data remains encrypted under the config), excluding deleted ones. Only an attached config is used by the encryption path; an `unattached` config is inert and can be deleted. */
  attachment: ExternalKeyAttachedAttachment | ExternalKeyUnattachedAttachment;
  created_at: string; // format: date-time
  /** Human-friendly display name. Null if none was set. */
  display_name: string | null;
  /** Data residency geo. Selects the region this key is used in. */
  geo: string;
  /** KMS provider identity and auth coordinates. */
  provider_config: AWSExternalKeyConfig | GCPExternalKeyConfig | AzureExternalKeyConfig;
  updated_at: string; // format: date-time
  /** ID of the user profile the key is bound to, or null if the key is not bound to one. A key bound to a user profile can only be attached to a Workspace that has the same user profile. A key that isn't bound can only be attached to a Workspace that has no user profile. */
  user_profile_id: string | null;
}
```

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `UserProfileNotFoundError` (HTTP status 400, error code `user_profile_not_found`)

  The request depends on a user profile that does not exist in the organization or is no longer active. The request either names this user profile by ID, or names a resource, such as an External Key, that is bound to it.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### Types

```ts
interface AWSExternalKeyConfig {
  type: "aws";
  /** Full ARN of the AWS KMS key. On Claude Platform on AWS, alias ARNs are rejected, and your organization's own key must be a single-Region key. */
  kms_arn: string; // maxLength: 2048
  /** AWS region. Derived from `kms_arn` if omitted. */
  region?: string | null;
}

interface GCPExternalKeyConfig {
  type: "gcp";
  /** Full resource name of the Cloud KMS key. */
  key_name: string;
}

/** Azure Key Vault provider configuration. */
interface AzureExternalKeyConfigParam {
  type: "azure";
  /** Name of the key within the vault. */
  key_name: string;
  /** Azure AD tenant ID. */
  tenant_id: string;
  /** Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`. */
  vault_uri: string;
  /** Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory. */
  client_id?: string | null;
}

interface ExternalKeyAttachedAttachment {
  type: "attached";
}

interface ExternalKeyUnattachedAttachment {
  type: "unattached";
}

interface AzureExternalKeyConfig {
  type: "azure";
  /** Name of the key within the vault. */
  key_name: string;
  /** Azure AD tenant ID. */
  tenant_id: string;
  /** Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`. */
  vault_uri: string;
  /** Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory. */
  client_id?: string | null;
}
```

## List External Keys

- Signature: `client.organization.externalKeys.list(query?: ExternalKeyListParams, options?: RequestOptions): PageCursor<ExternalKey>`
- Endpoint: `GET /v1/organizations/external_keys`

List external key configs in the caller's organization.

Results are ordered by creation time (newest first). Use the
`next_page` cursor from the response to fetch subsequent pages.

### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const externalKey of client.organization.externalKeys.list()) {
  console.log(externalKey.id);
}
```

### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

// Automatically fetches more pages as needed.
for await (const externalKey of client.organization.externalKeys.list()) {
  console.log(externalKey.id);
}
```

### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

// Automatically fetches more pages as needed.
for await (const externalKey of client.organization.externalKeys.list()) {
  console.log(externalKey.id);
}
```

### Example response (200)

```json
{
  "data": [
    {
      "id": "ekey_01SDCCSbTxrXDpWc1phhtcfK",
      "attachment": {
        "type": "attached"
      },
      "created_at": "2024-10-30T23:58:27.427722Z",
      "display_name": "prod-us-key",
      "geo": "us",
      "provider_config": {
        "kms_arn": "arn:aws:kms:us-east-1:111122223333:key/abcd1234-5678-90ab-cdef-000011112222",
        "type": "aws",
        "region": "us-east-1",
        "role_arn": "arn:aws:iam::111122223333:role/anthropic-cmek"
      },
      "type": "external_key",
      "updated_at": "2024-10-30T23:58:27.427722Z",
      "user_profile_id": "uprof_01SDCCSbTxrXDpWc1phhtcfK"
    }
  ],
  "next_page": "next_page"
}
```

### Parameters

```ts
interface ExternalKeyListParams {
  /** Number of results per page. */
  limit?: number; // query parameter, minimum: 1, maximum: 100
  /** Opaque cursor from a previous response's `next_page`. */
  page?: string | null; // query parameter
}
```

## Get External Key

- Signature: `client.organization.externalKeys.retrieve(externalKeyID: string, options?: RequestOptions): ExternalKey`
- Endpoint: `GET /v1/organizations/external_keys/{external_key_id}`

Retrieve a single external key config in the caller's organization by ID.

### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const externalKey = await client.organization.externalKeys.retrieve("external_key_id");

console.log(externalKey.id);
```

### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const externalKey = await client.organization.externalKeys.retrieve("external_key_id");

console.log(externalKey.id);
```

### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const externalKey = await client.organization.externalKeys.retrieve("external_key_id");

console.log(externalKey.id);
```

### Example response (200)

```json
{
  "id": "ekey_01SDCCSbTxrXDpWc1phhtcfK",
  "attachment": {
    "type": "attached"
  },
  "created_at": "2024-10-30T23:58:27.427722Z",
  "display_name": "prod-us-key",
  "geo": "us",
  "provider_config": {
    "kms_arn": "arn:aws:kms:us-east-1:111122223333:key/abcd1234-5678-90ab-cdef-000011112222",
    "type": "aws",
    "region": "us-east-1",
    "role_arn": "arn:aws:iam::111122223333:role/anthropic-cmek"
  },
  "type": "external_key",
  "updated_at": "2024-10-30T23:58:27.427722Z",
  "user_profile_id": "uprof_01SDCCSbTxrXDpWc1phhtcfK"
}
```

### Parameters

```ts
/** ID of the External Key. */
externalKeyID: string; // path parameter, maxLength: 2048
```

## Update External Key

- Signature: `client.organization.externalKeys.update(externalKeyID: string, body: ExternalKeyUpdateParams, options?: RequestOptions): ExternalKey`
- Endpoint: `POST /v1/organizations/external_keys/{external_key_id}`

Partially update an external key config. Omitted fields are left unchanged.

`display_name` is always editable. `geo` and `provider_config` cannot
be changed once any workspace references this config, and a Google Cloud
key's provider and `key_name` cannot be changed at all.

### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const externalKey = await client.organization.externalKeys.update("external_key_id", {});

console.log(externalKey.id);
```

### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const externalKey = await client.organization.externalKeys.update("external_key_id", {});

console.log(externalKey.id);
```

### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const externalKey = await client.organization.externalKeys.update("external_key_id", {});

console.log(externalKey.id);
```

### Example response (200)

```json
{
  "id": "ekey_01SDCCSbTxrXDpWc1phhtcfK",
  "attachment": {
    "type": "attached"
  },
  "created_at": "2024-10-30T23:58:27.427722Z",
  "display_name": "prod-us-key",
  "geo": "us",
  "provider_config": {
    "kms_arn": "arn:aws:kms:us-east-1:111122223333:key/abcd1234-5678-90ab-cdef-000011112222",
    "type": "aws",
    "region": "us-east-1",
    "role_arn": "arn:aws:iam::111122223333:role/anthropic-cmek"
  },
  "type": "external_key",
  "updated_at": "2024-10-30T23:58:27.427722Z",
  "user_profile_id": "uprof_01SDCCSbTxrXDpWc1phhtcfK"
}
```

### Parameters

```ts
/** ID of the External Key. */
externalKeyID: string; // path parameter, maxLength: 2048

interface ExternalKeyUpdateParams {
  /** Human-friendly display name. */
  display_name?: string | null; // minLength: 1, maxLength: 255
  /** Data residency geo. Only `us` is supported. */
  geo?: "us" | null;
  /** KMS provider identity and auth coordinates. */
  provider_config?: AWSExternalKeyConfig | GCPExternalKeyConfig | AzureExternalKeyConfigParam | null;
}
```

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `ExternalKeyInWorkspacePolicyError` (HTTP status 400, error code `external_key_in_workspace_policy`)

  The External Key can't be deleted or reconfigured while the organization's Workspace Policy lists it as an allowed key.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

## Delete External Key

- Signature: `client.organization.externalKeys.delete(externalKeyID: string, options?: RequestOptions): ExternalKeyDeleteResponse`
- Endpoint: `DELETE /v1/organizations/external_keys/{external_key_id}`

Delete an external key config.

The request is rejected if any workspace still references this config.

### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const externalKey = await client.organization.externalKeys.delete("external_key_id");

console.log(externalKey.id);
```

### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const externalKey = await client.organization.externalKeys.delete("external_key_id");

console.log(externalKey.id);
```

### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const externalKey = await client.organization.externalKeys.delete("external_key_id");

console.log(externalKey.id);
```

### Example response (200)

```json
{
  "id": "ekey_01AbCdEfGhIjKlMnOpQrStUv",
  "external_key_id": "ekey_01AbCdEfGhIjKlMnOpQrStUv",
  "type": "external_key_deleted"
}
```

### Parameters

```ts
/** ID of the External Key. */
externalKeyID: string; // path parameter, maxLength: 2048
```

### Returns

```ts
interface ExternalKeyDeleteResponse {
  type: "external_key_deleted";
  /** ID of the deleted External Key. */
  external_key_id: string;
  /**
   * ID of the deleted External Key.
   * @deprecated Use `external_key_id` instead; `id` always has the same value.
   */
  id: string;
}
```

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `ExternalKeyInWorkspacePolicyError` (HTTP status 400, error code `external_key_in_workspace_policy`)

  The External Key can't be deleted or reconfigured while the organization's Workspace Policy lists it as an allowed key.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

## Validate External Key

- Signature: `client.organization.externalKeys.validate(externalKeyID: string, options?: RequestOptions): ExternalKeyValidateResponse`
- Endpoint: `POST /v1/organizations/external_keys/{external_key_id}/validate`

Validate an external key config against the customer's KMS.

Anthropic performs an encrypt/decrypt roundtrip against the configured
KMS key and waits up to 30 seconds for the result. The response status is
`success` if the roundtrip succeeded, or `failure` with an error
message if it failed or timed out.

### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const response = await client.organization.externalKeys.validate("external_key_id");

console.log(response.error);
```

### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const response = await client.organization.externalKeys.validate("external_key_id");

console.log(response.error);
```

### Example response (200)

```json
{
  "error": "error",
  "status": "failure",
  "type": "external_key_validation"
}
```

### Parameters

```ts
/** ID of the External Key. */
externalKeyID: string; // path parameter, maxLength: 2048
```

### Returns

```ts
/** Result of a validation roundtrip against the customer's KMS. HTTP 200 for both outcomes — the operation completed; `status` says whether the key works. */
interface ExternalKeyValidateResponse {
  type: "external_key_validation";
  /** Error message when status is `failure`. Null otherwise. */
  error: string | null;
  /** `success` — encrypt/decrypt roundtrip succeeded. `failure` — the roundtrip failed or timed out; see `error`. */
  status: "failure" | "success";
}
```

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

## Errors

### ExternalKeyInWorkspacePolicyError

HTTP status 400, error code `external_key_in_workspace_policy`

- `class ExternalKeyInWorkspacePolicyError extends BadRequestError`

  The External Key can't be deleted or reconfigured while the organization's Workspace Policy lists it as an allowed key.

  - `errorCode: "external_key_in_workspace_policy"`

  - `details: ExternalKeyInWorkspacePolicyErrorDetails`

    - `error_code: "external_key_in_workspace_policy"`

### ExternalKeyValidationFailedError

HTTP status 400, error code `external_key_validation_failed`

- `class ExternalKeyValidationFailedError extends BadRequestError`

  The External Key failed Anthropic's validation, so the request was refused. The message gives the reason, if there is one.

  - `errorCode: "external_key_validation_failed"`

  - `details: ExternalKeyValidationFailedErrorDetails`

    - `error_code: "external_key_validation_failed"`

### ExternalKeyValidationTimedOutError

HTTP status 400, error code `external_key_validation_timed_out`

- `class ExternalKeyValidationTimedOutError extends BadRequestError`

  Anthropic's validation of the External Key did not finish in time, so the request was refused. Wait a moment, then send the request again.

  - `errorCode: "external_key_validation_timed_out"`

  - `details: ExternalKeyValidationTimedOutErrorDetails`

    - `error_code: "external_key_validation_timed_out"`

### ExternalKeyChangedError

HTTP status 409, error code `external_key_changed`

- `class ExternalKeyChangedError extends ConflictError`

  The external key changed while the request was validating it. Send the request again.

  - `errorCode: "external_key_changed"`

  - `details: ExternalKeyChangedErrorDetails`

    - `error_code: "external_key_changed"`

## Types

```ts
/** The external key changed while the request was validating it. Send the request again. */
interface ExternalKeyChangedErrorDetails {
  error_code: "external_key_changed";
}

/** The External Key can't be deleted or reconfigured while the organization's Workspace Policy lists it as an allowed key. */
interface ExternalKeyInWorkspacePolicyErrorDetails {
  error_code: "external_key_in_workspace_policy";
}

/** The External Key failed Anthropic's validation, so the request was refused. The message gives the reason, if there is one. */
interface ExternalKeyValidationFailedErrorDetails {
  error_code: "external_key_validation_failed";
}

/** Anthropic's validation of the External Key did not finish in time, so the request was refused. Wait a moment, then send the request again. */
interface ExternalKeyValidationTimedOutErrorDetails {
  error_code: "external_key_validation_timed_out";
}
```
