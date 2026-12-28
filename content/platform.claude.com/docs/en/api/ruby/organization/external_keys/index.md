---
title: External Keys
url: https://platform.claude.com/docs/en/api/ruby/organization/external_keys
---

# External Keys

## Create External Key

`organization.external_keys.create(**kwargs) -> ExternalKey`

**POST** `/v1/organizations/external_keys`

Create an external key config owned by the caller's organization.

### Parameters

- `provider_config: AWSExternalKeyConfig | GCPExternalKeyConfig | AzureExternalKeyConfigParam`

  KMS provider identity and auth coordinates.

  - `class AWSExternalKeyConfig`

    - `type: :aws`

    - `kms_arn: String`

      Full ARN of the AWS KMS key. On Claude Platform on AWS, alias ARNs are rejected, and your organization's own key must be a single-Region key.

      maxLength: 2048

    - `region: optional String | nil`

      AWS region. Derived from `kms_arn` if omitted.

  - `class GCPExternalKeyConfig`

    - `type: :gcp`

    - `key_name: String`

      Full resource name of the Cloud KMS key.

  - `class AzureExternalKeyConfigParam`

    Azure Key Vault provider configuration.

    - `type: :azure`

    - `key_name: String`

      Name of the key within the vault.

    - `tenant_id: String`

      Azure AD tenant ID.

    - `vault_uri: String`

      Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

    - `client_id: optional String | nil`

      Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.

- `display_name: optional String | nil`

  Human-friendly display name.

  minLength: 1, maxLength: 255

- `geo: optional :us`

  Data residency geo. Only `us` is supported.

- `user_profile_id: optional String | nil`

  ID of a user profile to bind the key to. A user profile represents one of your customers: bind a customer's key to that customer's user profile. A key bound to a user profile can only be attached to a Workspace that has the same user profile, and the binding cannot be changed later. Omit this field only for your organization's own key, never a customer's. A key created without a user profile ID can't be attached to a Workspace that has a user profile, and you can't add one to the key later.

### Returns

- `class ExternalKey`

  CMEK external key config belonging to the caller's organization.

  Configs are organization-scoped. Workspaces attach to a config; once any
  workspace references it, the provider fields become effectively immutable
  (existing encrypted data needs the config for decrypt).

  - `type: :external_key`

  - `id: String`

    Identifier of the external key config: a tagged ID prefixed `ekey_`, or, on Claude Platform on AWS, an AWS KMS key's ARN.

  - `attachment: ExternalKeyAttachedAttachment | ExternalKeyUnattachedAttachment`

    Whether any workspace uses this config to encrypt its data — counting live and archived workspaces (an archived workspace's data remains encrypted under the config), excluding deleted ones. Only an attached config is used by the encryption path; an `unattached` config is inert and can be deleted.

    - `class ExternalKeyAttachedAttachment`

      - `type: :attached`

    - `class ExternalKeyUnattachedAttachment`

      - `type: :unattached`

  - `created_at: Time`

    format: date-time

  - `display_name: String | nil`

    Human-friendly display name. Null if none was set.

  - `geo: String`

    Data residency geo. Selects the region this key is used in.

  - `provider_config: AWSExternalKeyConfig | GCPExternalKeyConfig | AzureExternalKeyConfig`

    KMS provider identity and auth coordinates.

    - `class AWSExternalKeyConfig`

      - `type: :aws`

      - `kms_arn: String`

        Full ARN of the AWS KMS key. On Claude Platform on AWS, alias ARNs are rejected, and your organization's own key must be a single-Region key.

        maxLength: 2048

      - `region: optional String | nil`

        AWS region. Derived from `kms_arn` if omitted.

    - `class GCPExternalKeyConfig`

      - `type: :gcp`

      - `key_name: String`

        Full resource name of the Cloud KMS key.

    - `class AzureExternalKeyConfig`

      - `type: :azure`

      - `key_name: String`

        Name of the key within the vault.

      - `tenant_id: String`

        Azure AD tenant ID.

      - `vault_uri: String`

        Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

      - `client_id: optional String | nil`

        Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.

  - `updated_at: Time`

    format: date-time

  - `user_profile_id: String | nil`

    ID of the user profile the key is bound to, or null if the key is not bound to one. A key bound to a user profile can only be attached to a Workspace that has the same user profile. A key that isn't bound can only be attached to a Workspace that has no user profile.

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=ruby).

