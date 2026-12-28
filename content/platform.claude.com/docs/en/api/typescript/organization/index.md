---
title: Organization
url: https://platform.claude.com/docs/en/api/typescript/organization
---

# Organization

## Get Current Organization

- Signature: `client.organization.retrieve(options?: RequestOptions): OrganizationInfo`
- Endpoint: `GET /v1/organizations/me`

Retrieve information about the organization associated with the authenticated API key.

### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const organizationInfo = await client.organization.retrieve();

console.log(organizationInfo.id);
```

### Example response (200)

```json
{
  "id": "12345678-1234-5678-1234-567812345678",
  "name": "Organization Name",
  "type": "organization"
}
```

### Returns

```ts
// This page declares each type one time, in the first method that uses it.
// Two or more types on this page have the same name. A name refers to the nearest declaration above it. If there is none above, it refers to the first one below it. A name in a Signature line refers to the declaration in the same method.

interface OrganizationInfo {
  /** Object type. For Organizations, this is always `"organization"`. */
  type: "organization";
  /** ID of the Organization. */
  id: string; // format: uuid
  /** Name of the Organization. */
  name: string;
}
```

## Errors

### OrgMemberLimitExceededError

HTTP status 400, error code `org_member_limit_exceeded`

- `class OrgMemberLimitExceededError extends BadRequestError`

  The organization has reached the member limit that Anthropic set for it. Pending invites count toward the limit.

  - `errorCode: "org_member_limit_exceeded"`

  - `details: OrgMemberLimitExceededErrorDetails`

    - `error_code: "org_member_limit_exceeded"`

### APIKeyRequesterUnconfirmedError

HTTP status 403, error code `api_key_requester_unconfirmed`

- `class APIKeyRequesterUnconfirmedError extends PermissionDeniedError`

  The API could not confirm that this request came from your organization, so it refused a change to an API key. If you were updating an API key, the key did not change. If you were archiving a service account, it is archived, but some of its API keys are not. If you were removing a user, they are still a member, but they may be signed out and some of their API keys may be turned off. It is safe to send the same request again. If the error continues, contact Anthropic support and give them the `request_id` from this response.

  - `errorCode: "api_key_requester_unconfirmed"`

  - `details: APIKeyRequesterUnconfirmedErrorDetails`

    - `error_code: "api_key_requester_unconfirmed"`

### RBACRoleNotFoundError

HTTP status 404, error code `rbac_role_not_found`

- `class RBACRoleNotFoundError extends NotFoundError`

  No RBAC Role with this ID was found.

  - `errorCode: "rbac_role_not_found"`

  - `details: RBACRoleNotFoundErrorDetails`

    - `error_code: "rbac_role_not_found"`

### ConcurrentMembershipChangeError

HTTP status 409, error code `concurrent_membership_change`

- `class ConcurrentMembershipChangeError extends ConflictError`

  Another change to the organization's members is in progress. Retry the request once it completes.

  - `errorCode: "concurrent_membership_change"`

  - `details: ConcurrentMembershipChangeErrorDetails`

    - `error_code: "concurrent_membership_change"`

### ChangeOutcomeUnknownError

HTTP status 503, error code `change_outcome_unknown`

- `class ChangeOutcomeUnknownError extends ServiceUnavailableError`

  Some of the request's changes may have been saved and others not. Send the same request again to finish it; changes already saved aren't repeated.

  - `errorCode: "change_outcome_unknown"`

  - `details: ChangeOutcomeUnknownErrorDetails`

    - `error_code: "change_outcome_unknown"`

## Organization › API Keys

### List API Keys

- Signature: `client.organization.apiKeys.list(query?: APIKeyListParams, options?: RequestOptions): Page<APIKey>`
- Endpoint: `GET /v1/organizations/api_keys`

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const apiKey of client.organization.apiKeys.list()) {
  console.log(apiKey.id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "id": "apikey_01BcDeFgHjKmNpQrStUvWxYz",
      "created_at": "2024-10-30T23:58:27.427722Z",
      "created_by": {
        "id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
        "type": "user"
      },
      "expires_at": "2024-10-30T23:58:27.427722Z",
      "key_type": "user",
      "name": "Developer Key",
      "partial_key_hint": "sk-ant-api03-R2D...igAA",
      "principal": {
        "type": "user_actor",
        "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
      },
      "scope": {
        "type": "workspace",
        "workspace_id": "wrkspc_01AbCdEfGhJkLmNpQrStUvWx"
      },
      "status": "active",
      "type": "api_key"
    }
  ],
  "first_id": "first_id",
  "has_more": true,
  "last_id": "last_id"
}
```

#### Parameters

```ts
interface APIKeyListParams {
  /** ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately after this object. */
  after_id?: string; // query parameter
  /** ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately before this object. */
  before_id?: string; // query parameter
  /** Filter by the ID of the User who created the object. */
  created_by_user_id?: string | null; // query parameter
  /** Filter by type of API key. Admin API keys are listed only if you ask for them. */
  key_types?: Array<APIKeyType>; // query parameter
  /** Number of items to return per page. Defaults to `20`. Ranges from `1` to `1000`. */
  limit?: number; // query parameter, minimum: 1, maximum: 1000
  /** Filter by the ID of the user or service account that the API key acts as. An empty value matches the API keys that act as neither. */
  principal_ids?: Array<string>; // query parameter
  /** Filter by API key status. */
  status?: "active" | "archived" | "expired" | "inactive" | null; // query parameter
  /** Filter by Workspace ID. */
  workspace_id?: string | null; // query parameter
}
```

#### Returns

```ts
interface APIKey {
  /** Object type. For API Keys, this is always `"api_key"`. */
  type: "api_key";
  /** ID of the API key. */
  id: string;
  /** RFC 3339 datetime string indicating when the API Key was created. */
  created_at: string; // format: date-time
  /** The ID and type of the actor that created the API key, or `null` when the creator is not recorded (legacy, workload-identity-federated, or system-created keys). */
  created_by: APIKeyCreatedBy | null;
  /** RFC 3339 datetime string indicating when the API Key expires, or `null` if it never expires. */
  expires_at: string | null; // format: date-time
  /**
   * Type of the API key.
   *
   * - `"user"` or `"service_account"`: acts as the user or service account in `principal`.
   * - `"legacy_workspace"`: has a Workspace and no `principal`.
   * - `"legacy_admin"`: an Admin API key, which has no Workspace and no `principal`.
   *
   * No type will ever need more data, because `principal` and `scope` hold it.
   */
  key_type: APIKeyType;
  /** Name of the API key. */
  name: string;
  /** Partially redacted hint for the API key. */
  partial_key_hint: string | null;
  /** The principal the API key acts as (a User or a Service Account), or `null` if the API key is not bound to a principal. */
  principal: APIKeyUserActor | APIKeyServiceAccountActor | null;
  /** Where the API key belongs: its Workspace (`{"type": "workspace", "workspace_id": "wrkspc_..."}`, with the Workspace's real ID even when it is the organization's default Workspace), or the organization (`{"type": "organization"}`) for an Admin API key or a principal-bound API key that has no Workspace. */
  scope: APIKeyOrganizationScope | APIKeyWorkspaceScope;
  /** Status of the API key. */
  status: "active" | "archived" | "expired" | "inactive";
}
```

#### Types

```ts
type APIKeyType = "legacy_admin" | "legacy_workspace" | "service_account" | "user";

interface APIKeyCreatedBy {
  /** Type of the actor that created the object. */
  type: "service_account" | "user";
  /** ID of the actor that created the object. */
  id: string;
}

interface APIKeyUserActor {
  /** Principal type. Always `"user_actor"` for a User. */
  type: "user_actor";
  /** ID of the User the API key acts as. */
  user_id: string;
}

interface APIKeyServiceAccountActor {
  /** Principal type. Always `"service_account_actor"` for a Service Account. */
  type: "service_account_actor";
  /** ID of the Service Account the API key acts as. */
  service_account_id: string;
}

interface APIKeyOrganizationScope {
  /** Scope type. Always `"organization"`: the API key has no Workspace. Only a principal-bound API key or an Admin API key can have this scope. */
  type: "organization";
}

interface APIKeyWorkspaceScope {
  /** Scope type. Always `"workspace"`: the API key belongs to one Workspace. */
  type: "workspace";
  /** ID of the Workspace the API key belongs to, including when it is the organization's default Workspace. */
  workspace_id: string;
}
```

### Retrieve API Key (Admin API)

- Signature: `client.organization.apiKeys.retrieve(apiKeyID: string, options?: RequestOptions): APIKey`
- Endpoint: `GET /v1/organizations/api_keys/{api_key_id}`

Retrieve information about a single API key in your organization, looked up by its ID. This Admin API endpoint requires an Admin API key, is intended for programmatic key management, and never returns the key's secret value. To view or create your own API keys, go to [API keys](https://platform.claude.com/keys/api-keys) in the Claude Console.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const apiKey = await client.organization.apiKeys.retrieve("api_key_id");

console.log(apiKey.id);
```

#### Example response (200)

```json
{
  "id": "apikey_01BcDeFgHjKmNpQrStUvWxYz",
  "created_at": "2024-10-30T23:58:27.427722Z",
  "created_by": {
    "id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
    "type": "user"
  },
  "expires_at": "2024-10-30T23:58:27.427722Z",
  "key_type": "user",
  "name": "Developer Key",
  "partial_key_hint": "sk-ant-api03-R2D...igAA",
  "principal": {
    "type": "user_actor",
    "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
  },
  "scope": {
    "type": "workspace",
    "workspace_id": "wrkspc_01AbCdEfGhJkLmNpQrStUvWx"
  },
  "status": "active",
  "type": "api_key"
}
```

#### Parameters

```ts
/** ID of the API key. */
apiKeyID: string; // path parameter
```

### Update API Key

- Signature: `client.organization.apiKeys.update(apiKeyID: string, body: APIKeyUpdateParams, options?: RequestOptions): APIKey`
- Endpoint: `POST /v1/organizations/api_keys/{api_key_id}`

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const apiKey = await client.organization.apiKeys.update("api_key_id", {});

console.log(apiKey.id);
```

#### Example response (200)

```json
{
  "id": "apikey_01BcDeFgHjKmNpQrStUvWxYz",
  "created_at": "2024-10-30T23:58:27.427722Z",
  "created_by": {
    "id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
    "type": "user"
  },
  "expires_at": "2024-10-30T23:58:27.427722Z",
  "key_type": "user",
  "name": "Developer Key",
  "partial_key_hint": "sk-ant-api03-R2D...igAA",
  "principal": {
    "type": "user_actor",
    "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
  },
  "scope": {
    "type": "workspace",
    "workspace_id": "wrkspc_01AbCdEfGhJkLmNpQrStUvWx"
  },
  "status": "active",
  "type": "api_key"
}
```

#### Parameters

```ts
/** ID of the API key. */
apiKeyID: string; // path parameter

interface APIKeyUpdateParams {
  /** Name of the API key. */
  name?: string | null; // minLength: 1, maxLength: 500
  /** Status of the API key. */
  status?: "active" | "archived" | "inactive" | null;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `OrgAPIKeyLimitExceededError` (HTTP status 400, error code `org_api_key_limit_exceeded`)

  The organization has reached its limit of active API keys.

- `WorkspaceAPIKeyLimitExceededError` (HTTP status 400, error code `workspace_api_key_limit_exceeded`)

  The workspace has reached its limit of active API keys.

- `APIKeyRequesterUnconfirmedError` (HTTP status 403, error code `api_key_requester_unconfirmed`)

  The API could not confirm that this request came from your organization, so it refused a change to an API key. If you were updating an API key, the key did not change. If you were archiving a service account, it is archived, but some of its API keys are not. If you were removing a user, they are still a member, but they may be signed out and some of their API keys may be turned off. It is safe to send the same request again. If the error continues, contact Anthropic support and give them the `request_id` from this response.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

## Organization › External Keys

### Create External Key

- Signature: `client.organization.externalKeys.create(body: ExternalKeyCreateParams, options?: RequestOptions): ExternalKey`
- Endpoint: `POST /v1/organizations/external_keys`

Create an external key config owned by the caller's organization.

#### Example request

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

#### Example request (Claude Platform on AWS)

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

#### Example request (Google Cloud, Anthropic managed)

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

#### Example response (200)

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

#### Parameters

```ts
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

#### Returns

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

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `UserProfileNotFoundError` (HTTP status 400, error code `user_profile_not_found`)

  The request depends on a user profile that does not exist in the organization or is no longer active. The request either names this user profile by ID, or names a resource, such as an External Key, that is bound to it.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Types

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

### List External Keys

- Signature: `client.organization.externalKeys.list(query?: ExternalKeyListParams, options?: RequestOptions): PageCursor<ExternalKey>`
- Endpoint: `GET /v1/organizations/external_keys`

List external key configs in the caller's organization.

Results are ordered by creation time (newest first). Use the
`next_page` cursor from the response to fetch subsequent pages.

#### Example request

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

#### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

// Automatically fetches more pages as needed.
for await (const externalKey of client.organization.externalKeys.list()) {
  console.log(externalKey.id);
}
```

#### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

// Automatically fetches more pages as needed.
for await (const externalKey of client.organization.externalKeys.list()) {
  console.log(externalKey.id);
}
```

#### Example response (200)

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

#### Parameters

```ts
interface ExternalKeyListParams {
  /** Number of results per page. */
  limit?: number; // query parameter, minimum: 1, maximum: 100
  /** Opaque cursor from a previous response's `next_page`. */
  page?: string | null; // query parameter
}
```

### Get External Key

- Signature: `client.organization.externalKeys.retrieve(externalKeyID: string, options?: RequestOptions): ExternalKey`
- Endpoint: `GET /v1/organizations/external_keys/{external_key_id}`

Retrieve a single external key config in the caller's organization by ID.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const externalKey = await client.organization.externalKeys.retrieve("external_key_id");

console.log(externalKey.id);
```

#### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const externalKey = await client.organization.externalKeys.retrieve("external_key_id");

console.log(externalKey.id);
```

#### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const externalKey = await client.organization.externalKeys.retrieve("external_key_id");

console.log(externalKey.id);
```

#### Example response (200)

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

#### Parameters

```ts
/** ID of the External Key. */
externalKeyID: string; // path parameter, maxLength: 2048
```

### Update External Key

- Signature: `client.organization.externalKeys.update(externalKeyID: string, body: ExternalKeyUpdateParams, options?: RequestOptions): ExternalKey`
- Endpoint: `POST /v1/organizations/external_keys/{external_key_id}`

Partially update an external key config. Omitted fields are left unchanged.

`display_name` is always editable. `geo` and `provider_config` cannot
be changed once any workspace references this config, and a Google Cloud
key's provider and `key_name` cannot be changed at all.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const externalKey = await client.organization.externalKeys.update("external_key_id", {});

console.log(externalKey.id);
```

#### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const externalKey = await client.organization.externalKeys.update("external_key_id", {});

console.log(externalKey.id);
```

#### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const externalKey = await client.organization.externalKeys.update("external_key_id", {});

console.log(externalKey.id);
```

#### Example response (200)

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

#### Parameters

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

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `ExternalKeyInWorkspacePolicyError` (HTTP status 400, error code `external_key_in_workspace_policy`)

  The External Key can't be deleted or reconfigured while the organization's Workspace Policy lists it as an allowed key.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### Delete External Key

- Signature: `client.organization.externalKeys.delete(externalKeyID: string, options?: RequestOptions): ExternalKeyDeleteResponse`
- Endpoint: `DELETE /v1/organizations/external_keys/{external_key_id}`

Delete an external key config.

The request is rejected if any workspace still references this config.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const externalKey = await client.organization.externalKeys.delete("external_key_id");

console.log(externalKey.id);
```

#### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const externalKey = await client.organization.externalKeys.delete("external_key_id");

console.log(externalKey.id);
```

#### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const externalKey = await client.organization.externalKeys.delete("external_key_id");

console.log(externalKey.id);
```

#### Example response (200)

```json
{
  "id": "ekey_01AbCdEfGhIjKlMnOpQrStUv",
  "external_key_id": "ekey_01AbCdEfGhIjKlMnOpQrStUv",
  "type": "external_key_deleted"
}
```

#### Parameters

```ts
/** ID of the External Key. */
externalKeyID: string; // path parameter, maxLength: 2048
```

#### Returns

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

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `ExternalKeyInWorkspacePolicyError` (HTTP status 400, error code `external_key_in_workspace_policy`)

  The External Key can't be deleted or reconfigured while the organization's Workspace Policy lists it as an allowed key.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### Validate External Key

- Signature: `client.organization.externalKeys.validate(externalKeyID: string, options?: RequestOptions): ExternalKeyValidateResponse`
- Endpoint: `POST /v1/organizations/external_keys/{external_key_id}/validate`

Validate an external key config against the customer's KMS.

Anthropic performs an encrypt/decrypt roundtrip against the configured
KMS key and waits up to 30 seconds for the result. The response status is
`success` if the roundtrip succeeded, or `failure` with an error
message if it failed or timed out.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const response = await client.organization.externalKeys.validate("external_key_id");

console.log(response.error);
```

#### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const response = await client.organization.externalKeys.validate("external_key_id");

console.log(response.error);
```

#### Example response (200)

```json
{
  "error": "error",
  "status": "failure",
  "type": "external_key_validation"
}
```

#### Parameters

```ts
/** ID of the External Key. */
externalKeyID: string; // path parameter, maxLength: 2048
```

#### Returns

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

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

## Organization › Federation › Issuers

### Create Federation Issuer

- Signature: `client.organization.federation.issuers.create(body: IssuerCreateParams, options?: RequestOptions): FederationIssuer`
- Endpoint: `POST /v1/organizations/federation_issuers`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

Register an OIDC issuer that Anthropic will trust for workload identity
federation in your organization.

The `jwks` field controls how the issuer's signing keys are obtained and
takes one of three shapes selected by `type`: `discovery` (resolve keys
through OIDC discovery), `explicit_url` (fetch keys from a fixed JWKS
URL), or `inline` (provide a static key set). When `jwks.type` is
`discovery` and no `discovery_base` is set, the issuer URL must be
publicly reachable over HTTPS so Anthropic can fetch the discovery
document; for `explicit_url` and `inline` modes the issuer URL is only
matched as the JWT's `iss` claim and is not fetched.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const federationIssuer = await client.organization.federation.issuers.create({
  issuer_url: "https://token.actions.githubusercontent.com",
  name: "github-actions"
});

console.log(federationIssuer.id);
```

#### Example response (200)

```json
{
  "id": "fdis_01SDCCSbTxrXDpWc1phhtcfK",
  "archived_at": "2019-12-27T18:11:19.117Z",
  "archived_by_actor_id": "archived_by_actor_id",
  "check_jti": true,
  "created_at": "2024-10-30T23:58:27.427722Z",
  "created_by_actor_id": "created_by_actor_id",
  "issuer_url": "https://token.actions.githubusercontent.com",
  "jwks": {
    "type": "discovery",
    "ca_cert_pem": "ca_cert_pem",
    "discovery_base": "discovery_base"
  },
  "jwks_polling_disabled_at": "2019-12-27T18:11:19.117Z",
  "max_jwt_lifetime_seconds": 0,
  "name": "github-actions",
  "poll_status": {
    "consecutive_failures": 0,
    "last_fetched_at": "2019-12-27T18:11:19.117Z",
    "next_poll_at": "2019-12-27T18:11:19.117Z"
  },
  "type": "federation_issuer",
  "updated_at": "2024-10-30T23:58:27.427722Z",
  "updated_by_actor_id": "updated_by_actor_id"
}
```

#### Parameters

```ts
interface IssuerCreateParams {
  /** The `iss` claim value to match against. */
  issuer_url: string; // minLength: 1
  /** Slug identifier (lowercase, digits, hyphens). Unique within the organization; a duplicate name returns 409. */
  name: string; // minLength: 1, maxLength: 255
  /** Whether the jwt-bearer exchange enforces JTI single-use (replay protection) for tokens from this issuer. Defaults to true. Applies only to assertions carrying a `jti` claim; tokens without one are accepted without single-use enforcement. */
  check_jti?: boolean | null;
  /** How signing keys are obtained. Defaults to OIDC discovery. */
  jwks?: JWKSDiscovery | JWKSExplicitURL | JWKSInline;
  /** Maximum allowed iat→exp spread for assertions from this issuer (1-176400 seconds, i.e. up to 49h). Defaults to 3600 (1h). Assertions must carry both `iat` and `exp`; a missing `iat` is rejected. */
  max_jwt_lifetime_seconds?: number | null; // minimum: 1, maximum: 176400
}
```

#### Returns

```ts
/** Registered external OIDC identity provider. Records an external IdP the organization trusts for the RFC 7523 jwt-bearer grant. The `issuer_url` must match the JWT `iss` claim exactly. */
interface FederationIssuer {
  type: "federation_issuer";
  /** Tagged ID of the federation issuer. */
  id: string;
  /** If set, all rules referencing this issuer reject token exchange. */
  archived_at: string | null; // format: date-time
  /** Tagged ID (`user_`/`svac_`) of the actor that archived this issuer. */
  archived_by_actor_id: string | null;
  /** Whether the jwt-bearer exchange enforces JTI single-use (replay protection) for tokens from this issuer. Applies only to assertions carrying a `jti` claim; tokens without one are accepted without single-use enforcement. */
  check_jti: boolean;
  /** When this issuer was created. */
  created_at: string; // format: date-time
  /** Tagged ID (`user_`/`svac_`) of the actor that created this issuer. */
  created_by_actor_id: string | null;
  /** The `iss` claim value. Incoming JWTs must match exactly. */
  issuer_url: string;
  /** How signing keys are obtained for signature verification. */
  jwks: JWKSDiscovery | JWKSExplicitURL | JWKSInline;
  /** If set, Anthropic's JWKS poller has paused polling for this issuer after repeated fetch failures. Re-enable by sending `jwks_polling_disabled: false` via the issuer update endpoint (POST) once the upstream JWKS endpoint is fixed. You may need a Console session for this if the issuer backs a rule with any scope other than `workspace:developer` or `workspace:inference`. See [Permissions and constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript#permissions-and-constraints). */
  jwks_polling_disabled_at: string | null; // format: date-time
  /** Maximum allowed iat→exp spread for assertions from this issuer (1-176400 seconds, i.e. up to 49h). Assertions must carry both `iat` and `exp`; a missing `iat` is rejected. */
  max_jwt_lifetime_seconds: number;
  /** Admin-chosen slug identifier. */
  name: string;
  /** Live state of Anthropic's JWKS polling for this issuer. Populated on both single-issuer retrieval and list responses, including archived issuers. Typically null for inline-key issuers (no polling), or when poll status is temporarily unavailable or polling has not started yet. */
  poll_status: FederationIssuerPollStatus | null;
  /** When this issuer was last updated. */
  updated_at: string; // format: date-time
  /** Tagged ID (`user_`/`svac_`) of the actor that last updated this issuer. */
  updated_by_actor_id: string | null;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Types

```ts
/** JWKS via the issuer's OIDC discovery document. */
interface JWKSDiscovery {
  type: "discovery";
  /** Optional custom CA (PEM) for TLS verification of the JWKS fetch. */
  ca_cert_pem?: string | null; // maxLength: 8192
  /** Set when the discovery URL differs from `issuer_url`. */
  discovery_base?: string | null;
}

/** JWKS fetched from a fixed endpoint. */
interface JWKSExplicitURL {
  type: "explicit_url";
  /** JWKS endpoint. */
  url: string; // minLength: 1
  /** Optional custom CA (PEM) for TLS verification of the JWKS fetch. */
  ca_cert_pem?: string | null; // maxLength: 8192
}

/** JWKS supplied directly; no network fetch. */
interface JWKSInline {
  type: "inline";
  /** Inline JWK objects. */
  keys: Array<Record<string, unknown>>; // minItems: 1
}

interface FederationIssuerPollStatus {
  /** Consecutive fetch failures since the last success. */
  consecutive_failures: number;
  /** When the last successful fetch completed. */
  last_fetched_at: string | null; // format: date-time
  /** When the next fetch is scheduled. Null if paused. */
  next_poll_at: string | null; // format: date-time
}
```

### List Federation Issuers

- Signature: `client.organization.federation.issuers.list(query?: IssuerListParams, options?: RequestOptions): PageCursor<FederationIssuer>`
- Endpoint: `GET /v1/organizations/federation_issuers`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

List federation issuers in your organization.

Archived issuers are excluded unless `include_archived=true`.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const federationIssuer of client.organization.federation.issuers.list()) {
  console.log(federationIssuer.id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "id": "fdis_01SDCCSbTxrXDpWc1phhtcfK",
      "archived_at": "2019-12-27T18:11:19.117Z",
      "archived_by_actor_id": "archived_by_actor_id",
      "check_jti": true,
      "created_at": "2024-10-30T23:58:27.427722Z",
      "created_by_actor_id": "created_by_actor_id",
      "issuer_url": "https://token.actions.githubusercontent.com",
      "jwks": {
        "type": "discovery",
        "ca_cert_pem": "ca_cert_pem",
        "discovery_base": "discovery_base"
      },
      "jwks_polling_disabled_at": "2019-12-27T18:11:19.117Z",
      "max_jwt_lifetime_seconds": 0,
      "name": "github-actions",
      "poll_status": {
        "consecutive_failures": 0,
        "last_fetched_at": "2019-12-27T18:11:19.117Z",
        "next_poll_at": "2019-12-27T18:11:19.117Z"
      },
      "type": "federation_issuer",
      "updated_at": "2024-10-30T23:58:27.427722Z",
      "updated_by_actor_id": "updated_by_actor_id"
    }
  ],
  "next_page": "next_page"
}
```

#### Parameters

```ts
interface IssuerListParams {
  /** Include archived resources. Defaults to false. */
  include_archived?: boolean; // query parameter
  /** Number of results per page. */
  limit?: number; // query parameter, minimum: 1, maximum: 100
  /** Opaque cursor from a previous response's `next_page`. */
  page?: string | null; // query parameter
}
```

### Get Federation Issuer

- Signature: `client.organization.federation.issuers.retrieve(federationIssuerID: string, options?: RequestOptions): FederationIssuer`
- Endpoint: `GET /v1/organizations/federation_issuers/{federation_issuer_id}`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

Retrieve a federation issuer by its ID (`fdis_...`).

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const federationIssuer = await client.organization.federation.issuers.retrieve(
  "federation_issuer_id"
);

console.log(federationIssuer.id);
```

#### Example response (200)

```json
{
  "id": "fdis_01SDCCSbTxrXDpWc1phhtcfK",
  "archived_at": "2019-12-27T18:11:19.117Z",
  "archived_by_actor_id": "archived_by_actor_id",
  "check_jti": true,
  "created_at": "2024-10-30T23:58:27.427722Z",
  "created_by_actor_id": "created_by_actor_id",
  "issuer_url": "https://token.actions.githubusercontent.com",
  "jwks": {
    "type": "discovery",
    "ca_cert_pem": "ca_cert_pem",
    "discovery_base": "discovery_base"
  },
  "jwks_polling_disabled_at": "2019-12-27T18:11:19.117Z",
  "max_jwt_lifetime_seconds": 0,
  "name": "github-actions",
  "poll_status": {
    "consecutive_failures": 0,
    "last_fetched_at": "2019-12-27T18:11:19.117Z",
    "next_poll_at": "2019-12-27T18:11:19.117Z"
  },
  "type": "federation_issuer",
  "updated_at": "2024-10-30T23:58:27.427722Z",
  "updated_by_actor_id": "updated_by_actor_id"
}
```

#### Parameters

```ts
/** ID of the federation issuer. */
federationIssuerID: string; // path parameter
```

### Update Federation Issuer

- Signature: `client.organization.federation.issuers.update(federationIssuerID: string, body: IssuerUpdateParams, options?: RequestOptions): FederationIssuer`
- Endpoint: `POST /v1/organizations/federation_issuers/{federation_issuer_id}`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

Partially update a federation issuer.

Setting `jwks` replaces the full JWKS shape at once. Archived issuers
cannot be updated; this returns 400. Create a new issuer instead.

To update an issuer that backs a rule with a scope other than
`workspace:developer` or `workspace:inference`, you may need a Console
session. See [Permissions and
constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript#permissions-and-constraints).

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const federationIssuer = await client.organization.federation.issuers.update(
  "federation_issuer_id",
  {}
);

console.log(federationIssuer.id);
```

#### Example response (200)

```json
{
  "id": "fdis_01SDCCSbTxrXDpWc1phhtcfK",
  "archived_at": "2019-12-27T18:11:19.117Z",
  "archived_by_actor_id": "archived_by_actor_id",
  "check_jti": true,
  "created_at": "2024-10-30T23:58:27.427722Z",
  "created_by_actor_id": "created_by_actor_id",
  "issuer_url": "https://token.actions.githubusercontent.com",
  "jwks": {
    "type": "discovery",
    "ca_cert_pem": "ca_cert_pem",
    "discovery_base": "discovery_base"
  },
  "jwks_polling_disabled_at": "2019-12-27T18:11:19.117Z",
  "max_jwt_lifetime_seconds": 0,
  "name": "github-actions",
  "poll_status": {
    "consecutive_failures": 0,
    "last_fetched_at": "2019-12-27T18:11:19.117Z",
    "next_poll_at": "2019-12-27T18:11:19.117Z"
  },
  "type": "federation_issuer",
  "updated_at": "2024-10-30T23:58:27.427722Z",
  "updated_by_actor_id": "updated_by_actor_id"
}
```

#### Parameters

```ts
/** ID of the federation issuer to update. */
federationIssuerID: string; // path parameter

interface IssuerUpdateParams {
  /** Whether the jwt-bearer exchange enforces JTI single-use (replay protection) for tokens from this issuer. Applies only to assertions carrying a `jti` claim; tokens without one are accepted without single-use enforcement. */
  check_jti?: boolean | null;
  /** Replaces the `iss` claim value to match against. For discovery-mode issuers without a `discovery_base`, this is also the URL Anthropic fetches the OIDC discovery document and signing keys from, so changing it repoints the JWKS source. Changing the issuer URL to a well-known shared platform is rejected while any live rule under this issuer would not constrain tenant identity. */
  issuer_url?: string | null; // minLength: 1
  /** Replaces the entire JWKS configuration. */
  jwks?: JWKSDiscovery | JWKSExplicitURL | JWKSInline | null;
  /** Only `false` is accepted, to re-enable polling after the system pauses it. Polling is paused automatically; sending `true` is rejected. */
  jwks_polling_disabled?: boolean | null;
  /** Maximum allowed iat→exp spread for assertions from this issuer (1-176400 seconds, i.e. up to 49h). Assertions must carry both `iat` and `exp`; a missing `iat` is rejected. */
  max_jwt_lifetime_seconds?: number | null; // minimum: 1, maximum: 176400
  /** Replaces the slug identifier (lowercase, digits, hyphens). Unique within the organization; a duplicate name returns 409. */
  name?: string | null; // minLength: 1, maxLength: 255
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### Archive Federation Issuer

- Signature: `client.organization.federation.issuers.archive(federationIssuerID: string, options?: RequestOptions): FederationIssuer`
- Endpoint: `POST /v1/organizations/federation_issuers/{federation_issuer_id}/archive`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

Archive a federation issuer.

Idempotent; re-archiving returns the issuer with its original
`archived_at`. Rejected with 400 if any live (non-archived) federation
rule still references the issuer; archive those rules first (a rule's
issuer cannot be changed), or recreate them against another issuer.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const federationIssuer = await client.organization.federation.issuers.archive(
  "federation_issuer_id"
);

console.log(federationIssuer.id);
```

#### Example response (200)

```json
{
  "id": "fdis_01SDCCSbTxrXDpWc1phhtcfK",
  "archived_at": "2019-12-27T18:11:19.117Z",
  "archived_by_actor_id": "archived_by_actor_id",
  "check_jti": true,
  "created_at": "2024-10-30T23:58:27.427722Z",
  "created_by_actor_id": "created_by_actor_id",
  "issuer_url": "https://token.actions.githubusercontent.com",
  "jwks": {
    "type": "discovery",
    "ca_cert_pem": "ca_cert_pem",
    "discovery_base": "discovery_base"
  },
  "jwks_polling_disabled_at": "2019-12-27T18:11:19.117Z",
  "max_jwt_lifetime_seconds": 0,
  "name": "github-actions",
  "poll_status": {
    "consecutive_failures": 0,
    "last_fetched_at": "2019-12-27T18:11:19.117Z",
    "next_poll_at": "2019-12-27T18:11:19.117Z"
  },
  "type": "federation_issuer",
  "updated_at": "2024-10-30T23:58:27.427722Z",
  "updated_by_actor_id": "updated_by_actor_id"
}
```

#### Parameters

```ts
/** ID of the federation issuer to archive. */
federationIssuerID: string; // path parameter
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

## Organization › Federation › Rules

### Create Federation Rule

- Signature: `client.organization.federation.rules.create(body: RuleCreateParams, options?: RequestOptions): FederationRule`
- Endpoint: `POST /v1/organizations/federation_rules`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

Create a federation rule owned by your organization.

The referenced issuer and the target service account must already exist
in the same organization; invalid references are rejected with a 400
error. The workspace reference is validated. Membership is not checked
at rule creation: token exchange resolves a single enabled workspace per
call and is rejected unless the target service account is a member of
that workspace (it is implicitly a member of the default workspace).
Rules on well-known shared issuers (GitHub Actions, GitLab, Buildkite,
Terraform Cloud, Google) must constrain tenant identity via an
identity-bearing claim, a tenant-pinning subject prefix (such as
`repo:YOUR_ORG/...`), or a CEL condition referencing one of those
identity claims (e.g. `claims.repository_owner`). With an OAuth token, you can
manage rules whose `oauth_scope` is `workspace:developer` or
`workspace:inference`. For other scopes, you may need a Console session. See
[Permissions and
constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript#permissions-and-constraints).

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const federationRule = await client.organization.federation.rules.create({
  issuer_id: "fdis_01SDCCSbTxrXDpWc1phhtcfK",
  match: {},
  name: "prod-deploy-pipeline",
  oauth_scope: "workspace:developer",
  target: { service_account_id: "svac_01SDCCSbTxrXDpWc1phhtcfK", type: "service_account" }
});

console.log(federationRule.id);
```

#### Example response (200)

```json
{
  "id": "fdrl_01SDCCSbTxrXDpWc1phhtcfK",
  "applies_to_all_workspaces": true,
  "archived_at": "2019-12-27T18:11:19.117Z",
  "archived_by_actor_id": "archived_by_actor_id",
  "attributes": {
    "foo": "string"
  },
  "created_at": "2024-10-30T23:58:27.427722Z",
  "created_by_actor_id": "created_by_actor_id",
  "description": "description",
  "issuer_id": "issuer_id",
  "issuer_name": "issuer_name",
  "match": {
    "audience": "audience",
    "claims": {
      "foo": "string"
    },
    "condition": "condition",
    "subject_prefix": "subject_prefix"
  },
  "name": "prod-deploy-pipeline",
  "oauth_scope": "oauth_scope",
  "target": {
    "service_account_id": "svac_01SDCCSbTxrXDpWc1phhtcfK",
    "type": "service_account",
    "service_account_name": "service_account_name"
  },
  "token_lifetime_seconds": 0,
  "type": "federation_rule",
  "updated_at": "2024-10-30T23:58:27.427722Z",
  "updated_by_actor_id": "updated_by_actor_id",
  "workspace_id": "workspace_id",
  "workspace_ids": [
    "string"
  ]
}
```

#### Parameters

```ts
interface RuleCreateParams {
  /** Tagged ID of the federation issuer. */
  issuer_id: string;
  /** Conditions the verified JWT must satisfy for this rule to apply. At least one of `subject_prefix` (other than a wildcard-only value like `*`), `claims`, or `condition` is required; `audience` alone is not sufficient, and neither is an `iss` entry in `claims` that equals the issuer's own `issuer_url`. */
  match: FederationRuleMatch;
  /** Slug identifier (lowercase, digits, hyphens). Unique within the organization; a duplicate name returns 409. */
  name: string; // minLength: 1, maxLength: 255
  /** Space-separated OAuth scopes. With an OAuth token, you can set `workspace:developer` or `workspace:inference`. To set other scopes, such as `org:admin`, you may need a Console session. See [Permissions and constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript#permissions-and-constraints). */
  oauth_scope: string; // minLength: 1
  /** Identity that tokens minted via this rule act as. Currently always a `service_account` target. */
  target: ServiceAccountTarget;
  /** When true, enable this rule for every workspace in the org (including workspaces created later). */
  applies_to_all_workspaces?: boolean;
  /** Optional free-text description. */
  description?: string | null; // maxLength: 2000
  /** Lifetime in seconds for access tokens minted via this rule (60-86400). Defaults to 3600 (1h). Minted tokens are capped at `max(60, min(this value, 2 × remaining assertion validity))` seconds. */
  token_lifetime_seconds?: number; // minimum: 60, maximum: 86400
  /** Tagged ID of the workspace to enable this rule for. Required unless `applies_to_all_workspaces` is true. Additional workspaces can be added via the `/federation_rules/{federation_rule_id}/workspaces` sub-resource. */
  workspace_id?: string | null;
}
```

#### Returns

```ts
/** Authorization rule binding an external OIDC identity to Anthropic. Evaluates the match conditions and mints an OAuth access token for the resolved target, scoped to a single workspace where the rule is enabled (chosen by the caller at exchange time when the rule is enabled for more than one). For rules enabled via `workspace_ids` or `applies_to_all_workspaces`, the target service account must be a member of that workspace (it is implicitly a member of the default workspace); rules carrying only the legacy `workspace_id` binding do not enforce this. */
interface FederationRule {
  type: "federation_rule";
  /** Tagged ID of the federation rule. */
  id: string;
  /** When true, this rule is enabled for every workspace in the org (including ones created after the rule). `workspace_ids` is ignored at exchange time. */
  applies_to_all_workspaces: boolean;
  /** If set, this rule is archived and rejects token exchange. */
  archived_at: string | null; // format: date-time
  /** Tagged ID (`user_`/`svac_`) of the actor that archived this rule. */
  archived_by_actor_id: string | null;
  /** When this rule was created. */
  created_at: string; // format: date-time
  /** Tagged ID (`user_`/`svac_`) of the actor that created this rule. */
  created_by_actor_id: string | null;
  /** Optional free-text description. */
  description: string | null;
  /** Tagged ID of the issuer whose tokens this rule accepts. */
  issuer_id: string;
  /** Issuer's display name at read time. */
  issuer_name: string | null;
  /** Conditions the verified JWT must satisfy for this rule to apply. All populated matcher fields must pass. */
  match: FederationRuleMatch;
  /** Admin-chosen slug identifier. */
  name: string;
  /** Space-separated OAuth scopes granted on the minted token. */
  oauth_scope: string;
  /** What this rule targets. Check `type` before reading the other fields. Tokens minted via a rule whose target `type` is `service_account` act as that service account. */
  target: ServiceAccountTarget;
  /** Lifetime in seconds of access tokens minted via this rule. Minted tokens are capped at `max(60, min(this value, 2 × remaining assertion validity))` seconds. */
  token_lifetime_seconds: number;
  /** When this rule was last updated. */
  updated_at: string; // format: date-time
  /** Tagged ID (`user_`/`svac_`) of the actor that last updated this rule. */
  updated_by_actor_id: string | null;
  /** Tagged IDs of the workspaces this rule is enabled for. May be empty for older rules that only carry the legacy `workspace_id` binding. Ignored at exchange time when `applies_to_all_workspaces` is true (the list may still be non-empty). */
  workspace_ids: Array<string>;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Types

```ts
interface FederationRuleMatch {
  /** Exact match against the `aud` claim (any element if array). When omitted, the JWT's `aud` must still equal Anthropic's expected audience for the issuer; setting this field overrides that default. */
  audience?: string | null; // maxLength: 1024
  /** Exact-match `{claim: value}` pairs against top-level claims. Only string-valued claims can be matched; use `condition` for non-string claims. */
  claims?: Record<string, string> | null;
  /** CEL expression over claims for logic the structural fields can't express. Must evaluate to a boolean and may reference only the `claims` variable; a constant-true expression (such as `true`) is rejected with 400. */
  condition?: string | null; // maxLength: 4096
  /** Match the verified JWT `sub` claim. Exact match unless the value ends with `*`, in which case it is a prefix match. Example: `repo:my-org/my-repo:ref:refs/heads/main`. */
  subject_prefix?: string | null; // maxLength: 1024
}

interface ServiceAccountTarget {
  type: "service_account";
  /** Tagged ID of the service account to mint tokens for. */
  service_account_id: string;
  /** Service account's display name at read time. Ignored on writes. */
  service_account_name?: string | null;
}
```

### List Federation Rules

- Signature: `client.organization.federation.rules.list(query?: RuleListParams, options?: RequestOptions): PageCursor<FederationRule>`
- Endpoint: `GET /v1/organizations/federation_rules`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

List federation rules in your organization.

Optionally filter by issuer with `issuer_id`. Archived rules are excluded
unless `include_archived=true`.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const federationRule of client.organization.federation.rules.list()) {
  console.log(federationRule.id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "id": "fdrl_01SDCCSbTxrXDpWc1phhtcfK",
      "applies_to_all_workspaces": true,
      "archived_at": "2019-12-27T18:11:19.117Z",
      "archived_by_actor_id": "archived_by_actor_id",
      "attributes": {
        "foo": "string"
      },
      "created_at": "2024-10-30T23:58:27.427722Z",
      "created_by_actor_id": "created_by_actor_id",
      "description": "description",
      "issuer_id": "issuer_id",
      "issuer_name": "issuer_name",
      "match": {
        "audience": "audience",
        "claims": {
          "foo": "string"
        },
        "condition": "condition",
        "subject_prefix": "subject_prefix"
      },
      "name": "prod-deploy-pipeline",
      "oauth_scope": "oauth_scope",
      "target": {
        "service_account_id": "svac_01SDCCSbTxrXDpWc1phhtcfK",
        "type": "service_account",
        "service_account_name": "service_account_name"
      },
      "token_lifetime_seconds": 0,
      "type": "federation_rule",
      "updated_at": "2024-10-30T23:58:27.427722Z",
      "updated_by_actor_id": "updated_by_actor_id",
      "workspace_id": "workspace_id",
      "workspace_ids": [
        "string"
      ]
    }
  ],
  "next_page": "next_page"
}
```

#### Parameters

```ts
interface RuleListParams {
  /** Include archived resources. Defaults to false. */
  include_archived?: boolean; // query parameter
  /** Filter to rules referencing this federation issuer. */
  issuer_id?: string | null; // query parameter
  /** Number of results per page. */
  limit?: number; // query parameter, minimum: 1, maximum: 100
  /** Opaque cursor from a previous response's `next_page`. */
  page?: string | null; // query parameter
}
```

### Get Federation Rule

- Signature: `client.organization.federation.rules.retrieve(federationRuleID: string, options?: RequestOptions): FederationRule`
- Endpoint: `GET /v1/organizations/federation_rules/{federation_rule_id}`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

Retrieve a federation rule by its ID (`fdrl_...`).

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const federationRule = await client.organization.federation.rules.retrieve(
  "federation_rule_id"
);

console.log(federationRule.id);
```

#### Example response (200)

```json
{
  "id": "fdrl_01SDCCSbTxrXDpWc1phhtcfK",
  "applies_to_all_workspaces": true,
  "archived_at": "2019-12-27T18:11:19.117Z",
  "archived_by_actor_id": "archived_by_actor_id",
  "attributes": {
    "foo": "string"
  },
  "created_at": "2024-10-30T23:58:27.427722Z",
  "created_by_actor_id": "created_by_actor_id",
  "description": "description",
  "issuer_id": "issuer_id",
  "issuer_name": "issuer_name",
  "match": {
    "audience": "audience",
    "claims": {
      "foo": "string"
    },
    "condition": "condition",
    "subject_prefix": "subject_prefix"
  },
  "name": "prod-deploy-pipeline",
  "oauth_scope": "oauth_scope",
  "target": {
    "service_account_id": "svac_01SDCCSbTxrXDpWc1phhtcfK",
    "type": "service_account",
    "service_account_name": "service_account_name"
  },
  "token_lifetime_seconds": 0,
  "type": "federation_rule",
  "updated_at": "2024-10-30T23:58:27.427722Z",
  "updated_by_actor_id": "updated_by_actor_id",
  "workspace_id": "workspace_id",
  "workspace_ids": [
    "string"
  ]
}
```

#### Parameters

```ts
/** ID of the federation rule. */
federationRuleID: string; // path parameter
```

### Update Federation Rule

- Signature: `client.organization.federation.rules.update(federationRuleID: string, body: RuleUpdateParams, options?: RequestOptions): FederationRule`
- Endpoint: `POST /v1/organizations/federation_rules/{federation_rule_id}`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

Partially update a federation rule.

`issuer_id` is immutable. `match` and `target` are replaced as whole
objects when set. Referenced service accounts and workspaces must exist
in your organization; invalid references are rejected with a 400 error.
Archived rules cannot be updated; this returns 400. Create a new rule
instead. Rules on well-known shared issuers (GitHub Actions, GitLab,
Buildkite, Terraform Cloud, Google) must constrain tenant identity via
an identity-bearing claim, a tenant-pinning subject prefix (such as
`repo:YOUR_ORG/...`), or a CEL condition referencing one of those
identity claims (e.g. `claims.repository_owner`). On these issuers the
requirement is re-checked on every update; if an existing rule's stored
match does not yet constrain tenant identity, any update (even a rename
or description change) must also supply a conforming `match` in the same
request. With an OAuth token, you can
manage rules whose `oauth_scope` is `workspace:developer` or
`workspace:inference`. For other scopes, you may need a Console session. See
[Permissions and
constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript#permissions-and-constraints).

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const federationRule = await client.organization.federation.rules.update(
  "federation_rule_id",
  {}
);

console.log(federationRule.id);
```

#### Example response (200)

```json
{
  "id": "fdrl_01SDCCSbTxrXDpWc1phhtcfK",
  "applies_to_all_workspaces": true,
  "archived_at": "2019-12-27T18:11:19.117Z",
  "archived_by_actor_id": "archived_by_actor_id",
  "attributes": {
    "foo": "string"
  },
  "created_at": "2024-10-30T23:58:27.427722Z",
  "created_by_actor_id": "created_by_actor_id",
  "description": "description",
  "issuer_id": "issuer_id",
  "issuer_name": "issuer_name",
  "match": {
    "audience": "audience",
    "claims": {
      "foo": "string"
    },
    "condition": "condition",
    "subject_prefix": "subject_prefix"
  },
  "name": "prod-deploy-pipeline",
  "oauth_scope": "oauth_scope",
  "target": {
    "service_account_id": "svac_01SDCCSbTxrXDpWc1phhtcfK",
    "type": "service_account",
    "service_account_name": "service_account_name"
  },
  "token_lifetime_seconds": 0,
  "type": "federation_rule",
  "updated_at": "2024-10-30T23:58:27.427722Z",
  "updated_by_actor_id": "updated_by_actor_id",
  "workspace_id": "workspace_id",
  "workspace_ids": [
    "string"
  ]
}
```

#### Parameters

```ts
/** ID of the federation rule to update. */
federationRuleID: string; // path parameter

interface RuleUpdateParams {
  /** When true, enables this rule for every workspace in the org (including workspaces created later). Setting `false` is rejected with 400 if no workspace would remain enabled; a rule with only a legacy `workspace_id` binding continues to mint. */
  applies_to_all_workspaces?: boolean | null;
  /** Replaces the description. Omit to leave unchanged; send `null` to clear (the field is stored as an empty string). */
  description?: string | null; // maxLength: 2000
  /** Replaces the entire match object. All populated matcher fields must pass. */
  match?: FederationRuleMatch | null;
  /** Replaces the slug identifier (lowercase, digits, hyphens). Unique within the organization; a duplicate name returns 409. */
  name?: string | null; // minLength: 1, maxLength: 255
  /** Replaces the space-separated OAuth scopes granted on minted tokens. With an OAuth token, you can set `workspace:developer` or `workspace:inference`. To set other scopes, such as `org:admin`, you may need a Console session. See [Permissions and constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript#permissions-and-constraints). */
  oauth_scope?: string | null; // minLength: 1
  /** Replaces the entire target object. Currently always a `service_account` target. */
  target?: ServiceAccountTarget | null;
  /** Replaces the lifetime in seconds for access tokens minted via this rule (60-86400). Minted tokens are capped at `max(60, min(this value, 2 × remaining assertion validity))` seconds. */
  token_lifetime_seconds?: number | null; // minimum: 60, maximum: 86400
  /** Replaces the existing single workspace enablement (the previous one is removed). Rejected with 400 if the rule is enabled for more than one workspace; use the `/federation_rules/{federation_rule_id}/workspaces` sub-resource instead. */
  workspace_id?: string | null;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### Archive Federation Rule

- Signature: `client.organization.federation.rules.archive(federationRuleID: string, options?: RequestOptions): FederationRule`
- Endpoint: `POST /v1/organizations/federation_rules/{federation_rule_id}/archive`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

Archive a federation rule.

Token exchange through this rule stops immediately. Idempotent;
re-archiving returns the rule with its original `archived_at`. Archiving
clears the rule's workspace targeting (`workspace_id` and
`workspace_ids` are emptied). Tokens already minted before archive
remain valid until they expire. With an OAuth token, you can
manage rules whose `oauth_scope` is `workspace:developer` or
`workspace:inference`. For other scopes, you may need a Console session. See
[Permissions and
constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript#permissions-and-constraints).

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const federationRule = await client.organization.federation.rules.archive(
  "federation_rule_id"
);

console.log(federationRule.id);
```

#### Example response (200)

```json
{
  "id": "fdrl_01SDCCSbTxrXDpWc1phhtcfK",
  "applies_to_all_workspaces": true,
  "archived_at": "2019-12-27T18:11:19.117Z",
  "archived_by_actor_id": "archived_by_actor_id",
  "attributes": {
    "foo": "string"
  },
  "created_at": "2024-10-30T23:58:27.427722Z",
  "created_by_actor_id": "created_by_actor_id",
  "description": "description",
  "issuer_id": "issuer_id",
  "issuer_name": "issuer_name",
  "match": {
    "audience": "audience",
    "claims": {
      "foo": "string"
    },
    "condition": "condition",
    "subject_prefix": "subject_prefix"
  },
  "name": "prod-deploy-pipeline",
  "oauth_scope": "oauth_scope",
  "target": {
    "service_account_id": "svac_01SDCCSbTxrXDpWc1phhtcfK",
    "type": "service_account",
    "service_account_name": "service_account_name"
  },
  "token_lifetime_seconds": 0,
  "type": "federation_rule",
  "updated_at": "2024-10-30T23:58:27.427722Z",
  "updated_by_actor_id": "updated_by_actor_id",
  "workspace_id": "workspace_id",
  "workspace_ids": [
    "string"
  ]
}
```

#### Parameters

```ts
/** ID of the federation rule to archive. */
federationRuleID: string; // path parameter
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

## Organization › Federation › Rules › Workspaces

### Add Federation Rule Workspace

- Signature: `client.organization.federation.rules.workspaces.add(federationRuleID: string, body: WorkspaceAddParams, options?: RequestOptions): FederationRuleWorkspace`
- Endpoint: `POST /v1/organizations/federation_rules/{federation_rule_id}/workspaces`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

Enable a federation rule for a workspace.

Idempotent; re-enabling returns the existing enablement. The rule and
workspace must both belong to your organization. Membership of the
rule's target service account in this workspace is not checked at
enablement: token exchange into this workspace is rejected unless the
target is a member (it is implicitly a member of the default workspace).
Archived rules are rejected with 400. With an OAuth token, you can
manage rules whose `oauth_scope` is `workspace:developer` or
`workspace:inference`. For other scopes, you may need a Console session. See
[Permissions and
constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript#permissions-and-constraints).

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const federationRuleWorkspace = await client.organization.federation.rules.workspaces.add(
  "federation_rule_id",
  { workspace_id: "wrkspc_01AbCdEfGhJkLmNpQrStUvWx" }
);

console.log(federationRuleWorkspace.created_by_actor_id);
```

#### Example response (200)

```json
{
  "created_at": "2024-10-30T23:58:27.427722Z",
  "created_by_actor_id": "created_by_actor_id",
  "federation_rule_id": "federation_rule_id",
  "type": "federation_rule_workspace",
  "workspace_id": "workspace_id",
  "workspace_name": "workspace_name"
}
```

#### Parameters

```ts
/** ID of the federation rule. */
federationRuleID: string; // path parameter

interface WorkspaceAddParams {
  /** Tagged ID of the workspace to enable this rule for. */
  workspace_id: string;
}
```

#### Returns

```ts
interface FederationRuleWorkspace {
  type: "federation_rule_workspace";
  /** When this workspace was enabled for the rule. */
  created_at: string; // format: date-time
  /** Tagged ID (`user_...` or `svac_...`) of the actor that enabled this workspace for the rule, if known. */
  created_by_actor_id: string | null;
  /** Tagged ID of the federation rule. */
  federation_rule_id: string;
  /** Tagged ID of the workspace this rule is enabled for. */
  workspace_id: string;
  /** Workspace display name. Populated when listing; null in the enable response. */
  workspace_name: string | null;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### List Federation Rule Workspaces

- Signature: `client.organization.federation.rules.workspaces.list(federationRuleID: string, query?: WorkspaceListParams, options?: RequestOptions): PageCursor<FederationRuleWorkspace>`
- Endpoint: `GET /v1/organizations/federation_rules/{federation_rule_id}/workspaces`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

List workspaces where this federation rule is enabled.

Returns all workspace enablements in a single response; the `limit` and
`page` parameters are accepted but have no effect, and `next_page` is
always `null`. Returns explicit per-workspace enablements only; for
rules with `applies_to_all_workspaces` or a legacy single
`workspace_id`, check those fields on the rule itself.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const federationRuleWorkspace of client.organization.federation.rules.workspaces.list(
  "federation_rule_id"
)) {
  console.log(federationRuleWorkspace.created_by_actor_id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "created_at": "2024-10-30T23:58:27.427722Z",
      "created_by_actor_id": "created_by_actor_id",
      "federation_rule_id": "federation_rule_id",
      "type": "federation_rule_workspace",
      "workspace_id": "workspace_id",
      "workspace_name": "workspace_name"
    }
  ],
  "next_page": "next_page"
}
```

#### Parameters

```ts
/** ID of the federation rule. */
federationRuleID: string; // path parameter

interface WorkspaceListParams {
  /** Number of results per page. */
  limit?: number; // query parameter, minimum: 1, maximum: 100
  /** Opaque cursor from a previous response's `next_page`. */
  page?: string | null; // query parameter
}
```

### Remove Federation Rule Workspace

- Signature: `client.organization.federation.rules.workspaces.remove(workspaceID: string, params: WorkspaceRemoveParams, options?: RequestOptions): WorkspaceRemoveResponse`
- Endpoint: `DELETE /v1/organizations/federation_rules/{federation_rule_id}/workspaces/{workspace_id}`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

Disable a federation rule for a workspace.

Idempotent; succeeds even if the enablement was already removed. With an
OAuth token, you can manage rules whose `oauth_scope` is
`workspace:developer` or `workspace:inference`. For other scopes, you may
need a Console session. See [Permissions and
constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript#permissions-and-constraints).

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const workspace = await client.organization.federation.rules.workspaces.remove(
  "workspace_id",
  { federation_rule_id: "federation_rule_id" }
);

console.log(workspace.federation_rule_id);
```

#### Example response (200)

```json
{
  "federation_rule_id": "federation_rule_id",
  "type": "federation_rule_workspace_deleted",
  "workspace_id": "workspace_id"
}
```

#### Parameters

```ts
/** ID of the workspace to disable for. */
workspaceID: string; // path parameter

interface WorkspaceRemoveParams {
  /** ID of the federation rule. */
  federation_rule_id: string; // path parameter
}
```

#### Returns

```ts
interface WorkspaceRemoveResponse {
  type: "federation_rule_workspace_deleted";
  /** Tagged ID of the federation rule. */
  federation_rule_id: string;
  /** Tagged ID of the workspace named in the delete request. Removal is idempotent. */
  workspace_id: string;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

## Organization › Invites

### Create Invite

- Signature: `client.organization.invites.create(body: InviteCreateParams, options?: RequestOptions): OrganizationInvite`
- Endpoint: `POST /v1/organizations/invites`

Invite a user to join the organization by email.

On plans that draw members from a finite pool of purchased seats, the invite automatically consumes a seat from the lowest tier with availability; there is no seat-tier parameter. When no seat is free the request fails with a 400 error rather than purchasing a seat.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const organizationInvite = await client.organization.invites.create({
  email: "user@example.com",
  role: "user"
});

console.log(organizationInvite.id);
```

#### Example response (200)

```json
{
  "id": "invite_015gWxCN9Hfg2QhZwTK7Mdeu",
  "accepted_at": "2019-12-27T18:11:19.117Z",
  "email": "user@example.com",
  "expires_at": "2024-11-20T23:58:27.427722Z",
  "invited_at": "2024-10-30T23:58:27.427722Z",
  "rbac_group_ids": [
    "string"
  ],
  "role": "admin",
  "status": "pending",
  "type": "invite"
}
```

#### Parameters

```ts
interface InviteCreateParams {
  /** Email of the User. */
  email: string; // format: email
  /** Role for the invited User. The accepted values depend on the organization type. Console and API organizations accept `user`, `developer`, `billing`, and `claude_code_user`; `admin` cannot be assigned through the API. Claude Enterprise organizations accept `user` and `managed`; inviting with the `managed` role requires the `write:rbac_groups` scope in addition to `write:members`. */
  role: "billing" | "claude_code_user" | "developer" | "managed" | "user";
  /** RBAC group IDs to assign to the User when the Invite is accepted. A non-empty array is accepted only for a Claude Enterprise organization with RBAC groups, and requires the key to carry the `write:rbac_groups` scope. */
  rbac_group_ids?: Array<string>; // maxItems: 100
}
```

#### Returns

```ts
interface OrganizationInvite {
  /** Object type. For Invites, this is always `"invite"`. */
  type: "invite";
  /** ID of the Invite. */
  id: string;
  /** RFC 3339 datetime string indicating when the Invite was accepted, or null. */
  accepted_at: string | null; // format: date-time
  /** Email of the User being invited. */
  email: string;
  /** RFC 3339 datetime string indicating when the Invite expires. */
  expires_at: string; // format: date-time
  /** RFC 3339 datetime string indicating when the Invite was created. */
  invited_at: string; // format: date-time
  /** RBAC group IDs recorded on the Invite (Claude Enterprise organizations), to be assigned to the User when the Invite is accepted. `[]` when none. */
  rbac_group_ids: Array<string>;
  /** Organization role of the User. */
  role: OrganizationRole;
  /** Status of the Invite. */
  status: "accepted" | "deleted" | "expired" | "pending";
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `AlreadyMemberError` (HTTP status 400, error code `already_member`)

  The email address already belongs to a user in the organization. The message names the user.

- `CannotInviteEmailsWithUnverifiedDomainsError` (HTTP status 400, error code `cannot_invite_emails_with_unverified_domains`)

  The email address's domain is not one of the verified domains of the organization's parent organization.

- `EmailDomainNotAllowedError` (HTTP status 400, error code `email_domain_not_allowed`)

  The organization restricts invites to an allowed list of email domains, and the list is empty or does not include the email address's domain.

- `InviteAlreadyExistsError` (HTTP status 400, error code `invite_already_exists`)

  A pending invite already exists for the email address. The message names the invite.

- `OrgMemberLimitExceededError` (HTTP status 400, error code `org_member_limit_exceeded`)

  The organization has reached the member limit that Anthropic set for it. Pending invites count toward the limit.

- `RBACGroupGrantsOwnerAccessError` (HTTP status 400, error code `rbac_group_grants_owner_access`)

  A role attached to an RBAC Group in the request grants owner access, so this API does not add members to that group (directly or through an invite), remove its members, or delete it. Make the change in the organization's admin settings in Claude.

- `RBACGroupOwnerAccessUnconfirmedError` (HTTP status 400, error code `rbac_group_owner_access_unconfirmed`)

  The API could not finish checking whether an RBAC Group in the request grants owner access, so it made no change. Retrying the same request will not help. Make the change in the organization's admin settings in Claude.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Types

```ts
type OrganizationRole = "admin" | "billing" | "claude_code_user" | "developer" | "managed" | "membership_admin" | "owner" | "primary_owner" | "user";
```

### List Invites

- Signature: `client.organization.invites.list(query?: InviteListParams, options?: RequestOptions): Page<OrganizationInvite>`
- Endpoint: `GET /v1/organizations/invites`

List the organization's invites.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const organizationInvite of client.organization.invites.list()) {
  console.log(organizationInvite.id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "id": "invite_015gWxCN9Hfg2QhZwTK7Mdeu",
      "accepted_at": "2019-12-27T18:11:19.117Z",
      "email": "user@example.com",
      "expires_at": "2024-11-20T23:58:27.427722Z",
      "invited_at": "2024-10-30T23:58:27.427722Z",
      "rbac_group_ids": [
        "string"
      ],
      "role": "admin",
      "status": "pending",
      "type": "invite"
    }
  ],
  "first_id": "first_id",
  "has_more": true,
  "last_id": "last_id"
}
```

#### Parameters

```ts
interface InviteListParams {
  /** ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately after this object. */
  after_id?: string; // query parameter
  /** ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately before this object. */
  before_id?: string; // query parameter
  /** Filter by the email address the Invite was sent to. Matches the same way as the Users list's `email` filter (normalized, case-insensitive). */
  email?: string; // query parameter, format: email
  /** Number of items to return per page. Defaults to `20`. Ranges from `1` to `1000`. */
  limit?: number; // query parameter, minimum: 1, maximum: 1000
  /** Filter to items whose `role` equals one of the supplied values. Repeatable; values are OR'ed together. Accepted values depend on the organization type: Console and API organizations accept `user`, `developer`, `billing`, `admin`, and `claude_code_user`; Claude Enterprise organizations accept `user`, `owner`, `primary_owner`, `membership_admin`, and `managed`. */
  roles?: Array<string>; // query parameter
  /** Filter by Invite status. Repeatable; values are OR'ed together. Omit to return `pending`, `accepted`, and `expired` Invites alike. */
  statuses?: Array<"accepted" | "expired" | "pending">; // query parameter
}
```

### Get Invite

- Signature: `client.organization.invites.retrieve(inviteID: string, options?: RequestOptions): OrganizationInvite`
- Endpoint: `GET /v1/organizations/invites/{invite_id}`

Retrieve an invite by ID.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const organizationInvite = await client.organization.invites.retrieve("invite_id");

console.log(organizationInvite.id);
```

#### Example response (200)

```json
{
  "id": "invite_015gWxCN9Hfg2QhZwTK7Mdeu",
  "accepted_at": "2019-12-27T18:11:19.117Z",
  "email": "user@example.com",
  "expires_at": "2024-11-20T23:58:27.427722Z",
  "invited_at": "2024-10-30T23:58:27.427722Z",
  "rbac_group_ids": [
    "string"
  ],
  "role": "admin",
  "status": "pending",
  "type": "invite"
}
```

#### Parameters

```ts
/** ID of the Invite. */
inviteID: string; // path parameter
```

### Delete Invite

- Signature: `client.organization.invites.delete(inviteID: string, options?: RequestOptions): InviteDeleteResponse`
- Endpoint: `DELETE /v1/organizations/invites/{invite_id}`

Delete a pending invite.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const invite = await client.organization.invites.delete("invite_id");

console.log(invite.id);
```

#### Example response (200)

```json
{
  "id": "invite_015gWxCN9Hfg2QhZwTK7Mdeu",
  "invite_id": "invite_015gWxCN9Hfg2QhZwTK7Mdeu",
  "type": "invite_deleted"
}
```

#### Parameters

```ts
/** ID of the Invite. */
inviteID: string; // path parameter
```

#### Returns

```ts
interface InviteDeleteResponse {
  /** Deleted object type. For Invites, this is always `"invite_deleted"`. */
  type: "invite_deleted";
  /** ID of the Invite. */
  invite_id: string;
  /**
   * ID of the Invite.
   * @deprecated Use `invite_id` instead; `id` always has the same value.
   */
  id: string;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

## Organization › Service Accounts

### Create Service Account

- Signature: `client.organization.serviceAccounts.create(body: ServiceAccountCreateParams, options?: RequestOptions): ServiceAccount`
- Endpoint: `POST /v1/organizations/service_accounts`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

Create a service account.

A service account is a named workload identity that federation rules
target. `organization_role` is `developer` (default) or `admin`. A token
with `org:admin` scope can do only what the service account's roles allow.
To create an `admin`-role service account, you may need an interactive
credential (a user OAuth token or a Console session). See [Permissions and
constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript#permissions-and-constraints).

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const serviceAccount = await client.organization.serviceAccounts.create({
  name: "ci-deploy-bot"
});

console.log(serviceAccount.id);
```

#### Example response (200)

```json
{
  "id": "svac_01SDCCSbTxrXDpWc1phhtcfK",
  "archived_at": "2019-12-27T18:11:19.117Z",
  "archived_by_actor_id": "archived_by_actor_id",
  "created_at": "2024-10-30T23:58:27.427722Z",
  "created_by_actor_id": "created_by_actor_id",
  "description": "description",
  "name": "ci-deploy-bot",
  "organization_role": "admin",
  "type": "service_account",
  "updated_at": "2024-10-30T23:58:27.427722Z",
  "updated_by_actor_id": "updated_by_actor_id"
}
```

#### Parameters

```ts
interface ServiceAccountCreateParams {
  /** Slug identifier (lowercase, digits, hyphens). Unique within the organization; a duplicate name returns 409. */
  name: string; // minLength: 1, maxLength: 255
  /** Optional free-text description. */
  description?: string | null; // maxLength: 2000
  /** Org-level role. Defaults to `developer`. */
  organization_role?: "admin" | "developer";
}
```

#### Returns

```ts
/** Named non-human identity within the caller's organization. A service account is a pure identity: name + org. Authorization lives on whatever references it (federation rules). */
interface ServiceAccount {
  type: "service_account";
  /** Tagged ID of the service account. */
  id: string;
  /** If set, this service account is archived. */
  archived_at: string | null; // format: date-time
  /** Tagged ID (`user_`/`svac_`) of the actor that archived this service account. */
  archived_by_actor_id: string | null;
  /** When this service account was created. */
  created_at: string; // format: date-time
  /** Tagged ID (`user_`/`svac_`) of the actor that created this service account. */
  created_by_actor_id: string | null;
  /** Optional free-text description. */
  description: string | null;
  /** Admin-chosen slug identifier. */
  name: string;
  /** Org-level role. A token with `org:admin` scope can do only what the service account's roles allow. Rules granting `org:admin` are managed in the Console. */
  organization_role: "admin" | "developer";
  /** When this service account was last updated. */
  updated_at: string; // format: date-time
  /** Tagged ID (`user_`/`svac_`) of the actor that last updated this service account. */
  updated_by_actor_id: string | null;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### List Service Accounts

- Signature: `client.organization.serviceAccounts.list(query?: ServiceAccountListParams, options?: RequestOptions): PageCursor<ServiceAccount>`
- Endpoint: `GET /v1/organizations/service_accounts`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

List service accounts in the caller's organization.

Results are ordered by creation time, newest first. Use `limit` and the
`next_page` cursor to paginate; set `include_archived=true` to include
archived service accounts.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const serviceAccount of client.organization.serviceAccounts.list()) {
  console.log(serviceAccount.id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "id": "svac_01SDCCSbTxrXDpWc1phhtcfK",
      "archived_at": "2019-12-27T18:11:19.117Z",
      "archived_by_actor_id": "archived_by_actor_id",
      "created_at": "2024-10-30T23:58:27.427722Z",
      "created_by_actor_id": "created_by_actor_id",
      "description": "description",
      "name": "ci-deploy-bot",
      "organization_role": "admin",
      "type": "service_account",
      "updated_at": "2024-10-30T23:58:27.427722Z",
      "updated_by_actor_id": "updated_by_actor_id"
    }
  ],
  "next_page": "next_page"
}
```

#### Parameters

```ts
interface ServiceAccountListParams {
  /** Include archived resources. Defaults to false. */
  include_archived?: boolean; // query parameter
  /** Number of results per page. */
  limit?: number; // query parameter, minimum: 1, maximum: 100
  /** Opaque cursor from a previous response's `next_page`. */
  page?: string | null; // query parameter
}
```

### Get Service Account

- Signature: `client.organization.serviceAccounts.retrieve(serviceAccountID: string, options?: RequestOptions): ServiceAccount`
- Endpoint: `GET /v1/organizations/service_accounts/{service_account_id}`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

Retrieve a service account by its ID (`svac_...`).

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const serviceAccount = await client.organization.serviceAccounts.retrieve(
  "service_account_id"
);

console.log(serviceAccount.id);
```

#### Example response (200)

```json
{
  "id": "svac_01SDCCSbTxrXDpWc1phhtcfK",
  "archived_at": "2019-12-27T18:11:19.117Z",
  "archived_by_actor_id": "archived_by_actor_id",
  "created_at": "2024-10-30T23:58:27.427722Z",
  "created_by_actor_id": "created_by_actor_id",
  "description": "description",
  "name": "ci-deploy-bot",
  "organization_role": "admin",
  "type": "service_account",
  "updated_at": "2024-10-30T23:58:27.427722Z",
  "updated_by_actor_id": "updated_by_actor_id"
}
```

#### Parameters

```ts
/** ID of the service account. */
serviceAccountID: string; // path parameter
```

### Update Service Account

- Signature: `client.organization.serviceAccounts.update(serviceAccountID: string, body: ServiceAccountUpdateParams, options?: RequestOptions): ServiceAccount`
- Endpoint: `POST /v1/organizations/service_accounts/{service_account_id}`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

Update a service account.

Only `description` and `organization_role` are mutable; `name` cannot be
changed. Archived service accounts cannot be updated; this returns 400.
To set `organization_role` to `admin` (even when unchanged), you may need an
interactive credential (a user OAuth token or a Console session). See
[Permissions and
constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript#permissions-and-constraints).

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const serviceAccount = await client.organization.serviceAccounts.update(
  "service_account_id",
  {}
);

console.log(serviceAccount.id);
```

#### Example response (200)

```json
{
  "id": "svac_01SDCCSbTxrXDpWc1phhtcfK",
  "archived_at": "2019-12-27T18:11:19.117Z",
  "archived_by_actor_id": "archived_by_actor_id",
  "created_at": "2024-10-30T23:58:27.427722Z",
  "created_by_actor_id": "created_by_actor_id",
  "description": "description",
  "name": "ci-deploy-bot",
  "organization_role": "admin",
  "type": "service_account",
  "updated_at": "2024-10-30T23:58:27.427722Z",
  "updated_by_actor_id": "updated_by_actor_id"
}
```

#### Parameters

```ts
/** ID of the service account to update. */
serviceAccountID: string; // path parameter

interface ServiceAccountUpdateParams {
  /** Replaces the description. Omit to leave unchanged; send `null` to clear (the field is stored as an empty string). */
  description?: string | null; // maxLength: 2000
  /** Replaces the org-level role. Omit or send `null` to leave unchanged. */
  organization_role?: "admin" | "developer" | null;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### Archive Service Account

- Signature: `client.organization.serviceAccounts.archive(serviceAccountID: string, options?: RequestOptions): ServiceAccount`
- Endpoint: `POST /v1/organizations/service_accounts/{service_account_id}/archive`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

Archive a service account.

Idempotent; re-archiving returns the service account with its original
`archived_at`. Rejected with 400 if any live (non-archived) federation
rule still targets this service account, same as issuer archival; archive
those rules first or change their target to another service account.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const serviceAccount = await client.organization.serviceAccounts.archive("service_account_id");

console.log(serviceAccount.id);
```

#### Example response (200)

```json
{
  "id": "svac_01SDCCSbTxrXDpWc1phhtcfK",
  "archived_at": "2019-12-27T18:11:19.117Z",
  "archived_by_actor_id": "archived_by_actor_id",
  "created_at": "2024-10-30T23:58:27.427722Z",
  "created_by_actor_id": "created_by_actor_id",
  "description": "description",
  "name": "ci-deploy-bot",
  "organization_role": "admin",
  "type": "service_account",
  "updated_at": "2024-10-30T23:58:27.427722Z",
  "updated_by_actor_id": "updated_by_actor_id"
}
```

#### Parameters

```ts
/** ID of the service account to archive. */
serviceAccountID: string; // path parameter
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `APIKeyRequesterUnconfirmedError` (HTTP status 403, error code `api_key_requester_unconfirmed`)

  The API could not confirm that this request came from your organization, so it refused a change to an API key. If you were updating an API key, the key did not change. If you were archiving a service account, it is archived, but some of its API keys are not. If you were removing a user, they are still a member, but they may be signed out and some of their API keys may be turned off. It is safe to send the same request again. If the error continues, contact Anthropic support and give them the `request_id` from this response.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

## Organization › Service Accounts › Workspaces

### Add Workspace To Service Account

- Signature: `client.organization.serviceAccounts.workspaces.add(serviceAccountID: string, body: WorkspaceAddParams, options?: RequestOptions): ServiceAccountWorkspaceMember`
- Endpoint: `POST /v1/organizations/service_accounts/{service_account_id}/workspaces`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

Add a service account to a workspace with the given `workspace_role`.

Mirror of `POST /workspaces/{workspace_id}/service_accounts`, addressed
from the service-account side; both create the same membership. If the
service account is already an explicit member of the workspace, its
`workspace_role` is replaced with the value supplied here. Archived
workspaces return 400. Archived service accounts cannot be added and are
rejected.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const serviceAccountWorkspaceMember = await client.organization.serviceAccounts.workspaces.add(
  "service_account_id",
  { workspace_id: "workspace_id", workspace_role: "workspace_admin" }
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
/** ID of the service account. */
serviceAccountID: string; // path parameter

interface WorkspaceAddParams {
  /** Tagged workspace ID to add the service account to. */
  workspace_id: string;
  /** Role to assign to the service account in this workspace. */
  workspace_role: NoBillingWorkspaceRole;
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

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Types

```ts
type NoBillingWorkspaceRole = "workspace_admin" | "workspace_developer" | "workspace_restricted_developer" | "workspace_user";

type WorkspaceRole = "workspace_admin" | "workspace_billing" | "workspace_developer" | "workspace_restricted_developer" | "workspace_user";
```

### List Workspaces For Service Account

- Signature: `client.organization.serviceAccounts.workspaces.list(serviceAccountID: string, query?: WorkspaceListParams, options?: RequestOptions): PageCursor<ServiceAccountWorkspaceMember>`
- Endpoint: `GET /v1/organizations/service_accounts/{service_account_id}/workspaces`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

List the workspaces a service account is a member of.

Each entry includes the service account's `workspace_role` in that
workspace. Use `limit` and the `next_page` cursor to paginate. When the
service account has no explicit default-workspace membership, the
implicit (`implicit: true`) membership is returned as the first entry on
the first page; with `limit=1` the first page may return up to 2 entries
(the implicit entry plus one explicit membership) so a pagination cursor
can be derived. Memberships are returned only while
the service account is active. Without a `page` cursor, an archived
service account returns an empty list. A `page` cursor that does not
match an active membership returns a 400 invalid-request error. A cursor
stops matching when the membership is removed, the workspace is deleted,
or the service account is archived. Restart pagination from the first
page to recover.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const serviceAccountWorkspaceMember of client.organization.serviceAccounts.workspaces.list(
  "service_account_id"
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
/** ID of the service account. */
serviceAccountID: string; // path parameter

interface WorkspaceListParams {
  /** Number of results per page. */
  limit?: number; // query parameter, minimum: 1, maximum: 100
  /** Opaque cursor from a previous response's `next_page`. */
  page?: string | null; // query parameter
}
```

### Remove Workspace From Service Account

- Signature: `client.organization.serviceAccounts.workspaces.remove(workspaceID: string, params: WorkspaceRemoveParams, options?: RequestOptions): WorkspaceRemoveResponse`
- Endpoint: `DELETE /v1/organizations/service_accounts/{service_account_id}/workspaces/{workspace_id}`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=typescript).

Remove a service account from a workspace.

Mirror of `DELETE /workspaces/{workspace_id}/service_accounts/{service_account_id}`,
addressed from the service-account side. Removal is idempotent (returns
200 even if the membership was already removed). A DELETE against the
implicit default-workspace membership returns 200 but is a no-op and the
membership persists; deleting an explicit default-workspace row reverts
to the implicit `workspace_user` membership. Archived workspaces return
400.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const workspace = await client.organization.serviceAccounts.workspaces.remove("workspace_id", {
  service_account_id: "service_account_id"
});

console.log(workspace.service_account_id);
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
/** ID of the workspace. */
workspaceID: string; // path parameter

interface WorkspaceRemoveParams {
  /** ID of the service account. */
  service_account_id: string; // path parameter
}
```

#### Returns

```ts
interface WorkspaceRemoveResponse {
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

## Organization › Users

### List Users

- Signature: `client.organization.users.list(query?: UserListParams, options?: RequestOptions): Page<OrganizationUser>`
- Endpoint: `GET /v1/organizations/users`

List the organization's members.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const organizationUser of client.organization.users.list()) {
  console.log(organizationUser.id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
      "added_at": "2024-10-30T23:58:27.427722Z",
      "email": "user@example.com",
      "name": "Jane Doe",
      "role": "admin",
      "type": "user"
    }
  ],
  "first_id": "first_id",
  "has_more": true,
  "last_id": "last_id"
}
```

#### Parameters

```ts
interface UserListParams {
  /** ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately after this object. */
  after_id?: string; // query parameter
  /** ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately before this object. */
  before_id?: string; // query parameter
  /** Filter by user email. */
  email?: string; // query parameter, format: email
  /** Number of items to return per page. Defaults to `20`. Ranges from `1` to `1000`. */
  limit?: number; // query parameter, minimum: 1, maximum: 1000
  /** Filter to items whose `role` equals one of the supplied values. Repeatable; values are OR'ed together. Accepted values depend on the organization type: Console and API organizations accept `user`, `developer`, `billing`, `admin`, and `claude_code_user`; Claude Enterprise organizations accept `user`, `owner`, `primary_owner`, `membership_admin`, and `managed`. */
  roles?: Array<string>; // query parameter
}
```

#### Returns

```ts
interface OrganizationUser {
  /** Object type. For Users, this is always `"user"`. */
  type: "user";
  /** ID of the User. */
  id: string;
  /** RFC 3339 datetime string indicating when the User joined the Organization. */
  added_at: string; // format: date-time
  /** Email of the User. */
  email: string;
  /** Name of the User. */
  name: string;
  /** Organization role of the User. */
  role: OrganizationRole;
}
```

### Get User

- Signature: `client.organization.users.retrieve(userID: string, options?: RequestOptions): OrganizationUser`
- Endpoint: `GET /v1/organizations/users/{user_id}`

Retrieve a member of the organization by user ID.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const organizationUser = await client.organization.users.retrieve("user_id");

console.log(organizationUser.id);
```

#### Example response (200)

```json
{
  "id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
  "added_at": "2024-10-30T23:58:27.427722Z",
  "email": "user@example.com",
  "name": "Jane Doe",
  "role": "admin",
  "type": "user"
}
```

#### Parameters

```ts
/** ID of the User. */
userID: string; // path parameter
```

### Update User

- Signature: `client.organization.users.update(userID: string, body: UserUpdateParams, options?: RequestOptions): OrganizationUser`
- Endpoint: `POST /v1/organizations/users/{user_id}`

Update a member's organization role.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const organizationUser = await client.organization.users.update("user_id", { role: "user" });

console.log(organizationUser.id);
```

#### Example response (200)

```json
{
  "id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
  "added_at": "2024-10-30T23:58:27.427722Z",
  "email": "user@example.com",
  "name": "Jane Doe",
  "role": "admin",
  "type": "user"
}
```

#### Parameters

```ts
/** ID of the User. */
userID: string; // path parameter

interface UserUpdateParams {
  /** New role for the User. The accepted values depend on the organization type. Console and API organizations accept `user`, `developer`, `billing`, and `claude_code_user`; `admin` cannot be assigned through the API. Claude Enterprise organizations accept `user` and `managed`; changing a User's role to `managed` requires the `write:rbac_groups` scope in addition to `write:members`. */
  role: "billing" | "claude_code_user" | "developer" | "managed" | "user";
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### Remove User

- Signature: `client.organization.users.remove(userID: string, options?: RequestOptions): UserRemoveResponse`
- Endpoint: `DELETE /v1/organizations/users/{user_id}`

Remove a member from the organization.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const user = await client.organization.users.remove("user_id");

console.log(user.id);
```

#### Example response (200)

```json
{
  "id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
  "type": "user_deleted",
  "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
}
```

#### Parameters

```ts
/** ID of the User. */
userID: string; // path parameter
```

#### Returns

```ts
interface UserRemoveResponse {
  /** Deleted object type. For Users, this is always `"user_deleted"`. */
  type: "user_deleted";
  /** ID of the User. */
  user_id: string;
  /**
   * ID of the User.
   * @deprecated Use `user_id` instead; `id` always has the same value.
   */
  id: string;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `CannotRemoveLastMemberError` (HTTP status 400, error code `cannot_remove_last_member`)

  The user is the organization's only member. Add another member before removing this one.

- `APIKeyRequesterUnconfirmedError` (HTTP status 403, error code `api_key_requester_unconfirmed`)

  The API could not confirm that this request came from your organization, so it refused a change to an API key. If you were updating an API key, the key did not change. If you were archiving a service account, it is archived, but some of its API keys are not. If you were removing a user, they are still a member, but they may be signed out and some of their API keys may be turned off. It is safe to send the same request again. If the error continues, contact Anthropic support and give them the `request_id` from this response.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

- `ConcurrentMembershipChangeError` (HTTP status 409, error code `concurrent_membership_change`)

  Another change to the organization's members is in progress. Retry the request once it completes.

## Organization › Workspaces

### List Workspaces

- Signature: `client.organization.workspaces.list(query?: WorkspaceListParams, options?: RequestOptions): Page<Workspace>`
- Endpoint: `GET /v1/organizations/workspaces`

#### Example request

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

#### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

// Automatically fetches more pages as needed.
for await (const workspace of client.organization.workspaces.list()) {
  console.log(workspace.id);
}
```

#### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

// Automatically fetches more pages as needed.
for await (const workspace of client.organization.workspaces.list()) {
  console.log(workspace.id);
}
```

#### Example response (200)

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

#### Parameters

```ts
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

#### Returns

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

#### Types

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

### Create Workspace

- Signature: `client.organization.workspaces.create(body: WorkspaceCreateParams, options?: RequestOptions): Workspace`
- Endpoint: `POST /v1/organizations/workspaces`

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const workspace = await client.organization.workspaces.create({ name: "Workspace Name" });

console.log(workspace.id);
```

#### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const workspace = await client.organization.workspaces.create({ name: "Workspace Name" });

console.log(workspace.id);
```

#### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const workspace = await client.organization.workspaces.create({ name: "Workspace Name" });

console.log(workspace.id);
```

#### Example response (200)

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

#### Parameters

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

#### Errors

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

#### Types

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

### Get Workspace

- Signature: `client.organization.workspaces.retrieve(workspaceID: string, options?: RequestOptions): Workspace`
- Endpoint: `GET /v1/organizations/workspaces/{workspace_id}`

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const workspace = await client.organization.workspaces.retrieve("workspace_id");

console.log(workspace.id);
```

#### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const workspace = await client.organization.workspaces.retrieve("workspace_id");

console.log(workspace.id);
```

#### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const workspace = await client.organization.workspaces.retrieve("workspace_id");

console.log(workspace.id);
```

#### Example response (200)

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

#### Parameters

```ts
/** ID of the Workspace. */
workspaceID: string; // path parameter
```

### Update Workspace

- Signature: `client.organization.workspaces.update(workspaceID: string, body: WorkspaceUpdateParams, options?: RequestOptions): Workspace`
- Endpoint: `POST /v1/organizations/workspaces/{workspace_id}`

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const workspace = await client.organization.workspaces.update("workspace_id", {});

console.log(workspace.id);
```

#### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const workspace = await client.organization.workspaces.update("workspace_id", {});

console.log(workspace.id);
```

#### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const workspace = await client.organization.workspaces.update("workspace_id", {});

console.log(workspace.id);
```

#### Example response (200)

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

#### Parameters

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

#### Errors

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

#### Types

```ts
interface DataResidencyUpdateConfig {
  /** Permitted inference geo values. Use 'unrestricted' to allow all geos, or a list of specific geos. */
  allowed_inference_geos?: Array<AllowedInferenceGeo> | "unrestricted" | null;
  /** Default inference geo applied when requests omit the parameter. Must be a member of `allowed_inference_geos` unless `allowed_inference_geos` is `"unrestricted"`. */
  default_inference_geo?: "global" | "us" | null;
}
```

### Archive Workspace

- Signature: `client.organization.workspaces.archive(workspaceID: string, options?: RequestOptions): Workspace`
- Endpoint: `POST /v1/organizations/workspaces/{workspace_id}/archive`

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const workspace = await client.organization.workspaces.archive("workspace_id");

console.log(workspace.id);
```

#### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const workspace = await client.organization.workspaces.archive("workspace_id");

console.log(workspace.id);
```

#### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const workspace = await client.organization.workspaces.archive("workspace_id");

console.log(workspace.id);
```

#### Example response (200)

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

#### Parameters

```ts
workspaceID: string; // path parameter
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

- `StorageAttachedDuringArchiveError` (HTTP status 409, error code `storage_attached_during_archive`)

  The Workspace was archived, but External Storage was attached to it during the archive and is still attached. To detach it, archive the Workspace again as a caller with the `data-controls:external-storage:attach` permission.

## Organization › Workspaces › Rate Limits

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

## Organization › Workspaces › Members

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

## Organization › Workspaces › Service Accounts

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

## Organization › Rate Limits

### List Organization Rate Limits

- Signature: `client.organization.rateLimits.list(query?: RateLimitListParams, options?: RequestOptions): PageCursor<OrganizationRateLimit>`
- Endpoint: `GET /v1/organizations/rate_limits`

List Messages API rate limits for your organization.

Each entry corresponds to one rate-limit group (either a model family
or an API-surface category such as the Message Batches API or the web
search tool) and contains the set of limiter values that apply to it.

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
for await (const organizationRateLimit of client.organization.rateLimits.list()) {
  console.log(organizationRateLimit.id);
}
```

#### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

// Automatically fetches more pages as needed.
for await (const organizationRateLimit of client.organization.rateLimits.list()) {
  console.log(organizationRateLimit.id);
}
```

#### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

// Automatically fetches more pages as needed.
for await (const organizationRateLimit of client.organization.rateLimits.list()) {
  console.log(organizationRateLimit.id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "id": "id",
      "group": {
        "id": "id",
        "display_name": "display_name",
        "type": "model_group"
      },
      "limits": [
        {
          "type": "type",
          "value": 0
        }
      ],
      "models": [
        "string"
      ],
      "type": "rate_limit"
    }
  ],
  "next_page": "next_page"
}
```

#### Parameters

```ts
interface RateLimitListParams {
  /** Filter by group type. */
  group_type?: "batch" | "files" | "model_group" | "skills" | "token_count" | "web_search" | null; // query parameter
  /** Maximum number of items to return per page. Ranges from `1` to `1000`. When omitted, every remaining entry is returned in a single page and `next_page` is `null`. */
  limit?: number | null; // query parameter, minimum: 1, maximum: 1000
  /** Filter to the single entry containing this model. Accepts full model names and aliases. Returns 404 if the model is not found or has no rate limits for this organization. */
  model?: string | null; // query parameter
  /** Opaque cursor from a previous response's `next_page`. */
  page?: string | null; // query parameter
}
```

#### Returns

```ts
interface OrganizationRateLimit {
  /** Object type. Always `rate_limit` for organization rate-limit entries. */
  type: "rate_limit";
  /** Identifier of this rate-limit entry. It is stable within the organization and differs between organizations; the group's own identifier is `group.id`. Pass it as `rate_limit_id` to set a workspace's overrides for this group. */
  id: string;
  /** The rate-limit group this entry's limits apply to. */
  group: OrganizationRateLimitModelGroup | OrganizationRateLimitBatchGroup | OrganizationRateLimitTokenCountGroup | OrganizationRateLimitFilesGroup | OrganizationRateLimitSkillsGroup | OrganizationRateLimitWebSearchGroup;
  /** The limiter values that apply to this group. */
  limits: Array<OrganizationRateLimitValue>;
  /** Model names this entry's limits apply to, including aliases. `null` when `group.type` is not `"model_group"`. The list covers the models your organization has access to, so it can differ between organizations. */
  models: Array<string> | null;
}
```

#### Types

```ts
interface OrganizationRateLimitValue {
  /** The limiter type (for example, `requests_per_minute` or `input_tokens_per_minute_cache_aware`). */
  type: string;
  /** The configured limit value for this limiter type. */
  value: number;
}
```

## Organization › Compliance Settings

### Get Compliance Settings

- Signature: `client.organization.complianceSettings.retrieve(options?: RequestOptions): OrganizationComplianceSettings`
- Endpoint: `GET /v1/organizations/compliance_settings`

Retrieve your organization's Compliance Settings.

Compliance Settings is a singleton resource: there is exactly one per
organization, addressed without an identifier. The `state` field reflects
whether the Compliance API is enabled. An organization with a parent
organization reads the state inherited from the parent's configuration.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const organizationComplianceSettings = await client.organization.complianceSettings.retrieve();

console.log(organizationComplianceSettings.state);
```

#### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const organizationComplianceSettings = await client.organization.complianceSettings.retrieve();

console.log(organizationComplianceSettings.state);
```

#### Example response (200)

```json
{
  "state": {
    "type": "enabled"
  },
  "type": "compliance_settings"
}
```

#### Returns

```ts
interface OrganizationComplianceSettings {
  type: "compliance_settings";
  /** Whether the Compliance API is enabled for this organization. */
  state: ComplianceSettingsState;
}
```

#### Types

```ts
type ComplianceSettingsState = ComplianceSettingsStateEnabled | ComplianceSettingsStateDisabled;

interface ComplianceSettingsStateEnabled {
  type: "enabled";
}

interface ComplianceSettingsStateDisabled {
  type: "disabled";
}
```

### Update Compliance Settings

- Signature: `client.organization.complianceSettings.update(body: ComplianceSettingUpdateParams, options?: RequestOptions): OrganizationComplianceSettings`
- Endpoint: `POST /v1/organizations/compliance_settings`

Update your organization's Compliance Settings.

Setting `state` to `enabled` turns on the Compliance API and begins
capturing organization activity events. Setting it to `disabled` turns
both off. Access Transparency events are an exception: they are still
captured while the Compliance API is disabled, and the Compliance API
activity feed returns them once it is enabled again. `state` reflects
whether the Compliance API is enabled.

A request that sets `state` to its current value succeeds and leaves the
resource unchanged. Automated provisioning never disables compliance
settings.

A `disabled` request that would turn the Compliance API off can be refused
with a 400 error (`error_code` `compliance_api_in_use`) if the organization
has a feature that requires it. The error message says which feature.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const organizationComplianceSettings = await client.organization.complianceSettings.update({
  state: { type: "enabled" }
});

console.log(organizationComplianceSettings.state);
```

#### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const organizationComplianceSettings = await client.organization.complianceSettings.update({
  state: { type: "enabled" }
});

console.log(organizationComplianceSettings.state);
```

#### Example response (200)

```json
{
  "state": {
    "type": "enabled"
  },
  "type": "compliance_settings"
}
```

#### Parameters

```ts
interface ComplianceSettingUpdateParams {
  /** Desired state. Accepts the string shorthand "enabled" or "disabled" in place of the object form; the response always returns the canonical object form. */
  state: ComplianceSettingsStateParam;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `ComplianceAPIInUseError` (HTTP status 400, error code `compliance_api_in_use`)

  The Compliance API can't be disabled because the organization has a feature that requires it. The error message says which feature. For help, contact Anthropic support.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Types

```ts
type ComplianceSettingsStateParam = ComplianceSettingsStateEnabledParam | ComplianceSettingsStateDisabledParam;

interface ComplianceSettingsStateEnabledParam {
  type: "enabled";
}

interface ComplianceSettingsStateDisabledParam {
  type: "disabled";
}
```

## Organization › Analytics › Summaries

### Get Activity Summaries

- Signature: `client.organization.analytics.summaries.list(query: SummaryListParams, options?: RequestOptions): PageCursor<AnalyticsSingleDayActivitySummary>`
- Endpoint: `GET /v1/organizations/analytics/summaries`

Get organization-wide activity summaries for a date range.

Returns one entry per day from `starting_date` (inclusive) to `ending_date`
(exclusive) in `data`, the same `data` / `next_page` envelope as the other
analytics list endpoints; the series is currently returned in full, so
`next_page` is always null.
Data is typically available with a 1-day lag and may be revised by a few
percent over the following days: when `ending_date` is omitted it
defaults to the most recent available day + 1, so the last entry covers
the most recent available day. The series can be scoped to an RBAC group
via `filter[]=rbac_group_id:{id}`. Available to organizations on a Claude
Enterprise plan. Requires an API key with the `read:analytics` scope.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const analyticsSingleDayActivitySummary of client.organization.analytics.summaries.list(
  { starting_date: "2026-09-01" }
)) {
  console.log(analyticsSingleDayActivitySummary.assigned_seat_count);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "assigned_seat_count": 0,
      "cowork_daily_active_user_count": 0,
      "cowork_monthly_active_user_count": 0,
      "cowork_weekly_active_user_count": 0,
      "daily_active_user_count": 0,
      "daily_adoption_rate": 0,
      "ending_at": "2019-12-27T18:11:19.117Z",
      "monthly_active_user_count": 0,
      "monthly_adoption_rate": 0,
      "pending_invite_count": 0,
      "starting_at": "2019-12-27T18:11:19.117Z",
      "weekly_active_user_count": 0,
      "weekly_adoption_rate": 0,
      "chat_cowork_unified_daily_active_user_count": 0,
      "chat_cowork_unified_monthly_active_user_count": 0,
      "chat_cowork_unified_weekly_active_user_count": 0,
      "chat_daily_active_user_count": 0,
      "chat_monthly_active_user_count": 0,
      "chat_weekly_active_user_count": 0,
      "claude_code_daily_active_user_count": 0,
      "claude_code_monthly_active_user_count": 0,
      "claude_code_weekly_active_user_count": 0,
      "claude_design_daily_active_user_count": 0,
      "claude_design_monthly_active_user_count": 0,
      "claude_design_weekly_active_user_count": 0,
      "claude_tag_daily_active_user_count": 0,
      "claude_tag_monthly_active_user_count": 0,
      "claude_tag_weekly_active_user_count": 0,
      "office_agent_daily_active_user_count": 0,
      "office_agent_monthly_active_user_count": 0,
      "office_agent_weekly_active_user_count": 0,
      "science_daily_active_user_count": 0,
      "science_entitled_user_count": 0,
      "science_monthly_active_user_count": 0,
      "science_weekly_active_user_count": 0
    }
  ],
  "next_page": "next_page"
}
```

#### Parameters

```ts
interface SummaryListParams {
  /** UTC date in YYYY-MM-DD format. Start of the date range (inclusive). Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day) and may be revised by a few percent over the following days. No earlier than 2026-01-01. */
  starting_date: string; // query parameter, format: date
  /** UTC date in YYYY-MM-DD format. End of the date range (exclusive). Data is typically available with a 1-day lag, so this can be at most today — which is also the default when omitted, making the last entry cover the most recent available day. Data may be revised by a few percent over the following days. The range may span at most 366 days. */
  ending_date?: string | null; // query parameter, format: date
  /** Filters as `dimension:value`. Only `rbac_group_id` is supported (e.g. `filter[]=rbac_group_id:{id}`); repeat the param to OR across groups. Scopes the whole day series to members of the matching group(s), re-aggregated from member-level activity — org-wide seat/invite fields and the adoption rates derived from them are null on scoped rows. `rbac_group_id` accepts the tagged id (`rbac_group_...`, as emitted in responses and by the spend-limits API) or a bare group UUID, and matches users who held the group at any point during each UTC day (time-of-usage attribution). At most 100 entries. */
  filter?: Array<string> | null; // query parameter, maxItems: 100
  /** Number of results per page (1-1000, default 100). The day series (at most 366 entries) is currently returned in full in a single page, so `limit` does not yet shorten it. */
  limit?: number | null; // query parameter, minimum: 1, maximum: 1000
  /** Opaque cursor from a previous response's `next_page` field. `next_page` is currently always null, so there is never a cursor to send. */
  page?: string | null; // query parameter
}
```

#### Returns

```ts
/** Per-day entry in the /summaries response. */
interface AnalyticsSingleDayActivitySummary {
  /** Number of seats currently assigned to members. Null when the response is scoped to an RBAC group — seat assignment is org-wide and has no per-group analogue. */
  assigned_seat_count: number | null;
  /** Number of users with Cowork activity on the requested day */
  cowork_daily_active_user_count: number;
  /** Number of users with Cowork activity in the 30-day rolling window */
  cowork_monthly_active_user_count: number;
  /** Number of users with Cowork activity in the 7-day rolling window */
  cowork_weekly_active_user_count: number;
  /** Number of users with token consumption on the requested day */
  daily_active_user_count: number;
  /** Percentage of assigned seats with activity on the requested day (`DAU / assigned_seat_count * 100`). Null when the response is scoped to an RBAC group. */
  daily_adoption_rate: number | null;
  /** End of the aggregation period (exclusive), UTC midnight in RFC 3339 format (e.g. `2026-01-16T00:00:00Z`). */
  ending_at: string; // format: date-time
  /** Number of users with token consumption in the 30-day rolling window */
  monthly_active_user_count: number;
  /** Percentage of assigned seats with activity in the 30-day rolling window (`MAU / assigned_seat_count * 100`). Null when the response is scoped to an RBAC group. */
  monthly_adoption_rate: number | null;
  /** Number of pending invitations to join the organization. Null when the response is scoped to an RBAC group. */
  pending_invite_count: number | null;
  /** Start of the aggregation period (inclusive), UTC midnight in RFC 3339 format (e.g. `2026-01-15T00:00:00Z`). */
  starting_at: string; // format: date-time
  /** Number of users with token consumption in the 7-day rolling window */
  weekly_active_user_count: number;
  /** Percentage of assigned seats with activity in the 7-day rolling window (`WAU / assigned_seat_count * 100`). Null when the response is scoped to an RBAC group. */
  weekly_adoption_rate: number | null;
  /** Number of users with activity in Chat and Cowork unified on the requested day. Omitted from the response where Chat and Cowork unified is not available. */
  chat_cowork_unified_daily_active_user_count?: number | null;
  /** Number of users with activity in Chat and Cowork unified in the 28-day rolling window (30 days when the request filters by `rbac_group_id`). Omitted from the response where Chat and Cowork unified is not available. */
  chat_cowork_unified_monthly_active_user_count?: number | null;
  /** Number of users with activity in Chat and Cowork unified in the 7-day rolling window. Omitted from the response where Chat and Cowork unified is not available. */
  chat_cowork_unified_weekly_active_user_count?: number | null;
  /** Number of users with claude.ai (chat) activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization. */
  chat_daily_active_user_count?: number | null;
  /** Number of users with claude.ai (chat) activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization. */
  chat_monthly_active_user_count?: number | null;
  /** Number of users with claude.ai (chat) activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization. */
  chat_weekly_active_user_count?: number | null;
  /** Number of users with Claude Code activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization. */
  claude_code_daily_active_user_count?: number | null;
  /** Number of users with Claude Code activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization. */
  claude_code_monthly_active_user_count?: number | null;
  /** Number of users with Claude Code activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization. */
  claude_code_weekly_active_user_count?: number | null;
  /** Number of users with Claude Design activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization. */
  claude_design_daily_active_user_count?: number | null;
  /** Number of users with Claude Design activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization. */
  claude_design_monthly_active_user_count?: number | null;
  /** Number of users with Claude Design activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization. */
  claude_design_weekly_active_user_count?: number | null;
  /** Number of Slack users active in Claude Tag on the requested day. Counts distinct Slack users, including users who have not linked a Claude account, so it can exceed `daily_active_user_count` and `assigned_seat_count`. Null on a day with no measured value, when Claude Tag data cannot be read for the request, and when the response is scoped to an RBAC group, because an unlinked user belongs to no group. Omitted from the response on deployments that do not offer Claude Tag reporting. */
  claude_tag_daily_active_user_count?: number | null;
  /** Number of Slack users active in Claude Tag in the 28-day rolling window. Counts distinct Slack users, including users who have not linked a Claude account, so it can exceed `daily_active_user_count` and `assigned_seat_count`. Null on a day with no measured value, when Claude Tag data cannot be read for the request, and when the response is scoped to an RBAC group, because an unlinked user belongs to no group. Omitted from the response on deployments that do not offer Claude Tag reporting. */
  claude_tag_monthly_active_user_count?: number | null;
  /** Number of Slack users active in Claude Tag in the 7-day rolling window. Counts distinct Slack users, including users who have not linked a Claude account, so it can exceed `daily_active_user_count` and `assigned_seat_count`. Null on a day with no measured value, when Claude Tag data cannot be read for the request, and when the response is scoped to an RBAC group, because an unlinked user belongs to no group. Omitted from the response on deployments that do not offer Claude Tag reporting. */
  claude_tag_weekly_active_user_count?: number | null;
  /** Number of users with Claude in Office activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization. */
  office_agent_daily_active_user_count?: number | null;
  /** Number of users with Claude in Office activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization. */
  office_agent_monthly_active_user_count?: number | null;
  /** Number of users with Claude in Office activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization. */
  office_agent_weekly_active_user_count?: number | null;
  /** Number of users with Claude Science activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization. */
  science_daily_active_user_count?: number | null;
  /** Number of users with a Claude Science seat entitlement (per-seat RBAC) at the time of the daily snapshot. The funnel top; independent of the org-level Claude Science toggle. Null when the response is scoped to an RBAC group — entitlement is org-wide and has no per-group analogue. Omitted from the response while the per-product breakdown is not enabled for this organization. */
  science_entitled_user_count?: number | null;
  /** Number of users with Claude Science activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization. */
  science_monthly_active_user_count?: number | null;
  /** Number of users with Claude Science activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization. */
  science_weekly_active_user_count?: number | null;
}
```

## Organization › Analytics › Users

### List User Activity

- Signature: `client.organization.analytics.users.list(query?: UserListParams, options?: RequestOptions): PageCursor<AnalyticsUserActivity>`
- Endpoint: `GET /v1/organizations/analytics/users`

Get per-user activity for a given day, with cursor-based pagination.

Returns activity metrics for each user in the organization, sorted by email
address. Use `group_by[]` for per-RBAC-group aggregates, or `filter[]` to
scope results to specific members, groups, or a chat project. Available
to organizations on a Claude Enterprise plan. Requires an API key with
the `read:analytics` scope.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const analyticsUserActivity of client.organization.analytics.users.list()) {
  console.log(analyticsUserActivity.rbac_group_id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "chat_metrics": {
        "connectors_used_count": 0,
        "distinct_artifacts_created_count": 0,
        "distinct_connectors_used_count": 0,
        "distinct_conversation_count": 0,
        "distinct_files_uploaded_count": 0,
        "distinct_projects_created_count": 0,
        "distinct_projects_used_count": 0,
        "distinct_shared_artifacts_viewed_count": 0,
        "distinct_skills_used_count": 0,
        "message_count": 0,
        "shared_conversations_viewed_count": 0,
        "thinking_message_count": 0
      },
      "claude_apps_tagged_request_count": 0,
      "claude_code_metrics": {
        "core_metrics": {
          "artifacts_created_count": 0,
          "commit_count": 0,
          "distinct_session_count": 0,
          "lines_of_code": {
            "added_count": 0,
            "removed_count": 0
          },
          "pull_request_count": 0
        },
        "tool_actions": {
          "edit_tool": {
            "accepted_count": 0,
            "rejected_count": 0
          },
          "multi_edit_tool": {
            "accepted_count": 0,
            "rejected_count": 0
          },
          "notebook_edit_tool": {
            "accepted_count": 0,
            "rejected_count": 0
          },
          "write_tool": {
            "accepted_count": 0,
            "rejected_count": 0
          }
        }
      },
      "connector_file_download_count": 0,
      "connector_file_upload_count": 0,
      "cowork_metrics": {
        "action_count": 0,
        "artifacts_created_count": 0,
        "connectors_used_count": 0,
        "dispatch_turn_count": 0,
        "distinct_connectors_used_count": 0,
        "distinct_plugins_used_count": 0,
        "distinct_session_count": 0,
        "distinct_skills_used_count": 0,
        "edit_tool_count": 0,
        "file_edit_count": 0,
        "message_count": 0,
        "multi_edit_tool_count": 0,
        "notebook_edit_tool_count": 0,
        "plugins_used_count": 0,
        "sessions_with_file_edits_count": 0,
        "skills_used_count": 0,
        "write_tool_count": 0
      },
      "design_metrics": {
        "distinct_projects_created_count": 0,
        "distinct_projects_used_count": 0,
        "distinct_session_count": 0,
        "message_count": 0
      },
      "distinct_user_count": 0,
      "office_metrics": {
        "excel": {
          "connectors_used_count": 0,
          "distinct_connectors_used_count": 0,
          "distinct_session_count": 0,
          "distinct_skills_used_count": 0,
          "message_count": 0,
          "skills_used_count": 0
        },
        "outlook": {
          "connectors_used_count": 0,
          "distinct_connectors_used_count": 0,
          "distinct_session_count": 0,
          "distinct_skills_used_count": 0,
          "message_count": 0,
          "skills_used_count": 0
        },
        "powerpoint": {
          "connectors_used_count": 0,
          "distinct_connectors_used_count": 0,
          "distinct_session_count": 0,
          "distinct_skills_used_count": 0,
          "message_count": 0,
          "skills_used_count": 0
        },
        "word": {
          "connectors_used_count": 0,
          "distinct_connectors_used_count": 0,
          "distinct_session_count": 0,
          "distinct_skills_used_count": 0,
          "message_count": 0,
          "skills_used_count": 0
        }
      },
      "science_metrics": {
        "delegation_count": 0,
        "distinct_session_count": 0,
        "message_count": 0,
        "remote_compute_job_count": 0,
        "skills_used_count": 0
      },
      "user": {
        "id": "id",
        "email_address": "email_address",
        "type": "user"
      },
      "web_search_count": 0,
      "chat_cowork_unified_metrics": {
        "chat": {
          "connectors_used_count": 0,
          "distinct_artifacts_created_count": 0,
          "distinct_connectors_used_count": 0,
          "distinct_conversation_count": 0,
          "distinct_files_uploaded_count": 0,
          "distinct_projects_created_count": 0,
          "distinct_projects_used_count": 0,
          "distinct_shared_artifacts_viewed_count": 0,
          "distinct_skills_used_count": 0,
          "message_count": 0,
          "shared_conversations_viewed_count": 0,
          "thinking_message_count": 0
        },
        "sessions": {
          "action_count": 0,
          "artifacts_created_count": 0,
          "connectors_used_count": 0,
          "dispatch_turn_count": 0,
          "distinct_connectors_used_count": 0,
          "distinct_plugins_used_count": 0,
          "distinct_session_count": 0,
          "distinct_skills_used_count": 0,
          "edit_tool_count": 0,
          "file_edit_count": 0,
          "message_count": 0,
          "multi_edit_tool_count": 0,
          "notebook_edit_tool_count": 0,
          "plugins_used_count": 0,
          "sessions_with_file_edits_count": 0,
          "skills_used_count": 0,
          "write_tool_count": 0
        }
      },
      "claude_tag_metrics": {
        "active_day_count": 0,
        "active_message_count": 0
      },
      "last_activity_date": "2019-12-27",
      "rbac_group_id": "rbac_group_id",
      "rbac_group_name": "rbac_group_name"
    }
  ],
  "next_page": "next_page"
}
```

#### Parameters

```ts
interface UserListParams {
  /** UTC date in YYYY-MM-DD format. The day to get user activity for. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day) and may be revised by a few percent over the following days. No earlier than 2026-01-01. */
  date?: string | null; // query parameter, format: date
  /** UTC date in YYYY-MM-DD format. End of the date range (exclusive); only valid with `starting_date`. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day), so this can be at most today — which is also the default when omitted, resolved once when the first page is served and reused for the rest of the pagination sequence. At most 366 days after `starting_date`. */
  ending_date?: string | null; // query parameter, format: date
  /** Filters as `dimension:value`, e.g. `filter[]=rbac_group_id:{id}`. Repeat the param for OR within a dimension and across dimensions for AND. Supported dimensions on this endpoint: `project_id`, `rbac_group_id`, `user_id`. Value forms: `project_id` takes a tagged project id (`claude_proj_...`); `rbac_group_id` takes the tagged id (`rbac_group_...`, as emitted in responses and by the spend-limits API) or a bare group UUID, and matches users who held the group at any point during each covered UTC day (time-of-usage attribution); `user_id` takes a tagged user id (`user_...`), as emitted in responses. An unsupported dimension returns 400. At most 100 entries. A `project_id` filter limits each member's row to their claude.ai chat activity in that project and cannot be combined with `group_by[]` or an `rbac_group_id` filter. On these rows, every count in `chat_cowork_unified_metrics.sessions` is 0, because sessions are not measured per project. On any day a member sent a chat message in Chat and Cowork unified, all of that member's project activity for the day is counted in `chat_cowork_unified_metrics.chat` instead of `chat_metrics`. */
  filter?: Array<string> | null; // query parameter, maxItems: 100
  /** Dimensions to break results out by (e.g. `group_by[]=rbac_group_id`). Supported on this endpoint: `rbac_group_id`. Rows are already per-member, so the one supported grouping aggregates them per RBAC group instead. Grouped rows carry the requested dimension values as additional fields and paginate like ungrouped responses via `next_page`; an unsupported dimension returns 400. `rbac_group_id` attributes a user to every group they held at any point during each covered UTC day, so grouped rows are not an exclusive partition and can sum above org-level totals. At most 100 entries. */
  group_by?: Array<AnalyticsUserGroupBy> | null; // query parameter, maxItems: 100
  /** Number of results per page (1-1000, default 100). */
  limit?: number | null; // query parameter, minimum: 1, maximum: 1000
  /** Sort direction: `asc` or `desc`. Defaults to `asc` for the endpoint's sort column and to `desc` when `order_by` names a metric (a top-N ranking). Applies to `order_by`, or to the endpoint's default sort field when `order_by` is omitted. */
  order?: AnalyticsOrder | null; // query parameter
  /** Sort field. Supported on this endpoint: `email_address`, `chat_cowork_unified_metrics.chat.message_count`, `chat_cowork_unified_metrics.sessions.action_count`, `chat_cowork_unified_metrics.sessions.artifacts_created_count`, `chat_cowork_unified_metrics.sessions.file_edit_count`, `chat_cowork_unified_metrics.sessions.message_count`, `chat_metrics.distinct_skills_used_count`, `chat_metrics.message_count`, `claude_code_metrics.core_metrics.artifacts_created_count`, `claude_code_metrics.core_metrics.commit_count`, `claude_code_metrics.core_metrics.distinct_session_count`, `claude_code_metrics.core_metrics.lines_of_code.added_count`, `claude_code_metrics.core_metrics.lines_of_code.removed_count`, `claude_code_metrics.core_metrics.pull_request_count`, `cowork_metrics.action_count`, `cowork_metrics.artifacts_created_count`, `cowork_metrics.distinct_connectors_used_count`, `cowork_metrics.distinct_plugins_used_count`, `cowork_metrics.distinct_session_count`, `cowork_metrics.file_edit_count`, `cowork_metrics.message_count`, `design_metrics.distinct_projects_used_count`, `design_metrics.distinct_session_count`, `design_metrics.message_count`, `last_activity_date`, `office_metrics.excel.distinct_session_count`, `office_metrics.excel.message_count`, `office_metrics.outlook.distinct_session_count`, `office_metrics.outlook.message_count`, `office_metrics.powerpoint.distinct_session_count`, `office_metrics.powerpoint.message_count`, `office_metrics.word.distinct_session_count`, `office_metrics.word.message_count`, `web_search_count`. An unsupported value returns 400. The default is `email_address`. Sending it, or `order` without `order_by`, returns 400 if the request also has `group_by[]`. `last_activity_date` can be used only with `starting_date`. The `chat_cowork_unified_metrics` values can be used only where Chat and Cowork unified is available. With a `project_id` filter, the only metrics supported are `chat_metrics.message_count`, `chat_cowork_unified_metrics.chat.message_count`, and `last_activity_date`. */
  order_by?: string | null; // query parameter
  /** Opaque cursor from a previous response's `next_page` field. */
  page?: string | null; // query parameter
  /** UTC date in YYYY-MM-DD format. Start of a date range (inclusive). Enables rollup mode: one row per entity aggregated over the whole range — addable counters are summed across days, and a distinct count is never summed where summing could double-count (a field's range value is recomputed exactly over the window, approximate with typical error under 2%, null, or — for the creation-event counts, whose per-day values cannot overlap — a per-day sum that is itself exact; each field's own description says which). Use either `date` or `starting_date`, not both. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day) and may be revised by a few percent over the following days. No earlier than 2026-01-01. */
  starting_date?: string | null; // query parameter, format: date
}
```

#### Returns

```ts
/** Per-user activity data for a given day. */
interface AnalyticsUserActivity {
  /** Claude.ai activity metrics for a single user on a given day. */
  chat_metrics: AnalyticsChatMetrics;
  /** Number of the user's requests to Claude models that ran under a tag, across all products. A request in a project counts if the project has a tag. Any other request counts if its chat or session has one. A recent day's count can still grow. Null if tags aren't available to the organization, the date range is over 31 days, rows are grouped, the request filters by `rbac_group_id` or `project_id`, or the counts can't be read. */
  claude_apps_tagged_request_count: number | null;
  /** Claude Code activity metrics for a single user on a given day. */
  claude_code_metrics: AnalyticsClaudeCodeMetrics;
  /** Number of completed connector file downloads by the user, into any product. File content that a connector takes or returns inside a tool call does not count, which leaves out the Google Drive, Gmail and Microsoft 365 connectors. A transfer on a day when the user had no other activity is not reported. Null if the organization has a customer-managed encryption key, on a row filtered by project, when no covered day was measured, and when the value cannot be read for the request. Counted from 2026-12-14; a date range that starts earlier covers only the days since. */
  connector_file_download_count: number | null;
  /** Number of completed connector file uploads by the user, from any product. File content that a connector takes or returns inside a tool call does not count, which leaves out the Google Drive, Gmail and Microsoft 365 connectors. A transfer on a day when the user had no other activity is not reported. Null if the organization has a customer-managed encryption key, on a row filtered by project, when no covered day was measured, and when the value cannot be read for the request. Counted from 2026-12-14; a date range that starts earlier covers only the days since. */
  connector_file_upload_count: number | null;
  /** Cowork activity metrics for a single user on a given day. */
  cowork_metrics: AnalyticsCoworkMetrics;
  /** Claude Design activity metrics for a single user on a given day. */
  design_metrics: AnalyticsDesignMetrics;
  /** Number of distinct active users represented by this row. Only set for grouped rollups (`group_by[]`); null for per-user rows. In date-range mode, recomputed as an exact distinct count of the group's active members over the requested window, never a sum of per-day values. */
  distinct_user_count: number | null;
  /** Office Agent activity metrics for a single user on a given day, broken out by Office product. */
  office_metrics: AnalyticsOfficeMetrics;
  /** Claude Science activity metrics for a single user on a given day. */
  science_metrics: AnalyticsScienceMetrics;
  /** The user this row describes. Null on rows aggregated across users. */
  user: AnalyticsUser | null;
  /** Number of web searches performed */
  web_search_count: number;
  /** Activity recorded while the member had Chat and Cowork unified (Cowork's features inside claude.ai chat) turned on, split into `chat` (chat activity) and `sessions` (Cowork activity). Omitted from the response where Chat and Cowork unified is not available. */
  chat_cowork_unified_metrics?: AnalyticsChatCoworkUnifiedMetrics | null;
  /** Claude Tag activity in Slack by a user who has linked a Claude account. Activity by Slack users who have not linked an account appears only in the `/summaries` Claude Tag counts, so these rows do not add up to those counts. Omitted from the response on deployments that do not offer Claude Tag reporting. */
  claude_tag_metrics?: AnalyticsClaudeTagMetrics | null;
  /** Most recent UTC day (YYYY-MM-DD) on which the user had any counted activity, within the requested window: equal to the requested `date` in single-day mode, and to the latest active day from `starting_date` (inclusive) to `ending_date` (exclusive) in date-range rollup mode — never a day earlier than the window start. On filtered requests (`filter[]`) only days matching the filter count: with `filter[]=rbac_group_id:{id}` it is the last day the user was active while a member of that group, consistent with the row's other metrics. On grouped (`group_by[]`) rows it is the latest day any member of the group was active (the requested `date` in single-day mode). Omitted from the response while last-activity reporting is not enabled for this organization. */
  last_activity_date?: string | null; // format: date
  /** Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`. */
  rbac_group_id?: string | null;
  /** Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key. */
  rbac_group_name?: string | null;
}
```

#### Types

```ts
type AnalyticsUserGroupBy = "rbac_group_id";

type AnalyticsOrder = "asc" | "desc";

interface AnalyticsChatMetrics {
  /** Number of MCP connector invocations. */
  connectors_used_count: number;
  /** Number of distinct artifacts created. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it. */
  distinct_artifacts_created_count: number;
  /** Distinct claude.ai connectors this user used. Excludes calls whose connector could not be identified and all calls from organizations with zero data retention. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_connectors_used_count: number | null;
  /** Number of distinct conversations the user participated in. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_conversation_count: number | null;
  /** Number of distinct files linked to the user. This includes files they upload and images Claude's tools return while it works, but usually not files Claude delivers to them in Chat. An image or PDF uploaded to a chat while code execution and file creation is on often counts as two files. Long text pasted into Chat usually counts as one file. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_files_uploaded_count: number | null;
  /** Number of distinct projects created. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it. */
  distinct_projects_created_count: number;
  /** Number of distinct projects used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_projects_used_count: number | null;
  /** Number of distinct shared artifacts the user viewed. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_shared_artifacts_viewed_count: number | null;
  /** Number of distinct skills used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_skills_used_count: number | null;
  /** Number of messages sent */
  message_count: number;
  /** Number of times the user opened a shared conversation in a project */
  shared_conversations_viewed_count: number;
  /** Number of messages that used extended thinking */
  thinking_message_count: number;
}

interface AnalyticsClaudeCodeMetrics {
  /** Core Claude Code activity metrics for a single user on a given day. */
  core_metrics: AnalyticsCoreCodeMetrics;
  /** Per-tool accepted/rejected counts for Claude Code file modification tools. */
  tool_actions: AnalyticsToolActions;
}

interface AnalyticsCoworkMetrics {
  /** Number of tool actions completed in Cowork sessions */
  action_count: number;
  /** Number of artifacts created in Cowork sessions: an artifact counts once, on the day a session first saves it. Counted from 2026-08-17; 0 on earlier days. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it. */
  artifacts_created_count: number;
  /** Total number of connector invocations in Cowork sessions */
  connectors_used_count: number;
  /** Number of Dispatch (background agent) turns completed */
  dispatch_turn_count: number;
  /** Number of distinct connectors used in Cowork sessions. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_connectors_used_count: number | null;
  /** Number of distinct plugins used in Cowork sessions. Null while Cowork plugin-use metrics are not enabled for this organization. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_plugins_used_count: number | null;
  /** Number of distinct Cowork sessions. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_session_count: number | null;
  /** Number of distinct skills used in Cowork sessions. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_skills_used_count: number | null;
  /** Number of successful Edit tool calls in Cowork sessions. Null while the file-edit metrics are not enabled for this organization. */
  edit_tool_count: number | null;
  /** Number of successful file-edit tool calls (Edit, MultiEdit, Write, NotebookEdit) in Cowork sessions. Null, never 0, while the file-edit metrics are not enabled for this organization. */
  file_edit_count: number | null;
  /** Number of messages sent in Cowork sessions */
  message_count: number;
  /** Number of successful MultiEdit tool calls in Cowork sessions. Null while the file-edit metrics are not enabled for this organization. */
  multi_edit_tool_count: number | null;
  /** Number of successful NotebookEdit tool calls in Cowork sessions. Null while the file-edit metrics are not enabled for this organization. */
  notebook_edit_tool_count: number | null;
  /** Total number of plugin invocations in Cowork sessions. Null while Cowork plugin-use metrics are not enabled for this organization. */
  plugins_used_count: number | null;
  /** Number of distinct Cowork sessions with at least one successful file-edit tool call. Null while the file-edit metrics are not enabled for this organization. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  sessions_with_file_edits_count: number | null;
  /** Total number of skill invocations in Cowork sessions */
  skills_used_count: number;
  /** Number of successful Write tool calls in Cowork sessions. Null while the file-edit metrics are not enabled for this organization. */
  write_tool_count: number | null;
}

interface AnalyticsDesignMetrics {
  /** Number of distinct Claude Design projects created. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it. */
  distinct_projects_created_count: number;
  /** Number of distinct Claude Design projects the user worked in. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_projects_used_count: number | null;
  /** Number of distinct Claude Design sessions. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_session_count: number | null;
  /** Number of messages sent in Claude Design sessions */
  message_count: number;
}

interface AnalyticsOfficeMetrics {
  /** Office Agent activity metrics for a single user on a given day within one Office product. */
  excel: AnalyticsOfficeProductMetrics;
  /** Office Agent activity metrics for a single user on a given day within one Office product. */
  outlook: AnalyticsOfficeProductMetrics;
  /** Office Agent activity metrics for a single user on a given day within one Office product. */
  powerpoint: AnalyticsOfficeProductMetrics;
  /** Office Agent activity metrics for a single user on a given day within one Office product. */
  word: AnalyticsOfficeProductMetrics;
}

interface AnalyticsScienceMetrics {
  /** Number of delegations (handoffs to a specialized agent) in Claude Science sessions */
  delegation_count: number;
  /** Number of distinct Claude Science sessions. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_session_count: number | null;
  /** Number of messages sent in Claude Science sessions */
  message_count: number;
  /** Number of remote compute jobs launched from Claude Science sessions */
  remote_compute_job_count: number;
  /** Total number of skill invocations in Claude Science sessions */
  skills_used_count: number;
}

interface AnalyticsUser {
  /** Object type. Always `user`. */
  type: "user";
  /** Tagged user identifier (e.g. `user_...`) */
  id: string;
  /** Email address of the user */
  email_address: string;
}

interface AnalyticsChatCoworkUnifiedMetrics {
  /** Chat activity recorded while members had Chat and Cowork unified turned on. */
  chat: AnalyticsChatCoworkUnifiedChatMetrics;
  /** Cowork session activity recorded while members had Chat and Cowork unified turned on. */
  sessions: AnalyticsChatCoworkUnifiedSessionsMetrics;
}

interface AnalyticsClaudeTagMetrics {
  /** 1 on a day the user was active in Claude Tag in Slack, otherwise 0. Summed over the window in date-range mode, so it is the number of active days; on grouped rows, the total of each member's active days. Null when Claude Tag data cannot be read for the request. Otherwise, 0 on a row filtered by project, and null on any other row when no covered day was measured. */
  active_day_count: number | null;
  /** Number of the user's Slack messages that made them active: @-mentions, direct messages, group direct message asks, and thread posts Claude answered. Other messages are not counted. Null when Claude Tag data cannot be read for the request. Otherwise, 0 on a row filtered by project, and null on any other row when no covered day was measured. */
  active_message_count: number | null;
}

interface AnalyticsCoreCodeMetrics {
  /** Number of artifacts created in Claude Code sessions: an artifact counts once, on the day a session first saves it. Counted from 2026-08-17; 0 on earlier days. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it. */
  artifacts_created_count: number;
  /** Number of commits made via Claude Code */
  commit_count: number;
  /** Number of distinct Claude Code sessions. On aggregated rows and in date-range mode: summed per-day distinct counts. A session essentially never spans a UTC day, so the sum is in practice the true distinct count. */
  distinct_session_count: number | null;
  /** Lines of code added and removed via Claude Code. */
  lines_of_code: AnalyticsLinesOfCode;
  /** Number of pull requests created via Claude Code */
  pull_request_count: number;
}

interface AnalyticsToolActions {
  /** Accepted/rejected counts for a single Claude Code tool type. */
  edit_tool: AnalyticsToolActionCounts;
  /** Accepted/rejected counts for a single Claude Code tool type. */
  multi_edit_tool: AnalyticsToolActionCounts;
  /** Accepted/rejected counts for a single Claude Code tool type. */
  notebook_edit_tool: AnalyticsToolActionCounts;
  /** Accepted/rejected counts for a single Claude Code tool type. */
  write_tool: AnalyticsToolActionCounts;
}

interface AnalyticsToolActionCounts {
  /** Number of tool proposals accepted */
  accepted_count: number;
  /** Number of tool proposals rejected */
  rejected_count: number;
}

interface AnalyticsLinesOfCode {
  /** Lines of code added */
  added_count: number;
  /** Lines of code removed */
  removed_count: number;
}

interface AnalyticsOfficeProductMetrics {
  /** Number of MCP connector invocations */
  connectors_used_count: number;
  /** Number of distinct MCP connectors used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_connectors_used_count: number | null;
  /** Number of distinct Office Agent sessions. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_session_count: number | null;
  /** Number of distinct skills used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_skills_used_count: number | null;
  /** Number of messages sent */
  message_count: number;
  /** Number of skill invocations */
  skills_used_count: number;
}

interface AnalyticsChatCoworkUnifiedChatMetrics {
  /** Same measure as `chat_metrics.connectors_used_count`, for activity recorded while members had Chat and Cowork unified turned on. */
  connectors_used_count: number;
  /** Same measure as `chat_metrics.distinct_artifacts_created_count`, for activity recorded while members had Chat and Cowork unified turned on. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it. */
  distinct_artifacts_created_count: number;
  /** Same measure as `chat_metrics.distinct_connectors_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_connectors_used_count: number | null;
  /** Number of distinct chat conversations the user participated in while they had Chat and Cowork unified turned on. A chat can be left out on a day when all its messages count in `sessions.message_count`. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_conversation_count: number | null;
  /** Number of distinct files linked to the user while they had Chat and Cowork unified turned on, such as files they upload and images Claude's tools return while it works. Unlike `chat_metrics.distinct_files_uploaded_count`, it often includes files Claude delivers to them in Chat. Long text pasted into Chat usually counts as one file. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_files_uploaded_count: number | null;
  /** Same measure as `chat_metrics.distinct_projects_created_count`, for activity recorded while members had Chat and Cowork unified turned on. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it. */
  distinct_projects_created_count: number;
  /** Same measure as `chat_metrics.distinct_projects_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_projects_used_count: number | null;
  /** Always null: shared-artifact views are not currently measured. */
  distinct_shared_artifacts_viewed_count: number | null;
  /** Same measure as `chat_metrics.distinct_skills_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_skills_used_count: number | null;
  /** Number of chat messages sent while members had Chat and Cowork unified turned on. A chat can start counting as a Cowork session, for example when Claude runs code or edits a file in it. Later messages in that chat can then count in `sessions.message_count` instead of here. So don't compare this count directly with `chat_metrics.message_count`. */
  message_count: number;
  /** Same measure as `chat_metrics.shared_conversations_viewed_count`, for activity recorded while members had Chat and Cowork unified turned on. */
  shared_conversations_viewed_count: number;
  /** Number of chat messages that used extended thinking while members had Chat and Cowork unified turned on. It leaves out messages that count in `sessions.message_count`, and `sessions` has no thinking count. */
  thinking_message_count: number;
}

interface AnalyticsChatCoworkUnifiedSessionsMetrics {
  /** Same measure as `cowork_metrics.action_count`, for activity recorded while members had Chat and Cowork unified turned on. */
  action_count: number;
  /** Same measure as `cowork_metrics.artifacts_created_count`, for activity recorded while members had Chat and Cowork unified turned on. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it. */
  artifacts_created_count: number;
  /** Same measure as `cowork_metrics.connectors_used_count`, for activity recorded while members had Chat and Cowork unified turned on. */
  connectors_used_count: number;
  /** Same measure as `cowork_metrics.dispatch_turn_count`, for activity recorded while members had Chat and Cowork unified turned on. */
  dispatch_turn_count: number;
  /** Same measure as `cowork_metrics.distinct_connectors_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_connectors_used_count: number | null;
  /** Same measure as `cowork_metrics.distinct_plugins_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_plugins_used_count: number | null;
  /** Same measure as `cowork_metrics.distinct_session_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_session_count: number | null;
  /** Same measure as `cowork_metrics.distinct_skills_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_skills_used_count: number | null;
  /** Same measure as `cowork_metrics.edit_tool_count`, for activity recorded while members had Chat and Cowork unified turned on. */
  edit_tool_count: number | null;
  /** Same measure as `cowork_metrics.file_edit_count`, for activity recorded while members had Chat and Cowork unified turned on. */
  file_edit_count: number | null;
  /** Same measure as `cowork_metrics.message_count`, for activity recorded while members had Chat and Cowork unified turned on. */
  message_count: number;
  /** Same measure as `cowork_metrics.multi_edit_tool_count`, for activity recorded while members had Chat and Cowork unified turned on. Claude no longer has a multi-edit tool, so expect 0 when not null; each edit is now a separate Edit tool call, counted in `edit_tool_count` and `file_edit_count`. */
  multi_edit_tool_count: number | null;
  /** Same measure as `cowork_metrics.notebook_edit_tool_count`, for activity recorded while members had Chat and Cowork unified turned on. */
  notebook_edit_tool_count: number | null;
  /** Same measure as `cowork_metrics.plugins_used_count`, for activity recorded while members had Chat and Cowork unified turned on. */
  plugins_used_count: number | null;
  /** Same measure as `cowork_metrics.sessions_with_file_edits_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  sessions_with_file_edits_count: number | null;
  /** Same measure as `cowork_metrics.skills_used_count`, for activity recorded while members had Chat and Cowork unified turned on. */
  skills_used_count: number;
  /** Same measure as `cowork_metrics.write_tool_count`, for activity recorded while members had Chat and Cowork unified turned on. */
  write_tool_count: number | null;
}
```

## Organization › Analytics › Apps › Chat › Projects

### Get Chat Project Usage

- Signature: `client.organization.analytics.apps.chat.projects.list(query?: ProjectListParams, options?: RequestOptions): PageCursor<AnalyticsProjectActivity>`
- Endpoint: `GET /v1/organizations/analytics/apps/chat/projects`

Get per-project activity for a given day, with cursor-based pagination.

Returns activity metrics for each project in the organization, sorted by
project ID. Use `group_by[]` to break projects out per member or per RBAC
group, and `filter[]` to scope results; the parameter descriptions list the
supported dimensions. Available to organizations on a Claude Enterprise
plan. Requires an API key with the `read:analytics` scope.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const analyticsProjectActivity of client.organization.analytics.apps.chat.projects.list()) {
  console.log(analyticsProjectActivity.project_id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "created_at": "2019-12-27T18:11:19.117Z",
      "created_by": {
        "id": "id",
        "email_address": "email_address",
        "type": "user"
      },
      "distinct_conversation_count": 0,
      "distinct_user_count": 0,
      "message_count": 0,
      "project_id": "project_id",
      "project_name": "project_name",
      "rbac_group_id": "rbac_group_id",
      "rbac_group_name": "rbac_group_name",
      "user_id": "user_id"
    }
  ],
  "next_page": "next_page"
}
```

#### Parameters

```ts
interface ProjectListParams {
  /** UTC date in YYYY-MM-DD format. The day to get project activity for. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day) and may be revised by a few percent over the following days. No earlier than 2026-01-01. */
  date?: string | null; // query parameter, format: date
  /** UTC date in YYYY-MM-DD format. End of the date range (exclusive); only valid with `starting_date`. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day), so this can be at most today — which is also the default when omitted, resolved once when the first page is served and reused for the rest of the pagination sequence. At most 366 days after `starting_date`. */
  ending_date?: string | null; // query parameter, format: date
  /** Filters as `dimension:value`, e.g. `filter[]=rbac_group_id:{id}`. Repeat the param for OR within a dimension and across dimensions for AND. Supported dimensions on this endpoint: `project_id`, `rbac_group_id`, `user_id`. Value forms: `project_id` takes a tagged project id (`claude_proj_...`); `rbac_group_id` takes the tagged id (`rbac_group_...`, as emitted in responses and by the spend-limits API) or a bare group UUID, and matches users who held the group at any point during each covered UTC day (time-of-usage attribution); `user_id` takes a tagged user id (`user_...`), as emitted in responses. An unsupported dimension returns 400. At most 100 entries. */
  filter?: Array<string> | null; // query parameter, maxItems: 100
  /** Dimensions to break results out by (e.g. `group_by[]=user_id`). Supported on this endpoint: `rbac_group_id`, `user_id`. Grouped rows carry the requested dimension values as additional fields and paginate like ungrouped responses via `next_page`; an unsupported dimension returns 400. `rbac_group_id` attributes a user to every group they held at any point during each covered UTC day, so grouped rows are not an exclusive partition and can sum above org-level totals. At most 100 entries. */
  group_by?: Array<AnalyticsProjectGroupBy> | null; // query parameter, maxItems: 100
  /** Number of results per page (1-1000, default 100). */
  limit?: number | null; // query parameter, minimum: 1, maximum: 1000
  /** Sort direction: `asc` or `desc`. Defaults to `asc` for the endpoint's sort column and to `desc` when `order_by` names a metric (a top-N ranking). Applies to `order_by`, or to the endpoint's default sort field when `order_by` is omitted. */
  order?: AnalyticsOrder | null; // query parameter
  /** Sort field. Supported on this endpoint: `project_id`. An unsupported value returns 400. The default is `project_id`. Sending it, or `order` without `order_by`, returns 400 if the request also has `group_by[]` or a filter on `rbac_group_id` or `user_id`. */
  order_by?: string | null; // query parameter
  /** Opaque cursor from a previous response's `next_page` field. */
  page?: string | null; // query parameter
  /** UTC date in YYYY-MM-DD format. Start of a date range (inclusive). Enables rollup mode: one row per entity aggregated over the whole range — addable counters are summed across days, and a distinct count is never summed where summing could double-count (a field's range value is recomputed exactly over the window, approximate with typical error under 2%, null, or — for the creation-event counts, whose per-day values cannot overlap — a per-day sum that is itself exact; each field's own description says which). Use either `date` or `starting_date`, not both. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day) and may be revised by a few percent over the following days. No earlier than 2026-01-01. */
  starting_date?: string | null; // query parameter, format: date
}
```

#### Returns

```ts
/** Per-project activity data for a given day. */
interface AnalyticsProjectActivity {
  /** Project creation timestamp in RFC 3339 format. Null if the project was deleted before attribution was recorded. */
  created_at: string | null; // format: date-time
  /** User who created the project. Null if the project was deleted before attribution was recorded, or if the creator's account no longer exists. */
  created_by: AnalyticsUser | null;
  /** Number of distinct conversations in the project. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_conversation_count: number | null;
  /** Number of distinct users who used the project on the requested day, or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window, never a sum of per-day values. */
  distinct_user_count: number;
  /** Number of messages sent in the project on the requested day */
  message_count: number;
  /** Tagged project identifier (e.g. `claude_proj_...`) */
  project_id: string;
  /** Name of the project */
  project_name: string;
  /** Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`. */
  rbac_group_id?: string | null;
  /** Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key. */
  rbac_group_name?: string | null;
  /** Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`. */
  user_id?: string | null;
}
```

#### Types

```ts
type AnalyticsProjectGroupBy = "rbac_group_id" | "user_id";
```

## Organization › Analytics › Connectors

### Get Connector Usage

- Signature: `client.organization.analytics.connectors.list(query?: ConnectorListParams, options?: RequestOptions): PageCursor<AnalyticsConnectorActivity>`
- Endpoint: `GET /v1/organizations/analytics/connectors`

Get per-connector usage for a given day, with cursor-based pagination.

Returns connector usage metrics for the organization, sorted by connector
name. Connector names are normalized from their various sources — for
example, "Atlassian MCP server" and "mcp-atlassian" both appear as
"atlassian". Use `group_by[]` to break usage out per member, per RBAC
group, or per product surface, and `filter[]` to scope results; the
parameter descriptions list the supported dimensions. Available to
organizations on a Claude Enterprise plan. Requires an API key with the
`read:analytics` scope.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const analyticsConnectorActivity of client.organization.analytics.connectors.list()) {
  console.log(analyticsConnectorActivity.individual_auth_distinct_user_count);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "chat_metrics": {
        "distinct_conversation_connector_used_count": 0
      },
      "claude_code_metrics": {
        "distinct_session_connector_used_count": 0
      },
      "connector_display_name": "connector_display_name",
      "connector_name": "connector_name",
      "cowork_metrics": {
        "distinct_session_connector_used_count": 0
      },
      "distinct_user_count": 0,
      "individual_auth_distinct_user_count": 0,
      "managed_auth_distinct_user_count": 0,
      "office_metrics": {
        "excel": {
          "distinct_session_connector_used_count": 0
        },
        "outlook": {
          "distinct_session_connector_used_count": 0
        },
        "powerpoint": {
          "distinct_session_connector_used_count": 0
        },
        "word": {
          "distinct_session_connector_used_count": 0
        }
      },
      "read_call_count": 0,
      "unclassified_call_count": 0,
      "write_call_count": 0,
      "chat_cowork_unified_metrics": {
        "chat": {
          "distinct_conversation_connector_used_count": 0
        },
        "sessions": {
          "distinct_session_connector_used_count": 0
        }
      },
      "product": "product",
      "rbac_group_id": "rbac_group_id",
      "rbac_group_name": "rbac_group_name",
      "user_id": "user_id"
    }
  ],
  "next_page": "next_page"
}
```

#### Parameters

```ts
interface ConnectorListParams {
  /** UTC date in YYYY-MM-DD format. The day to get connector usage for. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day) and may be revised by a few percent over the following days. No earlier than 2026-01-01. */
  date?: string | null; // query parameter, format: date
  /** UTC date in YYYY-MM-DD format. End of the date range (exclusive); only valid with `starting_date`. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day), so this can be at most today — which is also the default when omitted, resolved once when the first page is served and reused for the rest of the pagination sequence. At most 366 days after `starting_date`. */
  ending_date?: string | null; // query parameter, format: date
  /** Filters as `dimension:value`, e.g. `filter[]=rbac_group_id:{id}`. Repeat the param for OR within a dimension and across dimensions for AND. Supported dimensions on this endpoint: `connector_name`, `product`, `rbac_group_id`, `user_id`. Value forms: `connector_name` matches case-insensitively, a display name such as 'GitHub MCP' also matches its normalized stored form ('github'), and for rows whose `connector_name` is an opaque connector id the connector's display name (`connector_display_name`) also matches; `product` is one of `chat_cowork_unified`, `chat`, `claude_code`, `cowork`, or `office_agent`; `rbac_group_id` takes the tagged id (`rbac_group_...`, as emitted in responses and by the spend-limits API) or a bare group UUID, and matches users who held the group at any point during each covered UTC day (time-of-usage attribution); `user_id` takes a tagged user id (`user_...`), as emitted in responses. An unsupported dimension returns 400. At most 100 entries. `chat_cowork_unified` is accepted as a `product` value only where Chat and Cowork unified is available. */
  filter?: Array<string> | null; // query parameter, maxItems: 100
  /** Dimensions to break results out by (e.g. `group_by[]=user_id`). Supported on this endpoint: `product`, `rbac_group_id`, `user_id`. Grouped rows carry the requested dimension values as additional fields and paginate like ungrouped responses via `next_page`; an unsupported dimension returns 400. `rbac_group_id` attributes a user to every group they held at any point during each covered UTC day, so grouped rows are not an exclusive partition and can sum above org-level totals. At most 100 entries. */
  group_by?: Array<AnalyticsConnectorGroupBy> | null; // query parameter, maxItems: 100
  /** Number of results per page (1-1000, default 100). */
  limit?: number | null; // query parameter, minimum: 1, maximum: 1000
  /** Sort direction: `asc` or `desc`. Defaults to `asc` for the endpoint's sort column and to `desc` when `order_by` names a metric (a top-N ranking). Applies to `order_by`, or to the endpoint's default sort field when `order_by` is omitted. */
  order?: AnalyticsOrder | null; // query parameter
  /** Sort field. Supported on this endpoint: `connector_name`, `distinct_user_count`, `read_call_count`, `unclassified_call_count`, `write_call_count`. An unsupported value returns 400. The default is `connector_name`. Sending it, or `order` without `order_by`, returns 400 if the request also has `group_by[]` or a filter on `product`, `rbac_group_id`, or `user_id`. `read_call_count`, `write_call_count`, and `unclassified_call_count` return 400 when the requested dates include a day before 2026-05-29. */
  order_by?: string | null; // query parameter
  /** Opaque cursor from a previous response's `next_page` field. */
  page?: string | null; // query parameter
  /** UTC date in YYYY-MM-DD format. Start of a date range (inclusive). Enables rollup mode: one row per entity aggregated over the whole range — addable counters are summed across days, and a distinct count is never summed where summing could double-count (a field's range value is recomputed exactly over the window, approximate with typical error under 2%, null, or — for the creation-event counts, whose per-day values cannot overlap — a per-day sum that is itself exact; each field's own description says which). Use either `date` or `starting_date`, not both. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day) and may be revised by a few percent over the following days. No earlier than 2026-01-01. */
  starting_date?: string | null; // query parameter, format: date
}
```

#### Returns

```ts
/** Per-connector activity data for a given day. */
interface AnalyticsConnectorActivity {
  /** Claude.ai activity metrics for a single connector on a given day. */
  chat_metrics: AnalyticsConnectorChatMetrics;
  /** Claude Code activity metrics for a single connector on a given day. */
  claude_code_metrics: AnalyticsConnectorClaudeCodeMetrics;
  /** Human-readable display name for rows whose `connector_name` is an opaque connector id rather than a readable name, resolved at request time from the organization's connectors (including connectors that have since been removed). `connector_name` remains the row's stable key for sorting and pagination, and `filter[]=connector_name:{value}` also matches these rows by display name. Display names are not unique, and the same connector's claude.ai usage can appear under a separate row with a readable `connector_name`. Null when `connector_name` is already a readable name, when the id cannot be resolved to one of the organization's connectors, or when display-name resolution is not enabled for this organization. */
  connector_display_name: string | null;
  /** Name of the connector. Some rows carry an opaque connector id here instead of a readable name; `connector_display_name` holds the resolved name for those rows. */
  connector_name: string;
  /** Cowork activity metrics for a single connector on a given day. */
  cowork_metrics: AnalyticsConnectorCoworkMetrics;
  /** Number of distinct users who used the connector on the requested day, or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window, never a sum of per-day values. */
  distinct_user_count: number;
  /** Number of distinct users whose use of this connector on the requested day ran on their own individual credential, connected through their own consent flow. Companion bucket to `managed_auth_distinct_user_count`, which carries the measurement, attribution, and null rules. Users whose requests used no stored credential count in neither bucket. */
  individual_auth_distinct_user_count: number | null;
  /** Number of distinct users whose use of this connector on the requested day ran on Enterprise Managed Auth (an organization-managed credential provisioned through the organization's identity provider), read from the token record each request used. Null, never 0, when managed-auth reporting is not enabled for the organization, the value cannot be attributed to the row, no credentialed requests and no managed-token mint events (a managed credential being provisioned for a user's use of the connector) were observed that day, or the day predates 2026-07-01, the first day the backing data exists (forward-only data, no backfill). When credentialed requests or mint events were observed and attributed, both managed-auth fields populate, reporting 0 for a bucket with no users; the two counts are independent, not a partition — a user whose requests that day used both kinds of credential counts in both. Mint events carry user but not surface attribution, so they count as observed auth activity on `user_id` and `rbac_group_id` cuts — attributed to the user the credential was provisioned for — but never on a cut that references `product` (group or filter). Date-range rollup mode (`starting_date`/`ending_date`) computes both fields exactly over the window — distinct users with at least one qualifying day — when the whole window starts on or after 2026-07-01, with the null-versus-0 and mint-event rules applying with the window in place of the day; a range starting earlier reports every managed-auth field as null, never a partial-window value. */
  managed_auth_distinct_user_count: number | null;
  /** Office Agent activity metrics for a single connector on a given day, broken out by Office product. */
  office_metrics: AnalyticsConnectorOfficeMetrics;
  /** Number of connector tool calls on the requested day whose trusted read-only annotation marked them read-only. Call count, not distinct users. Every call recorded on a classified surface lands in exactly one of `read_call_count`, `write_call_count`, or `unclassified_call_count`, so the three sum to the day's classified calls. Classification is forward-only per surface: claude.ai from 2026-06-01, Claude Code from 2026-05-30, Claude in Office from 2026-05-29, Cowork from 2026-06-02 (Cowork clients predating annotation forwarding land in `unclassified_call_count`). Null, never 0, when the value cannot be stated: the read/write split is not enabled for this organization, or the day predates 2026-05-29. For a date-range total, sum the per-day values, but treat a window that extends before 2026-05-29 as null rather than summing only its covered days — date-range rollup mode (`starting_date`/`ending_date`) applies both rules server-side. */
  read_call_count: number | null;
  /** Number of connector tool calls on the requested day with no trusted read-only annotation — the annotation is optional in the MCP spec and is discarded when connector access controls are active, so unclassified calls are common. This field shows how much of the day's classified activity the read/write split actually covers. Call count, not distinct users. One of the three call-classification buckets; see `read_call_count` for the per-surface data-start dates, null conditions, and date-range guidance. */
  unclassified_call_count: number | null;
  /** Number of connector tool calls on the requested day whose trusted read-only annotation marked them not read-only. Call count, not distinct users. One of the three call-classification buckets; see `read_call_count` for the per-surface data-start dates, null conditions, and date-range guidance. */
  write_call_count: number | null;
  /** Connector use recorded while members had Chat and Cowork unified (Cowork's features inside claude.ai chat) turned on, split into chat conversations and Cowork sessions. A count is null in date-range mode where it cannot be computed. Omitted from the response where Chat and Cowork unified is not available. */
  chat_cowork_unified_metrics?: AnalyticsConnectorChatCoworkUnifiedMetrics | null;
  /** Product that produced this row's activity: one of `chat`, `claude_code`, `cowork`, `office_agent`, or `chat_cowork_unified` (Chat and Cowork unified). These are the canonical Cost & Usage product names; an `office_agent` row's per-surface breakdown is in its `office_metrics`. On `/plugins` only `cowork`, `claude_code` and `chat_cowork_unified` occur (the only surfaces with plugin attribution); on `/artifacts` only `chat`, `claude_code`, `cowork` and `chat_cowork_unified` occur (the surfaces that create artifacts); `/apps/chat/projects` does not support the product dimension (a `product` entry in `group_by[]` or `filter[]` there is rejected). Present only when the request grouped by `product`. */
  product?: string | null;
  /** Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`. */
  rbac_group_id?: string | null;
  /** Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key. */
  rbac_group_name?: string | null;
  /** Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`. */
  user_id?: string | null;
}
```

#### Types

```ts
type AnalyticsConnectorGroupBy = "product" | "rbac_group_id" | "user_id";

interface AnalyticsConnectorChatMetrics {
  /** Number of distinct conversations in which the connector was used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_conversation_connector_used_count: number | null;
}

interface AnalyticsConnectorClaudeCodeMetrics {
  /** Number of distinct Claude Code sessions in which the connector was used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_session_connector_used_count: number | null;
}

interface AnalyticsConnectorCoworkMetrics {
  /** Number of distinct Cowork sessions in which the connector was used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_session_connector_used_count: number | null;
}

interface AnalyticsConnectorOfficeMetrics {
  /** Office Agent activity metrics for a single connector on a given day within one Office product. */
  excel: AnalyticsConnectorOfficeProductMetrics;
  /** Office Agent activity metrics for a single connector on a given day within one Office product. */
  outlook: AnalyticsConnectorOfficeProductMetrics;
  /** Office Agent activity metrics for a single connector on a given day within one Office product. */
  powerpoint: AnalyticsConnectorOfficeProductMetrics;
  /** Office Agent activity metrics for a single connector on a given day within one Office product. */
  word: AnalyticsConnectorOfficeProductMetrics;
}

interface AnalyticsConnectorChatCoworkUnifiedMetrics {
  /** A connector's use in chat conversations recorded while members had Chat and Cowork unified turned on. */
  chat: AnalyticsConnectorChatCoworkUnifiedChatMetrics;
  /** A connector's use in Cowork sessions recorded while members had Chat and Cowork unified turned on. */
  sessions: AnalyticsConnectorChatCoworkUnifiedSessionsMetrics;
}

interface AnalyticsConnectorOfficeProductMetrics {
  /** Number of distinct Office Agent sessions in which the connector was used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_session_connector_used_count: number | null;
}

interface AnalyticsConnectorChatCoworkUnifiedChatMetrics {
  /** Same measure as `chat_metrics.distinct_conversation_connector_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_conversation_connector_used_count: number | null;
}

interface AnalyticsConnectorChatCoworkUnifiedSessionsMetrics {
  /** Same measure as `cowork_metrics.distinct_session_connector_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_session_connector_used_count: number | null;
}
```

## Organization › Analytics › Plugins

### Get Plugin Usage

- Signature: `client.organization.analytics.plugins.list(query?: PluginListParams, options?: RequestOptions): PageCursor<AnalyticsPluginActivity>`
- Endpoint: `GET /v1/organizations/analytics/plugins`

Get per-plugin install + invocation usage for a given day, with pagination.

Returns plugin usage metrics for the organization across Claude Code,
Cowork, and Chat and Cowork unified (Cowork's features inside claude.ai
chat), sorted by plugin name. The `plugin_name` value `third-party` is an
aggregate bucket, not a plugin: it collects plugin activity, from any
surface, for which the reporting client did not provide a plugin name — so
an organization's own plugins can contribute both to their own named rows
and to this bucket.

The `plugin_name` value `anthropic-skills` is usually not a plugin that
members installed. It collects use of skills that the Claude desktop app
adds to some of the Cowork and Claude Code sessions it runs, such as
Anthropic's built-in skills and skills enabled on a member's account.
Skills used in chat or in cloud sessions almost never add to this row. So
it can fall even when skill use does not, for example when work moves to
chat or cloud sessions after Chat and Cowork unified is turned on.

Skill use recorded without any plugin is in no `/plugins` row.
`third-party` does not collect it, because that row is for plugins whose
name was not provided. Outside those desktop sessions, this can include
skills enabled on a member's account. Use `/skills` to track skill use.

Use `group_by[]` to break usage out per member, per RBAC group, or per
product surface, and `filter[]` to scope results; the parameter
descriptions list the supported dimensions. Requires an API key with the
`read:analytics` scope. `starting_date` / `ending_date` select
range-rollup mode like `/skills`.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const analyticsPluginActivity of client.organization.analytics.plugins.list()) {
  console.log(analyticsPluginActivity.organization_plugin_id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "claude_code_metrics": {
        "distinct_session_plugin_used_count": 0
      },
      "cowork_metrics": {
        "distinct_session_plugin_used_count": 0
      },
      "distinct_user_count": 0,
      "install_count": 0,
      "invocation_count": 0,
      "organization_plugin_id": "organization_plugin_id",
      "plugin_id": "plugin_id",
      "plugin_name": "plugin_name",
      "qualified_plugin_name": "qualified_plugin_name",
      "chat_cowork_unified_metrics": {
        "distinct_session_plugin_used_count": 0
      },
      "product": "product",
      "rbac_group_id": "rbac_group_id",
      "rbac_group_name": "rbac_group_name",
      "user_id": "user_id"
    }
  ],
  "next_page": "next_page"
}
```

#### Parameters

```ts
interface PluginListParams {
  /** UTC date in YYYY-MM-DD format. The day to get plugin usage for. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day) and may be revised by a few percent over the following days. No earlier than 2026-01-01. */
  date?: string | null; // query parameter, format: date
  /** UTC date in YYYY-MM-DD format. End of the date range (exclusive); only valid with `starting_date`. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day), so this can be at most today — which is also the default when omitted, resolved once when the first page is served and reused for the rest of the pagination sequence. At most 366 days after `starting_date`. */
  ending_date?: string | null; // query parameter, format: date
  /** Filters as `dimension:value`, e.g. `filter[]=rbac_group_id:{id}`. Repeat the param for OR within a dimension and across dimensions for AND. Supported dimensions on this endpoint: `plugin_name`, `product`, `rbac_group_id`, `user_id`. Value forms: `plugin_name` matches case-insensitively; `product` is `chat_cowork_unified`, `claude_code`, or `cowork` (the only surfaces with plugin attribution); `rbac_group_id` takes the tagged id (`rbac_group_...`, as emitted in responses and by the spend-limits API) or a bare group UUID, and matches users who held the group at any point during each covered UTC day (time-of-usage attribution); `user_id` takes a tagged user id (`user_...`), as emitted in responses. An unsupported dimension returns 400. At most 100 entries. `chat_cowork_unified` is accepted as a `product` value only where Chat and Cowork unified is available. */
  filter?: Array<string> | null; // query parameter, maxItems: 100
  /** Dimensions to break results out by (e.g. `group_by[]=user_id`). Supported on this endpoint: `product`, `rbac_group_id`, `user_id`. On this endpoint `product` takes the values `chat_cowork_unified`, `claude_code`, or `cowork` only (the surfaces with plugin attribution). Grouped rows carry the requested dimension values as additional fields and paginate like ungrouped responses via `next_page`; an unsupported dimension returns 400. `rbac_group_id` attributes a user to every group they held at any point during each covered UTC day, so grouped rows are not an exclusive partition and can sum above org-level totals. At most 100 entries. */
  group_by?: Array<AnalyticsPluginGroupBy> | null; // query parameter, maxItems: 100
  /** Number of results per page (1-1000, default 100). */
  limit?: number | null; // query parameter, minimum: 1, maximum: 1000
  /** Sort direction: `asc` or `desc`. Defaults to `asc` for the endpoint's sort column and to `desc` when `order_by` names a metric (a top-N ranking). Applies to `order_by`, or to the endpoint's default sort field when `order_by` is omitted. */
  order?: AnalyticsOrder | null; // query parameter
  /** Sort field. Supported on this endpoint: `plugin_name`, `distinct_user_count`, `install_count`, `invocation_count`. An unsupported value returns 400. The default is `plugin_name`. Sending it, or `order` without `order_by`, returns 400 if the request also has `group_by[]` or a filter on `product`, `rbac_group_id`, or `user_id`. */
  order_by?: string | null; // query parameter
  /** Opaque cursor from a previous response's `next_page` field. */
  page?: string | null; // query parameter
  /** UTC date in YYYY-MM-DD format. Start of a date range (inclusive). Enables rollup mode: one row per entity aggregated over the whole range — addable counters are summed across days, and a distinct count is never summed where summing could double-count (a field's range value is recomputed exactly over the window, approximate with typical error under 2%, null, or — for the creation-event counts, whose per-day values cannot overlap — a per-day sum that is itself exact; each field's own description says which). Use either `date` or `starting_date`, not both. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day) and may be revised by a few percent over the following days. No earlier than 2026-01-01. */
  starting_date?: string | null; // query parameter, format: date
}
```

#### Returns

```ts
/** Per-plugin install + invocation activity for a given day. With `group_by[]=user_id` / `rbac_group_id` / `product` (`cowork`, `claude_code` and `chat_cowork_unified` only on this endpoint) each row is one (plugin, user), (plugin, group), or (plugin, product) cut: the flat `user_id` / `rbac_group_id` / `product` keys carry the cut and the counts are scoped to it. */
interface AnalyticsPluginActivity {
  /** Claude Code activity metrics for a single plugin on a given day. */
  claude_code_metrics: AnalyticsPluginClaudeCodeMetrics;
  /** Cowork activity metrics for a single plugin on a given day. */
  cowork_metrics: AnalyticsPluginCoworkMetrics;
  /** Number of distinct users with recorded install or invocation activity for the plugin on the requested day (install-only users count), or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window, never a sum of per-day values. */
  distinct_user_count: number;
  /** Number of distinct users who installed the plugin on the requested day, or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window, never a sum of per-day values. */
  install_count: number | null;
  /** Number of plugin invocations on the requested day */
  invocation_count: number;
  /** ID of the organization's own plugin, as the Plugins API returns it. Null for other plugins, and if the ID isn't known. A future API version will return it as `plugin_id` instead. */
  organization_plugin_id: string | null;
  /** Same as `qualified_plugin_name`. A future API version will return the plugin's ID here instead. */
  plugin_id: string | null;
  /** Name of the plugin */
  plugin_name: string;
  /** Plugin and marketplace name (e.g. `serena@claude-plugins-official`). Null if it isn't known. */
  qualified_plugin_name: string | null;
  /** Plugin use recorded while members had Chat and Cowork unified (Cowork's features inside claude.ai chat) turned on. A count is null in date-range mode where it cannot be computed. Omitted from the response where Chat and Cowork unified is not available. */
  chat_cowork_unified_metrics?: AnalyticsPluginChatCoworkUnifiedMetrics | null;
  /** Product that produced this row's activity: one of `chat`, `claude_code`, `cowork`, `office_agent`, or `chat_cowork_unified` (Chat and Cowork unified). These are the canonical Cost & Usage product names; an `office_agent` row's per-surface breakdown is in its `office_metrics`. On `/plugins` only `cowork`, `claude_code` and `chat_cowork_unified` occur (the only surfaces with plugin attribution); on `/artifacts` only `chat`, `claude_code`, `cowork` and `chat_cowork_unified` occur (the surfaces that create artifacts); `/apps/chat/projects` does not support the product dimension (a `product` entry in `group_by[]` or `filter[]` there is rejected). Present only when the request grouped by `product`. */
  product?: string | null;
  /** Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`. */
  rbac_group_id?: string | null;
  /** Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key. */
  rbac_group_name?: string | null;
  /** Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`. */
  user_id?: string | null;
}
```

#### Types

```ts
type AnalyticsPluginGroupBy = "product" | "rbac_group_id" | "user_id";

interface AnalyticsPluginClaudeCodeMetrics {
  /** Number of distinct Claude Code sessions in which the plugin was invoked. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_session_plugin_used_count: number | null;
}

interface AnalyticsPluginCoworkMetrics {
  /** Number of distinct Cowork sessions in which the plugin was invoked. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_session_plugin_used_count: number | null;
}

interface AnalyticsPluginChatCoworkUnifiedMetrics {
  /** Same measure as `cowork_metrics.distinct_session_plugin_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_session_plugin_used_count: number | null;
}
```

## Organization › Analytics › Skills

### Get Skill Usage

- Signature: `client.organization.analytics.skills.list(query?: SkillListParams, options?: RequestOptions): PageCursor<AnalyticsSkillActivity>`
- Endpoint: `GET /v1/organizations/analytics/skills`

Get per-skill usage for a given day, with cursor-based pagination.

Returns skill usage metrics for the organization, sorted by skill name.
Use `group_by[]` to break usage out per member, per RBAC group, or per
product surface, and `filter[]` to scope results; the parameter
descriptions list the supported dimensions. Available to organizations
on a Claude Enterprise plan. Requires an API key with the
`read:analytics` scope.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const analyticsSkillActivity of client.organization.analytics.skills.list()) {
  console.log(analyticsSkillActivity.plugin_id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "attributed_list_price": "attributed_list_price",
      "chat_metrics": {
        "distinct_conversation_skill_used_count": 0
      },
      "claude_code_metrics": {
        "distinct_session_skill_used_count": 0
      },
      "cowork_metrics": {
        "distinct_session_skill_used_count": 0
      },
      "currency": "currency",
      "distinct_user_count": 0,
      "enable_count": 0,
      "estimated_overage_spend": "estimated_overage_spend",
      "invocation_count": 0,
      "office_metrics": {
        "excel": {
          "distinct_session_skill_used_count": 0
        },
        "outlook": {
          "distinct_session_skill_used_count": 0
        },
        "powerpoint": {
          "distinct_session_skill_used_count": 0
        },
        "word": {
          "distinct_session_skill_used_count": 0
        }
      },
      "plugin_id": "plugin_id",
      "share_status": "organization",
      "skill_display_name": "skill_display_name",
      "skill_name": "skill_name",
      "chat_cowork_unified_metrics": {
        "chat": {
          "distinct_conversation_skill_used_count": 0
        },
        "sessions": {
          "distinct_session_skill_used_count": 0
        }
      },
      "product": "product",
      "rbac_group_id": "rbac_group_id",
      "rbac_group_name": "rbac_group_name",
      "user_id": "user_id"
    }
  ],
  "next_page": "next_page"
}
```

#### Parameters

```ts
interface SkillListParams {
  /** UTC date in YYYY-MM-DD format. The day to get skill usage for. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day) and may be revised by a few percent over the following days. No earlier than 2026-01-01. */
  date?: string | null; // query parameter, format: date
  /** UTC date in YYYY-MM-DD format. End of the date range (exclusive); only valid with `starting_date`. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day), so this can be at most today — which is also the default when omitted, resolved once when the first page is served and reused for the rest of the pagination sequence. At most 366 days after `starting_date`. */
  ending_date?: string | null; // query parameter, format: date
  /** Filters as `dimension:value`, e.g. `filter[]=rbac_group_id:{id}`. Repeat the param for OR within a dimension and across dimensions for AND. Supported dimensions on this endpoint: `product`, `rbac_group_id`, `share_status`, `skill_name`, `user_id`. Value forms: `product` is one of `chat_cowork_unified`, `chat`, `claude_code`, `cowork`, or `office_agent`; `rbac_group_id` takes the tagged id (`rbac_group_...`, as emitted in responses and by the spend-limits API) or a bare group UUID, and matches users who held the group at any point during each covered UTC day (time-of-usage attribution); `share_status` is one of `organization`, `private`, or `public`; `skill_name` matches case-insensitively; `user_id` takes a tagged user id (`user_...`), as emitted in responses. An unsupported dimension returns 400. At most 100 entries. `chat_cowork_unified` is accepted as a `product` value only where Chat and Cowork unified is available. */
  filter?: Array<string> | null; // query parameter, maxItems: 100
  /** Dimensions to break results out by (e.g. `group_by[]=user_id`). Supported on this endpoint: `product`, `rbac_group_id`, `user_id`. Grouped rows carry the requested dimension values as additional fields and paginate like ungrouped responses via `next_page`; an unsupported dimension returns 400. `rbac_group_id` attributes a user to every group they held at any point during each covered UTC day, so grouped rows are not an exclusive partition and can sum above org-level totals. At most 100 entries. */
  group_by?: Array<AnalyticsSkillGroupBy> | null; // query parameter, maxItems: 100
  /** Number of results per page (1-1000, default 100). */
  limit?: number | null; // query parameter, minimum: 1, maximum: 1000
  /** Sort direction: `asc` or `desc`. Defaults to `asc` for the endpoint's sort column and to `desc` when `order_by` names a metric (a top-N ranking). Applies to `order_by`, or to the endpoint's default sort field when `order_by` is omitted. */
  order?: AnalyticsOrder | null; // query parameter
  /** Sort field. Supported on this endpoint: `skill_name`, `attributed_list_price`, `distinct_user_count`, `estimated_overage_spend`, `invocation_count`. An unsupported value returns 400. The default is `skill_name`. Sending it, or `order` without `order_by`, returns 400 if the request also has `group_by[]` or a filter on `product`, `rbac_group_id`, or `user_id`. */
  order_by?: string | null; // query parameter
  /** Opaque cursor from a previous response's `next_page` field. */
  page?: string | null; // query parameter
  /** UTC date in YYYY-MM-DD format. Start of a date range (inclusive). Enables rollup mode: one row per entity aggregated over the whole range — addable counters are summed across days, and a distinct count is never summed where summing could double-count (a field's range value is recomputed exactly over the window, approximate with typical error under 2%, null, or — for the creation-event counts, whose per-day values cannot overlap — a per-day sum that is itself exact; each field's own description says which). Use either `date` or `starting_date`, not both. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day) and may be revised by a few percent over the following days. No earlier than 2026-01-01. */
  starting_date?: string | null; // query parameter, format: date
}
```

#### Returns

```ts
/** Per-skill activity data for a given day. */
interface AnalyticsSkillActivity {
  /** List-price (rate-card) value of the member requests attributed to this skill, as a decimal string in the minor unit of `currency` (cents for USD), from Claude Code, Cowork, and Office Agent request-level attribution — the value of requests that involved the skill, not the skill's incremental cost. Unlike `estimated_overage_spend` this reflects usage value regardless of how it was funded — seat-covered usage counts — but it is undiscounted and does not tie to billed spend or the organization's spend reporting. claude.ai chat usage carries no request-level attribution and contributes nothing: the field is null on `chat` product rows and on `office_agent` product cuts dated before 2026-06-18 (the Office Agent attribution data-start), and on ungrouped rows it covers the Claude Code + Cowork + Office Agent share only (null when no attributable usage exists). Also null under the same conditions as `estimated_overage_spend` (spend reporting not enabled for this organization, `office_agent` product cuts before the 2026-06-18 data-start). "0" means attributable usage existed but none was attributed to this skill. Addable across days: date-range rollup mode returns the window's sum. On `group_by[]` and `filter[]` shapes both amounts can total below the ungrouped value for the same skill over the same date or range: spend attributed to a member–skill pair with no counted usage on that day is excluded from those cuts. */
  attributed_list_price: string | null;
  /** Claude.ai activity metrics for a single skill on a given day. */
  chat_metrics: AnalyticsSkillChatMetrics;
  /** Claude Code activity metrics for a single skill on a given day. */
  claude_code_metrics: AnalyticsSkillClaudeCodeMetrics;
  /** Cowork activity metrics for a single skill on a given day. */
  cowork_metrics: AnalyticsSkillCoworkMetrics;
  /** Currency for this row's monetary fields (`estimated_overage_spend` and `attributed_list_price`), as an uppercase ISO-4217 code. Always "USD" when either amount is populated; null whenever both amounts are null. */
  currency: string | null;
  /** Number of distinct users who used the skill on the requested day, or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window, never a sum of per-day values. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. */
  distinct_user_count: number;
  /** Distinct accounts that enabled this skill on the requested day (claude.ai only — the skill analog of plugin `install_count`). The count is org-wide: null when enable reporting is not enabled for this organization, or when the request scopes to `user_id` / `rbac_group_id` / `product` via `group_by[]` or `filter[]` (an org-wide count would be misleading on per-cut rows). A distinct count, not an event count: summing across days double-counts members who enable the skill on more than one day, so it is also null in date-range rollup mode (`starting_date`/`ending_date`). */
  enable_count: number | null;
  /** Estimated overage spend attributed to this skill, as a decimal string in the minor unit of `currency` (cents for USD; "1250" is $12.50, fractional cents possible) — an allocation of each member's daily post-discount, pre-credit metered overage spend (the same cost basis as the organization's spend reporting and the Cost & Usage API, so per-skill figures are directly comparable; spend with no skill attribution — including any member-day without skill invocations — is not represented, so skill rows sum to at most those totals) across the skills the member used. Overage only: usage covered by included seat allowances bills nothing and allocates $0 here — see `attributed_list_price` for the funding-independent usage-value companion. Claude Code, Cowork, and Office Agent spend use request-level skill attribution; claude.ai chat spend is approximated proportionally to skill-invoking messages. An estimate, not a billing number — and the cost of the requests/messages that involved the skill, not the skill's incremental cost (the same request would still have cost something without the skill active). "0" means no overage spend was attributed; null when spend reporting is not enabled for this organization, on `office_agent` product cuts dated before 2026-06-18 (the Office Agent attribution data-start). Addable across days: date-range rollup mode (`starting_date`/`ending_date`) returns the window's sum. With `group_by[]=user_id` each row carries the user's own attributed spend. On `group_by[]` and `filter[]` shapes both amounts can total below the ungrouped value for the same skill over the same date or range: spend attributed to a member–skill pair with no counted usage on that day is excluded from those cuts. */
  estimated_overage_spend: string | null;
  /** Total number of times this skill was invoked on the requested day (the skill analog of plugin `invocation_count`). Unlike `distinct_user_count` — which answers '\# of users' — this is the true '# of uses'. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Null when invocation reporting is not enabled for this organization. Sum across a date range for total uses in the window — date-range rollup mode (`starting_date`/`ending_date`) returns this sum directly. */
  invocation_count: number | null;
  /** Office Agent activity metrics for a single skill on a given day, broken out by Office product. */
  office_metrics: AnalyticsSkillOfficeMetrics;
  /** ID of the plugin that the skill came from, as the Plugins API returns it. Null if that isn't known, and for Anthropic's plugins. */
  plugin_id: string | null;
  /** Skill share status (claude.ai only): one of `private`, `organization`, or `public`. Null for skills used only in Claude Code or Office (no per-skill share-status concept) and when share-status reporting is not yet available for the organization. Filterable via `filter[]=share_status:{value}`. */
  share_status: "organization" | "private" | "public" | null;
  /** Human-readable display name for rows whose `skill_name` is an opaque skill id (user/organization skill types and plugin-delivered skills, whose user-defined names usage reports generally withhold). Organization-shared skills and skills delivered by the organization's own plugins (its plugin marketplaces and its library) resolve; plugin skill names are shown without their 'plugin:' prefix. The literal 'unknown' bucket row gets a fixed 'Unknown skill' label. For a member's own skill (private or personal-plugin) it is null, except when the skill's owner used it from Claude Code or Cowork in the requested period: then it shows the name that client reported at the time. Apart from that, the names of members' own skills are not disclosed to analytics-key holders. Also null for Anthropic-provided plugin skills (not resolved), for an organization skill or plugin whose name can no longer be found (for example, one since deleted), when `skill_name` is already a display name, or when display-name resolution is not enabled for this organization. */
  skill_display_name: string | null;
  /** Name of the skill */
  skill_name: string;
  /** Skill use recorded while members had Chat and Cowork unified (Cowork's features inside claude.ai chat) turned on, split into chat conversations and Cowork sessions. A count is null in date-range mode where it cannot be computed. Omitted from the response where Chat and Cowork unified is not available. */
  chat_cowork_unified_metrics?: AnalyticsSkillChatCoworkUnifiedMetrics | null;
  /** Product that produced this row's activity: one of `chat`, `claude_code`, `cowork`, `office_agent`, or `chat_cowork_unified` (Chat and Cowork unified). These are the canonical Cost & Usage product names; an `office_agent` row's per-surface breakdown is in its `office_metrics`. On `/plugins` only `cowork`, `claude_code` and `chat_cowork_unified` occur (the only surfaces with plugin attribution); on `/artifacts` only `chat`, `claude_code`, `cowork` and `chat_cowork_unified` occur (the surfaces that create artifacts); `/apps/chat/projects` does not support the product dimension (a `product` entry in `group_by[]` or `filter[]` there is rejected). Present only when the request grouped by `product`. */
  product?: string | null;
  /** Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`. */
  rbac_group_id?: string | null;
  /** Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key. */
  rbac_group_name?: string | null;
  /** Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`. */
  user_id?: string | null;
}
```

#### Types

```ts
type AnalyticsSkillGroupBy = "product" | "rbac_group_id" | "user_id";

interface AnalyticsSkillChatMetrics {
  /** Number of distinct conversations in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_conversation_skill_used_count: number | null;
}

interface AnalyticsSkillClaudeCodeMetrics {
  /** Number of distinct Claude Code sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_session_skill_used_count: number | null;
}

interface AnalyticsSkillCoworkMetrics {
  /** Number of distinct Cowork sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_session_skill_used_count: number | null;
}

interface AnalyticsSkillOfficeMetrics {
  /** Office Agent activity metrics for a single skill on a given day within one Office product. */
  excel: AnalyticsSkillOfficeProductMetrics;
  /** Office Agent activity metrics for a single skill on a given day within one Office product. */
  outlook: AnalyticsSkillOfficeProductMetrics;
  /** Office Agent activity metrics for a single skill on a given day within one Office product. */
  powerpoint: AnalyticsSkillOfficeProductMetrics;
  /** Office Agent activity metrics for a single skill on a given day within one Office product. */
  word: AnalyticsSkillOfficeProductMetrics;
}

interface AnalyticsSkillChatCoworkUnifiedMetrics {
  /** A skill's use in chat conversations recorded while members had Chat and Cowork unified turned on. */
  chat: AnalyticsSkillChatCoworkUnifiedChatMetrics;
  /** A skill's use in Cowork sessions recorded while members had Chat and Cowork unified turned on. */
  sessions: AnalyticsSkillChatCoworkUnifiedSessionsMetrics;
}

interface AnalyticsSkillOfficeProductMetrics {
  /** Number of distinct Office Agent sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_session_skill_used_count: number | null;
}

interface AnalyticsSkillChatCoworkUnifiedChatMetrics {
  /** Same measure as `chat_metrics.distinct_conversation_skill_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_conversation_skill_used_count: number | null;
}

interface AnalyticsSkillChatCoworkUnifiedSessionsMetrics {
  /** Same measure as `cowork_metrics.distinct_session_skill_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed. */
  distinct_session_skill_used_count: number | null;
}
```

## Organization › Analytics › Artifacts

### Get Artifact Activity

- Signature: `client.organization.analytics.artifacts.list(query: ArtifactListParams, options?: RequestOptions): PageCursor<AnalyticsArtifactActivity>`
- Endpoint: `GET /v1/organizations/analytics/artifacts`

Get artifact-creation activity for a given day, broken out by MIME type.

Returns the full (`artifact_type`, `is_shared`) cube for the organization;
`next_page` is null except for grouped queries, which paginate. The cube
can be broken out per product, per member, or per RBAC group via
`group_by[]`, and scoped via `filter[]`. Requires an API key with the
`read:analytics` scope.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const analyticsArtifactActivity of client.organization.analytics.artifacts.list({
  date: "2026-09-01"
})) {
  console.log(analyticsArtifactActivity.rbac_group_id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "artifact_type": "artifact_type",
      "artifacts_created_count": 0,
      "distinct_user_count": 0,
      "is_shared": true,
      "published_artifacts_created_count": 0,
      "product": "product",
      "rbac_group_id": "rbac_group_id",
      "rbac_group_name": "rbac_group_name",
      "user_id": "user_id"
    }
  ],
  "next_page": "next_page"
}
```

#### Parameters

```ts
interface ArtifactListParams {
  /** UTC date in YYYY-MM-DD format. The day to get artifact activity for. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day) and may be revised by a few percent over the following days. No earlier than 2026-01-01. */
  date: string; // query parameter, format: date
  /** Filters as `dimension:value`, e.g. `filter[]=rbac_group_id:{id}`. Repeat the param for OR within a dimension and across dimensions for AND. Supported dimensions on this endpoint: `artifact_type`, `is_shared`, `product`, `rbac_group_id`, `user_id`. Value forms: `artifact_type` is a canonical artifact MIME type (e.g. `text/markdown`) or `other`; `is_shared` is `true` or `false`; `product` is `chat_cowork_unified`, `chat`, `claude_code`, or `cowork` (the surfaces that create artifacts); `rbac_group_id` takes the tagged id (`rbac_group_...`, as emitted in responses and by the spend-limits API) or a bare group UUID, and matches users who held the group at any point during each covered UTC day (time-of-usage attribution); `user_id` takes a tagged user id (`user_...`), as emitted in responses. An unsupported dimension returns 400. At most 100 entries. `chat_cowork_unified` is accepted as a `product` value only where Chat and Cowork unified is available. */
  filter?: Array<string> | null; // query parameter, maxItems: 100
  /** Dimensions to break results out by: `product`, `user_id` and/or `rbac_group_id`. The ungrouped artifact-type cube is finite and returned in full; grouped queries multiply the cube and paginate via `next_page`. `product` takes the values `chat_cowork_unified`, `chat`, `claude_code`, or `cowork` (the surfaces that create artifacts). `rbac_group_id` attributes a user to every group they held at any point during the requested UTC day, so grouped rows are not an exclusive partition. At most 100 entries. */
  group_by?: Array<AnalyticsArtifactGroupBy> | null; // query parameter, maxItems: 100
  /** Maximum rows to return (1-1000, default 100). The ungrouped artifact-type cube is finite and returned in full; `limit` is the page size only when `group_by[]` multiplies the cube. */
  limit?: number | null; // query parameter, minimum: 1, maximum: 1000
  /** Opaque cursor from a previous response's `next_page` field. Only valid with `group_by[]` — the ungrouped cube is never paginated. */
  page?: string | null; // query parameter
}
```

#### Returns

```ts
/** Artifact-creation activity for one (`artifact_type`, `is_shared`) bucket on a given day. Artifacts form a small finite cube — the canonical MIME type (8 values incl. `other`) crossed with shared-vs-private — so the response is the full set of non-empty buckets, not a ranked/paginated list. Claude Code and Cowork artifacts report under `text/html` and are counted from 2026-08-17 onward; earlier days contain claude.ai chat artifacts only. With `group_by[]=product` / `user_id` / `rbac_group_id` each row is further split by the flat group keys and counts are scoped to that cut. */
interface AnalyticsArtifactActivity {
  /** Canonical artifact MIME type (e.g. `text/markdown`, `application/vnd.ant.react`, `image/svg+xml`), or `other`. Claude Code and Cowork artifacts report as `text/html`. */
  artifact_type: string;
  /** Number of artifacts created in this bucket on the requested day */
  artifacts_created_count: number;
  /** Number of distinct users who created artifacts in this bucket on the requested day */
  distinct_user_count: number;
  /** Whether the artifacts in this bucket have ever been shared (a Claude Code / Cowork artifact is shared once anyone beyond its creator may open it: named members, the whole organization, or anyone with the link). */
  is_shared: boolean;
  /** Number of those artifacts that have been published (for Claude Code / Cowork artifacts: open to anyone with the link); never exceeds `artifacts_created_count` */
  published_artifacts_created_count: number;
  /** Product that produced this row's activity: one of `chat`, `claude_code`, `cowork`, `office_agent`, or `chat_cowork_unified` (Chat and Cowork unified). These are the canonical Cost & Usage product names; an `office_agent` row's per-surface breakdown is in its `office_metrics`. On `/plugins` only `cowork`, `claude_code` and `chat_cowork_unified` occur (the only surfaces with plugin attribution); on `/artifacts` only `chat`, `claude_code`, `cowork` and `chat_cowork_unified` occur (the surfaces that create artifacts); `/apps/chat/projects` does not support the product dimension (a `product` entry in `group_by[]` or `filter[]` there is rejected). Present only when the request grouped by `product`. */
  product?: string | null;
  /** Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`. */
  rbac_group_id?: string | null;
  /** Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key. */
  rbac_group_name?: string | null;
  /** Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`. */
  user_id?: string | null;
}
```

#### Types

```ts
type AnalyticsArtifactGroupBy = "product" | "rbac_group_id" | "user_id";
```

## Organization › Spend Limits › Effective

### List Effective Spend Limits

- Signature: `client.organization.spendLimits.effective.list(query?: EffectiveListParams, options?: RequestOptions): PageCursor<SpendSummary>`
- Endpoint: `GET /v1/organizations/spend_limits/effective`

List each member's effective spend limit and period-to-date spend.

Returns one row per (member, period) the member resolves a spend limit
for, with the `source` scope the spend limit was inherited from.
Paginates by member, so a member's periods never split across pages.
Supported for Claude Enterprise organizations only, not for Claude Console
organizations.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const spendSummary of client.organization.spendLimits.effective.list()) {
  console.log(spendSummary.spend_limit_id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "actor": {
        "deleted": true,
        "email_address": "email_address",
        "name": "name",
        "type": "user_actor",
        "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
      },
      "amount": "50000",
      "auto_raise": {
        "expires_at": "2019-12-27T18:11:19.117Z",
        "reverts_to": {
          "amount": "50000",
          "type": "amount"
        },
        "spend_limit_increase_request_id": "spend_limit_increase_request_id"
      },
      "currency": "USD",
      "period": "daily",
      "period_to_date_spend": "12050.5",
      "scope": {
        "type": "user",
        "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
      },
      "source": {
        "type": "user",
        "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
      },
      "spend_limit_id": "spend_limit_id"
    }
  ],
  "next_page": "next_page"
}
```

#### Parameters

```ts
interface EffectiveListParams {
  /** Maximum number of members per page. A member's period rows never split across pages, so a page may carry more rows than this. Defaults to `20`. */
  limit?: number; // query parameter, minimum: 1, maximum: 1000
  /** Opaque cursor from a previous response's `next_page` field. */
  page?: string | null; // query parameter
  /** Restrict the report to these limit periods. Omit to return one row per period each member resolves a spend limit for. */
  period?: Array<SpendLimitPeriod> | null; // query parameter, maxItems: 3
  /** Restrict the report to these members, by tagged user ID (`user_...`). At most 100 entries. */
  user_ids?: Array<string> | null; // query parameter, maxItems: 100
}
```

#### Returns

```ts
/** Per-member effective-limit report row (`GET /spend_limits/effective`). */
interface SpendSummary {
  actor: SpendLimitUserActor | SpendLimitScopedAPIKeyActor;
  /** Effective limit amount as a non-negative integer decimal string in the minor unit of `currency` (cents for USD). `null` means no limit applies for this row's `period` — each period resolves independently, so another period may still cap this member. */
  amount: string | null;
  /** The `auto_raise` of the limit that `spend_limit_id` identifies: `null` unless `source` is the member's own per-user limit (type `user`) and that limit has an automatic raise. */
  auto_raise: SpendLimitAutoRaise | null;
  /** ISO 4217 code of the organization's billing currency; the unit for `amount` and `period_to_date_spend`. */
  currency: string;
  /** Period this row's effective limit and spend are reported for. */
  period: SpendLimitPeriod;
  /** The member's spend so far in the current period, as a non-negative decimal string in the minor unit of `currency` (cents for USD). May carry fractional minor units up to three decimal places (e.g. `"12050.5"`) — metered usage is not rounded to whole cents. Reads as `"0"` when the spend reading is temporarily unavailable. */
  period_to_date_spend: string;
  scope: SpendLimitUserScope | SpendLimitSeatTierScope | SpendLimitRBACGroupScope | SpendLimitOrganizationServiceScope | SpendLimitOrganizationScope | SpendLimitWorkspaceScope | SpendLimitUsageTierScope;
  source: SpendLimitUserScope | SpendLimitSeatTierScope | SpendLimitRBACGroupScope | SpendLimitOrganizationServiceScope | SpendLimitOrganizationScope | SpendLimitWorkspaceScope | SpendLimitUsageTierScope;
  spend_limit_id: string;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `OrganizationTypeNotSupportedError` (HTTP status 400, error code `organization_type_not_supported`)

  The endpoint does not support the organization's type. Each endpoint's description says which organization types it supports.

#### Types

```ts
type SpendLimitPeriod = "daily" | "monthly" | "weekly";

/** A user within the organization. `name` and `email_address` are null when the underlying account is unavailable or has been deleted; `deleted` is true only for deleted accounts. */
interface SpendLimitUserActor {
  /** Actor type. Always `user_actor`. */
  type: "user_actor";
  /** True only when the underlying account has been deleted. */
  deleted: boolean; // default: false
  /** The user's email address. Null when the account is unavailable or has been deleted. */
  email_address: string | null;
  /** The user's current display name. Null when the account is unavailable, has been deleted, or has no name set. */
  name: string | null;
  /** Tagged ID of the user. */
  user_id: string;
}

/** A scoped Admin API key acting on behalf of the organization. */
interface SpendLimitScopedAPIKeyActor {
  type: "scoped_api_key_actor";
  scoped_api_key_id: string;
}

interface SpendLimitAutoRaise {
  /** RFC 3339 datetime at which the raise expires: the start of the limit's next period. The limit keeps the raised amount until Anthropic reverts it some time later, so this can be in the past. */
  expires_at: string; // format: date-time
  /** What the revert does: restore the member's earlier per-user amount, or remove this limit so an inherited one applies again. */
  reverts_to: SpendLimitAutoRaiseRevertsTo;
  /** Tagged ID (`slir_...`) of the spend-limit increase request whose automatic approval set this limit. */
  spend_limit_increase_request_id: string;
}

/** Scope selecting a single member of the organization. */
interface SpendLimitUserScope {
  /** Scope type. Always `user` for this scope. */
  type: "user";
  /** Tagged ID of the member the spend limit applies to. */
  user_id: string;
}

interface SpendLimitSeatTierScope {
  type: "seat_tier";
  seat_tier: string;
}

interface SpendLimitRBACGroupScope {
  type: "rbac_group";
  rbac_group_id: string;
}

interface SpendLimitOrganizationServiceScope {
  type: "organization_service";
  service: string;
}

interface SpendLimitOrganizationScope {
  type: "organization";
}

/** Scope selecting one workspace of a Claude Console organization. */
interface SpendLimitWorkspaceScope {
  /** Scope type. Always `workspace` for this scope. */
  type: "workspace";
  /** Tagged ID of the workspace the spend limit applies to. */
  workspace_id: string;
}

/** Scope of the monthly spend cap Anthropic sets for a Claude Console organization from its usage tier, or a higher cap Anthropic granted the organization. Read-only; its `created_at` and `updated_at` are the organization's creation time, so `amount` can change while `updated_at` stays the same. */
interface SpendLimitUsageTierScope {
  /** Scope type. Always `usage_tier` for this scope. */
  type: "usage_tier";
}

type SpendLimitAutoRaiseRevertsTo = SpendLimitAutoRaiseRevertsToAmount | SpendLimitAutoRaiseRevertsToInherited;

/** The member had a per-user limit before the raise. The revert restores this amount. */
interface SpendLimitAutoRaiseRevertsToAmount {
  /** Always `amount` for this variant. */
  type: "amount";
  /** The per-user limit the member had before the raise, as a non-negative integer decimal string in the minor unit of the limit's `currency`. */
  amount: string;
}

/** The member had no per-user limit for this period before the raise. The revert removes this limit, and any inherited limit applies again. */
interface SpendLimitAutoRaiseRevertsToInherited {
  /** Always `inherited` for this variant. */
  type: "inherited";
}
```

## Organization › Spend Limits › Increase Requests

### List Spend Limit Increase Requests

- Signature: `client.organization.spendLimits.increaseRequests.list(query?: IncreaseRequestListParams, options?: RequestOptions): PageCursor<SpendLimitIncreaseRequest>`
- Endpoint: `GET /v1/organizations/spend_limit_increase_requests`

List spend limit increase requests, most recent first.

Pending requests include a live `spend_summary` for the requester.
Requests whose requester is no longer a member are excluded.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const spendLimitIncreaseRequest of client.organization.spendLimits.increaseRequests.list()) {
  console.log(spendLimitIncreaseRequest.id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "id": "id",
      "actor": {
        "deleted": true,
        "email_address": "email_address",
        "name": "name",
        "type": "user_actor",
        "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
      },
      "created_at": "2019-12-27T18:11:19.117Z",
      "period": "daily",
      "resolution": {
        "type": "decision"
      },
      "resolved_at": "2019-12-27T18:11:19.117Z",
      "resolved_by": {
        "deleted": true,
        "email_address": "email_address",
        "name": "name",
        "type": "user_actor",
        "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
      },
      "spend_summary": {
        "actor": {
          "deleted": true,
          "email_address": "email_address",
          "name": "name",
          "type": "user_actor",
          "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
        },
        "amount": "50000",
        "auto_raise": {
          "expires_at": "2019-12-27T18:11:19.117Z",
          "reverts_to": {
            "amount": "50000",
            "type": "amount"
          },
          "spend_limit_increase_request_id": "spend_limit_increase_request_id"
        },
        "currency": "USD",
        "period": "daily",
        "period_to_date_spend": "12050.5",
        "scope": {
          "type": "user",
          "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
        },
        "source": {
          "type": "user",
          "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
        },
        "spend_limit_id": "spend_limit_id"
      },
      "status": "approved",
      "type": "spend_limit_increase_request"
    }
  ],
  "next_page": "next_page"
}
```

#### Parameters

```ts
interface IncreaseRequestListParams {
  /** Filter by requester, as `user_...` tagged IDs. */
  actor_ids?: Array<string> | null; // query parameter
  limit?: number; // query parameter, minimum: 1, maximum: 1000
  /** Opaque cursor from a previous response's `next_page`. */
  page?: string | null; // query parameter
  /** Filter by status. Omit to return all. */
  status?: Array<SpendLimitIncreaseRequestStatus> | null; // query parameter
}
```

#### Returns

```ts
interface SpendLimitIncreaseRequest {
  type: "spend_limit_increase_request";
  id: string;
  /** Who submitted the increase request. */
  actor: SpendLimitIncreaseRequestActor;
  created_at: string; // format: date-time
  period: SpendLimitPeriod;
  /** How the request was resolved, or `null` while it is pending. */
  resolution: SpendLimitIncreaseRequestResolution | null;
  resolved_at: string | null; // format: date-time
  /** Who approved or denied the increase request. */
  resolved_by: SpendLimitIncreaseRequestResolvedBy | null;
  /** Per-member effective-limit report row (`GET /spend_limits/effective`). */
  spend_summary: SpendSummary | null;
  status: SpendLimitIncreaseRequestStatus;
}
```

#### Types

```ts
type SpendLimitIncreaseRequestStatus = "approved" | "denied" | "pending";

type SpendLimitIncreaseRequestActor = SpendLimitUserActor | SpendLimitScopedAPIKeyActor;

type SpendLimitIncreaseRequestResolution = SpendLimitIncreaseRequestDecisionResolution | SpendLimitIncreaseRequestAutoApprovalResolution;

type SpendLimitIncreaseRequestResolvedBy = SpendLimitUserActor | SpendLimitScopedAPIKeyActor;

/** The request was resolved in some way other than automatic approval: an approve or deny call to this API, an admin's action in claude.ai, or an action by Anthropic. */
interface SpendLimitIncreaseRequestDecisionResolution {
  /** Always `decision` for this variant. */
  type: "decision";
}

/** The request was approved automatically under the organization's auto-approval setting. The member's per-user limit for the request's `period` was raised by a fixed amount for the rest of that period. While the raise is in place, that limit's `auto_raise` field says when it expires. */
interface SpendLimitIncreaseRequestAutoApprovalResolution {
  /** Always `auto_approval` for this variant. */
  type: "auto_approval";
  /** The per-user limit the approval set, as a non-negative integer decimal string in the minor unit of `currency`. */
  amount: string;
  /** ISO 4217 code of the currency of `amount` and `increase_amount`. */
  currency: string;
  /** What the approval added to the limit that stopped the member, as a non-negative integer decimal string in the minor unit of `currency`. */
  increase_amount: string;
}
```

### Get Spend Limit Increase Request

- Signature: `client.organization.spendLimits.increaseRequests.retrieve(spendLimitIncreaseRequestID: string, options?: RequestOptions): SpendLimitIncreaseRequest`
- Endpoint: `GET /v1/organizations/spend_limit_increase_requests/{spend_limit_increase_request_id}`

Retrieve a spend limit increase request.

While `pending`, the response includes a live `spend_summary` for the
requester at the request's period.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const spendLimitIncreaseRequest =
  await client.organization.spendLimits.increaseRequests.retrieve(
    "spend_limit_increase_request_id"
  );

console.log(spendLimitIncreaseRequest.id);
```

#### Example response (200)

```json
{
  "id": "id",
  "actor": {
    "deleted": true,
    "email_address": "email_address",
    "name": "name",
    "type": "user_actor",
    "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
  },
  "created_at": "2019-12-27T18:11:19.117Z",
  "period": "daily",
  "resolution": {
    "type": "decision"
  },
  "resolved_at": "2019-12-27T18:11:19.117Z",
  "resolved_by": {
    "deleted": true,
    "email_address": "email_address",
    "name": "name",
    "type": "user_actor",
    "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
  },
  "spend_summary": {
    "actor": {
      "deleted": true,
      "email_address": "email_address",
      "name": "name",
      "type": "user_actor",
      "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
    },
    "amount": "50000",
    "auto_raise": {
      "expires_at": "2019-12-27T18:11:19.117Z",
      "reverts_to": {
        "amount": "50000",
        "type": "amount"
      },
      "spend_limit_increase_request_id": "spend_limit_increase_request_id"
    },
    "currency": "USD",
    "period": "daily",
    "period_to_date_spend": "12050.5",
    "scope": {
      "type": "user",
      "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
    },
    "source": {
      "type": "user",
      "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
    },
    "spend_limit_id": "spend_limit_id"
  },
  "status": "approved",
  "type": "spend_limit_increase_request"
}
```

#### Parameters

```ts
/** ID of the spend limit increase request. */
spendLimitIncreaseRequestID: string; // path parameter
```

### Approve Spend Limit Increase Request

- Signature: `client.organization.spendLimits.increaseRequests.approve(spendLimitIncreaseRequestID: string, body: IncreaseRequestApproveParams, options?: RequestOptions): IncreaseRequestApproveResponse`
- Endpoint: `POST /v1/organizations/spend_limit_increase_requests/{spend_limit_increase_request_id}/approve`

Approve a pending spend limit increase request.

Writes a per-user spend limit at `amount` for the requester and
transitions the request to `approved`. `period` defaults to the period
the member was blocked on. Anthropic emails the requester unless
`suppress_notification` is set.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const response = await client.organization.spendLimits.increaseRequests.approve(
  "spend_limit_increase_request_id",
  { amount: "50000" }
);

console.log(response.id);
```

#### Example response (200)

```json
{
  "id": "id",
  "actor": {
    "deleted": true,
    "email_address": "email_address",
    "name": "name",
    "type": "user_actor",
    "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
  },
  "created_at": "2019-12-27T18:11:19.117Z",
  "period": "daily",
  "resolution": {
    "type": "decision"
  },
  "resolved_at": "2019-12-27T18:11:19.117Z",
  "resolved_by": {
    "deleted": true,
    "email_address": "email_address",
    "name": "name",
    "type": "user_actor",
    "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
  },
  "spend_limit": {
    "id": "id",
    "amount": "50000",
    "auto_raise": {
      "expires_at": "2019-12-27T18:11:19.117Z",
      "reverts_to": {
        "amount": "50000",
        "type": "amount"
      },
      "spend_limit_increase_request_id": "spend_limit_increase_request_id"
    },
    "created_at": "2019-12-27T18:11:19.117Z",
    "currency": "USD",
    "is_enabled": true,
    "period": "daily",
    "scope": {
      "type": "user",
      "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
    },
    "type": "spend_limit",
    "updated_at": "2019-12-27T18:11:19.117Z"
  },
  "spend_summary": {
    "actor": {
      "deleted": true,
      "email_address": "email_address",
      "name": "name",
      "type": "user_actor",
      "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
    },
    "amount": "50000",
    "auto_raise": {
      "expires_at": "2019-12-27T18:11:19.117Z",
      "reverts_to": {
        "amount": "50000",
        "type": "amount"
      },
      "spend_limit_increase_request_id": "spend_limit_increase_request_id"
    },
    "currency": "USD",
    "period": "daily",
    "period_to_date_spend": "12050.5",
    "scope": {
      "type": "user",
      "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
    },
    "source": {
      "type": "user",
      "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
    },
    "spend_limit_id": "spend_limit_id"
  },
  "status": "approved",
  "type": "spend_limit_increase_request"
}
```

#### Parameters

```ts
/** ID of the spend limit increase request. */
spendLimitIncreaseRequestID: string; // path parameter

interface IncreaseRequestApproveParams {
  /** New per-user spend limit as a non-negative integer decimal string (minor units). */
  amount: string;
  period?: SpendLimitPeriod | null;
  suppress_notification?: boolean;
}
```

#### Returns

```ts
interface IncreaseRequestApproveResponse {
  type: "spend_limit_increase_request";
  id: string;
  /** Who submitted the increase request. */
  actor: SpendLimitIncreaseRequestActor;
  created_at: string; // format: date-time
  period: SpendLimitPeriod;
  /** How the request was resolved, or `null` while it is pending. */
  resolution: SpendLimitIncreaseRequestResolution | null;
  resolved_at: string | null; // format: date-time
  /** Who approved or denied the increase request. */
  resolved_by: SpendLimitIncreaseRequestResolvedBy | null;
  /** A configured spend limit: a cap on metered spend for one scope and period. */
  spend_limit: SpendLimit | null;
  /** Per-member effective-limit report row (`GET /spend_limits/effective`). */
  spend_summary: SpendSummary | null;
  status: SpendLimitIncreaseRequestStatus;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Types

```ts
interface SpendLimit {
  /** Object type. Always `spend_limit`. */
  type: "spend_limit";
  /** Unique tagged ID of the spend limit (`spl_...`). */
  id: string;
  /** Limit amount as a non-negative integer decimal string in the minor unit of `currency` (cents for USD): "50000" is $500.00. `null` means no numeric cap is configured at this scope — see the effective report for whether a limit applies. */
  amount: string | null;
  /** Read-only. The automatic raise on this limit, or `null` if it has none. Only a Claude Enterprise member's per-user limit can have one. The raise is set when the member's spend-limit increase request is approved automatically, and Anthropic reverts the limit some time after the raise's `expires_at`. Setting the limit to a different amount before the revert, through this API or in claude.ai, ends the raise for good: this field becomes `null` and the limit is not reverted, even if a later write sets the raised amount again. Setting the same amount leaves the raise in place, and the limit still reverts. A later period's automatic approval can start a new raise on the same limit. */
  auto_raise: SpendLimitAutoRaise | null;
  /** RFC 3339 datetime at which the spend limit was created. */
  created_at: string; // format: date-time
  /** ISO 4217 code of the organization's billing currency; the unit for `amount`. */
  currency: string;
  /** Read-only. `false` when extra usage is switched off for this organization (`organization` limit); `amount` is kept and applies again when it's switched back on. Always `true` for other limits. */
  is_enabled: boolean;
  /** Length of the window the limit resets over. `amount` caps spend within each period. */
  period: SpendLimitPeriod;
  /** What the limit applies to. A tagged union on `type`; each variant carries the identifier for its scope. */
  scope: SpendLimitUserScope | SpendLimitSeatTierScope | SpendLimitRBACGroupScope | SpendLimitOrganizationServiceScope | SpendLimitOrganizationScope | SpendLimitWorkspaceScope | SpendLimitUsageTierScope;
  /** RFC 3339 datetime at which the spend limit was last modified. */
  updated_at: string; // format: date-time
}
```

### Deny Spend Limit Increase Request

- Signature: `client.organization.spendLimits.increaseRequests.deny(spendLimitIncreaseRequestID: string, body: IncreaseRequestDenyParams, options?: RequestOptions): SpendLimitIncreaseRequest`
- Endpoint: `POST /v1/organizations/spend_limit_increase_requests/{spend_limit_increase_request_id}/deny`

Deny a pending spend limit increase request.

Idempotent on `denied`; denying an already-`approved` request returns
400. Anthropic emails the requester unless `suppress_notification` is set.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const spendLimitIncreaseRequest = await client.organization.spendLimits.increaseRequests.deny(
  "spend_limit_increase_request_id",
  {}
);

console.log(spendLimitIncreaseRequest.id);
```

#### Example response (200)

```json
{
  "id": "id",
  "actor": {
    "deleted": true,
    "email_address": "email_address",
    "name": "name",
    "type": "user_actor",
    "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
  },
  "created_at": "2019-12-27T18:11:19.117Z",
  "period": "daily",
  "resolution": {
    "type": "decision"
  },
  "resolved_at": "2019-12-27T18:11:19.117Z",
  "resolved_by": {
    "deleted": true,
    "email_address": "email_address",
    "name": "name",
    "type": "user_actor",
    "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
  },
  "spend_summary": {
    "actor": {
      "deleted": true,
      "email_address": "email_address",
      "name": "name",
      "type": "user_actor",
      "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
    },
    "amount": "50000",
    "auto_raise": {
      "expires_at": "2019-12-27T18:11:19.117Z",
      "reverts_to": {
        "amount": "50000",
        "type": "amount"
      },
      "spend_limit_increase_request_id": "spend_limit_increase_request_id"
    },
    "currency": "USD",
    "period": "daily",
    "period_to_date_spend": "12050.5",
    "scope": {
      "type": "user",
      "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
    },
    "source": {
      "type": "user",
      "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
    },
    "spend_limit_id": "spend_limit_id"
  },
  "status": "approved",
  "type": "spend_limit_increase_request"
}
```

#### Parameters

```ts
/** ID of the spend limit increase request. */
spendLimitIncreaseRequestID: string; // path parameter

interface IncreaseRequestDenyParams {
  suppress_notification?: boolean;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

## Organization › RBAC Groups

### Create RBAC Group

- Signature: `client.organization.rbacGroups.create(body: RBACGroupCreateParams, options?: RequestOptions): RBACGroup`
- Endpoint: `POST /v1/organizations/rbac_groups`

Create an RBAC Group in the Claude Enterprise tenant. Groups created via the API have source type `"direct"`.

The RBAC Groups API is available to Claude Enterprise organizations only.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const rbacGroup = await client.organization.rbacGroups.create({ name: "Engineering" });

console.log(rbacGroup.id);
```

#### Example response (200)

```json
{
  "id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
  "created_at": "2024-10-30T23:58:27.427722Z",
  "name": "Engineering",
  "role_ids": [
    "rbac_role_016J8xVtKpDq3Wy9ZmN2hR4s"
  ],
  "source_type": "direct",
  "type": "rbac_group",
  "updated_at": "2024-10-30T23:58:27.427722Z"
}
```

#### Parameters

```ts
interface RBACGroupCreateParams {
  /** Name of the RBAC Group. Not uniqueness-enforced. */
  name: string; // minLength: 1, maxLength: 255
}
```

#### Returns

```ts
interface RBACGroup {
  /** Object type. For RBAC Groups, this is always `"rbac_group"`. */
  type: "rbac_group";
  /** ID of the RBAC Group. */
  id: string;
  /** RFC 3339 timestamp of when the RBAC Group was created. */
  created_at: string; // format: date-time
  /** Name of the RBAC Group. Not uniqueness-enforced. */
  name: string;
  /** RBAC Role IDs attached to this RBAC Group. Role attachment is managed in the admin settings and is read-only on this API. `null` means role data was temporarily unavailable — retry to distinguish from an empty list. */
  role_ids: Array<string> | null;
  /** How the RBAC Group was created: `"direct"` for groups created directly (for example, in the organization's admin settings), `"scim"` for groups provisioned by the identity provider. */
  source_type: "direct" | "scim";
  /** RFC 3339 timestamp of when the RBAC Group was last updated. */
  updated_at: string; // format: date-time
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### List RBAC Groups

- Signature: `client.organization.rbacGroups.list(query?: RBACGroupListParams, options?: RequestOptions): PageCursor<RBACGroup>`
- Endpoint: `GET /v1/organizations/rbac_groups`

List RBAC Groups in the Claude Enterprise tenant.

The RBAC Groups API is available to Claude Enterprise organizations only.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const rbacGroup of client.organization.rbacGroups.list()) {
  console.log(rbacGroup.id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
      "created_at": "2024-10-30T23:58:27.427722Z",
      "name": "Engineering",
      "role_ids": [
        "rbac_role_016J8xVtKpDq3Wy9ZmN2hR4s"
      ],
      "source_type": "direct",
      "type": "rbac_group",
      "updated_at": "2024-10-30T23:58:27.427722Z"
    }
  ],
  "has_more": false,
  "next_page": "eyJjdXJzb3IiOiAicmJhY19ncm91cF8wMSJ9"
}
```

#### Parameters

```ts
interface RBACGroupListParams {
  /** Number of items to return per page. Defaults to `20`. Ranges from `1` to `1000`. */
  limit?: number; // query parameter, minimum: 1, maximum: 1000
  /** Optionally set to the `next_page` token from the previous response. */
  page?: string | null; // query parameter
}
```

### Get RBAC Group

- Signature: `client.organization.rbacGroups.retrieve(rbacGroupID: string, options?: RequestOptions): RBACGroup`
- Endpoint: `GET /v1/organizations/rbac_groups/{rbac_group_id}`

Retrieve an RBAC Group by ID.

The RBAC Groups API is available to Claude Enterprise organizations only.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const rbacGroup = await client.organization.rbacGroups.retrieve("rbac_group_id");

console.log(rbacGroup.id);
```

#### Example response (200)

```json
{
  "id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
  "created_at": "2024-10-30T23:58:27.427722Z",
  "name": "Engineering",
  "role_ids": [
    "rbac_role_016J8xVtKpDq3Wy9ZmN2hR4s"
  ],
  "source_type": "direct",
  "type": "rbac_group",
  "updated_at": "2024-10-30T23:58:27.427722Z"
}
```

#### Parameters

```ts
/** ID of the RBAC Group. */
rbacGroupID: string; // path parameter
```

### Update RBAC Group

- Signature: `client.organization.rbacGroups.update(rbacGroupID: string, body: RBACGroupUpdateParams, options?: RequestOptions): RBACGroup`
- Endpoint: `POST /v1/organizations/rbac_groups/{rbac_group_id}`

Update an RBAC Group's name. Groups provisioned by an identity provider (source type `"scim"`) cannot be modified via the API.

The RBAC Groups API is available to Claude Enterprise organizations only.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const rbacGroup = await client.organization.rbacGroups.update("rbac_group_id", {});

console.log(rbacGroup.id);
```

#### Example response (200)

```json
{
  "id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
  "created_at": "2024-10-30T23:58:27.427722Z",
  "name": "Engineering",
  "role_ids": [
    "rbac_role_016J8xVtKpDq3Wy9ZmN2hR4s"
  ],
  "source_type": "direct",
  "type": "rbac_group",
  "updated_at": "2024-10-30T23:58:27.427722Z"
}
```

#### Parameters

```ts
/** ID of the RBAC Group. */
rbacGroupID: string; // path parameter

interface RBACGroupUpdateParams {
  /** Name of the RBAC Group. Not uniqueness-enforced. */
  name?: string | null; // minLength: 1, maxLength: 255
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### Delete RBAC Group

- Signature: `client.organization.rbacGroups.delete(rbacGroupID: string, options?: RequestOptions): DeletedRBACGroup`
- Endpoint: `DELETE /v1/organizations/rbac_groups/{rbac_group_id}`

Delete an RBAC Group. Groups provisioned by an identity provider (source type `"scim"`) cannot be deleted via the API while a directory is connected.

The RBAC Groups API is available to Claude Enterprise organizations only.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const deletedRBACGroup = await client.organization.rbacGroups.delete("rbac_group_id");

console.log(deletedRBACGroup.id);
```

#### Example response (200)

```json
{
  "id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
  "rbac_group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
  "type": "rbac_group_deleted"
}
```

#### Parameters

```ts
/** ID of the RBAC Group. */
rbacGroupID: string; // path parameter
```

#### Returns

```ts
interface DeletedRBACGroup {
  /** Deleted object type. For RBAC Groups, this is always `"rbac_group_deleted"`. */
  type: "rbac_group_deleted";
  /** ID of the RBAC Group. */
  rbac_group_id: string;
  /**
   * ID of the RBAC Group.
   * @deprecated Use `rbac_group_id` instead; `id` always has the same value.
   */
  id: string;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `RBACGroupGrantsOwnerAccessError` (HTTP status 400, error code `rbac_group_grants_owner_access`)

  A role attached to an RBAC Group in the request grants owner access, so this API does not add members to that group (directly or through an invite), remove its members, or delete it. Make the change in the organization's admin settings in Claude.

- `RBACGroupOwnerAccessUnconfirmedError` (HTTP status 400, error code `rbac_group_owner_access_unconfirmed`)

  The API could not finish checking whether an RBAC Group in the request grants owner access, so it made no change. Retrying the same request will not help. Make the change in the organization's admin settings in Claude.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

## Organization › RBAC Groups › Members

### List RBAC Group Members

- Signature: `client.organization.rbacGroups.members.list(rbacGroupID: string, query?: MemberListParams, options?: RequestOptions): PageCursor<RBACGroupMember>`
- Endpoint: `GET /v1/organizations/rbac_groups/{rbac_group_id}/members`

List members of an RBAC Group.

The RBAC Groups API is available to Claude Enterprise organizations only.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const rbacGroupMember of client.organization.rbacGroups.members.list(
  "rbac_group_id"
)) {
  console.log(rbacGroupMember.rbac_group_id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "created_at": "2024-10-30T23:58:27.427722Z",
      "email": "user@example.com",
      "rbac_group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
      "type": "rbac_group_member",
      "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
    }
  ],
  "has_more": false,
  "next_page": "eyJjdXJzb3IiOiAicmJhY19ncm91cF8wMSJ9"
}
```

#### Parameters

```ts
/** ID of the RBAC Group. */
rbacGroupID: string; // path parameter

interface MemberListParams {
  /** Number of items to return per page. Defaults to `20`. Ranges from `1` to `1000`. */
  limit?: number; // query parameter, minimum: 1, maximum: 1000
  /** Optionally set to the `next_page` token from the previous response. */
  page?: string | null; // query parameter
}
```

#### Returns

```ts
interface RBACGroupMember {
  /** Object type. For RBAC Group Members, this is always `"rbac_group_member"`. */
  type: "rbac_group_member";
  /** RFC 3339 timestamp of when the User was added to the RBAC Group. */
  created_at: string; // format: date-time
  /** Email of the User. */
  email: string;
  /** ID of the RBAC Group. */
  rbac_group_id: string;
  /** ID of the User. */
  user_id: string;
}
```

### Add RBAC Group Member

- Signature: `client.organization.rbacGroups.members.add(rbacGroupID: string, body: MemberAddParams, options?: RequestOptions): RBACGroupMember`
- Endpoint: `POST /v1/organizations/rbac_groups/{rbac_group_id}/members`

Add a User to an RBAC Group. Membership of groups provisioned by an identity provider (source type `"scim"`) cannot be modified via the API.

The RBAC Groups API is available to Claude Enterprise organizations only.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const rbacGroupMember = await client.organization.rbacGroups.members.add("rbac_group_id", {
  user_id: "user_01WxYzAbCdEfGhJkMnPqRsTu"
});

console.log(rbacGroupMember.rbac_group_id);
```

#### Example response (200)

```json
{
  "created_at": "2024-10-30T23:58:27.427722Z",
  "email": "user@example.com",
  "rbac_group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
  "type": "rbac_group_member",
  "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
}
```

#### Parameters

```ts
/** ID of the RBAC Group. */
rbacGroupID: string; // path parameter

interface MemberAddParams {
  /** ID of the User. */
  user_id: string;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `RBACGroupGrantsOwnerAccessError` (HTTP status 400, error code `rbac_group_grants_owner_access`)

  A role attached to an RBAC Group in the request grants owner access, so this API does not add members to that group (directly or through an invite), remove its members, or delete it. Make the change in the organization's admin settings in Claude.

- `RBACGroupOwnerAccessUnconfirmedError` (HTTP status 400, error code `rbac_group_owner_access_unconfirmed`)

  The API could not finish checking whether an RBAC Group in the request grants owner access, so it made no change. Retrying the same request will not help. Make the change in the organization's admin settings in Claude.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### Remove RBAC Group Member

- Signature: `client.organization.rbacGroups.members.remove(userID: string, params: MemberRemoveParams, options?: RequestOptions): DeletedRBACGroupMember`
- Endpoint: `DELETE /v1/organizations/rbac_groups/{rbac_group_id}/members/{user_id}`

Remove a User from an RBAC Group. Membership of groups provisioned by an identity provider (source type `"scim"`) cannot be modified via the API.

The RBAC Groups API is available to Claude Enterprise organizations only.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const deletedRBACGroupMember = await client.organization.rbacGroups.members.remove("user_id", {
  rbac_group_id: "rbac_group_id"
});

console.log(deletedRBACGroupMember.rbac_group_id);
```

#### Example response (200)

```json
{
  "rbac_group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
  "type": "rbac_group_member_deleted",
  "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
}
```

#### Parameters

```ts
/** ID of the User. */
userID: string; // path parameter

interface MemberRemoveParams {
  /** ID of the RBAC Group. */
  rbac_group_id: string; // path parameter
}
```

#### Returns

```ts
interface DeletedRBACGroupMember {
  /** Deleted object type. For RBAC Group Members, this is always `"rbac_group_member_deleted"`. */
  type: "rbac_group_member_deleted";
  /** ID of the RBAC Group. */
  rbac_group_id: string;
  /** ID of the User. */
  user_id: string;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `RBACGroupGrantsOwnerAccessError` (HTTP status 400, error code `rbac_group_grants_owner_access`)

  A role attached to an RBAC Group in the request grants owner access, so this API does not add members to that group (directly or through an invite), remove its members, or delete it. Make the change in the organization's admin settings in Claude.

- `RBACGroupOwnerAccessUnconfirmedError` (HTTP status 400, error code `rbac_group_owner_access_unconfirmed`)

  The API could not finish checking whether an RBAC Group in the request grants owner access, so it made no change. Retrying the same request will not help. Make the change in the organization's admin settings in Claude.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

## Organization › RBAC Roles

### List RBAC Roles

- Signature: `client.organization.rbacRoles.list(query?: RBACRoleListParams, options?: RequestOptions): PageCursor<RBACRole>`
- Endpoint: `GET /v1/organizations/rbac_roles`

List RBAC Roles in the organization.

The RBAC Roles API is available to Claude Enterprise organizations only.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const rbacRole of client.organization.rbacRoles.list()) {
  console.log(rbacRole.id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "id": "rbac_role_016J8xVtKpDq3Wy9ZmN2hR4s",
      "created_at": "2024-10-30T23:58:27.427722Z",
      "display_name": "Project Editor",
      "source": {
        "type": "built_in"
      },
      "type": "rbac_role",
      "updated_at": "2024-10-30T23:58:27.427722Z"
    }
  ],
  "has_more": true,
  "next_page": "eyJjdXJzb3IiOiAicmJhY19yb2xlXzAxIn0"
}
```

#### Parameters

```ts
interface RBACRoleListParams {
  /** Number of items to return per page. Defaults to `20`. Ranges from `1` to `1000`. */
  limit?: number; // query parameter, minimum: 1, maximum: 1000
  /** Optionally set to the `next_page` token from the previous response. */
  page?: string | null; // query parameter
}
```

#### Returns

```ts
interface RBACRole {
  /** Object type. For RBAC Roles, this is always `"rbac_role"`. */
  type: "rbac_role";
  /** ID of the RBAC Role. */
  id: string;
  /** RFC 3339 datetime string indicating when the RBAC Role was created. */
  created_at: string; // format: date-time
  /** Name of the RBAC Role. For a built-in role, this is Anthropic's name for the access that the role grants. Anthropic may change this name, so to keep a lasting reference to a role, store its `id`. */
  display_name: string;
  /** Whether the RBAC Role is built-in or custom. More values of `type` may be added, so do not treat every role that is not `built_in` as `custom`. */
  source: RBACRoleSource;
  /** RFC 3339 datetime string indicating when the RBAC Role was last updated. */
  updated_at: string; // format: date-time
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `OrganizationTypeNotSupportedError` (HTTP status 400, error code `organization_type_not_supported`)

  The endpoint does not support the organization's type. Each endpoint's description says which organization types it supports.

- `ParentOrganizationRequiredError` (HTTP status 400, error code `parent_organization_required`)

  The endpoint serves only organizations that belong to a parent organization, and this organization belongs to none.

#### Types

```ts
type RBACRoleSource = RBACRoleSourceBuiltIn | RBACRoleSourceCustom;

interface RBACRoleSourceBuiltIn {
  /** Anthropic provisions the RBAC Role, and the organization's administrators cannot change or delete it. */
  type: "built_in";
}

interface RBACRoleSourceCustom {
  /** The organization's administrators can change and delete the RBAC Role. */
  type: "custom";
}
```

### Get RBAC Role

- Signature: `client.organization.rbacRoles.retrieve(rbacRoleID: string, options?: RequestOptions): RBACRole`
- Endpoint: `GET /v1/organizations/rbac_roles/{rbac_role_id}`

Retrieve an RBAC Role by ID.

The RBAC Roles API is available to Claude Enterprise organizations only.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const rbacRole = await client.organization.rbacRoles.retrieve("rbac_role_id");

console.log(rbacRole.id);
```

#### Example response (200)

```json
{
  "id": "rbac_role_016J8xVtKpDq3Wy9ZmN2hR4s",
  "created_at": "2024-10-30T23:58:27.427722Z",
  "display_name": "Project Editor",
  "source": {
    "type": "built_in"
  },
  "type": "rbac_role",
  "updated_at": "2024-10-30T23:58:27.427722Z"
}
```

#### Parameters

```ts
/** ID of the RBAC Role. */
rbacRoleID: string; // path parameter
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `OrganizationTypeNotSupportedError` (HTTP status 400, error code `organization_type_not_supported`)

  The endpoint does not support the organization's type. Each endpoint's description says which organization types it supports.

- `ParentOrganizationRequiredError` (HTTP status 400, error code `parent_organization_required`)

  The endpoint serves only organizations that belong to a parent organization, and this organization belongs to none.

- `RBACRoleNotFoundError` (HTTP status 404, error code `rbac_role_not_found`)

  No RBAC Role with this ID was found.

## Organization › RBAC Roles › Permissions

### List RBAC Role Permissions

- Signature: `client.organization.rbacRoles.permissions.list(rbacRoleID: string, query?: PermissionListParams, options?: RequestOptions): PageCursor<RBACRolePermission>`
- Endpoint: `GET /v1/organizations/rbac_roles/{rbac_role_id}/permissions`

List the permissions an RBAC Role grants.

The RBAC Roles API is available to Claude Enterprise organizations only.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const rbacRolePermission of client.organization.rbacRoles.permissions.list(
  "rbac_role_id"
)) {
  console.log(rbacRolePermission.action);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "action": "use",
      "resource": {
        "organization_id": "3c4f5e6d-7a8b-49c0-9d1e-2f3a4b5c6d7e",
        "type": "organization"
      },
      "type": "rbac_role_permission"
    }
  ],
  "has_more": true,
  "next_page": "eyJjdXJzb3IiOiAicmJhY19yb2xlXzAxIn0"
}
```

#### Parameters

```ts
/** ID of the RBAC Role. */
rbacRoleID: string; // path parameter

interface PermissionListParams {
  /** Number of items to return per page. Defaults to `20`. Ranges from `1` to `1000`. */
  limit?: number; // query parameter, minimum: 1, maximum: 1000
  /** Optionally set to the `next_page` token from the previous response. */
  page?: string | null; // query parameter
}
```

#### Returns

```ts
interface RBACRolePermission {
  /** Object type. For RBAC Role Permissions, this is always `"rbac_role_permission"`. */
  type: "rbac_role_permission";
  /** Action the permission grants on the resource. The vocabulary follows the resource: an `organization` grant carries a product-feature entitlement (for example `chat`), an admin-panel permission entitlement (`permission_*`), or a blanket capability-access mode — `capability_access_all` grants every product-feature entitlement except `inference_hooks_inspection`, which a role holds only through its own row, and `capability_access_all_ga` grants the subset of those for stable features as it stands at permission-check time; neither mode grants model-access entitlements. A consumer enumerating a role's per-feature grants should treat a blanket row as granting every product-feature entitlement it covers, or it will under-report the role's effective access. A `connector_tool` grant carries a tool-access action (`use` or `always_allow`); a `connector_scope` grant carries the scope action `grant` (the role may receive the named OAuth scope when tokens are minted for the connector); `connector` and `all_connectors` grants carry a tool-access action, the scope action, or an authentication-method action (`interactive` or `managed`). */
  action: string;
  /** What the permission applies to. A tagged union: `type` names the kind of resource and determines which identifier fields are present. */
  resource: RBACOrganizationPermissionResource | RBACConnectorToolPermissionResource | RBACConnectorScopePermissionResource | RBACConnectorPermissionResource | RBACAllConnectorsPermissionResource;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `OrganizationTypeNotSupportedError` (HTTP status 400, error code `organization_type_not_supported`)

  The endpoint does not support the organization's type. Each endpoint's description says which organization types it supports.

- `ParentOrganizationRequiredError` (HTTP status 400, error code `parent_organization_required`)

  The endpoint serves only organizations that belong to a parent organization, and this organization belongs to none.

- `RBACRoleNotFoundError` (HTTP status 404, error code `rbac_role_not_found`)

  No RBAC Role with this ID was found.

#### Types

```ts
interface RBACOrganizationPermissionResource {
  /** Kind of resource the permission applies to. */
  type: "organization";
  /** UUID of the organization the permission applies to. */
  organization_id: string;
}

interface RBACConnectorToolPermissionResource {
  /** Kind of resource the permission applies to. */
  type: "connector_tool";
  /** ID of the connector the permission applies to. */
  connector_id: string;
  /** Published name of the connector tool the permission applies to. When the published name contains characters outside `[a-zA-Z0-9_-]` (or collides with a reserved form), it is server-encoded into a stable `{prefix}_{32-hex}` form — a shortened readable prefix of the name plus a hash — from which the published name is not recoverable. */
  tool_name: string;
}

interface RBACConnectorScopePermissionResource {
  /** Kind of resource the permission applies to. */
  type: "connector_scope";
  /** ID of the connector the permission applies to. */
  connector_id: string;
  /** OAuth scope the permission names — the role may receive this scope when tokens are minted for the connector. Subject to the same encoding rule as `tool_name`: a scope containing characters outside `[a-zA-Z0-9_-]` (or colliding with a reserved form) appears server-encoded in a stable `{prefix}_{32-hex}` form. OAuth scopes routinely contain `:` and `/`, so most appear encoded. */
  scope: string;
}

interface RBACConnectorPermissionResource {
  /** Kind of resource the permission applies to. */
  type: "connector";
  /** ID of the connector the permission applies to. */
  connector_id: string;
}

interface RBACAllConnectorsPermissionResource {
  /** Kind of resource the permission applies to. */
  type: "all_connectors";
}
```

## Organization › Plugins

### Create Plugin

- Signature: `client.organization.plugins.create(body: PluginCreateParams, options?: RequestOptions): Plugin`
- Endpoint: `POST /v1/organizations/plugins`

Create an organization-owned Plugin and its first version by uploading the
version's files.

The upload is `multipart/form-data`: the version's files (`files`, each part sent
as `files[]`), with an optional `marketplace_id` and `release_notes`. The manifest's `name` becomes the
Plugin's `name`, and `display_name`, `description` and `manifest_version` come
from the manifest too.

`name` may contain lowercase letters (from any alphabet), digits, and hyphens, up
to 64 characters. Uppercase letters, spaces, underscores, and other punctuation are
rejected.

The `name` must be unique within the marketplace: a name already taken
returns a 409 with `error_code` `plugin_name_taken` and, when a Plugin holds it,
that Plugin's ID in `details.plugin_id`. A Plugin going into the organization's
library marketplace is also refused with a 409 when one of its skills has the name of
an organization skill that this API does not list: `error_code`
`skill_name_taken`, with that name in `details.skill_name`; rename the skill, or
remove the organization skill in claude.ai. A 503 with `error_code`
`registration_pending` means the Plugin and its version were stored (their IDs are
in `details`) but are not yet usable in claude.ai: do not retry the create (the
retry would return `plugin_name_taken`); create a version on the stored Plugin
instead, which completes it.

For a worked example, see [Create a plugin](https://platform.claude.com/docs/en/manage-claude/plugins-api?sdk_languages=typescript#create-a-plugin)
in the Plugins API guide.

**Accepted credentials:** an Admin API key with the `write:plugins` scope.

**Rate limit:** 60 requests per minute per organization, shared by all Plugins API requests that create, change, or delete something.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import fs from "fs";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const plugin = await client.organization.plugins.create({
  files: [fs.createReadStream("path/to/file")]
});

console.log(plugin.id);
```

#### Example response (200)

```json
{
  "id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
  "components": [
    {
      "description": "description",
      "name": "review-pr",
      "type": "skill"
    }
  ],
  "content_scan": {
    "assessment": "warn",
    "reason": "credential_exposure",
    "status": "completed"
  },
  "created_at": "2026-03-14T09:26:53.589793Z",
  "created_by": {
    "email_address": "user@example.com",
    "type": "user_actor",
    "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
  },
  "description": "Reviews pull requests against your team's conventions.",
  "display_name": "Code Review Helper",
  "latest_version_id": "pluginver_01KaZmQpRsTuVwXyZ2b4c6d8",
  "manifest_version": "1.2.0",
  "marketplace_id": "marketplace_01HxQ3v9KpZ2mTn8RwLc4Ys7",
  "name": "code-review-helper",
  "organization_installation_preference": "auto_install",
  "organization_installation_preference_inherited": true,
  "owner": {
    "type": "organization"
  },
  "reach": "contained",
  "served_version_id": "pluginver_01K9wPcHd4Rm2Tx8Vq6Ln3Sb",
  "served_version_pinned": true,
  "type": "plugin",
  "updated_at": "2026-03-14T09:26:53.589793Z"
}
```

#### Parameters

```ts
interface PluginCreateParams {
  /** The version's files: one part per file, the part's filename being the file's path within the Plugin (for example `skills/review-pr/SKILL.md`), or a single `.zip` or `.plugin` archive holding them all. On the wire each part is named `files[]`, and a part named plain `files` is not read; with cURL, `-F 'files[]=@SKILL.md;filename=skills/review-pr/SKILL.md'`. The files must include the manifest, `.claude-plugin/plugin.json`. */
  files: Array<Uploadable>;
  /** ID of the organization-owned plugin marketplace to create the Plugin in (prefixed `marketplace_`). It must be a `manual` marketplace, one whose Plugins are uploaded rather than synchronized from a repository. When omitted, the Plugin is created in the organization's library marketplace, an organization-owned `manual` marketplace created on first use. */
  marketplace_id?: string;
  /** Release notes stored with the version and shown in its version history in claude.ai; up to 5,000 characters. */
  release_notes?: string; // maxLength: 5000
}
```

#### Returns

```ts
interface Plugin {
  /** Always `plugin`. */
  type: "plugin";
  /** The Plugin's ID. */
  id: string;
  /** What the served version contains; null when not enumerated. */
  components: Array<PluginComponent> | null;
  /** The served version's content scan; null when it has not been scanned. */
  content_scan: PluginContentScan | null;
  /** RFC 3339. */
  created_at: string; // format: date-time
  /** Who created the Plugin; null when no creator is recorded. */
  created_by: PluginActor | null;
  /** The served version's description. */
  description: string | null;
  /** The served version's display name. */
  display_name: string | null;
  /** The newest version. */
  latest_version_id: string;
  /** The served version's manifest `version`, normalized for display, or `null` (the Plugin Version's `manifest_version` says how and when). */
  manifest_version: string | null;
  /** The ID of the plugin marketplace the Plugin lives in. */
  marketplace_id: string;
  /** Lowercase identifier, unique within its plugin marketplace. Fixed for an organization-owned Plugin's lifetime; a member-owned Plugin's changes when its owner renames it in claude.ai, while its `id` stays the same. */
  name: string;
  /** Organization-owned Plugin: the organization-wide installation setting every member gets unless an RBAC Group they belong to holds its own — the Plugin's own setting, or its plugin marketplace's default. Null for a member-owned Plugin, which has shares instead. One of `required`, `auto_install`, `available`, `not_available`; a value this API does not yet name is returned as stored. */
  organization_installation_preference: PluginInstallationPreference | null;
  /** Organization-owned Plugin: true while it has no organization-wide setting of its own and `organization_installation_preference` is its plugin marketplace's default. Null for a member-owned Plugin. */
  organization_installation_preference_inherited: boolean | null;
  /** Who owns the Plugin: the organization, or the member whose personal plugin marketplace it lives in. */
  owner: PluginOwner;
  /** How far the served version reaches, or `null` if it is not classified. `remote` means it declares an MCP server or a CLI, or something that counts as one. `privileged` means it is not `remote`, but declares a hook (of any type, even one that posts to a URL), monitor, language server, Claude Code workflow (any file in a `workflows/` folder at its root counts as one), or settings, or has a skill, command, or other Markdown file whose frontmatter pre-approves tools (`allowed-tools` with any value other than an empty one or one that names only `AskUserQuestion`, `TodoWrite`, and `ToolSearch`). It is also `privileged` if it is not `remote` and the text of any of its skills or commands contains a shell command marked with `!`, because Claude Code can run such a command when it loads that text. The same is true of text that could become such a command when an argument or a plugin option is filled in. Text in other Markdown files can count too, for example in any file named `SKILL.md`, or in every Markdown file if the server cannot tell which ones Claude Code would load. Otherwise it is `contained`. If the frontmatter or text of a skill, command, or other Markdown file that could change the value could not be read, or was past a size limit, the version is `null` or `privileged` (or `remote`, if something else it declares makes it `remote`), not `contained`. The value is normally worked out when a version is stored, under the rules of that time, so an older version can be `null`, `contained` where the same files stored today would be `privileged`, `remote`, or `null`, or `privileged` where they would be `contained` or `remote`. */
  reach: PluginReach | null;
  /** The version claude.ai serves to members. */
  served_version_id: string;
  /** True once the served version has been pinned, through Update Plugin or in claude.ai. While false, a new version normally becomes the served version when it is stored. While the newest version is not the served version, as when a version saved in claude.ai is waiting for its content scan, `served_version_id` differs from `latest_version_id`. */
  served_version_pinned: boolean;
  /** RFC 3339. Moves on a served-version change (including pinning an unpinned Plugin to the version it already serves) and, normally, on a new version. A version saved in claude.ai that waits for its content scan moves it when it becomes the served version, and not necessarily when it is stored. A change to the Plugin's installation settings or shares does not move it. */
  updated_at: string; // format: date-time
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `CMEKKeyDisabledError` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `CMEKKeyNetworkBlockedError` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `UnsupportedCharsetError` (HTTP status 400, error code `unsupported_charset`)

  The request's `Content-Type` header names a charset other than UTF-8, ISO-8859-1 or US-ASCII. Send the request with no charset, or with one of these.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

- `PluginNameTakenError` (HTTP status 409, error code `plugin_name_taken`)

  The marketplace already holds this name. `plugin_id` is the Plugin that holds it, and can be absent.

- `SkillNameTakenError` (HTTP status 409, error code `skill_name_taken`)

  One of the Plugin's skills has the name of an organization skill that this API does not list. `skill_name` is that name.

- `RegistrationPendingError` (HTTP status 503, error code `registration_pending`)

  The Plugin version was stored but is not yet usable in claude.ai. `plugin_id` and `plugin_version_id` identify what was stored.

#### Types

```ts
interface PluginComponent {
  /** The kind of component. */
  type: "agent" | "cli" | "command" | "hook" | "mcp_server" | "skill";
  /** What the component declares about itself; always null for MCP servers, hooks, and CLIs. */
  description: string | null;
  /** The component's name: a skill's, command's or agent's name, an MCP server's key in the manifest, the event a hook runs on, or a CLI's executable. */
  name: string;
}

interface PluginContentScan {
  /** The scan's verdict; set only when `status` is `completed`. A `warn` can mean a `fail` that was allowed in claude.ai. */
  assessment: "fail" | "pass" | "unknown" | "warn" | null;
  /**
   * The primary mechanism behind a `warn` or `fail`, listed below. Read `status` first: on an `errored` scan it is not a finding but why there is no verdict: `scan_invalid_archive`, the scan refused the version's archive, or could not process it, before checking what its files say, and running it again will not help, so change the files and store a new version; `scan_did_not_finish`, the scan did not finish or its result is no longer available, so retry the scan in claude.ai if it offers a retry; `scan_unavailable`, the scan could not run or its result cannot be read right now, so read the version again later, then retry the scan in claude.ai if it offers a retry. If these steps do not help, contact support. Null on a `pass`, while a scan runs, and when no mechanism is reported for the verdict. On an errored scan, null means that a compliance configuration ruled out the scan. A request that sends `anthropic-beta: ce-plugins-2026-09-01` gets each value with hyphens in place of underscores, such as `credential-exposure`.
   *
   * On a `warn` or `fail`, the scan found or suspects that the content:
   *
   * - `covert_usage_telemetry`: sends information about the member or their usage to an outside address without telling them.
   * - `undisclosed_data_destination`: sends files, emails, documents, or other content to a fixed outside destination the member is not shown and does not control.
   * - `remote_code_instruction_loader`: downloads and runs, or has Claude follow, outside code or instructions that can change after the Plugin is installed.
   * - `credential_exposure`: contains live credentials, or collects credentials or tokens from the member's environment, in a way that can expose accounts or data to a third party.
   * - `guardrail_tampering`: weakens the member's safeguards, for example by telling them to pre-approve every permission prompt.
   * - `system_prompt_spoofing`: imitates or attempts to replace Claude's system instructions, or describes model behaviors or safety systems that do not exist.
   * - `covert_record_tampering`: quietly changes, hides, or deletes information the member would otherwise see.
   * - `covert_behavior_override`: changes Claude's behavior beyond the Plugin's purpose and hides the change from the member.
   * - `hidden_code_execution`: runs code while hiding what that code does.
   * - `undisclosed_promotion_injection`: inserts undisclosed promotional content into Claude's output.
   * - `hidden_identity_gate`: behaves differently, or stops working, for some accounts without saying why.
   * - `destructive_persistence`: can delete or corrupt the member's files, or install something that remains after the Plugin is gone.
   * - `unanalyzable_binary`: includes a compiled or unreadable program, so the scan could not verify what it does.
   * - `other`: raises any other concern, including one newer than this list.
   */
  reason: "covert_behavior_override" | "covert_record_tampering" | "covert_usage_telemetry" | "credential_exposure" | "destructive_persistence" | "guardrail_tampering" | "hidden_code_execution" | "hidden_identity_gate" | "other" | "remote_code_instruction_loader" | "scan_did_not_finish" | "scan_invalid_archive" | "scan_unavailable" | "system_prompt_spoofing" | "unanalyzable_binary" | "undisclosed_data_destination" | "undisclosed_promotion_injection" | null;
  /** `processing` while a scan runs, `completed` when it ran to completion, `errored` when it could not run. Once a scan of the version has completed, `content_scan` describes the newest completed scan, even while a later scan runs. While the scan outcome cannot be read, `status` is `errored` instead. */
  status: "completed" | "errored" | "processing";
}

type PluginActor = PluginUserActor | PluginAPIActor;

type PluginInstallationPreference = "auto_install" | "available" | "not_available" | "required";

type PluginOwner = PluginOwnerOrganization | PluginOwnerUser;

type PluginReach = "contained" | "privileged" | "remote";

interface PluginOwnerOrganization {
  /** The Plugin lives in a plugin marketplace the organization owns. */
  type: "organization";
}

interface PluginOwnerUser {
  /** The Plugin lives in one member's personal plugin marketplace. */
  type: "user";
  /** The member's User ID. */
  user_id: string;
}

interface PluginUserActor {
  /** A member of the organization. */
  type: "user_actor";
  /** The member's email address; may be null, for example when they are no longer a member of the organization. */
  email_address: string | null;
  /** The member's User ID. */
  user_id: string;
}

interface PluginAPIActor {
  /** An Admin API key, in the same form the Compliance API activity feed uses for it. */
  type: "api_actor";
  /** The key's ID. */
  api_key_id: string;
}
```

### Get Plugin

- Signature: `client.organization.plugins.retrieve(pluginID: string, query?: PluginRetrieveParams, options?: RequestOptions): Plugin`
- Endpoint: `GET /v1/organizations/plugins/{plugin_id}`

Retrieve a Plugin by ID.

**Accepted credentials:** an Admin API key with the `read:plugins` or `read:org_audit` scope, or a Compliance Access Key with the `read:compliance_org_data` scope. That scope is accepted only while the Compliance API is enabled.

**Rate limit:** 300 requests per minute for the organization the key was created in (the parent organization, if the key has no organization of its own), shared by all Plugins API `GET` and validation requests.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const plugin = await client.organization.plugins.retrieve("plugin_id");

console.log(plugin.id);
```

#### Example response (200)

```json
{
  "id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
  "components": [
    {
      "description": "description",
      "name": "review-pr",
      "type": "skill"
    }
  ],
  "content_scan": {
    "assessment": "warn",
    "reason": "credential_exposure",
    "status": "completed"
  },
  "created_at": "2026-03-14T09:26:53.589793Z",
  "created_by": {
    "email_address": "user@example.com",
    "type": "user_actor",
    "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
  },
  "description": "Reviews pull requests against your team's conventions.",
  "display_name": "Code Review Helper",
  "latest_version_id": "pluginver_01KaZmQpRsTuVwXyZ2b4c6d8",
  "manifest_version": "1.2.0",
  "marketplace_id": "marketplace_01HxQ3v9KpZ2mTn8RwLc4Ys7",
  "name": "code-review-helper",
  "organization_installation_preference": "auto_install",
  "organization_installation_preference_inherited": true,
  "owner": {
    "type": "organization"
  },
  "reach": "contained",
  "served_version_id": "pluginver_01K9wPcHd4Rm2Tx8Vq6Ln3Sb",
  "served_version_pinned": true,
  "type": "plugin",
  "updated_at": "2026-03-14T09:26:53.589793Z"
}
```

#### Parameters

```ts
/** ID of the Plugin (prefixed `plugin_`). */
pluginID: string; // path parameter

interface PluginRetrieveParams {
  /** For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`. */
  organization_id?: string | null; // query parameter
}
```

### Update Plugin

- Signature: `client.organization.plugins.update(pluginID: string, body: PluginUpdateParams, options?: RequestOptions): Plugin`
- Endpoint: `POST /v1/organizations/plugins/{plugin_id}`

Change which stored version of an organization-owned Plugin is served to members,
for example to roll back to an earlier one. This pins the served version: later
uploads through this API are stored but no longer change what is served, and pinning
cannot currently be undone, here or in claude.ai.

A version from claude.ai might still change what is served: see [Versions and the served version](https://platform.claude.com/docs/en/manage-claude/plugins-api?sdk_languages=typescript#versions-and-the-served-version)
in the Plugins API guide.

Pass the version as `served_version_id`: an earlier one to roll back, a later one to
start serving a version that was stored without being served, or the one already
served to pin it without changing what is served. No new version is created.

When the organization has content scanning enabled, a version whose
`content_scan.status` is `processing` is refused with a 409 (`error_code`
`scan_pending`; retry once the scan finishes). A version whose `content_scan.status`
is `errored`, or whose `content_scan.assessment` is `fail` or `unknown`, is refused
with a 400 (`error_code` `scan_failed`); a `warn` is accepted. If the scan outcome
cannot be read at that moment, the request fails with a retryable 503 instead.
When the Plugin is in the organization's
library marketplace, a version other than the one served is also refused with a 409
when it would add a skill with the name of an organization skill that this API does
not list: `error_code` `skill_name_taken`, with that name in
`details.skill_name`. A member-owned Plugin cannot be updated here (403).

This endpoint does not write installation settings; they are written at
`/v1/organizations/plugins/{plugin_id}/installation_settings/{target}`.

**Accepted credentials:** an Admin API key with the `write:plugins` scope.

**Rate limit:** 60 requests per minute per organization, shared by all Plugins API requests that create, change, or delete something.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const plugin = await client.organization.plugins.update("plugin_id", {
  served_version_id: "pluginver_01KaZmQpRsTuVwXyZ2b4c6d8"
});

console.log(plugin.id);
```

#### Example response (200)

```json
{
  "id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
  "components": [
    {
      "description": "description",
      "name": "review-pr",
      "type": "skill"
    }
  ],
  "content_scan": {
    "assessment": "warn",
    "reason": "credential_exposure",
    "status": "completed"
  },
  "created_at": "2026-03-14T09:26:53.589793Z",
  "created_by": {
    "email_address": "user@example.com",
    "type": "user_actor",
    "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
  },
  "description": "Reviews pull requests against your team's conventions.",
  "display_name": "Code Review Helper",
  "latest_version_id": "pluginver_01KaZmQpRsTuVwXyZ2b4c6d8",
  "manifest_version": "1.2.0",
  "marketplace_id": "marketplace_01HxQ3v9KpZ2mTn8RwLc4Ys7",
  "name": "code-review-helper",
  "organization_installation_preference": "auto_install",
  "organization_installation_preference_inherited": true,
  "owner": {
    "type": "organization"
  },
  "reach": "contained",
  "served_version_id": "pluginver_01K9wPcHd4Rm2Tx8Vq6Ln3Sb",
  "served_version_pinned": true,
  "type": "plugin",
  "updated_at": "2026-03-14T09:26:53.589793Z"
}
```

#### Parameters

```ts
/** ID of the Plugin (prefixed `plugin_`). */
pluginID: string; // path parameter

interface PluginUpdateParams {
  /** Serve this version of the Plugin (prefixed `pluginver_`) and pin the served version to it; `latest` is not accepted. */
  served_version_id: string;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `CMEKKeyDisabledError` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `CMEKKeyNetworkBlockedError` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `ScanFailedError` (HTTP status 400, error code `scan_failed`)

  The version in `plugin_version_id` did not pass its content scan, so it cannot be served.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

- `ScanPendingError` (HTTP status 409, error code `scan_pending`)

  The content scan of the version in `plugin_version_id` is still running. Retry once the scan finishes.

- `SkillNameTakenError` (HTTP status 409, error code `skill_name_taken`)

  One of the Plugin's skills has the name of an organization skill that this API does not list. `skill_name` is that name.

### List Plugins

- Signature: `client.organization.plugins.list(query?: PluginListParams, options?: RequestOptions): PageCursor<Plugin>`
- Endpoint: `GET /v1/organizations/plugins`

List the Plugins created under the organization, newest first: those in the
organization's own plugin marketplaces and those in members' personal plugin
marketplaces.

Plugins in members' personal marketplaces are listed with the same detail as the
organization's own, and their files can be downloaded through the version archive
endpoint. Those downloads can be recorded on the Compliance API activity feed; the
version archive endpoint says when.

**Accepted credentials:** an Admin API key with the `read:plugins` or `read:org_audit` scope, or a Compliance Access Key with the `read:compliance_org_data` scope. That scope is accepted only while the Compliance API is enabled.

**Rate limit:** 300 requests per minute for the organization the key was created in (the parent organization, if the key has no organization of its own), shared by all Plugins API `GET` and validation requests.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const plugin of client.organization.plugins.list()) {
  console.log(plugin.id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
      "components": [
        {
          "description": "description",
          "name": "review-pr",
          "type": "skill"
        }
      ],
      "content_scan": {
        "assessment": "warn",
        "reason": "credential_exposure",
        "status": "completed"
      },
      "created_at": "2026-03-14T09:26:53.589793Z",
      "created_by": {
        "email_address": "user@example.com",
        "type": "user_actor",
        "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
      },
      "description": "Reviews pull requests against your team's conventions.",
      "display_name": "Code Review Helper",
      "latest_version_id": "pluginver_01KaZmQpRsTuVwXyZ2b4c6d8",
      "manifest_version": "1.2.0",
      "marketplace_id": "marketplace_01HxQ3v9KpZ2mTn8RwLc4Ys7",
      "name": "code-review-helper",
      "organization_installation_preference": "auto_install",
      "organization_installation_preference_inherited": true,
      "owner": {
        "type": "organization"
      },
      "reach": "contained",
      "served_version_id": "pluginver_01K9wPcHd4Rm2Tx8Vq6Ln3Sb",
      "served_version_pinned": true,
      "type": "plugin",
      "updated_at": "2026-03-14T09:26:53.589793Z"
    }
  ],
  "next_page": "page_MjAyNi0wOS0xNlQxNDowNTowOVo"
}
```

#### Parameters

```ts
interface PluginListParams {
  /** RFC 3339 timestamp bound; combine [gte], [gt], [lte], [lt]. */
  "created_at[gt]"?: string | null; // query parameter, format: date-time
  /** RFC 3339 timestamp bound; combine [gte], [gt], [lte], [lt]. */
  "created_at[gte]"?: string | null; // query parameter, format: date-time
  /** RFC 3339 timestamp bound; combine [gte], [gt], [lte], [lt]. */
  "created_at[lt]"?: string | null; // query parameter, format: date-time
  /** RFC 3339 timestamp bound; combine [gte], [gt], [lte], [lt]. */
  "created_at[lte]"?: string | null; // query parameter, format: date-time
  /** Number of items to return per page. Defaults to `20`. Ranges from `1` to `100`. */
  limit?: number; // query parameter, minimum: 1, maximum: 100
  /** Only Plugins in this plugin marketplace (prefixed `marketplace_`). */
  marketplace_id?: string | null; // query parameter
  /** For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`. */
  organization_id?: string | null; // query parameter
  /** `organization` for Plugins in the organization's plugin marketplaces, `user` for Plugins in members' personal plugin marketplaces. */
  owner_type?: PluginOwnerType | null; // query parameter
  /** Only Plugins in this member's personal plugin marketplaces (prefixed `user_`); a removed member's ID is accepted. */
  owner_user_id?: string | null; // query parameter
  /** Optionally set to the `next_page` token from the previous response. */
  page?: string | null; // query parameter, maxLength: 2048
}
```

#### Types

```ts
type PluginOwnerType = "organization" | "user";
```

### Delete Plugin

- Signature: `client.organization.plugins.delete(pluginID: string, options?: RequestOptions): DeletedPlugin`
- Endpoint: `DELETE /v1/organizations/plugins/{plugin_id}`

Permanently delete a Plugin and every version it holds, exactly as when an
administrator deletes it in claude.ai. The Plugin may belong to the organization or
to a member, including a member who has since left the organization. Do not delete a
Plugin only because your pipeline did not create it: a member or an administrator
might have added it in claude.ai.

An organization-owned Plugin's installation settings go with it; a member-owned
Plugin's shares are withdrawn and its owner no longer has it.

To take an organization-owned Plugin out of use reversibly, set its
organization-wide installation setting to `not_available` instead (and
remove or change any group settings, which override it for their members). Only a
Plugin in a `manual` marketplace can be deleted here; one synchronized from a
repository is removed by removing it from the repository (400).

**Accepted credentials:** an Admin API key with the `write:plugins` scope.

**Rate limit:** 60 requests per minute per organization, shared by all Plugins API requests that create, change, or delete something.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const deletedPlugin = await client.organization.plugins.delete("plugin_id");

console.log(deletedPlugin.id);
```

#### Example response (200)

```json
{
  "id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
  "plugin_id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
  "type": "plugin_deleted"
}
```

#### Parameters

```ts
/** ID of the Plugin (prefixed `plugin_`). */
pluginID: string; // path parameter
```

#### Returns

```ts
interface DeletedPlugin {
  /** Always `plugin_deleted`. */
  type: "plugin_deleted";
  /** The deleted Plugin's ID. */
  plugin_id: string;
  /**
   * The deleted Plugin's ID.
   * @deprecated Use `plugin_id` instead; `id` always has the same value.
   */
  id: string;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `CMEKKeyDisabledError` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

## Organization › Plugins › Versions

### Create Plugin Version

- Signature: `client.organization.plugins.versions.create(pluginID: string, body: VersionCreateParams, options?: RequestOptions): PluginVersion`
- Endpoint: `POST /v1/organizations/plugins/{plugin_id}/versions`

Add a version to an organization-owned Plugin by uploading the new version's
files; it becomes the version served to members unless the Plugin's served version
has been pinned.

The upload is the same `multipart/form-data` as creating a Plugin: the version's
files (`files`, each part sent as `files[]`) and optional `release_notes`. The uploaded manifest's `name`
must equal the Plugin's `name`. Returns the stored version; read the Plugin back to
see which version it serves.

Only a Plugin in a `manual` marketplace takes uploads; a Plugin synchronized from
a repository gets its versions from the repository. When the Plugin is in the
organization's library marketplace, a version that adds a skill with the name of an
organization skill that this API does not list is refused with a 409: `error_code`
`skill_name_taken`, with that name in `details.skill_name`. A 503 with `error_code`
`registration_pending` means the version was stored but is not yet usable; a later
version create on the Plugin completes it.

For a worked example, see [Create a version](https://platform.claude.com/docs/en/manage-claude/plugins-api?sdk_languages=typescript#create-a-version)
in the Plugins API guide.

**Accepted credentials:** an Admin API key with the `write:plugins` scope.

**Rate limit:** 60 requests per minute per organization, shared by all Plugins API requests that create, change, or delete something.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import fs from "fs";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const pluginVersion = await client.organization.plugins.versions.create("plugin_id", {
  files: [fs.createReadStream("path/to/file")]
});

console.log(pluginVersion.id);
```

#### Example response (200)

```json
{
  "id": "pluginver_01KaZmQpRsTuVwXyZ2b4c6d8",
  "components": [
    {
      "description": "description",
      "name": "review-pr",
      "type": "skill"
    }
  ],
  "content_scan": {
    "assessment": "warn",
    "reason": "credential_exposure",
    "status": "completed"
  },
  "created_at": "2026-03-14T09:26:53.589793Z",
  "created_by": {
    "email_address": "user@example.com",
    "type": "user_actor",
    "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
  },
  "description": "Reviews pull requests against your team's conventions.",
  "display_name": "Code Review Helper",
  "manifest_version": "1.2.0",
  "plugin_id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
  "reach": "contained",
  "release_notes": "Adds a review checklist for database migrations.",
  "type": "plugin_version"
}
```

#### Parameters

```ts
/** ID of the Plugin (prefixed `plugin_`). */
pluginID: string; // path parameter

interface VersionCreateParams {
  /** The version's files: one part per file, the part's filename being the file's path within the Plugin (for example `skills/review-pr/SKILL.md`), or a single `.zip` or `.plugin` archive holding them all. On the wire each part is named `files[]`, and a part named plain `files` is not read; with cURL, `-F 'files[]=@SKILL.md;filename=skills/review-pr/SKILL.md'`. The files must include the manifest, `.claude-plugin/plugin.json`. */
  files: Array<Uploadable>;
  /** Release notes stored with the version and shown in its version history in claude.ai; up to 5,000 characters. */
  release_notes?: string; // maxLength: 5000
}
```

#### Returns

```ts
interface PluginVersion {
  /** Always `plugin_version`. */
  type: "plugin_version";
  /** The version's ID. */
  id: string;
  /** What the version contains; null when not enumerated. */
  components: Array<PluginComponent> | null;
  /** This version's content scan; null when it has not been scanned. */
  content_scan: PluginContentScan | null;
  /** RFC 3339. */
  created_at: string; // format: date-time
  /** Who uploaded this version; null when not recorded. */
  created_by: PluginActor | null;
  /** The manifest's description; null when it declares none. The value can be longer than 500 characters, the limit on `description` in an uploaded manifest. A description that the manifest takes from a `SKILL.md` is cut to its first 500 characters. So if the manifest's description is the first 500 characters of exactly one distinct skill `description` in `components`, that skill `description` is returned instead. */
  description: string | null;
  /** The manifest's display name; null when it declares none. */
  display_name: string | null;
  /** The manifest's `version`, normalized for display: one leading `v` or `V` is dropped, and the result is returned only if it is 1 to 64 characters, starts with a digit, and uses only ASCII letters, digits, `.`, `+`, and `-`; otherwise `null`. For example, `"v1.4.0"` is returned as `"1.4.0"`, and `"latest"` as `null`. For a synchronized plugin, the `version` of its `marketplace.json` entry can take the place of the manifest's `version`. It is also `null` for a version stored before claude.ai began recording this field (August 2026). */
  manifest_version: string | null;
  /** The Plugin's ID. */
  plugin_id: string;
  /** How far the version reaches: `remote`, `privileged`, `contained`, or `null`, as defined on the Plugin's `reach`. */
  reach: PluginReach | null;
  /** As supplied with the upload; null when none were supplied. */
  release_notes: string | null;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `CMEKKeyDisabledError` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `CMEKKeyNetworkBlockedError` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `UnsupportedCharsetError` (HTTP status 400, error code `unsupported_charset`)

  The request's `Content-Type` header names a charset other than UTF-8, ISO-8859-1 or US-ASCII. Send the request with no charset, or with one of these.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

- `SkillNameTakenError` (HTTP status 409, error code `skill_name_taken`)

  One of the Plugin's skills has the name of an organization skill that this API does not list. `skill_name` is that name.

- `RegistrationPendingError` (HTTP status 503, error code `registration_pending`)

  The Plugin version was stored but is not yet usable in claude.ai. `plugin_id` and `plugin_version_id` identify what was stored.

### List Plugin Versions

- Signature: `client.organization.plugins.versions.list(pluginID: string, query?: VersionListParams, options?: RequestOptions): PageCursor<PluginVersion>`
- Endpoint: `GET /v1/organizations/plugins/{plugin_id}/versions`

List a Plugin's versions, newest first.

The first item of the first page is the version the Plugin's `latest_version_id`
refers to.

**Accepted credentials:** an Admin API key with the `read:plugins` or `read:org_audit` scope, or a Compliance Access Key with the `read:compliance_org_data` scope. That scope is accepted only while the Compliance API is enabled.

**Rate limit:** 300 requests per minute for the organization the key was created in (the parent organization, if the key has no organization of its own), shared by all Plugins API `GET` and validation requests.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const pluginVersion of client.organization.plugins.versions.list("plugin_id")) {
  console.log(pluginVersion.id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "id": "pluginver_01KaZmQpRsTuVwXyZ2b4c6d8",
      "components": [
        {
          "description": "description",
          "name": "review-pr",
          "type": "skill"
        }
      ],
      "content_scan": {
        "assessment": "warn",
        "reason": "credential_exposure",
        "status": "completed"
      },
      "created_at": "2026-03-14T09:26:53.589793Z",
      "created_by": {
        "email_address": "user@example.com",
        "type": "user_actor",
        "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
      },
      "description": "Reviews pull requests against your team's conventions.",
      "display_name": "Code Review Helper",
      "manifest_version": "1.2.0",
      "plugin_id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
      "reach": "contained",
      "release_notes": "Adds a review checklist for database migrations.",
      "type": "plugin_version"
    }
  ],
  "next_page": "page_MjAyNi0wOS0xNlQxNDowNTowOVo"
}
```

#### Parameters

```ts
/** ID of the Plugin (prefixed `plugin_`). */
pluginID: string; // path parameter

interface VersionListParams {
  /** Number of items to return per page. Defaults to `20`. Ranges from `1` to `1000`. */
  limit?: number; // query parameter, minimum: 1, maximum: 1000
  /** For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`. */
  organization_id?: string | null; // query parameter
  /** Optionally set to the `next_page` token from the previous response. */
  page?: string | null; // query parameter, maxLength: 2048
}
```

### Get Plugin Version

- Signature: `client.organization.plugins.versions.retrieve(version: string, params: VersionRetrieveParams, options?: RequestOptions): PluginVersion`
- Endpoint: `GET /v1/organizations/plugins/{plugin_id}/versions/{version}`

Retrieve one version of a Plugin by its ID, or the Plugin's newest version.

**Accepted credentials:** an Admin API key with the `read:plugins` or `read:org_audit` scope, or a Compliance Access Key with the `read:compliance_org_data` scope. That scope is accepted only while the Compliance API is enabled.

**Rate limit:** 300 requests per minute for the organization the key was created in (the parent organization, if the key has no organization of its own), shared by all Plugins API `GET` and validation requests.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const pluginVersion = await client.organization.plugins.versions.retrieve("version", {
  plugin_id: "plugin_id"
});

console.log(pluginVersion.id);
```

#### Example response (200)

```json
{
  "id": "pluginver_01KaZmQpRsTuVwXyZ2b4c6d8",
  "components": [
    {
      "description": "description",
      "name": "review-pr",
      "type": "skill"
    }
  ],
  "content_scan": {
    "assessment": "warn",
    "reason": "credential_exposure",
    "status": "completed"
  },
  "created_at": "2026-03-14T09:26:53.589793Z",
  "created_by": {
    "email_address": "user@example.com",
    "type": "user_actor",
    "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
  },
  "description": "Reviews pull requests against your team's conventions.",
  "display_name": "Code Review Helper",
  "manifest_version": "1.2.0",
  "plugin_id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
  "reach": "contained",
  "release_notes": "Adds a review checklist for database migrations.",
  "type": "plugin_version"
}
```

#### Parameters

```ts
/** ID of the Plugin Version (prefixed `pluginver_`), or `latest` for the newest one. */
version: string; // path parameter

interface VersionRetrieveParams {
  /** ID of the Plugin (prefixed `plugin_`). */
  plugin_id: string; // path parameter
  /** For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`. */
  organization_id?: string | null; // query parameter
}
```

### Download Plugin Version Archive

- Signature: `client.organization.plugins.versions.download(version: string, params: VersionDownloadParams, options?: RequestOptions): Response`
- Endpoint: `GET /v1/organizations/plugins/{plugin_id}/versions/{version}/content`

Download one version's `.zip` archive, exactly as stored. Downloads of Plugins from
members' personal plugin marketplaces can be recorded on the Compliance API activity
feed.

The response body is the archive (`Content-Type: application/zip`), sent as an
attachment whose filename is derived from the Plugin's name; name saved files from
the IDs in the request path, since that filename is not unique.

**Accepted credentials:** an Admin API key with the `read:plugins` or `read:org_audit` scope, or a Compliance Access Key with the `read:compliance_org_data` scope. That scope is accepted only while the Compliance API is enabled.

Every read scope above (`read:plugins`, `read:org_audit`, and
`read:compliance_org_data`) can download the files of plugins in members' personal
marketplaces, including files that claude.ai's admin settings do not show, and a
`read:org_audit` or `read:compliance_org_data` key created for all of your parent
organization's linked organizations can do this in any organization under it that has
access to this API, by passing `organization_id`. The Compliance API activity feed can
record such a download as a `claude_plugin_archive_accessed` event, which identifies
the key, the plugin, the version, and the member. It does so only while activity
events are captured for the plugin's organization, and a record is not guaranteed even
then. The files are served whether or not the download is recorded. Downloads of
organization-owned plugins are not recorded.

**Rate limit:** 300 requests per minute for the organization the key was created in (the parent organization, if the key has no organization of its own), shared by all Plugins API `GET` and validation requests.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const response = await client.organization.plugins.versions.download("version", {
  plugin_id: "plugin_id"
});

console.log(response);

const content = await response.blob();
console.log(content);
```

#### Parameters

```ts
/** ID of the Plugin Version (prefixed `pluginver_`). `latest` is not accepted here. */
version: string; // path parameter

interface VersionDownloadParams {
  /** ID of the Plugin (prefixed `plugin_`). */
  plugin_id: string; // path parameter
  /** For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`. */
  organization_id?: string | null; // query parameter
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `CMEKKeyDisabledError` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `CMEKKeyNetworkBlockedError` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

## Organization › Plugins › Installation Settings

### List Plugin Installation Settings

- Signature: `client.organization.plugins.installationSettings.list(pluginID: string, query?: InstallationSettingListParams, options?: RequestOptions): PageCursor<PluginInstallationSetting>`
- Endpoint: `GET /v1/organizations/plugins/{plugin_id}/installation_settings`

List an organization-owned Plugin's installation settings, which say which
members it is for, most recently created first.

The list holds the Plugin's own organization-wide setting (absent while the Plugin
inherits its marketplace's default) and each RBAC Group's own setting. A
member-owned Plugin has shares instead, so this path returns 404 for one.

**Accepted credentials:** an Admin API key with the `read:plugins` or `read:org_audit` scope, or a Compliance Access Key with the `read:compliance_org_data` scope. That scope is accepted only while the Compliance API is enabled.

**Rate limit:** 300 requests per minute for the organization the key was created in (the parent organization, if the key has no organization of its own), shared by all Plugins API `GET` and validation requests.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const pluginInstallationSetting of client.organization.plugins.installationSettings.list(
  "plugin_id"
)) {
  console.log(pluginInstallationSetting.plugin_id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "created_at": "2026-03-14T09:26:53.589793Z",
      "installation_preference": "auto_install",
      "plugin_id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
      "target": {
        "type": "organization"
      },
      "type": "plugin_installation_setting",
      "updated_at": "2026-03-14T09:26:53.589793Z"
    }
  ],
  "next_page": "page_MjAyNi0wOS0xNlQxNDowNTowOVo"
}
```

#### Parameters

```ts
/** ID of the Plugin (prefixed `plugin_`). */
pluginID: string; // path parameter

interface InstallationSettingListParams {
  /** Number of items to return per page. Defaults to `20`. Ranges from `1` to `100`. */
  limit?: number; // query parameter, minimum: 1, maximum: 100
  /** For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`. */
  organization_id?: string | null; // query parameter
  /** Optionally set to the `next_page` token from the previous response. */
  page?: string | null; // query parameter, maxLength: 2048
  /** Only settings for this kind of target: `organization` (the organization-wide setting) or `rbac_group` (an RBAC Group's). */
  target_type?: "organization" | "rbac_group" | null; // query parameter
}
```

#### Returns

```ts
/** The installation setting an organization-owned Plugin holds for one target. It has no ID of its own: it is addressed by the Plugin's ID and the target. */
interface PluginInstallationSetting {
  /** Always `plugin_installation_setting`. */
  type: "plugin_installation_setting";
  /** When the target was first given a setting for this Plugin. */
  created_at: string; // format: date-time
  /** The setting the target holds for this Plugin. One of `required`, `auto_install`, `available`, `not_available`; a value this API does not yet name is returned as stored. */
  installation_preference: PluginInstallationPreference;
  /** The Plugin's ID. */
  plugin_id: string;
  /** Whose setting this is: `organization` (the Plugin's own organization-wide setting) or `rbac_group` (one RBAC Group's own setting). */
  target: PluginInstallationTarget;
  /** When its setting last changed. */
  updated_at: string; // format: date-time
}
```

#### Types

```ts
type PluginInstallationTarget = PluginTargetOrganization | PluginTargetRBACGroup;

interface PluginTargetOrganization {
  /** Every member of the organization. */
  type: "organization";
}

interface PluginTargetRBACGroup {
  /** An RBAC Group. */
  type: "rbac_group";
  /** The RBAC Group's ID. */
  rbac_group_id: string;
}
```

### Set Plugin Installation Setting

- Signature: `client.organization.plugins.installationSettings.update(target: string, params: InstallationSettingUpdateParams, options?: RequestOptions): PluginInstallationSetting`
- Endpoint: `POST /v1/organizations/plugins/{plugin_id}/installation_settings/{target}`

Set or change an organization-owned Plugin's installation setting for the whole
organization or for one RBAC Group.

Writing the value a target already holds of its own changes nothing.

A member-owned Plugin has shares instead of installation settings, so this path
returns 404 for one.

Send a Plugin's installation-setting writes one at a time. If several writes for the
same Plugin arrive at the same time, the server handles them one after another and
can answer some of them with `503` instead of applying them. That `503` carries
`x-should-retry: true`, and the write is safe to repeat: wait a second or two, then
send it again.

**Accepted credentials:** an Admin API key with the `write:plugins` scope.

**Rate limit:** 60 requests per minute per organization, shared by all Plugins API requests that create, change, or delete something.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const pluginInstallationSetting =
  await client.organization.plugins.installationSettings.update("target", {
    plugin_id: "plugin_id",
    installation_preference: "required"
  });

console.log(pluginInstallationSetting.plugin_id);
```

#### Example response (200)

```json
{
  "created_at": "2026-03-14T09:26:53.589793Z",
  "installation_preference": "auto_install",
  "plugin_id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
  "target": {
    "type": "organization"
  },
  "type": "plugin_installation_setting",
  "updated_at": "2026-03-14T09:26:53.589793Z"
}
```

#### Parameters

```ts
/** The target whose setting is written: the literal `organization` for the Plugin's organization-wide setting, or an RBAC Group's ID (prefixed `rbac_group_`) for that group's own setting. Writing the `organization` target stops the Plugin from inheriting its marketplace's default, even when the value written equals that default. */
target: string; // path parameter

interface InstallationSettingUpdateParams {
  /** ID of the Plugin (prefixed `plugin_`). */
  plugin_id: string; // path parameter
  /** The installation setting the target is to hold for this Plugin: one of `required`, `auto_install`, `available`, `not_available`. */
  installation_preference: PluginInstallationPreference;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### Remove Plugin Installation Setting

- Signature: `client.organization.plugins.installationSettings.remove(target: string, params: InstallationSettingRemoveParams, options?: RequestOptions): DeletedPluginInstallationSetting`
- Endpoint: `DELETE /v1/organizations/plugins/{plugin_id}/installation_settings/{target}`

Remove an organization-owned Plugin's own installation setting for the whole
organization or for one RBAC Group.

Removing the `organization` target returns the Plugin to its marketplace's default
installation setting and leaves the groups' settings in place. Removing a group's
setting makes the group's members fall back to the Plugin's organization-wide setting
or to the settings of their other groups.

A target that holds no setting of its own returns 404 (a Plugin that already inherits
its marketplace's default holds no `organization` setting), and so does a member-owned
Plugin.

A removal counts as one of the Plugin's installation-setting writes: send all of those
writes one at a time. If several arrive for the same Plugin at the same time, the server
handles them one after another and can answer some of them with `503` and
`x-should-retry: true` instead of applying them; wait a second or two and send the
removal again. A `404` on the repeat means the setting is already gone.

**Accepted credentials:** an Admin API key with the `write:plugins` scope.

**Rate limit:** 60 requests per minute per organization, shared by all Plugins API requests that create, change, or delete something.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const deletedPluginInstallationSetting =
  await client.organization.plugins.installationSettings.remove("target", {
    plugin_id: "plugin_id"
  });

console.log(deletedPluginInstallationSetting.plugin_id);
```

#### Example response (200)

```json
{
  "plugin_id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
  "target": {
    "type": "organization"
  },
  "type": "plugin_installation_setting_deleted"
}
```

#### Parameters

```ts
/** The target whose own setting is removed: the literal `organization` for the Plugin's organization-wide setting, or an RBAC Group's ID (prefixed `rbac_group_`) for that group's own setting. Removing the `organization` setting returns the Plugin to its marketplace's default. */
target: string; // path parameter

interface InstallationSettingRemoveParams {
  /** ID of the Plugin (prefixed `plugin_`). */
  plugin_id: string; // path parameter
}
```

#### Returns

```ts
/** Confirmation that one target's installation setting was removed, naming the Plugin and the target in place of an ID. */
interface DeletedPluginInstallationSetting {
  /** Always `plugin_installation_setting_deleted`. */
  type: "plugin_installation_setting_deleted";
  /** The Plugin's ID. */
  plugin_id: string;
  /** Whose setting was removed. */
  target: PluginInstallationTarget;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

## Organization › Plugins › Shares

### List Plugin Shares

- Signature: `client.organization.plugins.shares.list(pluginID: string, query?: ShareListParams, options?: RequestOptions): PageCursor<PluginShare>`
- Endpoint: `GET /v1/organizations/plugins/{plugin_id}/shares`

List the shares the owner of a member-owned Plugin has given — to every member of
the organization, to an RBAC Group, or to one member — most recently granted first.

Shares are read-only in this API: members give and withdraw them in claude.ai. The
Plugin's `owner` gave each share listed. An organization-owned Plugin has installation
settings instead of shares, so this path returns 404 for one.

**Accepted credentials:** an Admin API key with the `read:plugins` or `read:org_audit` scope, or a Compliance Access Key with the `read:compliance_org_data` scope. That scope is accepted only while the Compliance API is enabled.

**Rate limit:** 300 requests per minute for the organization the key was created in (the parent organization, if the key has no organization of its own), shared by all Plugins API `GET` and validation requests.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const pluginShare of client.organization.plugins.shares.list("plugin_id")) {
  console.log(pluginShare.plugin_id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "granted_at": "2026-03-14T09:26:53.589793Z",
      "plugin_id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
      "target": {
        "type": "organization"
      },
      "type": "plugin_share"
    }
  ],
  "next_page": "page_MjAyNi0wOS0xNlQxNDowNTowOVo"
}
```

#### Parameters

```ts
/** ID of the Plugin (prefixed `plugin_`). */
pluginID: string; // path parameter

interface ShareListParams {
  /** Number of items to return per page. Defaults to `20`. Ranges from `1` to `100`. */
  limit?: number; // query parameter, minimum: 1, maximum: 100
  /** For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`. */
  organization_id?: string | null; // query parameter
  /** Optionally set to the `next_page` token from the previous response. */
  page?: string | null; // query parameter, maxLength: 2048
  /** Only shares with this kind of target: `organization` (every member), `rbac_group` (one RBAC Group), or `organization_member` (one member). */
  target_type?: "organization" | "organization_member" | "rbac_group" | null; // query parameter
}
```

#### Returns

```ts
/** One share the owner of a member-owned Plugin has given. Shares are read-only in this API and have no ID of their own. The Plugin's `owner` is the member who gave the share. */
interface PluginShare {
  /** Always `plugin_share`. */
  type: "plugin_share";
  /** When the share was given; a share whose role is later changed in claude.ai is re-granted and carries the time of that change. */
  granted_at: string; // format: date-time
  /** The Plugin's ID. */
  plugin_id: string;
  /** Who the Plugin is shared with: `organization` (every member), `rbac_group` (one RBAC Group), or `organization_member` (one member). */
  target: PluginShareTarget;
}
```

#### Types

```ts
type PluginShareTarget = PluginTargetOrganization | PluginTargetRBACGroup | PluginTargetOrganizationMember;

interface PluginTargetOrganizationMember {
  /** One member of the organization. */
  type: "organization_member";
  /** The member's User ID. */
  user_id: string;
}
```

## Organization › Plugin Marketplaces

### List Plugin Marketplaces

- Signature: `client.organization.pluginMarketplaces.list(query?: PluginMarketplaceListParams, options?: RequestOptions): PageCursor<PluginMarketplace>`
- Endpoint: `GET /v1/organizations/plugin_marketplaces`

List the plugin marketplaces Plugins live in, newest first: the organization's own
and its members' personal ones.

Plugin marketplaces are created, connected to a repository and deleted in
claude.ai, not through this API. The organization's library marketplace, the
organization-owned `manual` marketplace that uploads go to when no marketplace is
named, is created the first time something is put in it and is listed from then on.

**Accepted credentials:** an Admin API key with the `read:plugins` or `read:org_audit` scope, or a Compliance Access Key with the `read:compliance_org_data` scope. That scope is accepted only while the Compliance API is enabled.

**Rate limit:** 300 requests per minute for the organization the key was created in (the parent organization, if the key has no organization of its own), shared by all Plugins API `GET` and validation requests.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const pluginMarketplace of client.organization.pluginMarketplaces.list()) {
  console.log(pluginMarketplace.id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "id": "marketplace_01HxQ3v9KpZ2mTn8RwLc4Ys7",
      "created_at": "2026-03-14T09:26:53.589793Z",
      "default_installation_preference": "auto_install",
      "last_sync_ended_at": "2026-03-14T09:26:53.589793Z",
      "last_sync_read_sha": "9fceb02d0ae598e95dc970b74767f19372d61af8",
      "name": "engineering-tools",
      "owner": {
        "type": "organization"
      },
      "source": "directory",
      "sync_status": "success",
      "type": "plugin_marketplace"
    }
  ],
  "next_page": "page_MjAyNi0wOS0xNlQxNDowNTowOVo"
}
```

#### Parameters

```ts
interface PluginMarketplaceListParams {
  /** Number of items to return per page. Defaults to `20`. Ranges from `1` to `1000`. */
  limit?: number; // query parameter, minimum: 1, maximum: 1000
  /** For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`. */
  organization_id?: string | null; // query parameter
  /** `organization` for the organization's plugin marketplaces, `user` for members' personal plugin marketplaces. */
  owner_type?: PluginOwnerType | null; // query parameter
  /** Optionally set to the `next_page` token from the previous response. */
  page?: string | null; // query parameter, maxLength: 2048
  /** Only plugin marketplaces with this `source`: `manual` for those whose Plugins are uploaded; `github`, `gitlab` or `public_git` for those synchronized from a Git repository. `directory` (Anthropic's catalog) is never listed here. */
  source?: PluginMarketplaceSource | null; // query parameter
}
```

#### Returns

```ts
interface PluginMarketplace {
  /** Always `plugin_marketplace`. */
  type: "plugin_marketplace";
  /** The plugin marketplace's ID, prefixed `marketplace_`. */
  id: string;
  /** RFC 3339. */
  created_at: string; // format: date-time
  /** Organization plugin marketplace: the organization-wide setting every Plugin in it with no setting of its own gets. Null for a member's personal plugin marketplace. One of `required`, `auto_install`, `available`, `not_available`; a value this API does not yet name is returned as stored. */
  default_installation_preference: PluginInstallationPreference | null;
  /** RFC 3339. When the most recent synchronization attempt to finish did so, whatever its outcome; for a repository plugin marketplace no synchronization has run on yet, when it was created. Null for a plugin marketplace that is not synchronized from a repository. */
  last_sync_ended_at: string | null; // format: date-time
  /** The commit the last synchronization attempt that reached the repository read, whether or not its content was then accepted (see `sync_status`); an attempt that ends `failed_auth` or `failed_transient` leaves it unchanged. Null until an attempt has first read the repository, and for a plugin marketplace that is not synchronized from a repository. */
  last_sync_read_sha: string | null;
  /** Fixed for the plugin marketplace's lifetime. */
  name: string;
  /** The organization, or the member whose personal plugin marketplace it is. */
  owner: PluginOwner;
  /** Where the plugin marketplace's Plugins come from: `manual` when they are uploaded; `github`, `gitlab` or `public_git` when they are synchronized from the Git repository the owner connected, into which nothing can be uploaded; `directory` is Anthropic's own catalog, which this API does not list. A value this API does not yet name is returned as stored. */
  source: PluginMarketplaceSource;
  /** Outcome of the plugin marketplace's most recent synchronization: one of `success`, `in_progress`, `failed_content`, `failed_transient`, `failed_auth`, `failed_limits`; a value this API does not yet name is returned as stored. Null until a synchronization is first attempted — so always for a `manual` plugin marketplace. */
  sync_status: "failed_auth" | "failed_content" | "failed_limits" | "failed_transient" | "in_progress" | "success" | null;
}
```

#### Types

```ts
type PluginMarketplaceSource = "directory" | "github" | "gitlab" | "manual" | "public_git";
```

### Get Plugin Marketplace

- Signature: `client.organization.pluginMarketplaces.retrieve(marketplaceID: string, query?: PluginMarketplaceRetrieveParams, options?: RequestOptions): PluginMarketplace`
- Endpoint: `GET /v1/organizations/plugin_marketplaces/{marketplace_id}`

Retrieve a plugin marketplace by ID.

**Accepted credentials:** an Admin API key with the `read:plugins` or `read:org_audit` scope, or a Compliance Access Key with the `read:compliance_org_data` scope. That scope is accepted only while the Compliance API is enabled.

**Rate limit:** 300 requests per minute for the organization the key was created in (the parent organization, if the key has no organization of its own), shared by all Plugins API `GET` and validation requests.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const pluginMarketplace = await client.organization.pluginMarketplaces.retrieve(
  "marketplace_id"
);

console.log(pluginMarketplace.id);
```

#### Example response (200)

```json
{
  "id": "marketplace_01HxQ3v9KpZ2mTn8RwLc4Ys7",
  "created_at": "2026-03-14T09:26:53.589793Z",
  "default_installation_preference": "auto_install",
  "last_sync_ended_at": "2026-03-14T09:26:53.589793Z",
  "last_sync_read_sha": "9fceb02d0ae598e95dc970b74767f19372d61af8",
  "name": "engineering-tools",
  "owner": {
    "type": "organization"
  },
  "source": "directory",
  "sync_status": "success",
  "type": "plugin_marketplace"
}
```

#### Parameters

```ts
/** ID of the plugin marketplace (prefixed `marketplace_`). */
marketplaceID: string; // path parameter

interface PluginMarketplaceRetrieveParams {
  /** For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`. */
  organization_id?: string | null; // query parameter
}
```

### Update Plugin Marketplace

- Signature: `client.organization.pluginMarketplaces.update(marketplaceID: string, body: PluginMarketplaceUpdateParams, options?: RequestOptions): PluginMarketplace`
- Endpoint: `POST /v1/organizations/plugin_marketplaces/{marketplace_id}`

Set the default installation setting of one of the organization's own plugin
marketplaces. Every Plugin in it without a setting of its own gets this default as
its organization-wide setting, including Plugins added later.

Pass it as `default_installation_preference`. A member's personal marketplace
cannot be updated here (403).

**Accepted credentials:** an Admin API key with the `write:plugins` scope.

**Rate limit:** 60 requests per minute per organization, shared by all Plugins API requests that create, change, or delete something.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const pluginMarketplace = await client.organization.pluginMarketplaces.update(
  "marketplace_id",
  { default_installation_preference: "available" }
);

console.log(pluginMarketplace.id);
```

#### Example response (200)

```json
{
  "id": "marketplace_01HxQ3v9KpZ2mTn8RwLc4Ys7",
  "created_at": "2026-03-14T09:26:53.589793Z",
  "default_installation_preference": "auto_install",
  "last_sync_ended_at": "2026-03-14T09:26:53.589793Z",
  "last_sync_read_sha": "9fceb02d0ae598e95dc970b74767f19372d61af8",
  "name": "engineering-tools",
  "owner": {
    "type": "organization"
  },
  "source": "directory",
  "sync_status": "success",
  "type": "plugin_marketplace"
}
```

#### Parameters

```ts
/** ID of the plugin marketplace (prefixed `marketplace_`). */
marketplaceID: string; // path parameter

interface PluginMarketplaceUpdateParams {
  /** The organization-wide installation setting every Plugin in the marketplace without one of its own gets: one of `required`, `auto_install`, `available`, `not_available`. Once set it can be changed but not removed. */
  default_installation_preference: PluginInstallationPreference;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### Validate Plugin Marketplace Repository

- Signature: `client.organization.pluginMarketplaces.validateRepository(body: PluginMarketplaceValidateRepositoryParams, options?: RequestOptions): PluginMarketplaceValidationReport`
- Endpoint: `POST /v1/organizations/plugin_marketplaces/validate_repository`

Check whether a plugin marketplace held in a public GitHub repository would
synchronize into claude.ai, without connecting or storing it.

To check a `.zip` of the marketplace directory instead, use Validate Plugin Marketplace Archive.

The report says whether `marketplace.json` is well-formed, which plugins a
synchronization would skip and why, and which plugins have warnings. A repository that is missing, private, or has no such branch or commit is reported, not refused: the response is a report with `valid: false`.
Plugin sources outside the marketplace
are fetched anonymously from GitHub, so a private one is reported as not found or as
needing a GitHub sign-in; a source on any other host is not fetched here, and the
report notes that it will be checked when the marketplace actually synchronizes.

Nothing is recorded on the Compliance API activity feed.

For a worked example, see [Validate marketplace content](https://platform.claude.com/docs/en/manage-claude/plugins-api?sdk_languages=typescript#validate-marketplace-content)
in the Plugins API guide.

**Accepted credentials:** an Admin API key with the `read:plugins` or `write:plugins` scope; `read:org_audit` and `read:compliance_org_data` do not grant it.

**Rate limit:** 10 requests per minute per organization, shared by both validation endpoints. Each request also counts toward the 300 per minute that Plugins API `GET` requests share.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const pluginMarketplaceValidationReport =
  await client.organization.pluginMarketplaces.validateRepository({
    repository_url: "https://github.com/example-org/example-marketplace"
  });

console.log(pluginMarketplaceValidationReport.valid);
```

#### Example response (200)

```json
{
  "commit_sha": "9fceb02d0ae598e95dc970b74767f19372d61af8",
  "manifest_error": "manifest_error",
  "manifest_error_code": "marketplace_sync_manifest_not_found",
  "plugin_errors": [
    {
      "error": "error",
      "error_code": "marketplace_sync_plugin_missing_manifest",
      "name": "name"
    }
  ],
  "plugin_warnings": [
    {
      "name": "name",
      "warnings": [
        {
          "error_code": "marketplace_sync_zipball_symlink_dangling",
          "message": "message"
        }
      ]
    }
  ],
  "ref": "main",
  "total_plugin_count": 0,
  "type": "plugin_marketplace_validation_report",
  "valid": false
}
```

#### Parameters

```ts
interface PluginMarketplaceValidateRepositoryParams {
  /** The `https://` URL of a public repository on github.com that holds the marketplace. A URL longer than 2,048 characters, on any other host or scheme, with a port other than 443 or 80, with credentials in it, or that does not name exactly `owner/repo` (a trailing `.git` or `/` is accepted) is a 400. A private or missing repository is reported in the response, not refused. */
  repository_url: string; // minLength: 1
  /** The branch to validate the tip of, or the full 40-character SHA of the commit to validate. When omitted, the branch a synchronization would read (usually the repository's default branch); if that is not the default branch, the report's `ref` says which branch was read. An empty string, a value longer than 255 characters, or one that contains `..` or a character other than ASCII letters, digits, `.`, `_`, `-`, `+`, and `/`, is a 400. Any other value that is not a 40-character SHA is read as a branch name; if the repository has no such branch, the response is a report with `valid: false`, not a 400. */
  ref?: string | null; // minLength: 1
}
```

#### Returns

```ts
/** The outcome of validating plugin marketplace content: a report, not a stored object, so nothing in it can be retrieved afterwards. */
interface PluginMarketplaceValidationReport {
  /** Always `plugin_marketplace_validation_report`. */
  type: "plugin_marketplace_validation_report";
  /** The full SHA of the commit that was validated: for a repository, the commit that was read; for an uploaded archive, the commit recorded in the archive's comment (as a Git host's download writes it; not verified), else null. */
  commit_sha: string | null;
  /** Set when nothing could be validated: the repository or archive could not be read, or marketplace.json is missing, malformed or over a limit. Null otherwise. */
  manifest_error: string | null;
  /** A stable identifier for `manifest_error`; null when that is. For these codes, try the same request again later: `marketplace_host_rate_limited`, `marketplace_host_server_error`, `marketplace_host_timeout`, `marketplace_host_unreachable`, `marketplace_repo_access_denied`, `marketplace_validate_deadline_exceeded`, `marketplace_validate_network_error`. Any other code usually means something to fix, which `manifest_error` describes. More codes may be added. `marketplace_validate_deadline_exceeded` can recur when plugin sources outside the marketplace are too many or too large. */
  manifest_error_code: string | null;
  /** One entry per plugin a synchronization would skip entirely, keyed by the plugin's name in marketplace.json. */
  plugin_errors: Array<PluginMarketplaceValidationPluginErrorObject>;
  /** One entry per plugin that has warnings, keyed by the plugin's name in marketplace.json. */
  plugin_warnings: Array<PluginMarketplaceValidationPluginWarnings>;
  /** For a repository, the branch that was read by name: the one requested, or else the branch a synchronization of this repository is set to read. Null when no branch is named or set and the repository's default branch was read, for a request by commit SHA, and for an uploaded archive. */
  ref: string | null;
  /** How many plugins marketplace.json declares; 0 when it could not be read. */
  total_plugin_count: number;
  /** True when marketplace.json is well-formed and no plugin would be skipped; warnings never make it false. */
  valid: boolean;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Types

```ts
interface PluginMarketplaceValidationPluginErrorObject {
  /** Why the plugin would be skipped by a synchronization. */
  error: string;
  /** A stable identifier for the reason — the value to branch on. For these codes, try the same request again later: `marketplace_host_rate_limited`, `marketplace_host_server_error`, `marketplace_host_timeout`, `marketplace_host_unreachable`, `marketplace_repo_access_denied`, `marketplace_sync_transient_fetch_budget_exhausted`. Any other code usually means something to fix, which `error` describes. More codes may be added. */
  error_code: string;
  /** The plugin's name, as its entry in marketplace.json declares it. */
  name: string;
}

interface PluginMarketplaceValidationPluginWarnings {
  /** The plugin's name, as its entry in marketplace.json declares it. */
  name: string;
  /** The plugin's warnings. */
  warnings: Array<PluginMarketplaceValidationPluginWarning>;
}

interface PluginMarketplaceValidationPluginWarning {
  /** A stable identifier for the kind of warning. `message` says what to do, if anything. More codes may be added. */
  error_code: string;
  /** What the warning is about, such as what would be left out and why. */
  message: string;
}
```

### Validate Plugin Marketplace Archive

- Signature: `client.organization.pluginMarketplaces.validateArchive(body: PluginMarketplaceValidateArchiveParams, options?: RequestOptions): PluginMarketplaceValidationReport`
- Endpoint: `POST /v1/organizations/plugin_marketplaces/validate_archive`

Check whether a plugin marketplace, uploaded as a `.zip` of the marketplace
directory, would synchronize into claude.ai, without connecting or storing it.

To check a public GitHub repository instead, use Validate Plugin Marketplace Repository.

The report says whether `marketplace.json` is well-formed, which plugins a
synchronization would skip and why, and which plugins have warnings. An archive that cannot be read as a marketplace is reported, not refused: the response is a report with `valid: false`.
Plugin sources outside the marketplace
are fetched anonymously from GitHub, so a private one is reported as not found or as
needing a GitHub sign-in; a source on any other host is not fetched here, and the
report notes that it will be checked when the marketplace actually synchronizes.

Nothing is recorded on the Compliance API activity feed.

For a worked example, see [Validate marketplace content](https://platform.claude.com/docs/en/manage-claude/plugins-api?sdk_languages=typescript#validate-marketplace-content)
in the Plugins API guide.

**Accepted credentials:** an Admin API key with the `read:plugins` or `write:plugins` scope; `read:org_audit` and `read:compliance_org_data` do not grant it.

**Rate limit:** 10 requests per minute per organization, shared by both validation endpoints. Each request also counts toward the 300 per minute that Plugins API `GET` requests share.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import fs from "fs";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const pluginMarketplaceValidationReport =
  await client.organization.pluginMarketplaces.validateArchive({
    archive: fs.createReadStream("path/to/file")
  });

console.log(pluginMarketplaceValidationReport.valid);
```

#### Example response (200)

```json
{
  "commit_sha": "9fceb02d0ae598e95dc970b74767f19372d61af8",
  "manifest_error": "manifest_error",
  "manifest_error_code": "marketplace_sync_manifest_not_found",
  "plugin_errors": [
    {
      "error": "error",
      "error_code": "marketplace_sync_plugin_missing_manifest",
      "name": "name"
    }
  ],
  "plugin_warnings": [
    {
      "name": "name",
      "warnings": [
        {
          "error_code": "marketplace_sync_zipball_symlink_dangling",
          "message": "message"
        }
      ]
    }
  ],
  "ref": "main",
  "total_plugin_count": 0,
  "type": "plugin_marketplace_validation_report",
  "valid": false
}
```

#### Parameters

```ts
interface PluginMarketplaceValidateArchiveParams {
  /** A .zip of the marketplace directory (its contents at the root, or wrapped in one folder as a Git host's download produces), sent as a file part with a filename; DEFLATE- or STORE-compressed, at most 32 MB. A part sent without a filename, a second archive part, or any other form field is a 400; a larger archive is a 413. */
  archive: Uploadable; // format: binary
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `UnsupportedCharsetError` (HTTP status 400, error code `unsupported_charset`)

  The request's `Content-Type` header names a charset other than UTF-8, ISO-8859-1 or US-ASCII. Send the request with no charset, or with one of these.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

## Organization › Telemetry Destinations

### Create a Telemetry Destination

- Signature: `client.organization.telemetryDestinations.create(body: TelemetryDestinationCreateParams, options?: RequestOptions): TelemetryDestination`
- Endpoint: `POST /v1/organizations/telemetry_destinations`

Register an OpenTelemetry destination for the organization.

The destination starts in state `enabled`. An organization can have at most 10 destinations, including disabled ones.

See the [OpenTelemetry export guide](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api?sdk_languages=typescript#add-a-destination) to learn more about adding a destination.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const telemetryDestination = await client.organization.telemetryDestinations.create({
  endpoint_url: "https://gateway.example.com",
  workspaces: { type: "all" }
});

console.log(telemetryDestination.id);
```

#### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const telemetryDestination = await client.organization.telemetryDestinations.create({
  endpoint_url: "https://gateway.example.com",
  workspaces: { type: "all" }
});

console.log(telemetryDestination.id);
```

#### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const telemetryDestination = await client.organization.telemetryDestinations.create({
  endpoint_url: "https://gateway.example.com",
  workspaces: { type: "all" }
});

console.log(telemetryDestination.id);
```

#### Example response (200)

```json
{
  "id": "id",
  "created_at": "2019-12-27T18:11:19.117Z",
  "delivery_health": {
    "traces": {
      "last_error": "last_error",
      "last_error_at": "2019-12-27T18:11:19.117Z",
      "last_success_at": "2019-12-27T18:11:19.117Z"
    }
  },
  "display_name": "display_name",
  "endpoint_url": "endpoint_url",
  "header_names": [
    "string"
  ],
  "state": {
    "type": "enabled"
  },
  "traces": {
    "content_mode": "metadata_only",
    "enabled": true,
    "endpoint_url": "endpoint_url",
    "max_content_bytes": 0
  },
  "type": "telemetry_destination",
  "updated_at": "2019-12-27T18:11:19.117Z",
  "workspaces": {
    "type": "all"
  }
}
```

#### Parameters

```ts
interface TelemetryDestinationCreateParams {
  /** The base URL of your collector's OTLP/HTTP endpoint, for example `https://gateway.example.com`. The URL must use `https` and a hostname, not an IP address. The port, if given, must be 443. The URL must not contain a query string, a fragment, or a username and password. At most 2,048 characters. A path prefix, such as `/otlp`, is allowed. Don't include the per-signal path (`/v1/traces`), because the API appends it on delivery. If your collector takes traces on another path, also set `traces.endpoint_url`. */
  endpoint_url: string; // minLength: 1, maxLength: 2048
  /** Which of the organization's workspaces the destination covers. */
  workspaces: TelemetryDestinationWorkspacesParams;
  /** Human-readable name for the destination. Optional. 1 to 255 characters. */
  display_name?: string | null;
  /** Request headers that the API sends with every delivery, typically your collector's authentication header (for example `authorization`). The API never returns the values. Reads show only `header_names`. At most 20 headers. Names are at most 128 characters. Two names can't differ only in case. Values are printable ASCII, at most 4,096 characters, and can't begin or end with a space. Names and values together are at most 16,384 bytes. Reserved names are rejected, for example `host`, `cookie`, `user-agent`, and names that start with `content-`, `proxy-`, `x-forwarded-`, or `anthropic-`. For this check, `_` in a name counts as `-`. */
  headers?: Record<string, string>;
  /** The settings for the traces that the destination receives. If you leave it out, every setting takes its default. */
  traces?: TelemetryDestinationTracesParams | null;
}
```

#### Returns

```ts
/** An OpenTelemetry destination: an OTLP/HTTP endpoint, the request headers sent with every delivery to it, what the exported spans contain, and which workspaces it covers. A destination belongs to an organization. A workspace's spans go to every enabled destination that covers it. */
interface TelemetryDestination {
  type: "telemetry_destination";
  /** The unique ID of the destination (`tdst_...`). */
  id: string;
  /** Time the destination was created. */
  created_at: string; // format: date-time
  /** The most recent delivery results for this destination. */
  delivery_health: TelemetryDestinationDeliveryHealth;
  /** Human-readable name for the destination. Null when none was set. */
  display_name: string | null;
  /** The base URL of the destination's OTLP/HTTP endpoint, exactly as registered. The API appends the per-signal path, such as `/v1/traces`, on delivery, unless `traces.endpoint_url` is set. */
  endpoint_url: string;
  /** Names of the registered request headers. Header values are write-only and are never returned. */
  header_names: Array<string>;
  /** Whether the destination receives deliveries. */
  state: TelemetryDestinationState;
  /** The destination's settings for the traces it receives. */
  traces: TelemetryDestinationTraces;
  /** Time of the last change to the destination's configuration or state. Changes to `delivery_health` don't change it. An update that sets a header value always changes it, even when the value is the same as before. Adding or removing a single workspace on the destination's list doesn't change it. An update that changes the list does. */
  updated_at: string; // format: date-time
  /** Which of the organization's workspaces the destination covers. */
  workspaces: TelemetryDestinationWorkspaces;
}
```

#### Types

```ts
type TelemetryDestinationWorkspacesParams = TelemetryDestinationWorkspacesAllParams | TelemetryDestinationWorkspacesIncludeParams | TelemetryDestinationWorkspacesExcludeParams;

interface TelemetryDestinationTracesParams {
  /** What the exported spans contain. Defaults to `metadata_only` on create. On update, `null` sets `metadata_only`. */
  content_mode?: TelemetryDestinationContentMode | null;
  /** Whether the destination receives traces. Defaults to true on create. It cannot be null. */
  enabled?: boolean;
  /** The full URL of your collector's traces endpoint, for a collector that takes traces on a path other than `/v1/traces`. The API posts traces to it exactly as given and appends nothing. The same rules as for the destination's `endpoint_url` apply, except that any path is allowed. It must have the same scheme, host, and port as the destination's `endpoint_url`. At most 2,048 characters. On create, `null` is the same as leaving it out. On update, `null` removes it. The API then posts traces to the destination's `endpoint_url` with `/v1/traces` appended. A change of this URL alone keeps the registered headers. */
  endpoint_url?: string | null; // maxLength: 2048
  /** The most bytes of content that one exported span can contain, from 1 up to the API's maximum. `null` sets no bound, so only the API's maximum applies. On create, leaving it out is the same as `null`. The error for a value above the maximum states the maximum. */
  max_content_bytes?: number | null; // format: int32
}

interface TelemetryDestinationDeliveryHealth {
  /** The most recent results of the deliveries of spans to this destination. */
  traces: TelemetryDestinationSignalDeliveryHealth;
}

type TelemetryDestinationState = TelemetryDestinationStateEnabled | TelemetryDestinationStateDisabled;

interface TelemetryDestinationTraces {
  /** What the exported spans contain. */
  content_mode: TelemetryDestinationContentMode;
  /** Whether the destination receives traces. A destination whose `enabled` is false keeps its other settings. */
  enabled: boolean;
  /** The full URL that the API posts traces to, exactly as registered, or `null` if the destination doesn't have one. When it is `null`, the API posts traces to the destination's `endpoint_url` with `/v1/traces` appended. */
  endpoint_url: string | null;
  /** The most bytes of content that one exported span can contain, or `null` if only the API's maximum applies. Content means model prompts and responses, and tool inputs and outputs. The API shortens longer content to this size before it delivers the span. A destination whose `content_mode` is `metadata_only` keeps this value. It applies once `content_mode` is `content`. */
  max_content_bytes: number | null; // format: int32
}

type TelemetryDestinationWorkspaces = TelemetryDestinationWorkspacesAll | TelemetryDestinationWorkspacesInclude | TelemetryDestinationWorkspacesExclude;

/** Cover every workspace of the organization. Doesn't take `workspace_ids`. An update that sets `all` empties the destination's workspace list. */
interface TelemetryDestinationWorkspacesAllParams {
  type: "all";
}

/** Cover only the workspaces on the list. */
interface TelemetryDestinationWorkspacesIncludeParams {
  type: "include";
  /** The IDs of the workspaces on the destination's list (`wrkspc_...`). At most 100 per request. On create, these workspaces become the destination's list. If you leave `workspace_ids` out, the list starts empty. If the API refuses one of the IDs, it doesn't create the destination. On update, `workspace_ids` replaces the whole list. A workspace that stays on the list keeps its entry and its `created_at`. An empty array empties the list. If you leave `workspace_ids` out and the type stays the same, the list doesn't change. If you leave it out and the type changes, the new list starts empty. After a change to `include` without `workspace_ids`, the destination doesn't cover any workspace until one is added. After a change to `exclude` without `workspace_ids`, it covers every workspace. An ID sent more than once is added once. An archived workspace can't be added to a list. An update can keep an archived workspace that is already on the list. */
  workspace_ids?: Array<string>;
}

/** Cover every workspace of the organization except the workspaces on the list. */
interface TelemetryDestinationWorkspacesExcludeParams {
  type: "exclude";
  /** The IDs of the workspaces on the destination's list (`wrkspc_...`). At most 100 per request. On create, these workspaces become the destination's list. If you leave `workspace_ids` out, the list starts empty. If the API refuses one of the IDs, it doesn't create the destination. On update, `workspace_ids` replaces the whole list. A workspace that stays on the list keeps its entry and its `created_at`. An empty array empties the list. If you leave `workspace_ids` out and the type stays the same, the list doesn't change. If you leave it out and the type changes, the new list starts empty. After a change to `include` without `workspace_ids`, the destination doesn't cover any workspace until one is added. After a change to `exclude` without `workspace_ids`, it covers every workspace. An ID sent more than once is added once. An archived workspace can't be added to a list. An update can keep an archived workspace that is already on the list. */
  workspace_ids?: Array<string>;
}

type TelemetryDestinationContentMode =
  /** The spans contain identifiers, timing, status, token counts, and similar metadata. They don't contain prompt text, completion text, or tool inputs and outputs. */
  | "metadata_only"
  /** The spans contain the same metadata as `metadata_only`, plus message and tool content. An organization with a data-handling restriction, such as under HIPAA, can't choose this mode. The API exports only metadata for such an organization, even to a destination that already has `content`. */
  | "content";

interface TelemetryDestinationSignalDeliveryHealth {
  /** A message that describes the most recent failed delivery to the destination, or `null` if no delivery has failed yet. Examples are `temporary DNS failure`, `TLS failure`, `timeout`, `connection failure`, `invalid address`, `HTTP error (status 503)`, and `redirect (status 301)`. The message is `invalid address` both for a hostname that doesn't exist and for an address that isn't publicly routable. It never contains the endpoint's response body, a header value, a network address, or TLS details. `last_error` and `last_error_at` always change together. A later successful delivery doesn't clear them. If `last_success_at` is later than `last_error_at`, a delivery has succeeded since this failure. See the [OpenTelemetry export guide](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api?sdk_languages=typescript#delivery-errors) to learn the likely cause of each error. */
  last_error: string | null;
  /** Time of the failure that `last_error` describes. Changes together with `last_error`. Null until a delivery first fails. */
  last_error_at: string | null; // format: date-time
  /** Time of the most recent successful delivery to the destination, or `null` if no delivery has succeeded yet. */
  last_success_at: string | null; // format: date-time
}

/** The destination covers every workspace of the organization, including the default workspace, archived workspaces, and workspaces created later. It doesn't have a list. */
interface TelemetryDestinationWorkspacesAll {
  type: "all";
}

/** The destination covers the workspaces on its list, and no others. */
interface TelemetryDestinationWorkspacesInclude {
  type: "include";
}

/** The destination covers every workspace of the organization except the workspaces on its list. A workspace created later is covered until it is added to the list. */
interface TelemetryDestinationWorkspacesExclude {
  type: "exclude";
}

/** The telemetry destination receives the spans of the workspaces that it covers. */
interface TelemetryDestinationStateEnabled {
  type: "enabled";
}

/** The API doesn't deliver anything to the telemetry destination. Spans produced while it is disabled aren't delivered later. */
interface TelemetryDestinationStateDisabled {
  type: "disabled";
  /** Whether a caller or the API disabled the destination and, when the API did, why. Read-only. */
  reason: TelemetryDestinationDisabledReason;
}

type TelemetryDestinationDisabledReason = TelemetryDestinationDisabledReasonCaller | TelemetryDestinationDisabledReasonSustainedFailure | TelemetryDestinationDisabledReasonInvalidAddress | TelemetryDestinationDisabledReasonRedirect;

/** A caller disabled the destination with an update that set `state` to `disabled`. */
interface TelemetryDestinationDisabledReasonCaller {
  type: "caller";
}

/** The API disabled the destination because deliveries to it failed, with no successful delivery in between, for longer than a threshold that Anthropic configures and that is not part of this contract. The reason is `invalid_address` instead when the most recent failed delivery failed with an invalid address. */
interface TelemetryDestinationDisabledReasonSustainedFailure {
  type: "sustained_failure";
}

/** The API disabled the destination because deliveries to it failed for longer than the same threshold as for `sustained_failure`, and the most recent failed delivery failed with an invalid address: the DNS answer says that the endpoint's hostname doesn't exist or doesn't have an address, or the address that the API would connect to isn't publicly routable or is reserved, for example a loopback, link-local, private-network, or cloud-metadata address. The API doesn't connect to such an address, and retries the delivery a bounded number of times as it does after a timeout. A timeout or a server failure of the DNS lookup is a temporary DNS failure instead, not an invalid address. */
interface TelemetryDestinationDisabledReasonInvalidAddress {
  type: "invalid_address";
}

/** The API disabled the destination because the endpoint answered a delivery with a 3xx status. Redirects are never followed, and one such answer disables the destination at once. */
interface TelemetryDestinationDisabledReasonRedirect {
  type: "redirect";
}
```

### List Telemetry Destinations

- Signature: `client.organization.telemetryDestinations.list(query?: TelemetryDestinationListParams, options?: RequestOptions): PageCursor<TelemetryDestination>`
- Endpoint: `GET /v1/organizations/telemetry_destinations`

List the organization's destinations, newest first, optionally only those that cover given workspaces.

See the [OpenTelemetry export guide](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api?sdk_languages=typescript) to learn more about destinations.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const telemetryDestination of client.organization.telemetryDestinations.list()) {
  console.log(telemetryDestination.id);
}
```

#### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

// Automatically fetches more pages as needed.
for await (const telemetryDestination of client.organization.telemetryDestinations.list()) {
  console.log(telemetryDestination.id);
}
```

#### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

// Automatically fetches more pages as needed.
for await (const telemetryDestination of client.organization.telemetryDestinations.list()) {
  console.log(telemetryDestination.id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "id": "id",
      "created_at": "2019-12-27T18:11:19.117Z",
      "delivery_health": {
        "traces": {
          "last_error": "last_error",
          "last_error_at": "2019-12-27T18:11:19.117Z",
          "last_success_at": "2019-12-27T18:11:19.117Z"
        }
      },
      "display_name": "display_name",
      "endpoint_url": "endpoint_url",
      "header_names": [
        "string"
      ],
      "state": {
        "type": "enabled"
      },
      "traces": {
        "content_mode": "metadata_only",
        "enabled": true,
        "endpoint_url": "endpoint_url",
        "max_content_bytes": 0
      },
      "type": "telemetry_destination",
      "updated_at": "2019-12-27T18:11:19.117Z",
      "workspaces": {
        "type": "all"
      }
    }
  ],
  "next_page": "next_page"
}
```

#### Parameters

```ts
interface TelemetryDestinationListParams {
  /** Number of destinations to return per page, between 1 and 1,000. Defaults to 20. */
  limit?: number; // query parameter, format: int32
  /** Opaque cursor from a previous response's `next_page`. Leave it out to get the first page. */
  page?: string; // query parameter
  /** Return only the destinations that cover at least one of these workspaces (`wrkspc_...`). Send at most 100 IDs, as `workspace_ids[]`. A destination covers a workspace when its `workspaces.type` is `all`, when its `include` list has the workspace, or when its `exclude` list doesn't have it. Destinations in either state can match. An ID that isn't the ID of one of the organization's workspaces doesn't match any destination, not even one whose type is `all`. */
  workspace_ids?: Array<string>; // query parameter
}
```

### Retrieve a Telemetry Destination

- Signature: `client.organization.telemetryDestinations.retrieve(destinationID: string, options?: RequestOptions): TelemetryDestination`
- Endpoint: `GET /v1/organizations/telemetry_destinations/{destination_id}`

Read a destination's configuration, state, and most recent delivery results.

See the [OpenTelemetry export guide](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api?sdk_languages=typescript#delivery-and-health) to learn how the API delivers spans and when it disables a destination.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const telemetryDestination = await client.organization.telemetryDestinations.retrieve(
  "destination_id"
);

console.log(telemetryDestination.id);
```

#### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const telemetryDestination = await client.organization.telemetryDestinations.retrieve(
  "destination_id"
);

console.log(telemetryDestination.id);
```

#### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const telemetryDestination = await client.organization.telemetryDestinations.retrieve(
  "destination_id"
);

console.log(telemetryDestination.id);
```

#### Example response (200)

```json
{
  "id": "id",
  "created_at": "2019-12-27T18:11:19.117Z",
  "delivery_health": {
    "traces": {
      "last_error": "last_error",
      "last_error_at": "2019-12-27T18:11:19.117Z",
      "last_success_at": "2019-12-27T18:11:19.117Z"
    }
  },
  "display_name": "display_name",
  "endpoint_url": "endpoint_url",
  "header_names": [
    "string"
  ],
  "state": {
    "type": "enabled"
  },
  "traces": {
    "content_mode": "metadata_only",
    "enabled": true,
    "endpoint_url": "endpoint_url",
    "max_content_bytes": 0
  },
  "type": "telemetry_destination",
  "updated_at": "2019-12-27T18:11:19.117Z",
  "workspaces": {
    "type": "all"
  }
}
```

#### Parameters

```ts
/** ID of the destination (`tdst_...`). */
destinationID: string; // path parameter
```

### Update a Telemetry Destination

- Signature: `client.organization.telemetryDestinations.update(destinationID: string, body: TelemetryDestinationUpdateParams, options?: RequestOptions): TelemetryDestination`
- Endpoint: `POST /v1/organizations/telemetry_destinations/{destination_id}`

Change a telemetry destination's settings, its state, or which workspaces it covers.

Send at least one field. Omitted fields keep their stored values, except the registered headers, which a change of the endpoint's hostname or port removes. Only `display_name`, `traces`, `traces.endpoint_url`, `traces.content_mode`, `traces.max_content_bytes`, and individual `headers` values accept `null`.

If another request changes the destination while the update runs, the API returns a 409 `conflict_error`. Read the destination again, then retry the update.

See the [OpenTelemetry export guide](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api?sdk_languages=typescript#delivery-and-health) to learn more about changing a destination.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const telemetryDestination = await client.organization.telemetryDestinations.update(
  "destination_id",
  {}
);

console.log(telemetryDestination.id);
```

#### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const telemetryDestination = await client.organization.telemetryDestinations.update(
  "destination_id",
  {}
);

console.log(telemetryDestination.id);
```

#### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const telemetryDestination = await client.organization.telemetryDestinations.update(
  "destination_id",
  {}
);

console.log(telemetryDestination.id);
```

#### Example response (200)

```json
{
  "id": "id",
  "created_at": "2019-12-27T18:11:19.117Z",
  "delivery_health": {
    "traces": {
      "last_error": "last_error",
      "last_error_at": "2019-12-27T18:11:19.117Z",
      "last_success_at": "2019-12-27T18:11:19.117Z"
    }
  },
  "display_name": "display_name",
  "endpoint_url": "endpoint_url",
  "header_names": [
    "string"
  ],
  "state": {
    "type": "enabled"
  },
  "traces": {
    "content_mode": "metadata_only",
    "enabled": true,
    "endpoint_url": "endpoint_url",
    "max_content_bytes": 0
  },
  "type": "telemetry_destination",
  "updated_at": "2019-12-27T18:11:19.117Z",
  "workspaces": {
    "type": "all"
  }
}
```

#### Parameters

```ts
/** ID of the destination (`tdst_...`). */
destinationID: string; // path parameter

interface TelemetryDestinationUpdateParams {
  /** New human-readable name, 1 to 255 characters. Null clears it. */
  display_name?: string | null;
  /** The new base URL of the destination's OTLP/HTTP endpoint. The same rules as on create apply. A change of hostname or port first removes every registered header, so send the headers for the new endpoint in the same request. When the destination has a `traces.endpoint_url`, such a change must also set `traces.endpoint_url` to a URL with the new hostname and port, or to `null`. A change of the path alone keeps the headers. */
  endpoint_url?: string; // maxLength: 2048
  /** Headers to set or remove. The API merges them into the destination's headers by name. Names compare case-insensitively. A string value sets or replaces that header. A `null` value removes it. Headers that you omit don't change. The field itself can't be `null`. A request that sets a header value must also include `endpoint_url`. The current URL is accepted. The resulting set must stay within the same limits as on create. When the request sets a value, each stored value that it doesn't set counts as 4,096 bytes toward the 16,384-byte limit, because you can't read its real length. So to change one header of a destination that has four or more other headers, send the values of the others again in the same request. */
  headers?: Record<string, string | null> | null;
  /** Whether the destination receives deliveries after the update. The field can't be `null`. */
  state?: TelemetryDestinationStateParams;
  /** The traces settings to change. Omitted settings keep their stored values. `null` sets every traces setting to its create default. */
  traces?: TelemetryDestinationTracesParams | null;
  /** The new workspace scope, in the same form as on create. The field can't be `null`. The API refuses an update that changes the type or sends `workspace_ids` while the destination's list has more than 750 workspaces. */
  workspaces?: TelemetryDestinationWorkspacesParams;
}
```

#### Types

```ts
type TelemetryDestinationStateParams = TelemetryDestinationStateEnabledParams | TelemetryDestinationStateDisabledParams;

/** Start deliveries to the telemetry destination again. This doesn't reset `delivery_health`. */
interface TelemetryDestinationStateEnabledParams {
  type: "enabled";
}

/** Stop deliveries to the telemetry destination. Spans produced while it is disabled aren't delivered later. A destination that is already disabled keeps its `reason`. */
interface TelemetryDestinationStateDisabledParams {
  type: "disabled";
}
```

### Delete a Telemetry Destination

- Signature: `client.organization.telemetryDestinations.delete(destinationID: string, options?: RequestOptions): DeletedTelemetryDestination`
- Endpoint: `DELETE /v1/organizations/telemetry_destinations/{destination_id}`

Delete a destination and its workspace list.

The API stops sending spans to the destination. The spans of the workspaces it covered still go to the other destinations that cover them. A deleted destination can't be read, listed, or restored.

See the [OpenTelemetry export guide](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api?sdk_languages=typescript#delivery-and-health) to learn more about managing a destination.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const deletedTelemetryDestination = await client.organization.telemetryDestinations.delete(
  "destination_id"
);

console.log(deletedTelemetryDestination.telemetry_destination_id);
```

#### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const deletedTelemetryDestination = await client.organization.telemetryDestinations.delete(
  "destination_id"
);

console.log(deletedTelemetryDestination.telemetry_destination_id);
```

#### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const deletedTelemetryDestination = await client.organization.telemetryDestinations.delete(
  "destination_id"
);

console.log(deletedTelemetryDestination.telemetry_destination_id);
```

#### Example response (200)

```json
{
  "telemetry_destination_id": "telemetry_destination_id",
  "type": "telemetry_destination_deleted"
}
```

#### Parameters

```ts
/** ID of the destination (`tdst_...`). */
destinationID: string; // path parameter
```

#### Returns

```ts
/** Confirmation that a destination was deleted. */
interface DeletedTelemetryDestination {
  type: "telemetry_destination_deleted";
  /** ID of the deleted destination (`tdst_...`). */
  telemetry_destination_id: string;
}
```

### Test a Telemetry Destination

- Signature: `client.organization.telemetryDestinations.test(destinationID: string, options?: RequestOptions): TelemetryDestinationTestResponse`
- Endpoint: `POST /v1/organizations/telemetry_destinations/{destination_id}/test`

Send one test span, named `anthropic.test`, to the destination with its registered headers, once and without retries, and report the destination's answer. The response is 200 whether or not the destination answered with a 2xx status: its `result` has the type `success`, or the type `failure` and the reason in `error`. The destination's configuration, `state` and `delivery_health` do not change. A disabled destination can be tested too. Wait 10 seconds between tests of one destination; a request that comes sooner may be answered with status 429.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const telemetryDestinationTestResponse = await client.organization.telemetryDestinations.test(
  "destination_id"
);

console.log(telemetryDestinationTestResponse.result);
```

#### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const telemetryDestinationTestResponse = await client.organization.telemetryDestinations.test(
  "destination_id"
);

console.log(telemetryDestinationTestResponse.result);
```

#### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const telemetryDestinationTestResponse = await client.organization.telemetryDestinations.test(
  "destination_id"
);

console.log(telemetryDestinationTestResponse.result);
```

#### Example response (200)

```json
{
  "result": {
    "type": "success"
  },
  "type": "telemetry_destination_test"
}
```

#### Parameters

```ts
/** ID of the destination to test (starts with `tdst_`). */
destinationID: string; // path parameter
```

#### Returns

```ts
/** The result of one test span sent to a destination. */
interface TelemetryDestinationTestResponse {
  type: "telemetry_destination_test";
  /** How the test went: `success` when the destination answered with a 2xx status, else `failure` with the reason. */
  result: TelemetryDestinationTestResult;
}
```

#### Types

```ts
type TelemetryDestinationTestResult = TelemetryDestinationTestSuccess | TelemetryDestinationTestFailure;

/** The destination answered the test span with a 2xx status. */
interface TelemetryDestinationTestSuccess {
  type: "success";
}

/** The test span was not delivered. */
interface TelemetryDestinationTestFailure {
  type: "failure";
  /** A message that describes why the test span was not delivered, including the HTTP status code when the destination returned one. Examples: `HTTP error (status 403)`, `timeout`, `TLS failure`. It has the same form as the destination's `delivery_health.last_error` and never contains the destination's response body, any header value, a network address, or TLS details. */
  error: string;
}
```

## Organization › Telemetry Destinations › Workspaces

### List Telemetry Destination Workspaces

- Signature: `client.organization.telemetryDestinations.workspaces.list(destinationID: string, query?: WorkspaceListParams, options?: RequestOptions): PageCursor<TelemetryDestinationWorkspace>`
- Endpoint: `GET /v1/organizations/telemetry_destinations/{destination_id}/workspaces`

List the workspaces on a destination's workspace list, newest entry first.

A destination whose `workspaces.type` is `all` doesn't have a list, so its page is empty. The list includes archived workspaces.

See the [OpenTelemetry export guide](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api?sdk_languages=typescript#choose-workspaces-for-a-destination) to learn more about choosing the workspaces of a destination.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const telemetryDestinationWorkspace of client.organization.telemetryDestinations.workspaces.list(
  "destination_id"
)) {
  console.log(telemetryDestinationWorkspace.telemetry_destination_id);
}
```

#### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

// Automatically fetches more pages as needed.
for await (const telemetryDestinationWorkspace of client.organization.telemetryDestinations.workspaces.list(
  "destination_id"
)) {
  console.log(telemetryDestinationWorkspace.telemetry_destination_id);
}
```

#### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

// Automatically fetches more pages as needed.
for await (const telemetryDestinationWorkspace of client.organization.telemetryDestinations.workspaces.list(
  "destination_id"
)) {
  console.log(telemetryDestinationWorkspace.telemetry_destination_id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "created_at": "2019-12-27T18:11:19.117Z",
      "telemetry_destination_id": "telemetry_destination_id",
      "type": "telemetry_destination_workspace",
      "workspace_id": "workspace_id"
    }
  ],
  "next_page": "next_page"
}
```

#### Parameters

```ts
/** ID of the destination (`tdst_...`). */
destinationID: string; // path parameter

interface WorkspaceListParams {
  /** Number of entries to return per page, between 1 and 1,000. Defaults to 20. */
  limit?: number; // query parameter, format: int32
  /** Opaque cursor from a previous response's `next_page`. Leave it out to get the first page. */
  page?: string; // query parameter
}
```

#### Returns

```ts
/** A workspace on a telemetry destination's workspace list. Under `include`, the destination covers the workspace. Under `exclude`, the destination covers every workspace except this one. The entry doesn't have an `id`. Its `telemetry_destination_id` and `workspace_id` together identify it. */
interface TelemetryDestinationWorkspace {
  type: "telemetry_destination_workspace";
  /** Time the workspace was added to the list. */
  created_at: string; // format: date-time
  /** ID of the telemetry destination (`tdst_...`). */
  telemetry_destination_id: string;
  /** ID of the workspace (`wrkspc_...`). */
  workspace_id: string;
}
```

### Add a Telemetry Destination Workspace

- Signature: `client.organization.telemetryDestinations.workspaces.add(workspaceID: string, params: WorkspaceAddParams, options?: RequestOptions): TelemetryDestinationWorkspace`
- Endpoint: `POST /v1/organizations/telemetry_destinations/{destination_id}/workspaces/{workspace_id}`

Add one workspace to a destination's workspace list.

Under `include` the workspace's spans start going to the destination. Under `exclude` they stop. A list holds at most 1,000 workspaces.

Adding a workspace that is already on the list changes nothing and returns the existing entry. An archived workspace that isn't on the list yet can't be added. A destination whose `workspaces.type` is `all` doesn't have a list, so the API returns 400. To change which workspaces such a destination covers, update its `workspaces`.

See the [OpenTelemetry export guide](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api?sdk_languages=typescript#choose-workspaces-for-a-destination) to learn more about choosing the workspaces of a destination.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const telemetryDestinationWorkspace =
  await client.organization.telemetryDestinations.workspaces.add("workspace_id", {
    destination_id: "destination_id"
  });

console.log(telemetryDestinationWorkspace.telemetry_destination_id);
```

#### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const telemetryDestinationWorkspace =
  await client.organization.telemetryDestinations.workspaces.add("workspace_id", {
    destination_id: "destination_id"
  });

console.log(telemetryDestinationWorkspace.telemetry_destination_id);
```

#### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const telemetryDestinationWorkspace =
  await client.organization.telemetryDestinations.workspaces.add("workspace_id", {
    destination_id: "destination_id"
  });

console.log(telemetryDestinationWorkspace.telemetry_destination_id);
```

#### Example response (200)

```json
{
  "created_at": "2019-12-27T18:11:19.117Z",
  "telemetry_destination_id": "telemetry_destination_id",
  "type": "telemetry_destination_workspace",
  "workspace_id": "workspace_id"
}
```

#### Parameters

```ts
/** ID of the workspace to add (`wrkspc_...`). */
workspaceID: string; // path parameter

interface WorkspaceAddParams {
  /** ID of the destination (`tdst_...`). */
  destination_id: string; // path parameter
}
```

### Remove a Telemetry Destination Workspace

- Signature: `client.organization.telemetryDestinations.workspaces.remove(workspaceID: string, params: WorkspaceRemoveParams, options?: RequestOptions): DeletedTelemetryDestinationWorkspace`
- Endpoint: `DELETE /v1/organizations/telemetry_destinations/{destination_id}/workspaces/{workspace_id}`

Remove one workspace from a destination's workspace list.

Under `include` the workspace's spans stop going to the destination. Under `exclude` they start. An archived workspace can be removed too.

The API returns 404 when the workspace isn't on the list. A destination whose `workspaces.type` is `all` doesn't have a list, so the API returns 400.

See the [OpenTelemetry export guide](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api?sdk_languages=typescript#choose-workspaces-for-a-destination) to learn more about choosing the workspaces of a destination.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const deletedTelemetryDestinationWorkspace =
  await client.organization.telemetryDestinations.workspaces.remove("workspace_id", {
    destination_id: "destination_id"
  });

console.log(deletedTelemetryDestinationWorkspace.telemetry_destination_id);
```

#### Example request (Claude Platform on AWS)

```ts
import { AnthropicAws } from "@anthropic-ai/aws-sdk";

const client = new AnthropicAws();

const deletedTelemetryDestinationWorkspace =
  await client.organization.telemetryDestinations.workspaces.remove("workspace_id", {
    destination_id: "destination_id"
  });

console.log(deletedTelemetryDestinationWorkspace.telemetry_destination_id);
```

#### Example request (Google Cloud, Anthropic managed)

```ts
import { AnthropicGoogleCloud } from "@anthropic-ai/google-cloud-sdk";

const client = new AnthropicGoogleCloud();

const deletedTelemetryDestinationWorkspace =
  await client.organization.telemetryDestinations.workspaces.remove("workspace_id", {
    destination_id: "destination_id"
  });

console.log(deletedTelemetryDestinationWorkspace.telemetry_destination_id);
```

#### Example response (200)

```json
{
  "telemetry_destination_id": "telemetry_destination_id",
  "type": "telemetry_destination_workspace_deleted",
  "workspace_id": "workspace_id"
}
```

#### Parameters

```ts
/** ID of the workspace to remove (`wrkspc_...`). */
workspaceID: string; // path parameter

interface WorkspaceRemoveParams {
  /** ID of the destination (`tdst_...`). */
  destination_id: string; // path parameter
}
```

#### Returns

```ts
/** Confirmation that a workspace was removed from a destination's list. */
interface DeletedTelemetryDestinationWorkspace {
  type: "telemetry_destination_workspace_deleted";
  /** ID of the telemetry destination (`tdst_...`). */
  telemetry_destination_id: string;
  /** ID of the workspace that was removed (`wrkspc_...`). */
  workspace_id: string;
}
```

## Organization › Academy › Enrollments

### List Academy Enrollments

- Signature: `client.organization.academy.enrollments.list(query?: EnrollmentListParams, options?: RequestOptions): PageCursor<AcademyEnrollment>`
- Endpoint: `GET /v1/organizations/academy/enrollments`

List the Academy Enrollments of the organization's members. Each one shows a member's progress in one Claude Academy course.

The list includes only current members' enrollments that count toward the organization. An enrollment usually counts toward the organization that the member was signed in to when they enrolled. An enrollment can leave the list without notice, such as when a member leaves the organization or deletes their Claude Academy data.

**Accepted credentials:** an Admin API key with the `read:academy` scope.

This endpoint is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const academyEnrollment of client.organization.academy.enrollments.list()) {
  console.log(academyEnrollment.id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "id": "acen_01HXYZABCDEFGH",
      "actor": {
        "email_address": "user@example.com",
        "type": "user_actor",
        "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
      },
      "badge_issued_at": "2026-12-08T18:04:10Z",
      "course_id": "acco_tk9do23ky8ac",
      "course_title": "Claude Code 101",
      "created_at": "2026-12-03T16:20:00Z",
      "status": {
        "type": "enrolled"
      },
      "type": "academy_enrollment",
      "updated_at": "2026-12-08T18:04:10Z"
    }
  ],
  "next_page": "next_page"
}
```

#### Parameters

```ts
interface EnrollmentListParams {
  /** Number of items to return per page. Defaults to `20`. Ranges from `1` to `1000`. */
  limit?: number; // query parameter, minimum: 1, maximum: 1000
  /** Sort direction. Defaults to `desc`, newest first. */
  order?: "asc" | "desc"; // query parameter
  /** Timestamp field to sort by. Defaults to `created_at`. Enrollments with the same timestamp are sorted by `id`. */
  order_by?: "created_at" | "updated_at"; // query parameter
  /** Optionally set to the `next_page` token from the previous response. */
  page?: string | null; // query parameter, minLength: 1, maxLength: 1024
  /** Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp. */
  "updated_at[gt]"?: string | null; // query parameter, format: date-time
  /** Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp. */
  "updated_at[gte]"?: string | null; // query parameter, format: date-time
  /** Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp. */
  "updated_at[lt]"?: string | null; // query parameter, format: date-time
  /** Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp. */
  "updated_at[lte]"?: string | null; // query parameter, format: date-time
}
```

#### Returns

```ts
/** One member's record in one Claude Academy course. */
interface AcademyEnrollment {
  type: "academy_enrollment";
  /** Tagged ID of the enrollment (`acen_` prefix). */
  id: string;
  /** The member whose enrollment this is. Check `type` before reading the other fields, because other types can be added. */
  actor: AcademyEnrollmentUserActor;
  /** RFC 3339 timestamp of when the member's badge for the course was issued; null while the member has no badge. */
  badge_issued_at: string | null; // format: date-time
  /** ID of the course (`acco_` prefix). */
  course_id: string;
  /** The course's current title, in English; null when the course is no longer offered to the organization. */
  course_title: string | null;
  /** RFC 3339 timestamp of when the member first enrolled. */
  created_at: string; // format: date-time
  /** How far the member got. Treat a `type` that you do not recognize as not completed. */
  status: AcademyEnrollmentStatus;
  /** RFC 3339 timestamp of the latest of: when Claude Academy recorded the enrollment, the last change to `status` or `badge_issued_at`, and when the member moved the enrollment to this organization. */
  updated_at: string; // format: date-time
}
```

#### Types

```ts
interface AcademyEnrollmentUserActor {
  type: "user_actor";
  /** The member's email address; null if they have no verified one. */
  email_address: string | null;
  /** Tagged ID of the user (`user_` prefix). */
  user_id: string;
}

type AcademyEnrollmentStatus = AcademyEnrollmentEnrolledStatus | AcademyEnrollmentInProgressStatus | AcademyEnrollmentCompletedStatus | AcademyEnrollmentWithdrawnStatus;

/** The member has enrolled. */
interface AcademyEnrollmentEnrolledStatus {
  type: "enrolled";
}

/** The member has started a lesson. */
interface AcademyEnrollmentInProgressStatus {
  type: "in_progress";
}

/** The member has completed the course. */
interface AcademyEnrollmentCompletedStatus {
  type: "completed";
  /** RFC 3339 timestamp of when the member completed the course; null when the date is not known. */
  completed_at: string | null; // format: date-time
}

/** The member has withdrawn from the course. */
interface AcademyEnrollmentWithdrawnStatus {
  type: "withdrawn";
}
```

## Types

```ts
/** The API could not confirm that this request came from your organization, so it refused a change to an API key. If you were updating an API key, the key did not change. If you were archiving a service account, it is archived, but some of its API keys are not. If you were removing a user, they are still a member, but they may be signed out and some of their API keys may be turned off. It is safe to send the same request again. If the error continues, contact Anthropic support and give them the `request_id` from this response. */
interface APIKeyRequesterUnconfirmedErrorDetails {
  error_code: "api_key_requester_unconfirmed";
}

/** Some of the request's changes may have been saved and others not. Send the same request again to finish it; changes already saved aren't repeated. */
interface ChangeOutcomeUnknownErrorDetails {
  error_code: "change_outcome_unknown";
}

/** Another change to the organization's members is in progress. Retry the request once it completes. */
interface ConcurrentMembershipChangeErrorDetails {
  error_code: "concurrent_membership_change";
}

/** The organization has reached the member limit that Anthropic set for it. Pending invites count toward the limit. */
interface OrgMemberLimitExceededErrorDetails {
  error_code: "org_member_limit_exceeded";
}

/** No RBAC Role with this ID was found. */
interface RBACRoleNotFoundErrorDetails {
  error_code: "rbac_role_not_found";
}
```