- `UserProfileNotFoundError` (HTTP status 400, error code `user_profile_not_found`)

  The request depends on a user profile that does not exist in the organization or is no longer active. The request either names this user profile by ID, or names a resource, such as an External Key, that is bound to it.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### Example

```ruby
require "anthropic"

anthropic = Anthropic::Client.new(api_key: "my-anthropic-api-key")

external_key = anthropic.organization.external_keys.create(
  provider_config: {
    kms_arn: "arn:aws:kms:us-east-1:111122223333:key/abcd1234-5678-90ab-cdef-000011112222",
    type: :aws
  }
)

puts(external_key)
```

#### Response (200)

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

### Example (Claude Platform on AWS)

```ruby
require "anthropic"

anthropic = Anthropic::AWSClient.new

external_key = anthropic.organization.external_keys.create(
  provider_config: {
    kms_arn: "arn:aws:kms:us-east-1:111122223333:key/abcd1234-5678-90ab-cdef-000011112222",
    type: :aws
  }
)

puts(external_key)
```

### Example (Google Cloud, Anthropic managed)

```ruby
require "anthropic"

anthropic = Anthropic::GoogleCloudClient.new

external_key = anthropic.organization.external_keys.create(
  provider_config: {
    kms_arn: "arn:aws:kms:us-east-1:111122223333:key/abcd1234-5678-90ab-cdef-000011112222",
    type: :aws
  }
)

puts(external_key)
```

## List External Keys

`organization.external_keys.list(**kwargs) -> PageCursor<ExternalKey>`

**GET** `/v1/organizations/external_keys`

List external key configs in the caller's organization.

Results are ordered by creation time (newest first). Use the
`next_page` cursor from the response to fetch subsequent pages.

### Parameters

- `limit: optional Integer` (query parameter)

  Number of results per page.

  minimum: 1, maximum: 100

- `page: optional String | nil` (query parameter)

  Opaque cursor from a previous response's `next_page`.

### Returns

- `class ExternalKey`

  CMEK external key config belonging to the caller's organization.

  Configs are organization-scoped. Workspaces attach to a config; once any
  workspace references it, the provider fields become effectively immutable
  (existing encrypted data needs the config for decrypt).

  - `type: :external_key`

  - `id: String`

    Identifier of the external key config: a tagged ID prefixed `ekey_`, or, on Claude Platform on AWS, an AWS KMS key's ARN.

  - `attachment: ExternalKeyAttachedAttachment | ExternalKeyUnattachedAttachment`

    Whether any workspace uses this config to encrypt its data — counting live and archived workspaces (an archived workspace's data remains encrypted under the config), excluding deleted ones. Only an attached config is used by the encryption path; an `unattached` config is inert and can be deleted.

    - `class ExternalKeyAttachedAttachment`

      - `type: :attached`

    - `class ExternalKeyUnattachedAttachment`

      - `type: :unattached`

  - `created_at: Time`

    format: date-time

  - `display_name: String | nil`

    Human-friendly display name. Null if none was set.

  - `geo: String`

    Data residency geo. Selects the region this key is used in.

  - `provider_config: AWSExternalKeyConfig | GCPExternalKeyConfig | AzureExternalKeyConfig`

    KMS provider identity and auth coordinates.

    - `class AWSExternalKeyConfig`

      - `type: :aws`

      - `kms_arn: String`

        Full ARN of the AWS KMS key. On Claude Platform on AWS, alias ARNs are rejected, and your organization's own key must be a single-Region key.

        maxLength: 2048

      - `region: optional String | nil`

        AWS region. Derived from `kms_arn` if omitted.

    - `class GCPExternalKeyConfig`

      - `type: :gcp`

      - `key_name: String`

        Full resource name of the Cloud KMS key.

    - `class AzureExternalKeyConfig`

      - `type: :azure`

      - `key_name: String`

        Name of the key within the vault.

      - `tenant_id: String`

        Azure AD tenant ID.

      - `vault_uri: String`

        Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

      - `client_id: optional String | nil`

        Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.

  - `updated_at: Time`

    format: date-time

  - `user_profile_id: String | nil`

    ID of the user profile the key is bound to, or null if the key is not bound to one. A key bound to a user profile can only be attached to a Workspace that has the same user profile. A key that isn't bound can only be attached to a Workspace that has no user profile.

### Example

```ruby
require "anthropic"

anthropic = Anthropic::Client.new(api_key: "my-anthropic-api-key")

page = anthropic.organization.external_keys.list

puts(page)
```

#### Response (200)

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

### Example (Claude Platform on AWS)

```ruby
require "anthropic"

anthropic = Anthropic::AWSClient.new

page = anthropic.organization.external_keys.list

puts(page)
```

### Example (Google Cloud, Anthropic managed)

```ruby
require "anthropic"

anthropic = Anthropic::GoogleCloudClient.new

page = anthropic.organization.external_keys.list

puts(page)
```

## Get External Key

`organization.external_keys.retrieve(external_key_id) -> ExternalKey`

**GET** `/v1/organizations/external_keys/{external_key_id}`

Retrieve a single external key config in the caller's organization by ID.

### Parameters

- `external_key_id: String` (path parameter)

  ID of the External Key.

  maxLength: 2048

### Returns

- `class ExternalKey`

  CMEK external key config belonging to the caller's organization.

  Configs are organization-scoped. Workspaces attach to a config; once any
  workspace references it, the provider fields become effectively immutable
  (existing encrypted data needs the config for decrypt).

  - `type: :external_key`

  - `id: String`

    Identifier of the external key config: a tagged ID prefixed `ekey_`, or, on Claude Platform on AWS, an AWS KMS key's ARN.

  - `attachment: ExternalKeyAttachedAttachment | ExternalKeyUnattachedAttachment`

    Whether any workspace uses this config to encrypt its data — counting live and archived workspaces (an archived workspace's data remains encrypted under the config), excluding deleted ones. Only an attached config is used by the encryption path; an `unattached` config is inert and can be deleted.

    - `class ExternalKeyAttachedAttachment`

      - `type: :attached`

    - `class ExternalKeyUnattachedAttachment`

      - `type: :unattached`

  - `created_at: Time`

    format: date-time

  - `display_name: String | nil`

    Human-friendly display name. Null if none was set.

  - `geo: String`

    Data residency geo. Selects the region this key is used in.

  - `provider_config: AWSExternalKeyConfig | GCPExternalKeyConfig | AzureExternalKeyConfig`

    KMS provider identity and auth coordinates.

    - `class AWSExternalKeyConfig`

      - `type: :aws`

      - `kms_arn: String`

        Full ARN of the AWS KMS key. On Claude Platform on AWS, alias ARNs are rejected, and your organization's own key must be a single-Region key.

        maxLength: 2048

      - `region: optional String | nil`

        AWS region. Derived from `kms_arn` if omitted.

    - `class GCPExternalKeyConfig`

      - `type: :gcp`

      - `key_name: String`

        Full resource name of the Cloud KMS key.

    - `class AzureExternalKeyConfig`

      - `type: :azure`

      - `key_name: String`

        Name of the key within the vault.

      - `tenant_id: String`

        Azure AD tenant ID.

      - `vault_uri: String`

        Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

      - `client_id: optional String | nil`

        Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.

  - `updated_at: Time`

    format: date-time

  - `user_profile_id: String | nil`

    ID of the user profile the key is bound to, or null if the key is not bound to one. A key bound to a user profile can only be attached to a Workspace that has the same user profile. A key that isn't bound can only be attached to a Workspace that has no user profile.

### Example

```ruby
require "anthropic"

anthropic = Anthropic::Client.new(api_key: "my-anthropic-api-key")

external_key = anthropic.organization.external_keys.retrieve("external_key_id")

puts(external_key)
```

#### Response (200)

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

### Example (Claude Platform on AWS)

```ruby
require "anthropic"

anthropic = Anthropic::AWSClient.new

external_key = anthropic.organization.external_keys.retrieve("external_key_id")

puts(external_key)
```

### Example (Google Cloud, Anthropic managed)

```ruby
require "anthropic"

anthropic = Anthropic::GoogleCloudClient.new

external_key = anthropic.organization.external_keys.retrieve("external_key_id")

puts(external_key)
```

## Update External Key

`organization.external_keys.update(external_key_id, **kwargs) -> ExternalKey`

**POST** `/v1/organizations/external_keys/{external_key_id}`

Partially update an external key config. Omitted fields are left unchanged.

`display_name` is always editable. `geo` and `provider_config` cannot
be changed once any workspace references this config, and a Google Cloud
key's provider and `key_name` cannot be changed at all.

### Parameters

- `external_key_id: String` (path parameter)

  ID of the External Key.

  maxLength: 2048

- `display_name: optional String | nil`

  Human-friendly display name.

  minLength: 1, maxLength: 255

- `geo: optional :us | nil`

  Data residency geo. Only `us` is supported.

- `provider_config: optional AWSExternalKeyConfig | GCPExternalKeyConfig | AzureExternalKeyConfigParam | nil`

  KMS provider identity and auth coordinates.

  - `class AWSExternalKeyConfig`

    - `type: :aws`

    - `kms_arn: String`

      Full ARN of the AWS KMS key. On Claude Platform on AWS, alias ARNs are rejected, and your organization's own key must be a single-Region key.

      maxLength: 2048

    - `region: optional String | nil`

      AWS region. Derived from `kms_arn` if omitted.

  - `class GCPExternalKeyConfig`

    - `type: :gcp`

    - `key_name: String`

      Full resource name of the Cloud KMS key.

  - `class AzureExternalKeyConfigParam`

    Azure Key Vault provider configuration.

    - `type: :azure`

    - `key_name: String`

      Name of the key within the vault.

    - `tenant_id: String`

      Azure AD tenant ID.

    - `vault_uri: String`

      Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

    - `client_id: optional String | nil`

      Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.

### Returns

- `class ExternalKey`

  CMEK external key config belonging to the caller's organization.

  Configs are organization-scoped. Workspaces attach to a config; once any
  workspace references it, the provider fields become effectively immutable
  (existing encrypted data needs the config for decrypt).

  - `type: :external_key`

  - `id: String`

    Identifier of the external key config: a tagged ID prefixed `ekey_`, or, on Claude Platform on AWS, an AWS KMS key's ARN.

  - `attachment: ExternalKeyAttachedAttachment | ExternalKeyUnattachedAttachment`

    Whether any workspace uses this config to encrypt its data — counting live and archived workspaces (an archived workspace's data remains encrypted under the config), excluding deleted ones. Only an attached config is used by the encryption path; an `unattached` config is inert and can be deleted.

    - `class ExternalKeyAttachedAttachment`

      - `type: :attached`

    - `class ExternalKeyUnattachedAttachment`

      - `type: :unattached`

  - `created_at: Time`

    format: date-time

  - `display_name: String | nil`

    Human-friendly display name. Null if none was set.

  - `geo: String`

    Data residency geo. Selects the region this key is used in.

  - `provider_config: AWSExternalKeyConfig | GCPExternalKeyConfig | AzureExternalKeyConfig`

    KMS provider identity and auth coordinates.

    - `class AWSExternalKeyConfig`

      - `type: :aws`

      - `kms_arn: String`

        Full ARN of the AWS KMS key. On Claude Platform on AWS, alias ARNs are rejected, and your organization's own key must be a single-Region key.

        maxLength: 2048

      - `region: optional String | nil`

        AWS region. Derived from `kms_arn` if omitted.

    - `class GCPExternalKeyConfig`

      - `type: :gcp`

      - `key_name: String`

        Full resource name of the Cloud KMS key.

    - `class AzureExternalKeyConfig`

      - `type: :azure`

      - `key_name: String`

        Name of the key within the vault.

      - `tenant_id: String`

        Azure AD tenant ID.

      - `vault_uri: String`

        Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

      - `client_id: optional String | nil`

        Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.

  - `updated_at: Time`

    format: date-time

  - `user_profile_id: String | nil`

    ID of the user profile the key is bound to, or null if the key is not bound to one. A key bound to a user profile can only be attached to a Workspace that has the same user profile. A key that isn't bound can only be attached to a Workspace that has no user profile.

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=ruby).

- `ExternalKeyInWorkspacePolicyError` (HTTP status 400, error code `external_key_in_workspace_policy`)

  The External Key can't be deleted or reconfigured while the organization's Workspace Policy lists it as an allowed key.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### Example

```ruby
require "anthropic"

anthropic = Anthropic::Client.new(api_key: "my-anthropic-api-key")

external_key = anthropic.organization.external_keys.update("external_key_id")

puts(external_key)
```

#### Response (200)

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

### Example (Claude Platform on AWS)

```ruby
require "anthropic"

anthropic = Anthropic::AWSClient.new

external_key = anthropic.organization.external_keys.update("external_key_id")

puts(external_key)
```

### Example (Google Cloud, Anthropic managed)

```ruby
require "anthropic"

anthropic = Anthropic::GoogleCloudClient.new

external_key = anthropic.organization.external_keys.update("external_key_id")

puts(external_key)
```

## Delete External Key

`organization.external_keys.delete(external_key_id) -> ExternalKeyDeleteResponse`

**DELETE** `/v1/organizations/external_keys/{external_key_id}`

Delete an external key config.

The request is rejected if any workspace still references this config.

### Parameters

- `external_key_id: String` (path parameter)

  ID of the External Key.

  maxLength: 2048

### Returns

- `class ExternalKeyDeleteResponse`

  - `type: :external_key_deleted`

  - `external_key_id: String`

    ID of the deleted External Key.

  - `id: String`

    **Deprecated**: Use `external_key_id` instead; `id` always has the same value.

    ID of the deleted External Key.

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=ruby).

- `ExternalKeyInWorkspacePolicyError` (HTTP status 400, error code `external_key_in_workspace_policy`)

  The External Key can't be deleted or reconfigured while the organization's Workspace Policy lists it as an allowed key.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### Example

```ruby
require "anthropic"

anthropic = Anthropic::Client.new(api_key: "my-anthropic-api-key")

external_key = anthropic.organization.external_keys.delete("external_key_id")

puts(external_key)
```

#### Response (200)

```json
{
  "id": "ekey_01AbCdEfGhIjKlMnOpQrStUv",
  "external_key_id": "ekey_01AbCdEfGhIjKlMnOpQrStUv",
  "type": "external_key_deleted"
}
```

### Example (Claude Platform on AWS)

```ruby
require "anthropic"

anthropic = Anthropic::AWSClient.new

external_key = anthropic.organization.external_keys.delete("external_key_id")

puts(external_key)
```

### Example (Google Cloud, Anthropic managed)

```ruby
require "anthropic"

anthropic = Anthropic::GoogleCloudClient.new

external_key = anthropic.organization.external_keys.delete("external_key_id")

puts(external_key)
```

## Validate External Key

`organization.external_keys.validate(external_key_id) -> ExternalKeyValidateResponse`

**POST** `/v1/organizations/external_keys/{external_key_id}/validate`

Validate an external key config against the customer's KMS.

Anthropic performs an encrypt/decrypt roundtrip against the configured
KMS key and waits up to 30 seconds for the result. The response status is
`success` if the roundtrip succeeded, or `failure` with an error
message if it failed or timed out.

### Parameters

- `external_key_id: String` (path parameter)

  ID of the External Key.

  maxLength: 2048

### Returns

- `class ExternalKeyValidateResponse`

  Result of a validation roundtrip against the customer's KMS.

  HTTP 200 for both outcomes — the operation completed; `status` says
  whether the key works.

  - `type: :external_key_validation`

  - `error: String | nil`

    Error message when status is `failure`. Null otherwise.

  - `status: :failure | :success`

    `success` — encrypt/decrypt roundtrip succeeded. `failure` — the roundtrip failed or timed out; see `error`.

    - `:failure`

    - `:success`

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=ruby).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### Example

```ruby
require "anthropic"

anthropic = Anthropic::Client.new(api_key: "my-anthropic-api-key")

response = anthropic.organization.external_keys.validate("external_key_id")

puts(response)
```

#### Response (200)

```json
{
  "error": "error",
  "status": "failure",
  "type": "external_key_validation"
}
```

### Example (Google Cloud, Anthropic managed)

```ruby
require "anthropic"

anthropic = Anthropic::GoogleCloudClient.new

response = anthropic.organization.external_keys.validate("external_key_id")

puts(response)
```

## Domain types

### AWS External Key Config

- `class AWSExternalKeyConfig`

  - `type: :aws`

  - `kms_arn: String`

    Full ARN of the AWS KMS key. On Claude Platform on AWS, alias ARNs are rejected, and your organization's own key must be a single-Region key.

    maxLength: 2048

  - `region: optional String | nil`

    AWS region. Derived from `kms_arn` if omitted.

### Azure External Key Config

- `class AzureExternalKeyConfig`

  - `type: :azure`

  - `key_name: String`

    Name of the key within the vault.

  - `tenant_id: String`

    Azure AD tenant ID.

  - `vault_uri: String`

    Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

  - `client_id: optional String | nil`

    Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.

### Azure External Key Config Param

- `class AzureExternalKeyConfigParam`

  Azure Key Vault provider configuration.

  - `type: :azure`

  - `key_name: String`

    Name of the key within the vault.

  - `tenant_id: String`

    Azure AD tenant ID.

  - `vault_uri: String`

    Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

  - `client_id: optional String | nil`

    Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.

### External Key

- `class ExternalKey`

  CMEK external key config belonging to the caller's organization.

  Configs are organization-scoped. Workspaces attach to a config; once any
  workspace references it, the provider fields become effectively immutable
  (existing encrypted data needs the config for decrypt).

  - `type: :external_key`

  - `id: String`

    Identifier of the external key config: a tagged ID prefixed `ekey_`, or, on Claude Platform on AWS, an AWS KMS key's ARN.

  - `attachment: ExternalKeyAttachedAttachment | ExternalKeyUnattachedAttachment`

    Whether any workspace uses this config to encrypt its data — counting live and archived workspaces (an archived workspace's data remains encrypted under the config), excluding deleted ones. Only an attached config is used by the encryption path; an `unattached` config is inert and can be deleted.

    - `class ExternalKeyAttachedAttachment`

      - `type: :attached`

    - `class ExternalKeyUnattachedAttachment`

      - `type: :unattached`

  - `created_at: Time`

    format: date-time

  - `display_name: String | nil`

    Human-friendly display name. Null if none was set.

  - `geo: String`

    Data residency geo. Selects the region this key is used in.

  - `provider_config: AWSExternalKeyConfig | GCPExternalKeyConfig | AzureExternalKeyConfig`

    KMS provider identity and auth coordinates.

    - `class AWSExternalKeyConfig`

      - `type: :aws`

      - `kms_arn: String`

        Full ARN of the AWS KMS key. On Claude Platform on AWS, alias ARNs are rejected, and your organization's own key must be a single-Region key.

        maxLength: 2048

      - `region: optional String | nil`

        AWS region. Derived from `kms_arn` if omitted.

    - `class GCPExternalKeyConfig`

      - `type: :gcp`

      - `key_name: String`

        Full resource name of the Cloud KMS key.

    - `class AzureExternalKeyConfig`

      - `type: :azure`

      - `key_name: String`

        Name of the key within the vault.

      - `tenant_id: String`

        Azure AD tenant ID.

      - `vault_uri: String`

        Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

      - `client_id: optional String | nil`

        Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.

  - `updated_at: Time`

    format: date-time

  - `user_profile_id: String | nil`

    ID of the user profile the key is bound to, or null if the key is not bound to one. A key bound to a user profile can only be attached to a Workspace that has the same user profile. A key that isn't bound can only be attached to a Workspace that has no user profile.

### External Key Attached Attachment

- `class ExternalKeyAttachedAttachment`

  - `type: :attached`

### External Key Changed Error Details

- `class ExternalKeyChangedErrorDetails`

  - `error_code: :external_key_changed`

### External Key In Workspace Policy Error Details

- `class ExternalKeyInWorkspacePolicyErrorDetails`

  - `error_code: :external_key_in_workspace_policy`

### External Key Unattached Attachment

- `class ExternalKeyUnattachedAttachment`

  - `type: :unattached`

### External Key Validation Failed Error Details

- `class ExternalKeyValidationFailedErrorDetails`

  - `error_code: :external_key_validation_failed`

### External Key Validation Timed Out Error Details

- `class ExternalKeyValidationTimedOutErrorDetails`

  - `error_code: :external_key_validation_timed_out`

### GCP External Key Config

- `class GCPExternalKeyConfig`

  - `type: :gcp`

  - `key_name: String`

    Full resource name of the Cloud KMS key.

### External Key Delete Response

- `class ExternalKeyDeleteResponse`

  - `type: :external_key_deleted`

  - `external_key_id: String`

    ID of the deleted External Key.

  - `id: String`

    **Deprecated**: Use `external_key_id` instead; `id` always has the same value.

    ID of the deleted External Key.

### External Key Validate Response

- `class ExternalKeyValidateResponse`

  Result of a validation roundtrip against the customer's KMS.

  HTTP 200 for both outcomes — the operation completed; `status` says
  whether the key works.

  - `type: :external_key_validation`

  - `error: String | nil`

    Error message when status is `failure`. Null otherwise.

  - `status: :failure | :success`

    `success` — encrypt/decrypt roundtrip succeeded. `failure` — the roundtrip failed or timed out; see `error`.

    - `:failure`

    - `:success`

## Errors

### ExternalKeyInWorkspacePolicyError

HTTP status 400, error code `external_key_in_workspace_policy`

- `class ExternalKeyInWorkspacePolicyError < Anthropic::Errors::BadRequestError`

  The External Key can't be deleted or reconfigured while the organization's Workspace Policy lists it as an allowed key.

  - `error_code: :external_key_in_workspace_policy`

  - `details: ExternalKeyInWorkspacePolicyErrorDetails`

    - `error_code: :external_key_in_workspace_policy`

### ExternalKeyValidationFailedError

HTTP status 400, error code `external_key_validation_failed`

- `class ExternalKeyValidationFailedError < Anthropic::Errors::BadRequestError`

  The External Key failed Anthropic's validation, so the request was refused. The message gives the reason, if there is one.

  - `error_code: :external_key_validation_failed`

  - `details: ExternalKeyValidationFailedErrorDetails`

    - `error_code: :external_key_validation_failed`

### ExternalKeyValidationTimedOutError

HTTP status 400, error code `external_key_validation_timed_out`

- `class ExternalKeyValidationTimedOutError < Anthropic::Errors::BadRequestError`

  Anthropic's validation of the External Key did not finish in time, so the request was refused. Wait a moment, then send the request again.

  - `error_code: :external_key_validation_timed_out`

  - `details: ExternalKeyValidationTimedOutErrorDetails`

    - `error_code: :external_key_validation_timed_out`

### ExternalKeyChangedError

HTTP status 409, error code `external_key_changed`

- `class ExternalKeyChangedError < Anthropic::Errors::ConflictError`

  The external key changed while the request was validating it. Send the request again.

  - `error_code: :external_key_changed`

  - `details: ExternalKeyChangedErrorDetails`

    - `error_code: :external_key_changed`
